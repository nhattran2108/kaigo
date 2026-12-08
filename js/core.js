/*
 * KQCore — 画面に依存しないロジック（Node でもテスト可能）
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KQCore = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var DAY = 24 * 60 * 60 * 1000;
  // Leitner box intervals (days). box 0 = 未学習/間違えた直後
  var INTERVALS = [0, 1, 3, 7, 14, 30];

  // ---------- text ----------
  var RUBY_RE = /\{([^{}|]+)\|([^{}|]+)\}/g;

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** `{漢字|かんじ}` → <ruby> (furigana=true) or plain 漢字. Output is HTML-escaped. */
  function rubyToHtml(str, furigana) {
    var out = '';
    var last = 0;
    var s = String(str == null ? '' : str);
    var m;
    RUBY_RE.lastIndex = 0;
    while ((m = RUBY_RE.exec(s))) {
      out += escapeHtml(s.slice(last, m.index));
      out += furigana
        ? '<ruby>' + escapeHtml(m[1]) + '<rt>' + escapeHtml(m[2]) + '</rt></ruby>'
        : escapeHtml(m[1]);
      last = m.index + m[0].length;
    }
    out += escapeHtml(s.slice(last));
    return out.replace(/\n/g, '<br>');
  }

  function stripRuby(str) {
    return String(str == null ? '' : str).replace(RUBY_RE, '$1');
  }

  /** Lowercase, strip ruby + Vietnamese diacritics, normalise width. */
  function normalize(str) {
    return stripRuby(str)
      .normalize('NFKC')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd');
  }

  /**
   * Split an explanation into a general part and per-option notes.
   * Lines like 「1：…」 / "1: …" map to option index 0.
   * The leading 「正解はN。」 / "Đáp án đúng là N." is removed (numbers may change when options are shuffled).
   */
  function parseExplanation(exp) {
    var lines = String(exp || '').split('\n');
    var general = [];
    var perOption = {};
    var current = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var m = line.match(/^\s*([1-5])\s*[：:.)）]\s*(.*)$/);
      if (m) {
        current = Number(m[1]) - 1;
        perOption[current] = m[2];
      } else if (current !== null && line.trim()) {
        perOption[current] += '\n' + line;
      } else if (line.trim()) {
        general.push(line);
      }
    }
    var g = general.join('\n');
    g = g.replace(/^\s*正解は\s*[1-5]\s*[。．.、,]?\s*/, '').replace(/^\s*Đáp án đúng là\s*[1-5]\s*[.。:,]?\s*/i, '');
    return { general: g, perOption: perOption };
  }

  // ---------- random ----------
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(arr, rng) {
    rng = rng || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  // ---------- dates ----------
  function dayKey(ts) {
    var d = new Date(ts);
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + mm + '-' + dd;
  }

  function startOfDay(ts) {
    var d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  /** consecutive days with activity, ending today (or yesterday if nothing yet today) */
  function streak(activity, now) {
    var n = 0;
    var t = startOfDay(now);
    if (!activity[dayKey(t)]) t -= DAY;
    while (activity[dayKey(t)]) {
      n++;
      t -= DAY;
    }
    return n;
  }

  function daysUntil(dateStr, now) {
    if (!dateStr) return null;
    var parts = String(dateStr).split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    var target = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    return Math.round((target - startOfDay(now)) / DAY);
  }

  // ---------- correctness ----------
  /** true if `choice` (original option index) is accepted for q (answer + optional acceptAlso[] for official multi-answer items) */
  function isCorrect(q, choice) {
    if (choice == null || !q) return false;
    if (choice === q.answer) return true;
    return Array.isArray(q.acceptAlso) && q.acceptAlso.indexOf(choice) >= 0;
  }

  // ---------- progress / SRS ----------
  /**
   * Record one answer. Mutates and returns the per-question record.
   * rec = { seen, correct, wrong, box, due, last, lastCorrect }
   */
  function recordAnswer(progress, qid, isCorrect, now) {
    var rec = progress[qid] || { seen: 0, correct: 0, wrong: 0, box: 0, due: 0, last: 0, lastCorrect: false };
    rec.seen++;
    if (isCorrect) {
      rec.correct++;
      rec.box = Math.min(rec.box + 1, INTERVALS.length - 1);
    } else {
      rec.wrong++;
      rec.box = 0;
    }
    rec.lastCorrect = !!isCorrect;
    rec.last = now;
    // wrong → due again immediately (today); correct → after interval
    rec.due = isCorrect ? startOfDay(now) + INTERVALS[rec.box] * DAY : now;
    progress[qid] = rec;
    return rec;
  }

  /** Questions to review: answered wrong at least once and due now, or last answer wrong. */
  function dueQuestions(questions, progress, now) {
    return questions.filter(function (q) {
      var r = progress[q.id];
      if (!r || !r.seen) return false;
      if (!r.lastCorrect) return true;
      return r.wrong > 0 && r.due <= now;
    });
  }

  function subjectStats(questions, progress, subjects) {
    var map = {};
    subjects.forEach(function (s) {
      map[s.id] = { id: s.id, total: 0, seen: 0, mastered: 0, attempts: 0, correct: 0 };
    });
    questions.forEach(function (q) {
      var st = map[q.subject];
      if (!st) return;
      st.total++;
      var r = progress[q.id];
      if (r && r.seen) {
        st.seen++;
        st.attempts += r.seen;
        st.correct += r.correct;
        if (r.lastCorrect) st.mastered++;
      }
    });
    Object.keys(map).forEach(function (k) {
      var st = map[k];
      st.accuracy = st.attempts ? st.correct / st.attempts : null;
      st.coverage = st.total ? st.seen / st.total : 0;
    });
    return map;
  }

  // ---------- selection ----------
  /** Group questions into units: a case's questions stay together, in id order. */
  function toUnits(qs) {
    var units = [];
    var byCase = {};
    qs.forEach(function (q) {
      if (q.caseId) {
        if (!byCase[q.caseId]) {
          byCase[q.caseId] = [];
          units.push(byCase[q.caseId]);
        }
        byCase[q.caseId].push(q);
      } else units.push([q]);
    });
    units.forEach(function (u) {
      u.sort(function (a, b) {
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      });
    });
    return units;
  }

  /** Pick ~count questions from qs keeping cases whole. Never exceeds count. */
  function pickUnits(qs, count, rng) {
    var units = shuffle(toUnits(qs), rng);
    var picked = [];
    var n = 0;
    // first pass: whole units that fit
    for (var i = 0; i < units.length && n < count; i++) {
      if (n + units[i].length <= count) {
        picked.push(units[i]);
        n += units[i].length;
        units[i] = null;
      }
    }
    // still short (only big cases left): take partial case from the start
    for (var j = 0; j < units.length && n < count; j++) {
      if (!units[j]) continue;
      var part = units[j].slice(0, count - n);
      picked.push(part);
      n += part.length;
    }
    return picked;
  }

  /**
   * Practice set.
   * opts: { subjects:[ids], filter:'all'|'new'|'wrong'|'bookmark'|'weak', count:number|0(all), order:'random'|'seq', seed }
   */
  function buildPractice(questions, opts, progress, bookmarks) {
    opts = opts || {};
    progress = progress || {};
    bookmarks = bookmarks || {};
    var rng = mulberry32(opts.seed != null ? opts.seed : Date.now());
    var subj = opts.subjects && opts.subjects.length ? opts.subjects : null;
    var qs = questions.filter(function (q) {
      if (subj && subj.indexOf(q.subject) < 0) return false;
      // source: 'original' = 自作問題 only, 'kakomon' = 公式過去問 only (optionally one 回 via opts.kai)
      if (opts.source === 'original' && q.official) return false;
      if (opts.source === 'kakomon' && !q.official) return false;
      if (opts.kai && (!q.official || String(q.official.kai) !== String(opts.kai))) return false;
      var r = progress[q.id];
      switch (opts.filter) {
        case 'new':
          return !r || !r.seen;
        case 'wrong':
          return !!r && r.wrong > 0 && !r.lastCorrect;
        case 'bookmark':
          return !!bookmarks[q.id];
        case 'weak':
          return !r || !r.seen || !r.lastCorrect || r.box < 2;
        default:
          return true;
      }
    });
    var count = opts.count && opts.count > 0 ? opts.count : qs.length;
    if (opts.order === 'seq') {
      var seq = toUnits(qs.slice().sort(compareQuestions(questions)));
      var flat = [];
      seq.forEach(function (u) {
        u.forEach(function (q) {
          if (flat.length < count) flat.push(q);
        });
      });
      return flat;
    }
    var units = pickUnits(qs, count, rng);
    var out = [];
    units.forEach(function (u) {
      out = out.concat(u);
    });
    return out;
  }

  function compareQuestions(all) {
    var pos = {};
    all.forEach(function (q, i) {
      pos[q.id] = i;
    });
    return function (a, b) {
      return pos[a.id] - pos[b.id];
    };
  }

  /**
   * Mock exam following the official distribution (scale 1 = 125問).
   * Returns ordered question list (午前→午後, 科目順, cases kept together).
   */
  function buildMockExam(questions, subjects, opts) {
    opts = opts || {};
    var scale = opts.scale || 1;
    var rng = mulberry32(opts.seed != null ? opts.seed : Date.now());
    var result = [];
    var plan = [];
    subjects.forEach(function (s) {
      var want = Math.max(1, Math.round(s.count * scale));
      var pool = questions.filter(function (q) {
        return q.subject === s.id;
      });
      var units = pickUnits(pool, want, rng);
      var picked = [];
      units.forEach(function (u) {
        picked = picked.concat(u);
      });
      plan.push({ subject: s.id, want: want, got: picked.length });
      result = result.concat(picked);
    });
    result.plan = plan;
    return result;
  }

  /**
   * Grade an exam.
   * answers: { qid: chosenOriginalIndex }
   * Returns { total, correct, passLine, passed, bySubject, byGroup, zeroGroups }
   */
  function gradeExam(examQuestions, answers, subjects, groups, passRate, passPoints) {
    passRate = passRate == null ? 0.6 : passRate;
    var subjById = {};
    subjects.forEach(function (s) {
      subjById[s.id] = s;
    });
    var bySubject = {};
    var byGroup = {};
    groups.forEach(function (g) {
      byGroup[g.id] = { id: g.id, name: g.name, total: 0, correct: 0 };
    });
    var correct = 0;
    examQuestions.forEach(function (q) {
      var ok = isCorrect(q, answers[q.id]);
      if (ok) correct++;
      var bs = bySubject[q.subject] || (bySubject[q.subject] = { total: 0, correct: 0 });
      bs.total++;
      if (ok) bs.correct++;
      var g = subjById[q.subject] && byGroup[subjById[q.subject].group];
      if (g) {
        g.total++;
        if (ok) g.correct++;
      }
    });
    var total = examQuestions.length;
    var passLine = passPoints != null ? passPoints : Math.ceil(total * passRate);
    var zeroGroups = Object.keys(byGroup)
      .map(function (k) {
        return byGroup[k];
      })
      .filter(function (g) {
        return g.total > 0 && g.correct === 0;
      });
    return {
      total: total,
      correct: correct,
      rate: total ? correct / total : 0,
      passLine: passLine,
      passed: correct >= passLine && zeroGroups.length === 0,
      bySubject: bySubject,
      byGroup: byGroup,
      zeroGroups: zeroGroups
    };
  }

  // ---------- official past exams (answer sheet) ----------
  /** subject id for an official question number, using exam.ranges */
  function officialSubjectOf(exam, qno) {
    var rs = exam.ranges || [];
    for (var i = 0; i < rs.length; i++) if (qno >= rs[i].from && qno <= rs[i].to) return rs[i].subject;
    return null;
  }

  /** key: number | number[] (any accepted) | 0 (全員正解) */
  function officialIsCorrect(key, choice) {
    if (key === 0) return true;
    if (choice == null) return false;
    if (Array.isArray(key)) return key.indexOf(choice) >= 0;
    return key === choice;
  }

  /**
   * Grade an official exam answer sheet. answers: { qno: choice(1-5) }
   * Official pass rule: score >= passMark.points AND every 科目群 has >= 1 point.
   */
  function gradeOfficial(exam, answers, subjects, groups) {
    var subjById = {};
    subjects.forEach(function (s) {
      subjById[s.id] = s;
    });
    var bySubject = {};
    var byGroup = {};
    groups.forEach(function (g) {
      byGroup[g.id] = { id: g.id, name: g.name, total: 0, correct: 0 };
    });
    var correct = 0;
    var detail = [];
    var n = (exam.answers || []).length;
    for (var qno = 1; qno <= n; qno++) {
      var key = exam.answers[qno - 1];
      var choice = answers[qno] != null ? Number(answers[qno]) : null;
      var ok = officialIsCorrect(key, choice);
      if (ok) correct++;
      var sid = officialSubjectOf(exam, qno);
      if (sid) {
        var bs = bySubject[sid] || (bySubject[sid] = { total: 0, correct: 0 });
        bs.total++;
        if (ok) bs.correct++;
        var g = subjById[sid] && byGroup[subjById[sid].group];
        if (g) {
          g.total++;
          if (ok) g.correct++;
        }
      }
      detail.push({ qno: qno, subject: sid, key: key, choice: choice, ok: ok });
    }
    var zeroGroups = Object.keys(byGroup)
      .map(function (k) {
        return byGroup[k];
      })
      .filter(function (g) {
        return g.total > 0 && g.correct === 0;
      });
    var points = exam.passMark && exam.passMark.points != null ? exam.passMark.points : null;
    return {
      total: n,
      correct: correct,
      rate: n ? correct / n : 0,
      passLine: points,
      passed: points == null ? null : correct >= points && zeroGroups.length === 0,
      bySubject: bySubject,
      byGroup: byGroup,
      zeroGroups: zeroGroups,
      detail: detail
    };
  }

  // ---------- search / glossary ----------
  function searchQuestions(questions, query, cases) {
    var terms = normalize(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    cases = cases || {};
    return questions.filter(function (q) {
      var c = q.caseId && cases[q.caseId];
      var hay = normalize(
        [q.q, q.q_vi, q.options.join(' '), q.options_vi.join(' '), q.exp, q.exp_vi, (q.tags || []).join(' '), c ? c.text + c.text_vi : '']
          .concat((q.vocab || []).map(function (v) { return v.w + ' ' + v.r + ' ' + v.vi; }))
          .join(' ')
      );
      return terms.every(function (t) {
        return hay.indexOf(t) >= 0;
      });
    });
  }

  function buildGlossary(questions) {
    var map = {};
    questions.forEach(function (q) {
      (q.vocab || []).forEach(function (v) {
        if (!v || !v.w) return;
        var key = v.w;
        if (!map[key]) map[key] = { w: v.w, r: v.r, vi: v.vi, subjects: [], qids: [] };
        if (map[key].subjects.indexOf(q.subject) < 0) map[key].subjects.push(q.subject);
        map[key].qids.push(q.id);
      });
    });
    return Object.keys(map)
      .map(function (k) {
        return map[k];
      })
      .sort(function (a, b) {
        return a.r < b.r ? -1 : a.r > b.r ? 1 : 0;
      });
  }

  /** Option display order. shuffle=false → identity. */
  function optionOrder(n, shuffleOn, rng) {
    var idx = [];
    for (var i = 0; i < n; i++) idx.push(i);
    return shuffleOn ? shuffle(idx, rng) : idx;
  }

  function formatDuration(ms) {
    if (ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(sec).padStart(2, '0');
  }

  return {
    DAY: DAY,
    INTERVALS: INTERVALS,
    escapeHtml: escapeHtml,
    rubyToHtml: rubyToHtml,
    stripRuby: stripRuby,
    normalize: normalize,
    parseExplanation: parseExplanation,
    mulberry32: mulberry32,
    shuffle: shuffle,
    dayKey: dayKey,
    startOfDay: startOfDay,
    streak: streak,
    daysUntil: daysUntil,
    recordAnswer: recordAnswer,
    dueQuestions: dueQuestions,
    subjectStats: subjectStats,
    toUnits: toUnits,
    pickUnits: pickUnits,
    buildPractice: buildPractice,
    buildMockExam: buildMockExam,
    gradeExam: gradeExam,
    isCorrect: isCorrect,
    officialSubjectOf: officialSubjectOf,
    officialIsCorrect: officialIsCorrect,
    gradeOfficial: gradeOfficial,
    searchQuestions: searchQuestions,
    buildGlossary: buildGlossary,
    optionOrder: optionOrder,
    formatDuration: formatDuration
  };
});
