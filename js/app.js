/* 介護福祉士 合格ナビ — UI */
(function () {
  'use strict';

  const C = window.KQCore;
  const KQ = window.KQ;
  const SELFTEST = /[?&]selftest=1/.test(location.search);
  const STORE_KEY = SELFTEST ? 'kaigoshi.selftest' : 'kaigoshi.v1';
  const $app = document.getElementById('app');
  const esc = C.escapeHtml;

  // ---------- data indexes ----------
  const SUBJ = {};
  KQ.subjects.forEach((s, i) => (SUBJ[s.id] = Object.assign({ order: i }, s)));
  KQ.questions.sort((a, b) => (SUBJ[a.subject] ? SUBJ[a.subject].order : 99) - (SUBJ[b.subject] ? SUBJ[b.subject].order : 99) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const QMAP = {};
  KQ.questions.forEach((q) => (QMAP[q.id] = q));
  Object.keys(KQ.kakomonFigures || {}).forEach((id) => {
    if (QMAP[id]) QMAP[id].figureImg = KQ.kakomonFigures[id];
  });
  const EXP_CACHE = {};
  function expOf(q) {
    if (!EXP_CACHE[q.id]) EXP_CACHE[q.id] = { ja: C.parseExplanation(q.exp), vi: C.parseExplanation(q.exp_vi) };
    return EXP_CACHE[q.id];
  }
  const EXAM_MINUTES = 220;
  const OFFICIAL = Array.isArray(KQ.officialExams) ? KQ.officialExams.slice().sort((a, b) => b.kai - a.kai) : [];
  const KAKOMON_N = KQ.questions.filter((q) => q.official).length;
  const KAKOMON_KAI = [...new Set(KQ.questions.filter((q) => q.official).map((q) => q.official.kai))].sort();
  function officialExam(kai) {
    return OFFICIAL.find((e) => String(e.kai) === String(kai)) || null;
  }

  // ---------- state ----------
  const DEFAULTS = {
    furigana: true,
    translation: 'tap', // always | tap | off
    expLang: 'both', // both | ja | vi
    fontSize: 'm',
    theme: 'auto',
    shuffle: false,
    confirmAnswer: false,
    examDate: '',
    dailyGoal: 20,
    passRate: 0.6,
    ttsRate: 0.9
  };
  function freshState() {
    return { v: 1, settings: Object.assign({}, DEFAULTS), progress: {}, bookmarks: {}, notes: {}, history: [], activity: {}, session: null, exam: null, sheet: null };
  }
  function loadState() {
    const f = freshState();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        const st = Object.assign(f, s);
        st.settings = Object.assign({}, DEFAULTS, s.settings || {});
        return sanitize(st);
      }
    } catch (e) {
      /* ignore broken storage */
    }
    return f;
  }
  function sanitize(st) {
    ['progress', 'bookmarks', 'notes', 'activity'].forEach((k) => {
      if (!st[k] || typeof st[k] !== 'object') st[k] = {};
    });
    if (!Array.isArray(st.history)) st.history = [];
    // drop sessions that reference questions no longer in the bank
    if (st.session && (!Array.isArray(st.session.qids) || !st.session.qids.every((id) => QMAP[id]))) st.session = null;
    if (st.exam && (!Array.isArray(st.exam.qids) || !st.exam.qids.every((id) => QMAP[id]))) st.exam = null;
    if (st.sheet && (!st.sheet.answers || !officialExam(st.sheet.kai))) st.sheet = null;
    return st;
  }
  let S = loadState();
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(S));
    } catch (e) {
      toast('Không lưu được dữ liệu (bộ nhớ trình duyệt bị chặn hoặc đầy).');
    }
  }
  function bumpActivity(n) {
    const k = C.dayKey(Date.now());
    S.activity[k] = (S.activity[k] || 0) + (n || 1);
  }

  // ---------- ui memory (not persisted) ----------
  const ui = {
    viOpen: false,
    gridOpen: false,
    single: null,
    searchQuery: '',
    gloss: { q: '', subject: '', mode: 'list', idx: 0, flip: false, order: null },
    resultFilter: 'all'
  };

  // ---------- icons ----------
  const ICON_PATHS = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 12h6M9 16h4"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
    more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    flag: '<path d="M5 21V4h12l-2.5 4.5L17 13H5"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    chart: '<path d="M3 20h18M6 20v-7M11 20V5M16 20v-10"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    words: '<path d="M4 6h16M4 12h10M4 18h7"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.8"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[name] || '') + '</svg>';
  }

  // ---------- helpers ----------
  const ruby = (s) => C.rubyToHtml(s, S.settings.furigana);
  const pct = (x) => (x == null || isNaN(x) ? '—' : Math.round(x * 100) + '%');
  function subjChip(id) {
    const s = SUBJ[id];
    if (!s) return '';
    return `<span class="chip"><span class="dot" style="background:${s.color}"></span>${esc(s.name)}</span>`;
  }
  function levelChip(l) {
    return `<span class="chip">${['', 'Cơ bản', 'Chuẩn', 'Nâng cao'][l] || ''}</span>`;
  }
  function fmtDate(ts) {
    const d = new Date(ts);
    return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function confirmModal(message, okLabel, danger) {
    return new Promise((resolve) => {
      const back = document.createElement('div');
      back.className = 'modal-back';
      back.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><p>${message}</p><div class="row"><button class="btn" data-m="0">Hủy</button><button class="btn ${danger ? 'danger' : 'primary'}" data-m="1">${esc(okLabel || 'OK')}</button></div></div>`;
      document.body.appendChild(back);
      const okBtn = back.querySelector('[data-m="1"]');
      okBtn.focus();
      function done(v) {
        back.remove();
        document.removeEventListener('keydown', onKey, true);
        resolve(v);
      }
      function onKey(e) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          done(false);
        }
      }
      document.addEventListener('keydown', onKey, true);
      back.addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]');
        if (b) done(b.dataset.m === '1');
        else if (e.target === back) done(false);
      });
    });
  }
  function applyAppearance() {
    const root = document.documentElement;
    if (S.settings.theme === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', S.settings.theme);
    if (S.settings.fontSize === 'm') root.removeAttribute('data-size');
    else root.setAttribute('data-size', S.settings.fontSize);
  }

  // ---------- speech ----------
  function speak(text, lang) {
    if (!('speechSynthesis' in window)) {
      toast('Trình duyệt không hỗ trợ đọc văn bản.');
      return;
    }
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'ja-JP';
    u.rate = Number(S.settings.ttsRate) || 0.9;
    const v = synth.getVoices().find((x) => x.lang && x.lang.replace('_', '-').startsWith(u.lang.slice(0, 2)));
    if (v) u.voice = v;
    synth.speak(u);
  }
  function questionSpeech(q, order) {
    const c = q.caseId && KQ.cases[q.caseId];
    let t = (c ? C.stripRuby(c.text) + '。' : '') + C.stripRuby(q.q);
    order.forEach((i, pos) => (t += `。${pos + 1}、${C.stripRuby(q.options[i])}`));
    return t;
  }

  // ---------- routing ----------
  const NAV = [
    { r: 'home', label: 'Trang chủ', icon: 'home', tab: true, top: true },
    { r: 'practice', label: 'Luyện tập', icon: 'book', tab: true, top: true },
    { r: 'mock', label: 'Thi thử', icon: 'exam', tab: true, top: true },
    { r: 'official', label: 'Đề chính thức', icon: 'flag', top: true },
    { r: 'review', label: 'Ôn tập', icon: 'repeat', tab: true, top: true },
    { r: 'glossary', label: 'Từ vựng', icon: 'words', top: true },
    { r: 'stats', label: 'Thống kê', icon: 'chart', top: true },
    { r: 'search', label: 'Tìm kiếm', icon: 'search', top: true },
    { r: 'settings', label: 'Cài đặt', icon: 'gear', top: true },
    { r: 'more', label: 'Khác', icon: 'more', tab: true }
  ];
  const NAV_ALIAS = { quiz: 'practice', exam: 'mock', result: 'mock', sheet: 'official', oresult: 'official', bookmarks: 'more', q: 'more', about: 'more' };
  function renderNav(active) {
    const a = NAV_ALIAS[active] || active;
    const mobileActive = ['glossary', 'stats', 'search', 'settings'].includes(a) ? 'more' : a === 'official' ? 'mock' : a;
    document.getElementById('topnav').innerHTML = NAV.filter((n) => n.top)
      .map((n) => `<a href="#/${n.r === 'home' ? '' : n.r}" class="${n.r === a ? 'active' : ''}">${esc(n.label)}</a>`)
      .join('');
    document.getElementById('tabbar').innerHTML = NAV.filter((n) => n.tab)
      .map((n) => `<a href="#/${n.r === 'home' ? '' : n.r}" class="${n.r === mobileActive ? 'active' : ''}">${icon(n.icon)}<span>${esc(n.label)}</span></a>`)
      .join('');
  }
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const qi = h.indexOf('?');
    const path = qi >= 0 ? h.slice(0, qi) : h;
    const parts = path.split('/').filter(Boolean);
    return { name: parts[0] || 'home', arg: parts[1] ? decodeURIComponent(parts[1]) : '', params: new URLSearchParams(qi >= 0 ? h.slice(qi + 1) : '') };
  }
  function go(hash) {
    if (location.hash === hash || (hash === '#/' && !location.hash)) render(true);
    else location.hash = hash;
  }
  let lastRouteKey = '';
  let afterRender = [];
  function render(scrollTop) {
    stopTimer();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const r = parseHash();
    const key = location.hash;
    const routeChanged = key !== lastRouteKey;
    lastRouteKey = key;
    const view = VIEWS[r.name] || VIEWS.home;
    const y = window.scrollY;
    afterRender = [];
    let html;
    try {
      html = view(r);
    } catch (e) {
      console.error(e);
      html = `<div class="card"><h2>Đã xảy ra lỗi</h2><p class="muted">${esc(e.message)}</p><a class="btn" href="#/">Về trang chủ</a></div>`;
    }
    $app.innerHTML = html;
    renderNav(r.name);
    afterRender.forEach((fn) => fn());
    if (routeChanged || scrollTop === true) window.scrollTo(0, 0);
    else window.scrollTo(0, y);
  }
  function rerender() {
    render(false);
  }

  // ---------- question rendering ----------
  /**
   * o = { order, chosen, pending, reveal, struck, mode: 'practice'|'exam'|'review' }
   */
  function renderQuestion(q, o) {
    const st = S.settings;
    const showVi = st.translation === 'always' || (st.translation === 'tap' && (ui.viOpen || (o.reveal && o.mode !== 'exam')));
    const expLang = st.expLang;
    const exp = o.reveal ? expOf(q) : null;
    const struck = o.struck || [];
    let h = '';
    if (q.official) {
      const ex = officialExam(q.official.kai);
      const pdf = ex && ex.urls && ex.urls.subjectPdfs && ex.urls.subjectPdfs[q.subject];
      h += `<div class="row small" style="margin-bottom:8px"><span class="badge warn">過去問 第${esc(q.official.kai)}回 問${esc(q.official.no)}</span>${pdf ? `<a href="${esc(pdf)}" target="_blank" rel="noopener">Xem PDF gốc ↗</a>` : ''}</div>`;
      if (q.figure && !q.figureImg) h += `<div class="notice">Câu này có hình/bảng${q.figureNote ? ` (${esc(q.figureNote)})` : ''} — hãy xem hình trong <a href="${esc(pdf || (ex && ex.urls && ex.urls.index) || '#')}" target="_blank" rel="noopener">PDF đề chính thức ↗</a>.</div>`;
      if (q.outdated) h += `<div class="notice">⚠ ${esc(q.outdated)}</div>`;
    }
    const c = q.caseId && KQ.cases[q.caseId];
    if (c) {
      h += `<div class="case-box"><div class="case-title">事例 · Tình huống${c.title ? ' — ' + esc(C.stripRuby(c.title)) : ''}</div>${c.intro ? `<div class="small muted" style="margin-bottom:4px">${ruby(c.intro)}</div>` : ''}<div>${ruby(c.text)}</div>${
        showVi ? `<div class="vi-text">${esc(c.text_vi)}</div>` : ''
      }</div>`;
    }
    h += `<div class="qtext">${ruby(q.q)}</div>`;
    if (q.figureImg) h += `<figure class="qfig"><img src="${esc(q.figureImg)}" alt="${esc(q.figureNote || 'Hình trong đề')}" loading="lazy"><figcaption>Hình trong đề chính thức (trích từ PDF của 試験センター)</figcaption></figure>`;
    if (q.qnote) h += `<div class="qnote small">${ruby(q.qnote)}${showVi && q.qnote_vi ? `<div class="muted" lang="vi">${esc(q.qnote_vi)}</div>` : ''}</div>`;
    if (showVi) h += `<div class="vi-text" lang="vi">${esc(q.q_vi)}</div>`;
    else if (st.translation === 'tap') h += `<button class="btn small vi-toggle" data-action="toggle-vi">Xem bản dịch tiếng Việt</button>`;

    h += '<ol class="options">';
    o.order.forEach((i, pos) => {
      const cls = ['opt'];
      if (struck.includes(i) && !o.reveal) cls.push('struck');
      if (o.reveal) {
        cls.push('done');
        if (C.isCorrect(q, i)) cls.push('correct');
        else if (o.chosen === i) cls.push('wrong');
      } else if (o.chosen === i || o.pending === i) cls.push('selected');
      let why = '';
      if (exp) {
        const ja = exp.ja.perOption[i];
        const vi = exp.vi.perOption[i];
        const parts = [];
        if (expLang !== 'vi' && ja) parts.push(`<span>${ruby(ja)}</span>`);
        if (expLang !== 'ja' && vi) parts.push(`<span class="vi" lang="vi">${esc(vi)}</span>`);
        if (parts.length) why = `<span class="why">${parts.join('')}</span>`;
      }
      const label = `${pos + 1}. ${C.stripRuby(q.options[i])}`;
      h += `<li class="${cls.join(' ')}"><button class="opt-main" data-action="choose" data-i="${i}" ${o.reveal ? 'disabled' : ''} aria-label="${esc(label)}"><span class="num">${pos + 1}</span><span class="body">${ruby(q.options[i])}${
        showVi ? `<span class="ovi" lang="vi">${esc(q.options_vi[i])}</span>` : ''
      }${why}</span></button>${
        o.reveal ? '' : `<button class="strike" data-action="strike" data-i="${i}" title="Gạch bỏ lựa chọn (消去法)" aria-label="Gạch bỏ lựa chọn ${pos + 1}">${struck.includes(i) ? '↺' : '✕'}</button>`
      }</li>`;
    });
    h += '</ol>';

    if (o.reveal) {
      const ansPos = [q.answer]
        .concat(q.acceptAlso || [])
        .map((i) => o.order.indexOf(i) + 1)
        .sort()
        .join(' / ');
      if (o.mode !== 'review') {
        const ok = C.isCorrect(q, o.chosen);
        h += ok
          ? `<div class="feedback good" role="status">✓ Chính xác! 正解</div>`
          : `<div class="feedback bad" role="status">✗ ${o.chosen == null ? 'Chưa trả lời' : 'Chưa đúng'} — Đáp án đúng là ${ansPos}</div>`;
      }
      h += `<div class="explain"><h3>解説 · Giải thích</h3><p><b>Đáp án đúng: ${ansPos}</b></p>`;
      if (expLang !== 'vi' && exp.ja.general) h += `<div>${ruby(exp.ja.general)}</div>`;
      if (expLang !== 'ja' && exp.vi.general) h += `<div class="vi" lang="vi">${esc(exp.vi.general)}</div>`;
      h += `<p class="small muted" style="margin-top:8px">Lời giải cho từng lựa chọn hiển thị ngay dưới mỗi đáp án.${
        q.official ? ' Đề và đáp án: 社会福祉振興・試験センター. Lời giải, bản dịch và furigana do app tự biên soạn, không liên quan đến 試験センター.' : ''
      }</p></div>`;
      if (q.vocab && q.vocab.length) {
        h += `<div class="explain"><h3>用語 · Từ vựng</h3><table class="vocab"><tbody>${q.vocab
          .map(
            (v) =>
              `<tr><td><ruby>${esc(v.w)}<rt>${esc(v.r)}</rt></ruby></td><td class="muted">${esc(v.r)}</td><td lang="vi">${esc(v.vi)}</td><td style="width:40px"><button class="icon-btn" style="width:32px;height:32px" data-action="speak-text" data-text="${esc(v.w)}" aria-label="Đọc ${esc(v.w)}">${icon('speaker')}</button></td></tr>`
          )
          .join('')}</tbody></table></div>`;
      }
      h += `<div class="row small" style="margin-bottom:8px">${(q.tags || []).map((t) => `<span class="chip">#${esc(t)}</span>`).join('')}</div>`;
      h += `<details class="note-area"${S.notes[q.id] ? ' open' : ''}><summary class="small">Ghi chú của tôi (メモ)</summary><textarea data-note="${esc(q.id)}" placeholder="Viết ghi chú để ôn lại…">${esc(S.notes[q.id] || '')}</textarea></details>`;
    }
    return h;
  }

  function questionHeadTools(q, opts) {
    const bm = !!S.bookmarks[q.id];
    let h = '';
    h += `<button class="icon-btn" data-action="speak-q" title="Đọc câu hỏi (S)" aria-label="Đọc câu hỏi">${icon('speaker')}</button>`;
    h += `<button class="icon-btn${S.settings.furigana ? ' on' : ''}" data-action="toggle-furigana" title="Furigana (R)" aria-label="Bật/tắt furigana" style="font-weight:700;font-size:.8rem">ふり</button>`;
    if (S.settings.translation !== 'off')
      h += `<button class="icon-btn${ui.viOpen || S.settings.translation === 'always' ? ' on' : ''}" data-action="toggle-vi" title="Bản dịch (T)" aria-label="Bật/tắt bản dịch" style="font-weight:700;font-size:.8rem">VI</button>`;
    if (opts && opts.flag) h += `<button class="icon-btn${opts.flagged ? ' on' : ''}" data-action="flag" title="Đánh dấu xem lại (F)" aria-label="Đánh dấu xem lại">${icon('flag')}</button>`;
    h += `<button class="icon-btn${bm ? ' on' : ''}" data-action="bookmark" data-id="${esc(q.id)}" title="Lưu câu hỏi (B)" aria-label="Lưu câu hỏi">${icon('star')}</button>`;
    return h;
  }

  // ---------- sessions ----------
  function startSession(title, qs, mode) {
    if (!qs.length) {
      toast('Không có câu hỏi phù hợp với điều kiện đã chọn.');
      return;
    }
    const orders = {};
    qs.forEach((q) => (orders[q.id] = C.optionOrder(5, S.settings.shuffle)));
    S.session = { id: 's' + Date.now(), mode: mode || 'practice', title, qids: qs.map((q) => q.id), idx: 0, answers: {}, orders, struck: {}, started: Date.now(), finished: false };
    ui.viOpen = false;
    save();
    go('#/quiz');
  }
  function finishSession() {
    const s = S.session;
    if (!s) return;
    s.finished = true;
    const answered = Object.keys(s.answers);
    if (answered.length) {
      const correct = answered.filter((id) => s.answers[id].correct).length;
      S.history.push({ id: s.id, type: s.mode, title: s.title, date: Date.now(), total: answered.length, correct, subjects: [...new Set(answered.map((id) => QMAP[id] && QMAP[id].subject))] });
      trimHistory();
    }
    save();
    rerender();
  }
  function trimHistory() {
    if (S.history.length > 300) S.history = S.history.slice(-300);
  }
  function answerCurrent(i) {
    const s = S.session;
    const q = QMAP[s.qids[s.idx]];
    if (!q || s.answers[q.id]) return;
    if (S.settings.confirmAnswer && s.pending !== i) {
      s.pending = i;
      rerender();
      return;
    }
    const correct = C.isCorrect(q, i);
    s.answers[q.id] = { choice: i, correct };
    delete s.pending;
    C.recordAnswer(S.progress, q.id, correct, Date.now());
    bumpActivity(1);
    save();
    rerender();
    const fb = document.querySelector('.feedback');
    if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function weakestSubjects() {
    const st = C.subjectStats(KQ.questions, S.progress, KQ.subjects);
    return Object.values(st)
      .filter((x) => x.attempts >= 5 && x.total > 0)
      .sort((a, b) => a.accuracy - b.accuracy);
  }

  // ---------- exam ----------
  let timerId = null;
  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }
  function examRemaining() {
    const e = S.exam;
    if (!e || !e.duration) return null;
    return e.started + e.duration - Date.now();
  }
  function startExam(scale, timed, includeKakomon) {
    const pool = includeKakomon === false ? KQ.questions.filter((q) => !q.official) : KQ.questions;
    const qs = C.buildMockExam(pool, KQ.subjects, { scale, seed: Date.now() });
    beginExam(qs, { scale, duration: timed ? Math.round((EXAM_MINUTES * 60000 * qs.length) / 125) : 0 });
  }
  function startOfficialInApp(kai, timed) {
    const ex = officialExam(kai);
    const qs = KQ.questions.filter((q) => q.official && String(q.official.kai) === String(kai)).sort((a, b) => a.official.no - b.official.no);
    const fmt = KQ.officialExamFormat || {};
    const minutes = (Number(fmt.minutesAm) || 105) + (Number(fmt.minutesPm) || 115);
    beginExam(qs, {
      scale: 1,
      kai,
      title: `Đề chính thức kỳ ${kai} (trong app)`,
      passPoints: ex && ex.passMark ? ex.passMark.points : null,
      duration: timed ? Math.round((minutes * 60000 * qs.length) / 125) : 0
    });
  }
  function beginExam(qs, opt) {
    if (!qs.length) {
      toast('Ngân hàng câu hỏi trống.');
      return;
    }
    const orders = {};
    qs.forEach((q) => (orders[q.id] = C.optionOrder(5, S.settings.shuffle)));
    S.exam = {
      id: 'm' + Date.now(),
      scale: opt.scale,
      kai: opt.kai || null,
      title: opt.title || null,
      passPoints: opt.passPoints != null ? opt.passPoints : null,
      qids: qs.map((q) => q.id),
      idx: 0,
      answers: {},
      flags: {},
      struck: {},
      orders,
      started: Date.now(),
      duration: opt.duration || 0
    };
    ui.viOpen = false;
    ui.gridOpen = false;
    save();
    go('#/exam');
  }
  function submitExam(auto) {
    const e = S.exam;
    if (!e) return;
    const qs = e.qids.map((id) => QMAP[id]).filter(Boolean);
    const g = C.gradeExam(qs, e.answers, KQ.subjects, KQ.groups, S.settings.passRate, e.passPoints);
    const now = Date.now();
    qs.forEach((q) => C.recordAnswer(S.progress, q.id, C.isCorrect(q, e.answers[q.id]), now));
    bumpActivity(Object.keys(e.answers).length);
    S.history.push({
      id: e.id,
      type: 'mock',
      title: e.title || (e.scale === 1 ? 'Thi thử đầy đủ (125 câu)' : `Thi thử rút gọn (${qs.length} câu)`),
      kai: e.kai || null,
      passPoints: e.passPoints,
      date: now,
      scale: e.scale,
      total: g.total,
      correct: g.correct,
      passLine: g.passLine,
      passed: g.passed,
      qids: e.qids,
      answers: e.answers,
      flags: e.flags,
      orders: e.orders,
      timeUsed: now - e.started,
      duration: e.duration
    });
    trimHistory();
    S.exam = null;
    save();
    ui.resultFilter = 'all';
    if (auto) toast('Hết giờ! Bài thi đã được nộp tự động.');
    go('#/result/' + encodeURIComponent(e.id));
  }

  // =====================================================================
  // VIEWS
  // =====================================================================
  const VIEWS = {};

  // ----- home -----
  VIEWS.home = function () {
    const now = Date.now();
    const st = C.subjectStats(KQ.questions, S.progress, KQ.subjects);
    const all = Object.values(st);
    const total = KQ.questions.length;
    const seen = all.reduce((a, x) => a + x.seen, 0);
    const attempts = all.reduce((a, x) => a + x.attempts, 0);
    const correct = all.reduce((a, x) => a + x.correct, 0);
    const today = S.activity[C.dayKey(now)] || 0;
    const goal = Number(S.settings.dailyGoal) || 20;
    const streak = C.streak(S.activity, now);
    const days = C.daysUntil(S.settings.examDate, now);
    const due = C.dueQuestions(KQ.questions, S.progress, now).length;
    const weak = weakestSubjects()[0];
    let h = '';

    h += `<h1>Chào bạn! <span class="muted small">介護福祉士国家試験の合格を目指そう</span></h1>`;
    h += '<div class="grid tiles" style="margin-bottom:14px">';
    h += `<div class="tile"><div class="label">Đến ngày thi</div>${
      days == null
        ? `<div class="value" style="font-size:1rem;margin-top:6px"><a href="#/settings">Đặt ngày thi →</a></div>`
        : `<div class="value">${days >= 0 ? days : 0}<small> ngày</small></div><div class="sub">${esc(S.settings.examDate)}</div>`
    }</div>`;
    h += `<div class="tile"><div class="label">Hôm nay</div><div class="value">${today}<small> / ${goal} câu</small></div><div class="bar${today >= goal ? ' good' : ''}" style="margin-top:6px"><span style="width:${Math.min(100, (today / goal) * 100)}%"></span></div></div>`;
    h += `<div class="tile"><div class="label">Chuỗi ngày học</div><div class="value">${streak}<small> ngày</small></div><div class="sub">${streak ? 'Giữ vững phong độ nhé!' : 'Bắt đầu chuỗi hôm nay'}</div></div>`;
    h += `<div class="tile"><div class="label">Đã làm / Ngân hàng</div><div class="value">${seen}<small> / ${total}</small></div><div class="sub">Tỷ lệ đúng: ${attempts ? pct(correct / attempts) : '—'}</div></div>`;
    h += '</div>';

    h += '<div class="actions">';
    if (S.exam) {
      const rem = examRemaining();
      h += `<a class="action hl" href="#/exam"><span class="ico">${icon('play')}</span><span><b>Tiếp tục thi thử</b><span class="d">Câu ${S.exam.idx + 1}/${S.exam.qids.length}${rem != null ? ' · còn ' + C.formatDuration(rem) : ''}</span></span></a>`;
    }
    if (S.sheet) {
      const rem = sheetRemaining();
      h += `<a class="action hl" href="#/sheet"><span class="ico">${icon('play')}</span><span><b>Tiếp tục đề chính thức</b><span class="d">Lần thứ ${esc(S.sheet.kai)} · ${Object.keys(S.sheet.answers).length}/125 câu${rem != null ? ' · còn ' + C.formatDuration(rem) : ''}</span></span></a>`;
    }
    if (S.session && !S.session.finished) {
      h += `<a class="action${S.exam ? '' : ' hl'}" href="#/quiz"><span class="ico">${icon('play')}</span><span><b>Tiếp tục luyện tập</b><span class="d">${esc(S.session.title)} · câu ${S.session.idx + 1}/${S.session.qids.length}</span></span></a>`;
    }
    h += `<button class="action" data-action="quick"><span class="ico">${icon('bolt')}</span><span><b>Luyện nhanh 10 câu</b><span class="d">Ưu tiên câu chưa làm & câu yếu</span></span></button>`;
    h += `<button class="action" data-action="start-review"><span class="ico">${icon('repeat')}</span><span><b>Ôn tập câu sai</b><span class="d">${due ? due + ' câu đến hạn ôn' : 'Chưa có câu cần ôn'}</span></span></button>`;
    h += `<a class="action" href="#/mock"><span class="ico">${icon('exam')}</span><span><b>Thi thử 模擬試験</b><span class="d">125 câu · ${EXAM_MINUTES} phút · chấm như thi thật</span></span></a>`;
    if (OFFICIAL.length)
      h += `<a class="action" href="#/official"><span class="ico">${icon('flag')}</span><span><b>Đề thi chính thức 過去問</b><span class="d">${OFFICIAL.length} kỳ gần nhất · phiếu trả lời + chấm điểm</span></span></a>`;
    if (weak)
      h += `<button class="action" data-action="practice-subject" data-s="${weak.id}"><span class="ico">${icon('target')}</span><span><b>Khắc phục môn yếu</b><span class="d">${esc(SUBJ[weak.id].name)} · đúng ${pct(weak.accuracy)}</span></span></button>`;
    h += '</div>';

    h += `<div class="section-title"><h2>Luyện theo môn <span class="muted small">分野別</span></h2><a class="small" href="#/practice">Tùy chỉnh →</a></div>`;
    h += '<div class="grid subjects">';
    KQ.subjects.forEach((s) => {
      const x = st[s.id];
      h += `<a class="card subject-card" href="#/practice?s=${s.id}" style="margin:0"><div class="row between" style="flex-wrap:nowrap"><div><div class="title"><span class="dot" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${s.color};margin-right:6px"></span>${esc(s.name)}</div><div class="vi">${esc(s.vi)}</div></div><span class="chip" title="Số câu trong đề thi thật">${s.count}問</span></div>
        <div class="meta"><span>Đã làm ${x.seen}/${x.total}</span><span>Đúng ${pct(x.accuracy)}</span></div>
        <div class="bar"><span style="width:${x.coverage * 100}%"></span></div></a>`;
    });
    h += '</div>';
    if (!total) h += `<div class="notice">Chưa có dữ liệu câu hỏi. Hãy chạy <code>node tools/build.mjs</code>.</div>`;
    return h;
  };

  // ----- practice setup -----
  VIEWS.practice = function (r) {
    const pre = r.params.get('s');
    const counts = {};
    KQ.questions.forEach((q) => (counts[q.subject] = (counts[q.subject] || 0) + 1));
    let h = `<h1>Luyện tập theo môn <span class="muted small">分野別練習</span></h1>`;
    h += `<form class="card" id="practice-form" onsubmit="return false">`;
    h += `<fieldset><legend>Môn học</legend><div class="row" style="margin-bottom:8px"><button type="button" class="btn small" data-action="check-all" data-v="1">Chọn tất cả</button><button type="button" class="btn small" data-action="check-all" data-v="0">Bỏ chọn</button></div><div class="check-list">`;
    KQ.subjects.forEach((s) => {
      const checked = pre ? pre === s.id : true;
      h += `<label class="check-item"><input type="checkbox" name="subj" value="${s.id}" ${checked ? 'checked' : ''}><span><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${s.color};margin-right:6px"></span>${esc(s.name)}<br><span class="small muted">${esc(s.vi)}</span></span><span class="cnt">${counts[s.id] || 0} câu</span></label>`;
    });
    h += `</div></fieldset>`;
    const radio = (name, items, def) =>
      `<div class="choices">${items.map(([v, l]) => `<label class="choice"><input type="radio" name="${name}" value="${v}" ${String(v) === String(def) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
    h += `<fieldset><legend>Loại câu hỏi</legend>${radio(
      'filter',
      [
        ['all', 'Tất cả'],
        ['new', 'Chưa làm'],
        ['weak', 'Chưa vững'],
        ['wrong', 'Đang sai'],
        ['bookmark', 'Đã lưu ★']
      ],
      'all'
    )}</fieldset>`;
    if (KAKOMON_N)
      h += `<fieldset><legend>Nguồn câu hỏi</legend>${radio(
        'source',
        [['all', 'Tất cả'], ['original', 'Tự soạn'], ['kakomon', `Đề cũ 過去問 (${KAKOMON_N})`]].concat(KAKOMON_KAI.map((k) => [`k${k}`, `Chỉ kỳ ${k}`])),
        r.params.get('src') || 'all'
      )}</fieldset>`;
    h += `<fieldset><legend>Số câu</legend>${radio(
      'count',
      [
        [5, '5'],
        [10, '10'],
        [20, '20'],
        [30, '30'],
        [0, 'Tất cả']
      ],
      10
    )}</fieldset>`;
    h += `<fieldset><legend>Thứ tự</legend>${radio(
      'order',
      [
        ['random', 'Ngẫu nhiên'],
        ['seq', 'Theo thứ tự']
      ],
      'random'
    )}</fieldset>`;
    h += `<p class="muted" id="practice-avail"></p><button class="btn primary block" data-action="start-practice">${icon('play')} Bắt đầu luyện tập</button></form>`;
    h += `<div class="info">Mẹo: Ở chế độ luyện tập, đáp án và lời giải hiện ngay sau khi chọn. Nhấn <b>✕</b> bên phải lựa chọn để gạch bỏ (phương pháp loại trừ 消去法).</div>`;
    afterRender.push(updatePracticeAvail);
    return h;
  };
  function readPracticeForm() {
    const f = document.getElementById('practice-form');
    if (!f) return null;
    const subjects = [...f.querySelectorAll('input[name=subj]:checked')].map((x) => x.value);
    const val = (n) => (f.querySelector(`input[name=${n}]:checked`) || {}).value;
    const src = val('source') || 'all';
    const kai = /^k\d+$/.test(src) ? src.slice(1) : null;
    return { subjects, filter: val('filter'), count: Number(val('count')), order: val('order'), source: kai ? 'kakomon' : src, kai };
  }
  function updatePracticeAvail() {
    const o = readPracticeForm();
    const el = document.getElementById('practice-avail');
    if (!o || !el) return;
    const n = o.subjects.length ? C.buildPractice(KQ.questions, Object.assign({}, o, { count: 0 }), S.progress, S.bookmarks).length : 0;
    el.textContent = `Có ${n} câu phù hợp` + (o.count && n > o.count ? ` — sẽ chọn ${o.count} câu.` : '.');
  }

  // ----- quiz -----
  VIEWS.quiz = function () {
    const s = S.session;
    if (!s) return `<div class="card empty"><p>Chưa có phiên luyện tập nào.</p><a class="btn primary" href="#/practice">Bắt đầu luyện tập</a></div>`;
    if (s.finished) return renderSessionSummary(s);
    const q = QMAP[s.qids[s.idx]];
    const ans = s.answers[q.id];
    const n = s.qids.length;
    let h = `<div class="quiz-head"><span class="progress-text">${s.idx + 1}<span class="muted"> / ${n}</span></span>${subjChip(q.subject)}${levelChip(q.level)}<span class="spacer"></span>${questionHeadTools(q)}<button class="btn small ghost" data-action="end-session">Kết thúc</button></div>`;
    h += `<div class="progress"><span style="width:${(Object.keys(s.answers).length / n) * 100}%"></span></div>`;
    h += `<div class="card">${renderQuestion(q, { order: s.orders[q.id], chosen: ans && ans.choice, pending: s.pending, reveal: !!ans, struck: s.struck[q.id], mode: 'practice' })}</div>`;
    const last = s.idx === n - 1;
    h += `<div class="quiz-nav"><button class="btn" data-action="prev" ${s.idx === 0 ? 'disabled' : ''}>← Trước</button>`;
    if (!ans && s.pending != null) h += `<button class="btn primary" data-action="confirm">Trả lời</button>`;
    else h += `<button class="btn ${ans ? 'primary' : ''}" data-action="next">${last ? (ans ? 'Xem kết quả' : 'Kết thúc') : ans ? 'Câu tiếp →' : 'Bỏ qua →'}</button>`;
    h += `</div><p class="kbd-hint"><kbd>1</kbd>–<kbd>5</kbd> chọn · <kbd>Enter</kbd> tiếp · <kbd>←</kbd> trước · <kbd>T</kbd> dịch · <kbd>R</kbd> furigana · <kbd>B</kbd> lưu · <kbd>S</kbd> đọc</p>`;
    return h;
  };
  function renderSessionSummary(s) {
    const ids = s.qids;
    const answered = ids.filter((id) => s.answers[id]);
    const correct = answered.filter((id) => s.answers[id].correct);
    const wrong = ids.filter((id) => s.answers[id] && !s.answers[id].correct);
    const rate = answered.length ? correct.length / answered.length : 0;
    let h = `<div class="card score-hero"><div class="muted">${esc(s.title)}</div><div class="big">${correct.length}<small> / ${answered.length}</small></div><div>Tỷ lệ đúng <b>${pct(rate)}</b>${
      answered.length < ids.length ? ` · bỏ qua ${ids.length - answered.length} câu` : ''
    }</div><div class="row" style="justify-content:center;margin-top:14px">`;
    if (wrong.length) h += `<button class="btn primary" data-action="retry-wrong">Làm lại ${wrong.length} câu sai</button>`;
    h += `<a class="btn" href="#/practice">Luyện tiếp</a><a class="btn" href="#/">Trang chủ</a></div></div>`;
    h += `<h2>Chi tiết</h2>`;
    h += ids.map((id, i) => reviewItem(QMAP[id], i, s.answers[id] ? s.answers[id].choice : undefined, s.orders[id], 'practice')).join('');
    return h;
  }
  function reviewItem(q, i, chosen, order, mode, flagged) {
    if (!q) return '';
    const answered = chosen !== undefined && chosen !== null;
    const ok = answered && C.isCorrect(q, chosen);
    return `<details class="qreview"><summary><span class="mark ${ok ? 'ok' : 'ng'}">${ok ? '○' : answered ? '×' : '−'}</span><span class="s"><span class="small muted">${i + 1}. ${esc(SUBJ[q.subject].name)}${flagged ? ' · ⚑' : ''}</span><br>${esc(C.stripRuby(q.q))}</span></summary><div class="inner">${renderQuestion(q, {
      order: order || [0, 1, 2, 3, 4],
      chosen: answered ? chosen : null,
      reveal: true,
      mode: mode || 'practice'
    })}</div></details>`;
  }

  // ----- single question (from search / glossary / bookmarks) -----
  VIEWS.q = function (r) {
    const q = QMAP[r.arg];
    if (!q) return `<div class="card empty"><p>Không tìm thấy câu hỏi.</p><a class="btn" href="#/">Trang chủ</a></div>`;
    if (!ui.single || ui.single.qid !== q.id) ui.single = { qid: q.id, choice: null, struck: [], order: C.optionOrder(5, S.settings.shuffle) };
    const sg = ui.single;
    let h = `<div class="quiz-head"><button class="btn small" data-action="back">← Quay lại</button>${subjChip(q.subject)}${levelChip(q.level)}<span class="spacer"></span>${questionHeadTools(q)}</div>`;
    h += `<div class="card">${renderQuestion(q, { order: sg.order, chosen: sg.choice, reveal: sg.choice != null, struck: sg.struck, mode: 'practice' })}</div>`;
    if (sg.choice != null) h += `<div class="row"><button class="btn" data-action="single-retry">Làm lại câu này</button></div>`;
    return h;
  };

  // ----- mock exam setup -----
  VIEWS.mock = function () {
    let h = `<h1>Thi thử <span class="muted small">模擬試験</span></h1>`;
    if (S.exam) {
      const rem = examRemaining();
      h += `<div class="card"><h2>Bài thi đang làm dở</h2><p>Đã trả lời ${Object.keys(S.exam.answers).length}/${S.exam.qids.length} câu${rem != null ? ' · còn ' + C.formatDuration(rem) : ''}.</p><div class="row"><a class="btn primary" href="#/exam">Tiếp tục</a><button class="btn danger" data-action="abandon-exam">Hủy bài thi</button></div></div>`;
    }
    const presets = [
      [1, 'Đầy đủ — 125 câu', `${EXAM_MINUTES} phút, đúng cơ cấu đề thi thật (13 môn)`],
      [0.5, 'Nửa đề — ~63 câu', `~${EXAM_MINUTES / 2} phút, giữ tỷ lệ các môn`],
      [0.2, 'Mini — ~25 câu', '~45 phút, phù hợp ôn nhanh mỗi ngày']
    ];
    h += `<form class="card" id="mock-form" onsubmit="return false"><fieldset><legend>Hình thức</legend><div class="stack">`;
    presets.forEach(([v, t, d], i) => {
      h += `<label class="check-item"><input type="radio" name="scale" value="${v}" ${i === 0 ? 'checked' : ''}><span><b>${t}</b><br><span class="small muted">${d}</span></span></label>`;
    });
    h += `</div></fieldset><label class="setting" style="border:none"><span><span class="t">Tính giờ</span><br><span class="d">Hết giờ sẽ tự động nộp bài</span></span><span class="switch"><input type="checkbox" name="timed" checked><span></span></span></label>`;
    if (KAKOMON_N)
      h += `<label class="setting" style="border:none"><span><span class="t">Trộn cả câu đề cũ (過去問)</span><br><span class="d">${KAKOMON_N} câu đề chính thức kỳ ${KAKOMON_KAI.join('・')} + ${KQ.questions.length - KAKOMON_N} câu tự soạn</span></span><span class="switch"><input type="checkbox" name="kakomon" checked><span></span></span></label>`;
    // bank sufficiency
    const plan = C.buildMockExam(KQ.questions, KQ.subjects, { scale: 1, seed: 1 }).plan || [];
    const short = plan.filter((p) => p.got < p.want);
    if (short.length) h += `<div class="notice">Ngân hàng câu hỏi chưa đủ cho đề đầy đủ ở: ${short.map((p) => `${esc(SUBJ[p.subject].name)} (${p.got}/${p.want})`).join(', ')}.</div>`;
    h += `<button class="btn primary block" data-action="start-exam">${icon('play')} Bắt đầu thi</button></form>`;
    if (OFFICIAL.length) h += `<div class="info">Muốn làm <b>đề thi thật</b> của các năm trước? → <a href="#/official">Đề thi chính thức (過去問)</a></div>`;
    h += `<div class="info"><b>Tiêu chí đỗ (mô phỏng):</b> đạt khoảng ${Math.round(S.settings.passRate * 100)}% tổng điểm <u>và</u> có điểm ở tất cả 11 nhóm môn (科目群). Trong kỳ thi thật, mức điểm đỗ được điều chỉnh theo độ khó từng năm. Bạn có thể đổi tỷ lệ trong Cài đặt.</div>`;
    const mocks = S.history.filter((x) => x.type === 'mock').slice().reverse();
    h += `<h2>Lịch sử thi thử</h2>`;
    if (!mocks.length) h += `<p class="muted">Chưa có kết quả nào.</p>`;
    else
      h += `<div class="card table-wrap"><table class="data"><thead><tr><th>Ngày</th><th>Đề</th><th class="num">Điểm</th><th>Kết quả</th></tr></thead><tbody>${mocks
        .map(
          (m) =>
            `<tr style="cursor:pointer" data-action="open-result" data-id="${esc(m.id)}"><td>${fmtDate(m.date)}</td><td>${m.total} câu</td><td class="num">${m.correct}/${m.total} (${pct(m.correct / m.total)})</td><td>${
              m.passed ? '<span class="badge good">Đỗ</span>' : '<span class="badge bad">Trượt</span>'
            }</td></tr>`
        )
        .join('')}</tbody></table></div>`;
    return h;
  };

  // ----- exam running -----
  VIEWS.exam = function () {
    const e = S.exam;
    if (!e) return `<div class="card empty"><p>Không có bài thi đang làm.</p><a class="btn primary" href="#/mock">Đến trang thi thử</a></div>`;
    const q = QMAP[e.qids[e.idx]];
    const n = e.qids.length;
    const answeredN = Object.keys(e.answers).length;
    const rem = examRemaining();
    let h = `<div class="quiz-head"><span class="progress-text">${e.idx + 1}<span class="muted"> / ${n}</span></span>${subjChip(q.subject)}<span class="spacer"></span>${
      rem != null ? `<span class="timer${rem < 10 * 60000 ? ' low' : ''}" id="timer" aria-label="Thời gian còn lại">${C.formatDuration(rem)}</span>` : ''
    }${questionHeadTools(q, { flag: true, flagged: !!e.flags[q.id] })}<button class="icon-btn" data-action="toggle-grid" title="Danh sách câu" aria-label="Danh sách câu">${icon('grid')}</button></div>`;
    h += `<div class="progress"><span style="width:${(answeredN / n) * 100}%"></span></div>`;
    if (ui.gridOpen) h += `<div class="card">${examGrid(e)}</div>`;
    h += `<div class="card">${renderQuestion(q, { order: e.orders[q.id], chosen: e.answers[q.id], reveal: false, struck: e.struck[q.id], mode: 'exam' })}</div>`;
    h += `<div class="quiz-nav"><button class="btn" data-action="prev" ${e.idx === 0 ? 'disabled' : ''}>← Trước</button>${
      e.idx < n - 1 ? `<button class="btn primary" data-action="next">Tiếp →</button>` : `<button class="btn primary" data-action="submit-exam">Nộp bài</button>`
    }</div>`;
    h += `<div class="row between" style="margin-top:14px"><span class="muted small">Đã trả lời ${answeredN}/${n}</span><button class="btn small" data-action="submit-exam">Nộp bài</button></div>`;
    h += `<p class="kbd-hint"><kbd>1</kbd>–<kbd>5</kbd> chọn · <kbd>←</kbd>/<kbd>→</kbd> chuyển câu · <kbd>F</kbd> cờ xem lại · <kbd>T</kbd> dịch · <kbd>R</kbd> furigana</p>`;
    if (rem != null)
      afterRender.push(() => {
        timerId = setInterval(() => {
          const left = examRemaining();
          const el = document.getElementById('timer');
          if (left <= 0) {
            stopTimer();
            submitExam(true);
            return;
          }
          if (el) {
            el.textContent = C.formatDuration(left);
            el.classList.toggle('low', left < 10 * 60000);
          }
        }, 1000);
      });
    return h;
  };
  function examGrid(e) {
    let h = '<div class="navgrid">';
    e.qids.forEach((id, i) => {
      const cls = [];
      if (e.answers[id] !== undefined) cls.push('ans');
      if (e.flags[id]) cls.push('flag');
      if (i === e.idx) cls.push('cur');
      h += `<button class="${cls.join(' ')}" data-action="jump" data-i="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`;
    });
    h += `</div><div class="legend-row"><span><i style="background:var(--accent-soft);border-color:var(--accent)"></i>Đã trả lời</span><span><i></i>Chưa trả lời</span><span><i style="background:var(--warn);border-color:var(--warn);border-radius:50%"></i>Cờ xem lại</span></div>`;
    return h;
  }

  // ----- result -----
  VIEWS.result = function (r) {
    const m = S.history.find((x) => x.id === r.arg);
    if (!m) return `<div class="card empty"><p>Không tìm thấy kết quả.</p><a class="btn" href="#/mock">Trang thi thử</a></div>`;
    const qs = m.qids.map((id) => QMAP[id]).filter(Boolean);
    const g = C.gradeExam(qs, m.answers, KQ.subjects, KQ.groups, S.settings.passRate, m.passPoints);
    let h = `<div class="card score-hero"><div class="muted">${esc(m.title || 'Thi thử')} · ${fmtDate(m.date)}</div><div class="big">${g.correct}<small> / ${g.total}</small></div><div style="margin:6px 0">${
      g.passed ? '<span class="badge good" style="font-size:1rem">ĐỖ 合格</span>' : '<span class="badge bad" style="font-size:1rem">CHƯA ĐỖ 不合格</span>'
    }</div><div class="muted small">${m.passPoints != null ? `Điểm chuẩn chính thức kỳ ${esc(m.kai)}: ${g.passLine} điểm` : `Điểm chuẩn mô phỏng: ${g.passLine} câu (${Math.round(S.settings.passRate * 100)}%)`} · Tỷ lệ đúng ${pct(g.rate)}${m.timeUsed ? ' · Thời gian ' + C.formatDuration(m.timeUsed) : ''}</div>`;
    if (g.zeroGroups.length) h += `<div class="notice" style="margin-top:12px;text-align:left">Có nhóm môn bị 0 điểm (không đạt điều kiện đỗ dù đủ tổng điểm): ${g.zeroGroups.map((x) => esc(x.name)).join('、')}</div>`;
    const wrongIds = qs.filter((q) => !C.isCorrect(q, m.answers[q.id])).map((q) => q.id);
    h += `<div class="row" style="justify-content:center;margin-top:12px">${wrongIds.length ? `<button class="btn primary" data-action="practice-ids" data-ids="${wrongIds.join(',')}">Luyện lại ${wrongIds.length} câu sai</button>` : ''}<a class="btn" href="#/mock">Thi lại</a></div></div>`;

    h += `<div class="grid two"><div class="card table-wrap"><h2>Theo nhóm môn <span class="muted small">科目群</span></h2><table class="data"><thead><tr><th>Nhóm</th><th class="num">Đúng</th></tr></thead><tbody>${Object.values(g.byGroup)
      .filter((x) => x.total)
      .map((x) => `<tr><td>${esc(x.name)}</td><td class="num">${x.correct === 0 ? '<span class="badge bad">0</span>' : x.correct}/${x.total}</td></tr>`)
      .join('')}</tbody></table></div>`;
    h += `<div class="card table-wrap"><h2>Theo môn</h2><table class="data"><thead><tr><th>Môn</th><th class="num">Đúng</th><th style="width:30%">Tỷ lệ</th></tr></thead><tbody>${KQ.subjects
      .filter((s) => g.bySubject[s.id])
      .map((s) => {
        const b = g.bySubject[s.id];
        return `<tr><td>${esc(s.name)}</td><td class="num">${b.correct}/${b.total}</td><td><div class="bar"><span style="width:${(b.correct / b.total) * 100}%"></span></div></td></tr>`;
      })
      .join('')}</tbody></table></div></div>`;
    h += partTable(g.bySubject, g.byGroup);

    const f = ui.resultFilter;
    const flagged = m.flags || {};
    h += `<div class="section-title"><h2>Xem lại bài làm</h2></div><div class="pill-tabs">${[
      ['all', `Tất cả (${qs.length})`],
      ['wrong', `Sai/bỏ trống (${wrongIds.length})`],
      ['flag', `Đã gắn cờ (${Object.keys(flagged).length})`]
    ]
      .map(([v, l]) => `<button class="btn small${f === v ? ' primary' : ''}" data-action="result-filter" data-v="${v}">${l}</button>`)
      .join('')}</div>`;
    h += qs
      .map((q, i) => {
        if (f === 'wrong' && C.isCorrect(q, m.answers[q.id])) return '';
        if (f === 'flag' && !flagged[q.id]) return '';
        return reviewItem(q, i, m.answers[q.id], m.orders && m.orders[q.id], 'practice', flagged[q.id]);
      })
      .join('');
    return h;
  };

  /** Part (A/B/C) table; reference pass ratios from the latest official exam with part marks. */
  function partTable(bySubject, byGroup) {
    const parts = KQ.parts || [];
    if (!parts.length) return '';
    const ref = OFFICIAL.find((e) => e.passMark && e.passMark.parts);
    const rows = parts
      .map((p) => {
        const subs = KQ.subjects.filter((s) => s.part === p.id && bySubject[s.id]);
        if (!subs.length) return '';
        const total = subs.reduce((a, s) => a + bySubject[s.id].total, 0);
        const correct = subs.reduce((a, s) => a + bySubject[s.id].correct, 0);
        const groupIds = [...new Set(subs.map((s) => s.group))];
        const zero = groupIds.some((gid) => byGroup[gid] && byGroup[gid].total && byGroup[gid].correct === 0);
        let refTxt = '—';
        let ok = null;
        if (ref && ref.passMark.parts[p.id]) {
          const rp = ref.passMark.parts[p.id];
          const need = (rp.points / rp.total) * total;
          ok = correct >= need && !zero;
          refTxt = `${need.toFixed(1)}`;
        }
        return `<tr><td>${esc(p.name)}<br><span class="small muted">${subs.map((s) => esc(s.name)).join('・')}</span></td><td class="num">${correct}/${total}</td><td class="num">${refTxt}</td><td>${
          ok === true ? '<span class="badge good">Đạt</span>' : ok === false ? '<span class="badge bad">Chưa</span>' : ''
        }</td></tr>`;
      })
      .join('');
    if (!rows) return '';
    return `<div class="card table-wrap"><h2>Theo phần <span class="muted small">パート</span></h2><table class="data"><thead><tr><th>Phần</th><th class="num">Đúng</th><th class="num">Chuẩn tham khảo</th><th></th></tr></thead><tbody>${rows}</tbody></table><p class="small muted" style="margin-top:8px">${
      ref ? `Chuẩn tham khảo = tỷ lệ điểm chuẩn từng phần của kỳ ${ref.kai} (${Object.entries(ref.passMark.parts).map(([k, v]) => `${k} ${v.points}/${v.total}`).join(', ')}) quy đổi theo số câu của bài này; còn cần có điểm ở mọi nhóm môn trong phần.` : ''
    } Từ kỳ 38 có chế độ đỗ từng phần (パート合格), có hiệu lực đến 2 năm sau.</p></div>`;
  }

  // ----- review (SRS) -----
  VIEWS.review = function () {
    const now = Date.now();
    const due = C.dueQuestions(KQ.questions, S.progress, now);
    const everWrong = KQ.questions.filter((q) => S.progress[q.id] && S.progress[q.id].wrong > 0);
    const upcoming = everWrong.filter((q) => !due.includes(q)).sort((a, b) => S.progress[a.id].due - S.progress[b.id].due);
    let h = `<h1>Ôn tập <span class="muted small">復習</span></h1>`;
    h += `<div class="card"><div class="grid tiles"><div class="tile"><div class="label">Đến hạn ôn hôm nay</div><div class="value">${due.length}<small> câu</small></div></div><div class="tile"><div class="label">Từng làm sai</div><div class="value">${everWrong.length}<small> câu</small></div></div><div class="tile"><div class="label">Đã lưu ★</div><div class="value">${
      Object.keys(S.bookmarks).filter((id) => QMAP[id]).length
    }<small> câu</small></div></div></div>
      <div class="row" style="margin-top:14px"><button class="btn primary" data-action="start-review" ${due.length ? '' : 'disabled'}>${icon('play')} Ôn ${due.length} câu đến hạn</button><button class="btn" data-action="practice-ids" data-ids="${everWrong
        .map((q) => q.id)
        .join(',')}" ${everWrong.length ? '' : 'disabled'}>Luyện tất cả câu từng sai</button><a class="btn" href="#/bookmarks">Câu đã lưu ★</a></div></div>`;
    h += `<div class="info"><b>Cách hoạt động (lặp lại ngắt quãng):</b> câu trả lời sai sẽ quay lại ngay trong hôm nay. Mỗi lần trả lời đúng liên tiếp, khoảng cách ôn tăng dần: ${C.INTERVALS.slice(1).join(' → ')} ngày. Trả lời sai sẽ quay về từ đầu.</div>`;
    if (due.length) {
      h += `<h2>Câu đến hạn</h2>` + due.slice(0, 50).map((q) => listItem(q)).join('');
    }
    if (upcoming.length) {
      h += `<h2>Sắp đến hạn</h2>` + upcoming.slice(0, 20).map((q) => listItem(q, 'Ôn lại: ' + C.dayKey(S.progress[q.id].due))).join('');
    }
    if (!everWrong.length) h += `<div class="empty">Chưa có câu sai nào. Hãy luyện tập để hệ thống ghi nhận điểm yếu của bạn.</div>`;
    return h;
  };
  function listItem(q, extra) {
    const r = S.progress[q.id];
    const status = r && r.seen ? (r.lastCorrect ? '<span class="badge good">Đúng</span>' : '<span class="badge bad">Sai</span>') : '';
    return `<a class="list-item" href="#/q/${encodeURIComponent(q.id)}"><span class="s"><span class="row small">${subjChip(q.subject)}${q.official ? `<span class="badge warn">過去問 ${esc(q.official.kai)}-${esc(q.official.no)}</span>` : ''}${status}${extra ? `<span class="muted">${esc(extra)}</span>` : ''}${
      S.bookmarks[q.id] ? '<span class="muted">★</span>' : ''
    }</span><span style="display:block;margin-top:4px">${esc(C.stripRuby(q.q))}</span><span class="vi" lang="vi">${esc(q.q_vi)}</span>${
      S.notes[q.id] ? `<span class="small" style="display:block;margin-top:4px">📝 ${esc(S.notes[q.id].slice(0, 80))}</span>` : ''
    }</span></a>`;
  }

  // ----- bookmarks -----
  VIEWS.bookmarks = function () {
    const qs = KQ.questions.filter((q) => S.bookmarks[q.id]);
    let h = `<h1>Câu hỏi đã lưu <span class="muted small">ブックマーク</span></h1>`;
    if (!qs.length) return h + `<div class="card empty">Chưa lưu câu nào. Nhấn ★ trên câu hỏi để lưu lại.</div>`;
    h += `<div class="row" style="margin-bottom:12px"><button class="btn primary" data-action="practice-ids" data-ids="${qs.map((q) => q.id).join(',')}">${icon('play')} Luyện ${qs.length} câu đã lưu</button></div>`;
    return h + qs.map((q) => listItem(q)).join('');
  };

  // ----- search -----
  VIEWS.search = function () {
    let h = `<h1>Tìm kiếm <span class="muted small">検索</span></h1>`;
    h += `<input type="search" id="search-input" placeholder="Nhập từ khóa tiếng Nhật hoặc tiếng Việt (vd: 褥瘡, hút đờm, 介護保険)" value="${esc(ui.searchQuery)}" autocomplete="off" aria-label="Từ khóa tìm kiếm">`;
    h += `<div id="search-results" style="margin-top:12px">${searchResults()}</div>`;
    afterRender.push(() => {
      const el = document.getElementById('search-input');
      if (el && !SELFTEST) el.focus();
    });
    return h;
  };
  function searchResults() {
    const q = ui.searchQuery.trim();
    if (!q) return `<p class="muted">Tìm trong câu hỏi, đáp án, lời giải, bản dịch và từ vựng. Không phân biệt dấu tiếng Việt.</p>`;
    const res = C.searchQuestions(KQ.questions, q, KQ.cases);
    if (!res.length) return `<div class="empty">Không tìm thấy kết quả cho “${esc(q)}”.</div>`;
    return `<p class="muted small">${res.length} kết quả${res.length > 50 ? ' (hiển thị 50)' : ''}</p>` + res.slice(0, 50).map((x) => listItem(x)).join('');
  }

  // ----- glossary -----
  let GLOSSARY = null;
  VIEWS.glossary = function () {
    if (!GLOSSARY) GLOSSARY = C.buildGlossary(KQ.questions);
    const g = ui.gloss;
    let h = `<h1>Từ vựng chuyên ngành <span class="muted small">用語集</span></h1>`;
    h += `<div class="row" style="margin-bottom:12px"><input type="search" id="gloss-input" style="flex:1;min-width:200px" placeholder="Tìm từ (漢字・かな・tiếng Việt)" value="${esc(g.q)}" aria-label="Tìm từ vựng"><select id="gloss-subject" style="width:auto" aria-label="Lọc theo môn"><option value="">Tất cả môn</option>${KQ.subjects
      .map((s) => `<option value="${s.id}" ${g.subject === s.id ? 'selected' : ''}>${esc(s.name)}</option>`)
      .join('')}</select></div>`;
    h += `<div class="pill-tabs"><button class="btn small${g.mode === 'list' ? ' primary' : ''}" data-action="gloss-mode" data-v="list">Danh sách</button><button class="btn small${g.mode === 'cards' ? ' primary' : ''}" data-action="gloss-mode" data-v="cards">Thẻ ghi nhớ (Flashcard)</button></div>`;
    h += `<div id="gloss-body">${glossBody()}</div>`;
    return h;
  };
  function glossFiltered() {
    const g = ui.gloss;
    const nq = C.normalize(g.q);
    return GLOSSARY.filter((v) => (!g.subject || v.subjects.includes(g.subject)) && (!nq || C.normalize(v.w + ' ' + v.r + ' ' + v.vi).includes(nq)));
  }
  function glossBody() {
    const g = ui.gloss;
    const list = glossFiltered();
    if (!list.length) return `<div class="empty">Không có từ nào.</div>`;
    if (g.mode === 'cards') {
      if (!g.order || g.order.length !== list.length) g.order = list.map((_, i) => i);
      if (g.idx >= list.length) g.idx = 0;
      const v = list[g.order[g.idx]];
      return `<div class="card flashcard" data-action="gloss-flip" role="button" aria-label="Lật thẻ"><div><div class="w">${esc(v.w)}</div>${
        g.flip ? `<div class="r">${esc(v.r)}</div><div class="m" lang="vi">${esc(v.vi)}</div><div class="row" style="justify-content:center;margin-top:10px">${v.subjects.map(subjChip).join('')}</div>` : `<div class="muted small" style="margin-top:12px">Chạm để lật thẻ</div>`
      }</div></div><div class="row between"><button class="btn" data-action="gloss-step" data-v="-1">← Trước</button><span class="muted">${g.idx + 1} / ${list.length}</span><button class="btn" data-action="gloss-speak" data-text="${esc(v.w)}">${icon('speaker')}</button><button class="btn" data-action="gloss-shuffle">Trộn</button><button class="btn primary" data-action="gloss-step" data-v="1">Tiếp →</button></div>`;
    }
    return `<p class="muted small">${list.length} từ</p><div class="gloss">${list
      .slice(0, 300)
      .map(
        (v) =>
          `<div class="gloss-item"><div class="m"><div><span class="w">${esc(v.w)}</span> <span class="r">${esc(v.r)}</span></div><div lang="vi">${esc(v.vi)}</div><div class="row small" style="margin-top:4px">${v.subjects
            .map(subjChip)
            .join('')}<a href="#/q/${encodeURIComponent(v.qids[0])}" class="small">Xem câu hỏi →</a></div></div><button class="icon-btn" data-action="speak-text" data-text="${esc(v.w)}" aria-label="Đọc ${esc(v.w)}">${icon('speaker')}</button></div>`
      )
      .join('')}</div>`;
  }
  function refreshGloss() {
    const b = document.getElementById('gloss-body');
    if (b) b.innerHTML = glossBody();
  }

  // ----- stats -----
  VIEWS.stats = function () {
    const st = C.subjectStats(KQ.questions, S.progress, KQ.subjects);
    const all = Object.values(st);
    const seen = all.reduce((a, x) => a + x.seen, 0);
    const mastered = all.reduce((a, x) => a + x.mastered, 0);
    const attempts = all.reduce((a, x) => a + x.attempts, 0);
    const correct = all.reduce((a, x) => a + x.correct, 0);
    const studyDays = Object.keys(S.activity).filter((k) => S.activity[k] > 0).length;
    let h = `<h1>Thống kê học tập <span class="muted small">学習記録</span></h1>`;
    h += `<div class="grid tiles" style="margin-bottom:14px"><div class="tile"><div class="label">Lượt trả lời</div><div class="value">${attempts}</div></div><div class="tile"><div class="label">Tỷ lệ đúng</div><div class="value">${
      attempts ? pct(correct / attempts) : '—'
    }</div></div><div class="tile"><div class="label">Đã nắm vững</div><div class="value">${mastered}<small> / ${KQ.questions.length}</small></div><div class="sub">Lần gần nhất trả lời đúng</div></div><div class="tile"><div class="label">Số ngày học</div><div class="value">${studyDays}</div><div class="sub">Chuỗi hiện tại ${C.streak(S.activity, Date.now())} ngày</div></div></div>`;

    h += `<div class="card"><h2>Điểm thi thử theo thời gian</h2>${mockChart()}</div>`;
    h += `<div class="card"><h2>Hoạt động 16 tuần gần đây</h2>${heatmap()}</div>`;
    h += `<div class="card table-wrap"><h2>Theo môn</h2><table class="data"><thead><tr><th>Môn</th><th class="num">Đã làm</th><th class="num">Tỷ lệ đúng</th><th style="width:28%">Độ phủ</th><th></th></tr></thead><tbody>${KQ.subjects
      .map((s) => {
        const x = st[s.id];
        return `<tr><td>${esc(s.name)}<br><span class="small muted">${esc(s.vi)}</span></td><td class="num">${x.seen}/${x.total}</td><td class="num">${pct(x.accuracy)}</td><td><div class="bar"><span style="width:${x.coverage * 100}%"></span></div></td><td><a class="btn small" href="#/practice?s=${s.id}">Luyện</a></td></tr>`;
      })
      .join('')}</tbody></table></div>`;
    return h;
  };
  function mockChart() {
    const mocks = S.history.filter((x) => x.type === 'mock').slice(-20);
    if (!mocks.length) return `<p class="muted">Chưa có dữ liệu. Hãy làm bài thi thử để theo dõi tiến bộ.</p>`;
    const W = 600, H = 220, L = 40, R = 64, T = 18, B = 28, PAD = 14;
    const iw = W - L - R, ih = H - T - B;
    const x = (i) => L + PAD + (mocks.length === 1 ? (iw - 2 * PAD) / 2 : (i * (iw - 2 * PAD)) / (mocks.length - 1));
    const y = (v) => T + ih - (v / 100) * ih;
    const pass = Math.round(S.settings.passRate * 100);
    let s = `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ điểm thi thử (%)"><g class="grid">`;
    [0, 25, 50, 75, 100].forEach((v) => (s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/>`));
    s += `</g><g class="axis">`;
    [0, 50, 100].forEach((v) => (s += `<text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`));
    mocks.forEach((m, i) => {
      if (mocks.length <= 8 || i % Math.ceil(mocks.length / 8) === 0 || i === mocks.length - 1) {
        const d = new Date(m.date);
        s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${d.getMonth() + 1}/${d.getDate()}</text>`;
      }
    });
    s += `</g><line class="pass" x1="${L}" x2="${W - R}" y1="${y(pass)}" y2="${y(pass)}"/><text class="pass-label" x="${W - R + 6}" y="${y(pass) + 4}">Đỗ ${pass}%</text>`;
    const pts = mocks.map((m, i) => [x(i), y((m.correct / m.total) * 100)]);
    if (pts.length > 1) s += `<polyline class="line" points="${pts.map((p) => p.join(',')).join(' ')}"/>`;
    mocks.forEach((m, i) => {
      const v = Math.round((m.correct / m.total) * 100);
      s += `<circle class="pt" cx="${pts[i][0]}" cy="${pts[i][1]}" r="5"/>`;
      s += `<circle class="hit" cx="${pts[i][0]}" cy="${pts[i][1]}" r="14" data-tip="${esc(fmtDate(m.date))}&#10;${m.correct}/${m.total} câu (${v}%) · ${m.passed ? 'Đỗ' : 'Trượt'}"/>`;
    });
    const lv = Math.round((mocks[mocks.length - 1].correct / mocks[mocks.length - 1].total) * 100);
    s += `<text x="${pts[pts.length - 1][0]}" y="${pts[pts.length - 1][1] - 12}" text-anchor="middle" style="fill:var(--text);font-size:12px;font-weight:700">${lv}%</text>`;
    s += `</svg></div>`;
    s += `<details class="small" style="margin-top:8px"><summary>Xem dạng bảng</summary><table class="data"><thead><tr><th>Ngày</th><th class="num">Điểm</th><th class="num">%</th><th>Kết quả</th></tr></thead><tbody>${mocks
      .map((m) => `<tr><td>${fmtDate(m.date)}</td><td class="num">${m.correct}/${m.total}</td><td class="num">${pct(m.correct / m.total)}</td><td>${m.passed ? 'Đỗ' : 'Trượt'}</td></tr>`)
      .join('')}</tbody></table></details>`;
    return s;
  }
  function heatmap() {
    const weeks = 16;
    const today = C.startOfDay(Date.now());
    const dow = (new Date(today).getDay() + 6) % 7; // Monday = 0
    const start = today - (weeks * 7 - 7 + dow) * C.DAY;
    let cells = '';
    for (let i = 0; i < weeks * 7; i++) {
      const t = start + i * C.DAY;
      if (t > today) {
        cells += '<i style="visibility:hidden"></i>';
        continue;
      }
      const k = C.dayKey(t);
      const n = S.activity[k] || 0;
      const lv = n === 0 ? '' : n < 10 ? 'l1' : n < 30 ? 'l2' : 'l3';
      cells += `<i class="${lv}" data-tip="${k}: ${n} câu"></i>`;
    }
    return `<div class="heatmap" aria-label="Lịch hoạt động">${cells}</div><div class="legend-row"><span>Ít</span><span><i></i>0</span><span><i style="background:var(--chart-soft)"></i>1–9</span><span><i style="background:color-mix(in srgb, var(--chart) 55%, var(--chart-soft))"></i>10–29</span><span><i style="background:var(--chart)"></i>30+</span><span>Nhiều</span></div>`;
  }

  // ----- settings -----
  VIEWS.settings = function () {
    const st = S.settings;
    const sel = (key, items) => `<select data-setting="${key}">${items.map(([v, l]) => `<option value="${v}" ${String(st[key]) === String(v) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
    const sw = (key) => `<label class="switch"><input type="checkbox" data-setting="${key}" ${st[key] ? 'checked' : ''}><span></span></label>`;
    const row = (t, d, ctl) => `<div class="setting"><div><div class="t">${t}</div>${d ? `<div class="d">${d}</div>` : ''}</div>${ctl}</div>`;
    let h = `<h1>Cài đặt <span class="muted small">設定</span></h1>`;
    h += `<div class="card"><h2>Hiển thị câu hỏi</h2>`;
    h += row('Furigana (ふりがな)', 'Hiện cách đọc trên chữ Hán', sw('furigana'));
    h += row('Bản dịch tiếng Việt', 'Luôn hiện / chạm để xem / tắt', sel('translation', [['always', 'Luôn hiện'], ['tap', 'Chạm để xem'], ['off', 'Tắt']]));
    h += row('Ngôn ngữ lời giải', '', sel('expLang', [['both', 'Nhật + Việt'], ['ja', 'Chỉ tiếng Nhật'], ['vi', 'Chỉ tiếng Việt']]));
    h += row('Cỡ chữ', '', sel('fontSize', [['s', 'Nhỏ'], ['m', 'Vừa'], ['l', 'Lớn'], ['xl', 'Rất lớn']]));
    h += row('Giao diện', '', sel('theme', [['auto', 'Theo hệ thống'], ['light', 'Sáng'], ['dark', 'Tối']]));
    h += row('Trộn thứ tự đáp án', 'Tránh nhớ vị trí đáp án (áp dụng cho phiên mới)', sw('shuffle'));
    h += row('Xác nhận trước khi trả lời', 'Chọn rồi nhấn “Trả lời” (chế độ luyện tập)', sw('confirmAnswer'));
    h += row('Tốc độ đọc', 'Chức năng đọc câu hỏi tiếng Nhật', sel('ttsRate', [['0.7', 'Chậm'], ['0.9', 'Vừa'], ['1.1', 'Nhanh']]));
    h += `</div>`;
    h += `<div class="card"><h2>Mục tiêu</h2>`;
    h += row('Ngày thi', 'Hiển thị đếm ngược trên trang chủ', `<input type="date" data-setting="examDate" value="${esc(st.examDate)}">`);
    h += row('Mục tiêu mỗi ngày', 'Số câu', sel('dailyGoal', [[10, '10 câu'], [20, '20 câu'], [30, '30 câu'], [50, '50 câu'], [100, '100 câu']]));
    h += row('Tỷ lệ đỗ (thi thử)', 'Kỳ thi thật: khoảng 60%, điều chỉnh theo độ khó', sel('passRate', [['0.55', '55%'], ['0.6', '60%'], ['0.65', '65%'], ['0.7', '70%']]));
    h += `</div>`;
    h += `<div class="card"><h2>Dữ liệu học tập</h2><p class="muted small">Dữ liệu chỉ được lưu trong trình duyệt trên máy này (localStorage), không gửi đi đâu. Hãy sao lưu định kỳ.</p><div class="row"><button class="btn" data-action="export">Xuất file sao lưu</button><label class="btn">Nhập từ file<input type="file" id="import-file" accept="application/json,.json" hidden></label><button class="btn danger" data-action="reset">Xóa toàn bộ dữ liệu</button></div></div>`;
    h += `<div class="card"><h2>Về kỳ thi & ứng dụng</h2>${aboutHtml()}</div>`;
    return h;
  };
  function aboutHtml() {
    return `<p>Kỳ thi quốc gia 介護福祉士 (筆記試験) gồm <b>125 câu</b> trắc nghiệm 5 lựa chọn, thuộc 13 môn, chia thành <b>11 nhóm môn (科目群)</b>. Từ kỳ 38 (2026) đề chia thành 3 phần: <b>phần A</b> (buổi sáng, 60 câu, 105 phút), <b>phần B</b> (45 câu) và <b>phần C</b> (20 câu) thi buổi chiều (B+C 115 phút).</p>
      <p><b>Điều kiện đỗ:</b> (1) đạt khoảng 60% tổng điểm (điều chỉnh theo độ khó từng năm) và (2) có điểm ở tất cả 11 nhóm môn. Nếu chưa đỗ toàn bộ, thí sinh đạt chuẩn của một phần (và có điểm ở mọi nhóm môn trong phần đó) được công nhận <b>đỗ phần</b> (パート合格), có hiệu lực đến 2 năm sau; từ kỳ 39 có thể chỉ thi lại phần chưa đỗ. Hãy luôn kiểm tra thông tin mới nhất từ 公益財団法人 社会福祉振興・試験センター.</p>
      <div class="table-wrap"><table class="data"><thead><tr><th>Môn</th><th class="num">Số câu</th><th>Phần</th></tr></thead><tbody>${KQ.subjects
        .map((s) => `<tr><td>${esc(s.name)}<br><span class="small muted">${esc(s.vi)}</span></td><td class="num">${s.count}</td><td>${s.part || ''} · ${s.session === 'am' ? 'Sáng' : 'Chiều'}</td></tr>`)
        .join('')}</tbody></table></div>
      <p class="small muted" style="margin-top:12px">Ngân hàng câu hỏi gồm ${KQ.questions.length} câu <b>tự biên soạn</b> theo phạm vi ra đề (không sao chép đề thi các năm). Nội dung mang tính tham khảo để luyện tập; hãy đối chiếu với giáo trình và thông tin chính thức.</p>`;
  }

  // ----- more -----
  VIEWS.more = function () {
    const items = [
      ['glossary', 'words', 'Từ vựng chuyên ngành', 'Tra cứu & flashcard 用語集'],
      ['official', 'flag', 'Đề thi chính thức', '過去問 · phiếu trả lời'],
      ['bookmarks', 'star', 'Câu hỏi đã lưu', 'ブックマーク・メモ'],
      ['search', 'search', 'Tìm kiếm câu hỏi', 'Tiếng Nhật / tiếng Việt'],
      ['stats', 'chart', 'Thống kê học tập', 'Biểu đồ tiến bộ'],
      ['settings', 'gear', 'Cài đặt', 'Furigana, dịch, cỡ chữ, sao lưu'],
      ['about', 'info', 'Về kỳ thi', 'Cấu trúc đề & tiêu chí đỗ']
    ];
    return `<h1>Khác</h1><div class="actions">${items.map(([r, ic, t, d]) => `<a class="action" href="#/${r}"><span class="ico">${icon(ic)}</span><span><b>${t}</b><span class="d">${d}</span></span></a>`).join('')}</div>`;
  };
  VIEWS.about = function () {
    return `<h1>Về kỳ thi</h1><div class="card">${aboutHtml()}</div>`;
  };

  // ----- official past exams -----
  function sheetRemaining() {
    const sh = S.sheet;
    if (!sh || !sh.duration) return null;
    return sh.started + sh.duration - Date.now();
  }
  function examLabel(e) {
    const when = e.date ? ` · thi ${String(e.date).slice(0, 7).replace('-', '/')}` : '';
    return `Kỳ thi lần thứ ${e.kai} (第${e.kai}回${e.nendo ? ' · ' + e.nendo : ''}${when})`;
  }
  function pdfLinks(e, small) {
    const u = e.urls || {};
    const cls = small ? 'btn small' : 'btn';
    return [u.am && `<a class="${cls}" href="${esc(u.am)}" target="_blank" rel="noopener">Đề buổi sáng ↗</a>`, u.pm && `<a class="${cls}" href="${esc(u.pm)}" target="_blank" rel="noopener">Đề buổi chiều ↗</a>`]
      .filter(Boolean)
      .join('');
  }
  VIEWS.official = function () {
    let h = `<h1>Đề thi chính thức <span class="muted small">過去問（公式）</span></h1>`;
    h += `<div class="info">Đề thi do <b>公益財団法人 社会福祉振興・試験センター</b> công bố (bản quyền thuộc 試験センター). Bấm nút để mở đề trên trang chính thức (bản văn bản theo buổi hoặc PDF từng môn), rồi tô đáp án vào <b>phiếu trả lời</b> của app để được chấm theo đáp án và điểm chuẩn chính thức. Một số câu có thể không còn đúng do luật thay đổi sau kỳ thi. Chức năng chấm điểm và thống kê của app không liên quan đến 試験センター.</div>`;
    if (S.sheet) {
      const e = officialExam(S.sheet.kai);
      const rem = sheetRemaining();
      h += `<div class="card"><h2>Đang làm dở: ${esc(examLabel(e))}</h2><p>Đã tô ${Object.keys(S.sheet.answers).length}/${e.answers.length} câu${rem != null ? ' · còn ' + C.formatDuration(rem) : ''}.</p><div class="row"><a class="btn primary" href="#/sheet">Tiếp tục</a><button class="btn danger" data-action="abandon-sheet">Hủy bài</button></div></div>`;
    }
    if (!OFFICIAL.length) return h + `<div class="card empty">Chưa có dữ liệu đề chính thức.</div>`;
    OFFICIAL.forEach((e) => {
      const hist = S.history.filter((x) => x.type === 'official' && String(x.kai) === String(e.kai));
      const best = hist.reduce((m, x) => Math.max(m, x.correct), -1);
      const pm = e.passMark && e.passMark.points != null ? `Điểm chuẩn chính thức: <b>${e.passMark.points}/${e.passMark.total || e.answers.length}</b>` : 'Chưa có điểm chuẩn';
      h += `<div class="card"><div class="row between"><h2 style="margin:0">${esc(examLabel(e))}</h2>${best >= 0 ? `<span class="chip">Cao nhất: ${best}/${e.answers.length}</span>` : ''}</div>
        <p class="muted small" style="margin:6px 0 10px">${e.date ? 'Ngày thi: ' + esc(e.date) + ' · ' : ''}${pm}${(() => {
          const f = KQ.officialExamFormat || {};
          const am = e.minutesAm || f.minutesAm;
          const pm = e.minutesPm || f.minutesPm;
          return am ? ` · Tính giờ: sáng ${am} + chiều ${pm} phút` : '';
        })()}</p>
        <div class="row">${pdfLinks(e)}${e.urls && e.urls.answers ? `<a class="btn" href="${esc(e.urls.answers)}" target="_blank" rel="noopener">Đáp án chính thức</a>` : ''}</div>
        <hr class="sep">${
          KAKOMON_KAI.map(String).includes(String(e.kai))
            ? `<p class="small" style="margin:0 0 8px"><b>Làm ngay trong app</b> (nguyên văn đề + furigana, bản dịch, lời giải):</p><div class="row" style="margin-bottom:10px"><button class="btn primary" data-action="start-official-app" data-kai="${esc(e.kai)}" data-timed="1">${icon('play')} Làm đề trong app · tính giờ</button><button class="btn" data-action="start-official-app" data-kai="${esc(e.kai)}" data-timed="0">Không tính giờ</button><a class="btn" href="#/practice?src=k${esc(e.kai)}">Luyện theo môn</a></div><p class="small muted" style="margin:0 0 8px">Hoặc làm trên giấy/PDF rồi tô <b>phiếu trả lời</b>:</p>`
            : ''
        }<div class="row"><button class="btn${KAKOMON_KAI.length ? '' : ' primary'}" data-action="start-sheet" data-kai="${esc(e.kai)}" data-timed="1">${icon('play')} Phiếu trả lời · tính giờ</button><button class="btn" data-action="start-sheet" data-kai="${esc(e.kai)}" data-timed="0">Không tính giờ</button></div>
        ${hist.length ? `<details class="small" style="margin-top:10px"><summary>Lịch sử (${hist.length})</summary>${hist.slice().reverse().map((x) => `<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--border)"><a href="#/oresult/${encodeURIComponent(x.id)}">${fmtDate(x.date)}</a><span>${x.correct}/${x.total} ${x.passed === true ? '<span class="badge good">Đỗ</span>' : x.passed === false ? '<span class="badge bad">Trượt</span>' : ''}</span></div>`).join('')}</details>` : ''}</div>`;
    });
    return h;
  };
  VIEWS.sheet = function () {
    const sh = S.sheet;
    if (!sh) return `<div class="card empty"><p>Chưa có bài nào đang làm.</p><a class="btn primary" href="#/official">Chọn đề chính thức</a></div>`;
    const e = officialExam(sh.kai);
    const n = e.answers.length;
    const rem = sheetRemaining();
    let h = `<div class="sheet-bar"><div class="row between"><b>${esc(examLabel(e))}</b>${rem != null ? `<span class="timer${rem < 10 * 60000 ? ' low' : ''}" id="timer">${C.formatDuration(rem)}</span>` : ''}</div>
      <div class="row between" style="margin-top:6px"><span class="muted small"><span id="sheet-count">${Object.keys(sh.answers).length}</span>/${n} câu đã tô</span><span class="row">${pdfLinks(e, true)}<button class="btn small primary" data-action="submit-sheet">Nộp bài</button></span></div></div>`;
    h += `<p class="small muted">Mở PDF đề ở tab khác, rồi chọn số đáp án cho từng câu. Bấm lại vào ô đã chọn để xóa.</p>`;
    (e.ranges || []).forEach((r) => {
      const s = SUBJ[r.subject];
      const pdf = e.urls && e.urls.subjectPdfs && e.urls.subjectPdfs[r.subject];
      h += `<div class="card"><div class="row between"><h3 style="margin:0">${esc(s ? s.name : r.subject)} <span class="muted small">問${r.from}〜${r.to}</span></h3>${pdf ? `<a class="btn small" href="${esc(pdf)}" target="_blank" rel="noopener">PDF ↗</a>` : ''}</div>`;
      for (let q = r.from; q <= r.to; q++) {
        h += `<div class="sheet-row" data-q="${q}"><span class="qno">問${q}</span>${[1, 2, 3, 4, 5].map((c) => `<button class="bubble${sh.answers[q] === c ? ' on' : ''}" data-action="bubble" data-q="${q}" data-c="${c}" aria-label="Câu ${q} đáp án ${c}">${c}</button>`).join('')}</div>`;
      }
      h += `</div>`;
    });
    h += `<button class="btn primary block" data-action="submit-sheet">Nộp bài & chấm điểm</button>`;
    if (rem != null)
      afterRender.push(() => {
        timerId = setInterval(() => {
          const left = sheetRemaining();
          const el = document.getElementById('timer');
          if (left <= 0) {
            stopTimer();
            submitSheet(true);
            return;
          }
          if (el) {
            el.textContent = C.formatDuration(left);
            el.classList.toggle('low', left < 10 * 60000);
          }
        }, 1000);
      });
    return h;
  };
  function submitSheet(auto) {
    const sh = S.sheet;
    if (!sh) return;
    const e = officialExam(sh.kai);
    const g = C.gradeOfficial(e, sh.answers, KQ.subjects, KQ.groups);
    const now = Date.now();
    const id = 'o' + now;
    S.history.push({ id, type: 'official', kai: e.kai, title: examLabel(e), date: now, total: g.total, correct: g.correct, passed: g.passed, answers: sh.answers, timeUsed: now - sh.started });
    bumpActivity(Object.keys(sh.answers).length);
    trimHistory();
    S.sheet = null;
    save();
    ui.resultFilter = 'all';
    if (auto) toast('Hết giờ! Bài đã được nộp tự động.');
    go('#/oresult/' + encodeURIComponent(id));
  }
  VIEWS.oresult = function (r) {
    const m = S.history.find((x) => x.id === r.arg && x.type === 'official');
    const e = m && officialExam(m.kai);
    if (!m || !e) return `<div class="card empty"><p>Không tìm thấy kết quả.</p><a class="btn" href="#/official">Đề chính thức</a></div>`;
    const g = C.gradeOfficial(e, m.answers, KQ.subjects, KQ.groups);
    let h = `<div class="card score-hero"><div class="muted">${esc(examLabel(e))} · ${fmtDate(m.date)}</div><div class="big">${g.correct}<small> / ${g.total}</small></div><div style="margin:6px 0">${
      g.passed === true ? '<span class="badge good" style="font-size:1rem">ĐỖ 合格</span>' : g.passed === false ? '<span class="badge bad" style="font-size:1rem">CHƯA ĐỖ 不合格</span>' : ''
    }</div><div class="muted small">${g.passLine != null ? `Điểm chuẩn chính thức kỳ này: ${g.passLine} điểm` : 'Chưa có điểm chuẩn chính thức'} · Tỷ lệ đúng ${pct(g.rate)}${m.timeUsed ? ' · Thời gian ' + C.formatDuration(m.timeUsed) : ''}</div>`;
    if (g.zeroGroups.length) h += `<div class="notice" style="margin-top:12px;text-align:left">Nhóm môn bị 0 điểm (không đạt điều kiện đỗ): ${g.zeroGroups.map((x) => esc(x.name)).join('、')}</div>`;
    const weakSubs = KQ.subjects.filter((s) => g.bySubject[s.id] && g.bySubject[s.id].correct / g.bySubject[s.id].total < 0.6).map((s) => s.id);
    h += `<div class="row" style="justify-content:center;margin-top:12px">${weakSubs.length ? `<button class="btn primary" data-action="practice-subjects" data-s="${weakSubs.join(',')}">Luyện câu tự soạn các môn dưới 60%</button>` : ''}${pdfLinks(e)}</div></div>`;
    h += `<div class="grid two"><div class="card table-wrap"><h2>Theo nhóm môn <span class="muted small">科目群</span></h2><table class="data"><tbody>${Object.values(g.byGroup)
      .filter((x) => x.total)
      .map((x) => `<tr><td>${esc(x.name)}</td><td class="num">${x.correct === 0 ? '<span class="badge bad">0</span>' : x.correct}/${x.total}</td></tr>`)
      .join('')}</tbody></table></div><div class="card table-wrap"><h2>Theo môn</h2><table class="data"><tbody>${KQ.subjects
      .filter((s) => g.bySubject[s.id])
      .map((s) => {
        const b = g.bySubject[s.id];
        return `<tr><td>${esc(s.name)}</td><td class="num">${b.correct}/${b.total}</td><td style="width:30%"><div class="bar"><span style="width:${(b.correct / b.total) * 100}%"></span></div></td></tr>`;
      })
      .join('')}</tbody></table></div></div>`;
    h += partTable(g.bySubject, g.byGroup);
    const f = ui.resultFilter;
    const wrongN = g.detail.filter((d) => !d.ok).length;
    h += `<div class="section-title"><h2>Đáp án từng câu</h2></div><div class="pill-tabs">${[['all', `Tất cả (${g.total})`], ['wrong', `Sai/bỏ trống (${wrongN})`]]
      .map(([v, l]) => `<button class="btn small${f === v ? ' primary' : ''}" data-action="result-filter" data-v="${v}">${l}</button>`)
      .join('')}</div><div class="card"><div class="ogrid">${g.detail
      .filter((d) => f !== 'wrong' || !d.ok)
      .map((d) => {
        const keyTxt = d.key === 0 ? 'Tất cả' : Array.isArray(d.key) ? d.key.join('/') : d.key;
        return `<div class="ocell ${d.ok ? 'ok' : 'ng'}" title="${esc(SUBJ[d.subject] ? SUBJ[d.subject].name : '')}"><b>問${d.qno}</b><span>${d.ok ? '○' : '×'} Bạn: ${d.choice || '—'}</span><span>Đáp án: ${keyTxt}</span></div>`;
      })
      .join('')}</div><p class="small muted" style="margin-top:10px">Xem lại nội dung câu hỏi trong file PDF đề chính thức.</p></div>`;
    return h;
  };

  // =====================================================================
  // ACTIONS
  // =====================================================================
  function current() {
    const r = parseHash().name;
    if (r === 'quiz' && S.session && !S.session.finished) {
      const s = S.session;
      return { kind: 'quiz', q: QMAP[s.qids[s.idx]], holder: s };
    }
    if (r === 'exam' && S.exam) {
      const e = S.exam;
      return { kind: 'exam', q: QMAP[e.qids[e.idx]], holder: e };
    }
    if (r === 'q' && ui.single) return { kind: 'single', q: QMAP[ui.single.qid], holder: ui.single };
    return null;
  }
  function chooseOption(i) {
    const cur = current();
    if (!cur) return;
    if (cur.kind === 'quiz') answerCurrent(i);
    else if (cur.kind === 'exam') {
      cur.holder.answers[cur.q.id] = i;
      save();
      rerender();
    } else if (cur.kind === 'single') {
      if (cur.holder.choice != null) return;
      cur.holder.choice = i;
      C.recordAnswer(S.progress, cur.q.id, C.isCorrect(cur.q, i), Date.now());
      bumpActivity(1);
      save();
      rerender();
    }
  }
  function choosePosition(pos) {
    const cur = current();
    if (!cur) return;
    const order = cur.kind === 'single' ? cur.holder.order : cur.holder.orders[cur.q.id];
    if (order && order[pos] != null) chooseOption(order[pos]);
  }
  function move(delta) {
    const cur = current();
    if (!cur || cur.kind === 'single') return;
    const h = cur.holder;
    const n = h.qids.length;
    if (cur.kind === 'quiz') {
      delete h.pending;
      if (delta > 0 && h.idx === n - 1) {
        finishSession();
        return;
      }
    }
    if (cur.kind === 'exam' && delta > 0 && h.idx === n - 1) return;
    h.idx = Math.max(0, Math.min(n - 1, h.idx + delta));
    if (S.settings.translation !== 'always') ui.viOpen = false;
    save();
    render(true);
  }
  function toggleStrike(i) {
    const cur = current();
    if (!cur) return;
    let arr;
    if (cur.kind === 'single') arr = cur.holder.struck;
    else arr = cur.holder.struck[cur.q.id] || (cur.holder.struck[cur.q.id] = []);
    const k = arr.indexOf(i);
    if (k >= 0) arr.splice(k, 1);
    else arr.push(i);
    if (cur.kind !== 'single') save();
    rerender();
  }
  function toggleBookmark(id) {
    if (!id) {
      const cur = current();
      if (!cur) return;
      id = cur.q.id;
    }
    if (S.bookmarks[id]) delete S.bookmarks[id];
    else S.bookmarks[id] = Date.now();
    save();
    toast(S.bookmarks[id] ? 'Đã lưu câu hỏi ★' : 'Đã bỏ lưu');
    rerender();
  }
  function setSetting(key, value) {
    S.settings[key] = value;
    save();
    applyAppearance();
  }
  async function confirmExamSubmit() {
    const e = S.exam;
    const left = e.qids.length - Object.keys(e.answers).length;
    const flagged = Object.keys(e.flags).length;
    const ok = await confirmModal(`Nộp bài thi?${left ? `<br><b>Còn ${left} câu chưa trả lời.</b>` : ''}${flagged ? `<br>${flagged} câu đang gắn cờ xem lại.` : ''}`, 'Nộp bài');
    if (ok) submitExam(false);
  }

  const ACTIONS = {
    choose: (el) => chooseOption(Number(el.dataset.i)),
    strike: (el) => toggleStrike(Number(el.dataset.i)),
    confirm: () => {
      const s = S.session;
      if (s && s.pending != null) answerCurrent(s.pending);
    },
    next: () => move(1),
    prev: () => move(-1),
    jump: (el) => {
      if (!S.exam) return;
      S.exam.idx = Number(el.dataset.i);
      ui.gridOpen = false;
      save();
      render(true);
    },
    'toggle-grid': () => {
      ui.gridOpen = !ui.gridOpen;
      rerender();
    },
    flag: () => {
      const e = S.exam;
      if (!e) return;
      const id = e.qids[e.idx];
      if (e.flags[id]) delete e.flags[id];
      else e.flags[id] = true;
      save();
      rerender();
    },
    'toggle-vi': () => {
      if (S.settings.translation === 'always') {
        setSetting('translation', 'tap');
        ui.viOpen = false;
      } else ui.viOpen = !ui.viOpen;
      rerender();
    },
    'toggle-furigana': () => {
      setSetting('furigana', !S.settings.furigana);
      rerender();
    },
    bookmark: (el) => toggleBookmark(el.dataset.id),
    'speak-q': () => {
      const cur = current();
      if (cur) speak(questionSpeech(cur.q, cur.kind === 'single' ? cur.holder.order : cur.holder.orders[cur.q.id]));
    },
    'speak-text': (el) => speak(el.dataset.text),
    'gloss-speak': (el) => speak(el.dataset.text),
    quick: () => {
      let qs = C.buildPractice(KQ.questions, { filter: 'weak', count: 10 }, S.progress, S.bookmarks);
      if (!qs.length) qs = C.buildPractice(KQ.questions, { count: 10 }, S.progress, S.bookmarks);
      startSession('Luyện nhanh 10 câu', qs, 'practice');
    },
    'start-review': () => {
      const due = C.dueQuestions(KQ.questions, S.progress, Date.now());
      if (!due.length) {
        go('#/review');
        return;
      }
      startSession('Ôn tập câu sai', C.shuffle(due).slice(0, 30), 'review');
    },
    'practice-subject': (el) => startSession(SUBJ[el.dataset.s].name, C.buildPractice(KQ.questions, { subjects: [el.dataset.s], filter: 'weak', count: 10 }, S.progress, S.bookmarks), 'practice'),
    'practice-ids': (el) => {
      const qs = el.dataset.ids
        .split(',')
        .map((id) => QMAP[id])
        .filter(Boolean);
      startSession('Luyện lại câu sai', qs, 'practice');
    },
    'check-all': (el) => {
      document.querySelectorAll('#practice-form input[name=subj]').forEach((x) => (x.checked = el.dataset.v === '1'));
      updatePracticeAvail();
    },
    'start-practice': () => {
      const o = readPracticeForm();
      if (!o.subjects.length) {
        toast('Hãy chọn ít nhất 1 môn.');
        return;
      }
      const qs = C.buildPractice(KQ.questions, o, S.progress, S.bookmarks);
      const title = o.subjects.length === 1 ? SUBJ[o.subjects[0]].name : `${o.subjects.length} môn`;
      startSession(title, qs, 'practice');
    },
    'end-session': async () => {
      const s = S.session;
      if (!s) return;
      const n = Object.keys(s.answers).length;
      if (n < s.qids.length && !(await confirmModal(`Kết thúc phiên luyện tập? Bạn đã làm ${n}/${s.qids.length} câu.`, 'Kết thúc'))) return;
      finishSession();
    },
    'retry-wrong': () => {
      const s = S.session;
      const qs = s.qids.filter((id) => s.answers[id] && !s.answers[id].correct).map((id) => QMAP[id]);
      startSession('Làm lại câu sai', qs, 'practice');
    },
    back: () => (history.length > 1 ? history.back() : go('#/')),
    'single-retry': () => {
      if (ui.single) {
        ui.single.choice = null;
        ui.single.struck = [];
      }
      rerender();
    },
    'start-exam': async () => {
      const f = document.getElementById('mock-form');
      const scale = Number((f.querySelector('input[name=scale]:checked') || {}).value || 1);
      const timed = f.querySelector('input[name=timed]').checked;
      const kk = f.querySelector('input[name=kakomon]');
      if (S.exam && !(await confirmModal('Bài thi đang làm dở sẽ bị hủy. Bắt đầu bài mới?', 'Bắt đầu', true))) return;
      startExam(scale, timed, kk ? kk.checked : true);
    },
    'abandon-exam': async () => {
      if (await confirmModal('Hủy bài thi đang làm? Kết quả sẽ không được lưu.', 'Hủy bài thi', true)) {
        S.exam = null;
        save();
        rerender();
      }
    },
    'submit-exam': () => confirmExamSubmit(),
    'start-official-app': async (el) => {
      if (S.exam && !(await confirmModal('Bài thi đang làm dở sẽ bị hủy. Bắt đầu bài mới?', 'Bắt đầu', true))) return;
      startOfficialInApp(el.dataset.kai, el.dataset.timed === '1');
    },
    'start-sheet': async (el) => {
      const e = officialExam(el.dataset.kai);
      if (!e) return;
      if (S.sheet && !(await confirmModal('Bài đề chính thức đang làm dở sẽ bị hủy. Bắt đầu bài mới?', 'Bắt đầu', true))) return;
      const fmt = KQ.officialExamFormat || {};
      const minutes = (Number(e.minutesAm) || Number(fmt.minutesAm) || 0) + (Number(e.minutesPm) || Number(fmt.minutesPm) || 0) || EXAM_MINUTES;
      S.sheet = { kai: e.kai, answers: {}, started: Date.now(), duration: el.dataset.timed === '1' ? minutes * 60000 : 0 };
      save();
      go('#/sheet');
    },
    bubble: (el) => {
      const sh = S.sheet;
      if (!sh) return;
      const q = Number(el.dataset.q);
      const c = Number(el.dataset.c);
      if (sh.answers[q] === c) delete sh.answers[q];
      else sh.answers[q] = c;
      save();
      const row = el.closest('.sheet-row');
      row.querySelectorAll('.bubble').forEach((b) => b.classList.toggle('on', Number(b.dataset.c) === sh.answers[q]));
      const cnt = document.getElementById('sheet-count');
      if (cnt) cnt.textContent = Object.keys(sh.answers).length;
    },
    'submit-sheet': async () => {
      const sh = S.sheet;
      if (!sh) return;
      const e = officialExam(sh.kai);
      const left = e.answers.length - Object.keys(sh.answers).length;
      if (await confirmModal(`Nộp bài và chấm điểm?${left ? `<br><b>Còn ${left} câu chưa tô.</b>` : ''}`, 'Nộp bài')) submitSheet(false);
    },
    'abandon-sheet': async () => {
      if (await confirmModal('Hủy bài đề chính thức đang làm? Kết quả sẽ không được lưu.', 'Hủy bài', true)) {
        S.sheet = null;
        save();
        rerender();
      }
    },
    'practice-subjects': (el) => {
      const subs = el.dataset.s.split(',');
      startSession('Luyện môn yếu (sau đề chính thức)', C.buildPractice(KQ.questions, { subjects: subs, filter: 'weak', count: 20 }, S.progress, S.bookmarks), 'practice');
    },
    'open-result': (el) => go('#/result/' + encodeURIComponent(el.dataset.id)),
    'result-filter': (el) => {
      ui.resultFilter = el.dataset.v;
      rerender();
    },
    'gloss-mode': (el) => {
      ui.gloss.mode = el.dataset.v;
      ui.gloss.idx = 0;
      ui.gloss.flip = false;
      rerender();
    },
    'gloss-flip': () => {
      ui.gloss.flip = !ui.gloss.flip;
      refreshGloss();
    },
    'gloss-step': (el) => {
      const n = glossFiltered().length;
      ui.gloss.idx = (ui.gloss.idx + Number(el.dataset.v) + n) % n;
      ui.gloss.flip = false;
      refreshGloss();
    },
    'gloss-shuffle': () => {
      ui.gloss.order = C.shuffle(glossFiltered().map((_, i) => i));
      ui.gloss.idx = 0;
      ui.gloss.flip = false;
      refreshGloss();
    },
    export: () => {
      const blob = new Blob([JSON.stringify(Object.assign({ app: 'kaigoshi', exported: new Date().toISOString() }, S), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `kaigoshi-backup-${C.dayKey(Date.now())}.json`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 500);
      toast('Đã xuất file sao lưu.');
    },
    reset: async () => {
      if (!(await confirmModal('Xóa <b>toàn bộ</b> lịch sử học, câu đã lưu, ghi chú và cài đặt? Không thể hoàn tác.', 'Xóa tất cả', true))) return;
      S = freshState();
      save();
      applyAppearance();
      toast('Đã xóa dữ liệu.');
      go('#/');
    }
  };

  // ---------- event wiring ----------
  $app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !$app.contains(el) || el.disabled) return;
    const fn = ACTIONS[el.dataset.action];
    if (fn) {
      e.preventDefault();
      fn(el, e);
    }
  });
  $app.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.setting) {
      const key = t.dataset.setting;
      let v = t.type === 'checkbox' ? t.checked : t.value;
      if (['dailyGoal', 'passRate', 'ttsRate'].includes(key)) v = Number(v);
      setSetting(key, v);
      toast('Đã lưu cài đặt');
      return;
    }
    if (t.closest('#practice-form')) updatePracticeAvail();
    if (t.id === 'gloss-subject') {
      ui.gloss.subject = t.value;
      ui.gloss.idx = 0;
      ui.gloss.order = null;
      refreshGloss();
    }
    if (t.id === 'import-file' && t.files && t.files[0]) importFile(t.files[0]);
  });
  let inputTimer;
  $app.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.note) {
      const id = t.dataset.note;
      const v = t.value;
      clearTimeout(inputTimer);
      inputTimer = setTimeout(() => {
        if (v.trim()) S.notes[id] = v;
        else delete S.notes[id];
        save();
      }, 300);
    } else if (t.id === 'search-input') {
      ui.searchQuery = t.value;
      clearTimeout(inputTimer);
      inputTimer = setTimeout(() => {
        const box = document.getElementById('search-results');
        if (box) box.innerHTML = searchResults();
      }, 180);
    } else if (t.id === 'gloss-input') {
      ui.gloss.q = t.value;
      ui.gloss.idx = 0;
      ui.gloss.order = null;
      clearTimeout(inputTimer);
      inputTimer = setTimeout(refreshGloss, 180);
    }
  });
  function importFile(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== 'object' || !data.progress || !data.settings) throw new Error('format');
        if (!(await confirmModal('Thay thế dữ liệu hiện tại bằng dữ liệu trong file sao lưu?', 'Nhập dữ liệu', true))) return;
        const f = freshState();
        ['progress', 'bookmarks', 'notes', 'history', 'activity', 'session', 'exam'].forEach((k) => {
          if (data[k] !== undefined) f[k] = data[k];
        });
        f.settings = Object.assign({}, DEFAULTS, data.settings);
        S = sanitize(f);
        save();
        applyAppearance();
        toast('Đã nhập dữ liệu.');
        rerender();
      } catch (err) {
        toast('File không hợp lệ.');
      }
    };
    reader.readAsText(file);
  }

  // keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || document.querySelector('.modal-back')) return;
    const cur = current();
    if (!cur) return;
    const k = e.key;
    if (/^[1-5]$/.test(k)) {
      e.preventDefault();
      choosePosition(Number(k) - 1);
    } else if (k === 'Enter' || k === 'ArrowRight') {
      if (cur.kind === 'single') return;
      if (k === 'Enter' && e.target.closest && e.target.closest('button,a,summary')) return; // let focused control handle Enter
      e.preventDefault();
      if (cur.kind === 'quiz' && S.session.pending != null && !S.session.answers[cur.q.id]) ACTIONS.confirm();
      else if (cur.kind === 'exam' && k === 'Enter' && S.exam.idx === S.exam.qids.length - 1) confirmExamSubmit();
      else move(1);
    } else if (k === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    } else if (k === 't' || k === 'T') ACTIONS['toggle-vi']();
    else if (k === 'r' || k === 'R') ACTIONS['toggle-furigana']();
    else if (k === 'b' || k === 'B') toggleBookmark(cur.q.id);
    else if ((k === 'f' || k === 'F') && cur.kind === 'exam') ACTIONS.flag();
    else if (k === 's' || k === 'S') ACTIONS['speak-q']();
  });

  // chart tooltips
  const tip = document.getElementById('chart-tip');
  function showTip(el, x, y) {
    tip.textContent = el.getAttribute('data-tip');
    tip.style.whiteSpace = 'pre-line';
    tip.style.display = 'block';
    const w = tip.offsetWidth;
    tip.style.left = Math.min(window.innerWidth - w - 8, Math.max(8, x + 12)) + 'px';
    tip.style.top = y - tip.offsetHeight - 12 + 'px';
  }
  $app.addEventListener('mousemove', (e) => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (el) showTip(el, e.clientX, e.clientY);
    else tip.style.display = 'none';
  });
  $app.addEventListener('mouseleave', () => (tip.style.display = 'none'));
  $app.addEventListener('touchstart', (e) => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (el) {
      const t = e.touches[0];
      showTip(el, t.clientX, t.clientY);
    } else tip.style.display = 'none';
  }, { passive: true });

  window.addEventListener('hashchange', () => render(true));
  window.addEventListener('storage', (e) => {
    if (e.key === STORE_KEY) {
      S = loadState();
      rerender();
    }
  });

  // ---------- boot ----------
  applyAppearance();
  render(true);

  // test hook (used only by js/selftest.js)
  window.KQApp = {
    get state() {
      return S;
    },
    render: rerender,
    reset() {
      S = freshState();
      ui.single = null;
      ui.viOpen = false;
      save();
      applyAppearance();
    },
    go,
    actions: ACTIONS,
    QMAP,
    STORE_KEY
  };
  if (SELFTEST) {
    const sc = document.createElement('script');
    sc.src = 'js/selftest.js';
    document.body.appendChild(sc);
  }
})();
