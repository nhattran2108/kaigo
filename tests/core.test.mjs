// node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const C = require('../js/core.js');
const KQ = require('../data/subjects.js');

const DAY = C.DAY;
const NOW = new Date(2026, 11, 8, 10, 0, 0).getTime();

function mkQ(id, subject, extra = {}) {
  return { id, subject, level: 2, tags: ['t'], q: 'q' + id, q_vi: 'v', options: ['a', 'b', 'c', 'd', 'e'], options_vi: ['a', 'b', 'c', 'd', 'e'], answer: 1, exp: '正解は2。', exp_vi: 'Đáp án đúng là 2.', vocab: [], ...extra };
}

test('rubyToHtml renders ruby, escapes HTML, strips when off', () => {
  assert.equal(C.rubyToHtml('{介護|かいご}を<b>', true), '<ruby>介護<rt>かいご</rt></ruby>を&lt;b&gt;');
  assert.equal(C.rubyToHtml('{介護|かいご}を', false), '介護を');
  assert.equal(C.rubyToHtml('a\nb', false), 'a<br>b');
  assert.equal(C.stripRuby('{利用者|りようしゃ}の{尊厳|そんげん}'), '利用者の尊厳');
});

test('parseExplanation splits general and per-option notes', () => {
  const p = C.parseExplanation('正解は3。理由です。\n1：誤り1\n2：誤り2\n続き\n4: 誤り4');
  assert.equal(p.general, '理由です。');
  assert.equal(p.perOption[0], '誤り1');
  assert.equal(p.perOption[1], '誤り2\n続き');
  assert.equal(p.perOption[3], '誤り4');
  const v = C.parseExplanation('Đáp án đúng là 3. Lý do.\n1: sai');
  assert.equal(v.general, 'Lý do.');
  assert.equal(v.perOption[0], 'sai');
});

test('normalize removes Vietnamese diacritics and ruby', () => {
  assert.equal(C.normalize('Chăm sóc Đặc biệt'), 'cham soc dac biet');
  assert.equal(C.normalize('{介護|かいご}ＡＢ'), '介護ab');
});

test('recordAnswer: Leitner boxes and due dates', () => {
  const p = {};
  let r = C.recordAnswer(p, 'x', true, NOW);
  assert.equal(r.box, 1);
  assert.equal(r.due, C.startOfDay(NOW) + 1 * DAY);
  r = C.recordAnswer(p, 'x', true, NOW);
  assert.equal(r.box, 2);
  assert.equal(r.due, C.startOfDay(NOW) + 3 * DAY);
  r = C.recordAnswer(p, 'x', false, NOW);
  assert.equal(r.box, 0);
  assert.equal(r.due, NOW);
  assert.equal(r.seen, 3);
  assert.equal(r.correct, 2);
  assert.equal(r.wrong, 1);
  for (let i = 0; i < 10; i++) C.recordAnswer(p, 'x', true, NOW);
  assert.equal(p.x.box, C.INTERVALS.length - 1, 'box is capped');
});

test('dueQuestions: wrong now, previously-wrong after interval, never-wrong excluded', () => {
  const qs = [mkQ('a-001', 'kihon'), mkQ('a-002', 'kihon'), mkQ('a-003', 'kihon'), mkQ('a-004', 'kihon')];
  const p = {};
  C.recordAnswer(p, 'a-001', false, NOW); // wrong → due now
  C.recordAnswer(p, 'a-002', false, NOW - 5 * DAY);
  C.recordAnswer(p, 'a-002', true, NOW - 5 * DAY); // due after 1 day → due
  C.recordAnswer(p, 'a-003', true, NOW); // never wrong
  const due = C.dueQuestions(qs, p, NOW).map((q) => q.id);
  assert.deepEqual(due, ['a-001', 'a-002']);
});

test('streak counts consecutive days ending today or yesterday', () => {
  const k = (d) => C.dayKey(NOW - d * DAY);
  assert.equal(C.streak({}, NOW), 0);
  assert.equal(C.streak({ [k(0)]: 3, [k(1)]: 2, [k(3)]: 1 }, NOW), 2);
  assert.equal(C.streak({ [k(1)]: 2, [k(2)]: 1 }, NOW), 2, 'nothing today yet keeps streak');
});

test('daysUntil', () => {
  assert.equal(C.daysUntil('2026-12-18', NOW), 10);
  assert.equal(C.daysUntil('', NOW), null);
  assert.equal(C.daysUntil('bad', NOW), null);
});

test('pickUnits keeps cases together and never exceeds count', () => {
  const qs = [];
  for (let c = 1; c <= 4; c++) for (let i = 1; i <= 3; i++) qs.push(mkQ(`sogo-${c}${i}0`.slice(0, 8), 'sogo', { id: `sogo-${String(c * 10 + i).padStart(3, '0')}`, caseId: 'c' + c }));
  for (let seed = 1; seed < 30; seed++) {
    const units = C.pickUnits(qs, 7, C.mulberry32(seed));
    const flat = units.flat();
    assert.ok(flat.length <= 7);
    assert.equal(flat.length, 7, 'fills up to count (partial case allowed)');
    // first two units are whole cases of 3
    assert.equal(units[0].length, 3);
    assert.ok(units[0].every((q) => q.caseId === units[0][0].caseId));
  }
});

test('buildMockExam follows official distribution and order', () => {
  const qs = [];
  KQ.subjects.forEach((s) => {
    for (let i = 1; i <= s.count + 5; i++) qs.push(mkQ(`${s.id}-${String(i).padStart(3, '0')}`, s.id));
  });
  const exam = C.buildMockExam(qs, KQ.subjects, { scale: 1, seed: 42 });
  assert.equal(exam.length, 125);
  const by = {};
  exam.forEach((q) => (by[q.subject] = (by[q.subject] || 0) + 1));
  KQ.subjects.forEach((s) => assert.equal(by[s.id], s.count, s.id));
  // subject blocks appear in KQ.subjects order
  const order = [...new Set(exam.map((q) => q.subject))];
  assert.deepEqual(order, KQ.subjects.map((s) => s.id));
  const mini = C.buildMockExam(qs, KQ.subjects, { scale: 0.2, seed: 1 });
  assert.ok(mini.length >= 20 && mini.length <= 30, 'mini size ' + mini.length);
  assert.equal(new Set(exam.map((q) => q.id)).size, 125, 'no duplicates');
});

test('total official question count = 125 and 11 groups', () => {
  assert.equal(KQ.subjects.reduce((a, s) => a + s.count, 0), 125);
  assert.equal(new Set(KQ.subjects.map((s) => s.group)).size, 11);
  assert.equal(KQ.groups.length, 11);
});

test('gradeExam: pass line and zero-score group rule', () => {
  const qs = [];
  KQ.subjects.forEach((s) => {
    for (let i = 1; i <= s.count; i++) qs.push(mkQ(`${s.id}-${String(i).padStart(3, '0')}`, s.id));
  });
  const all = {};
  qs.forEach((q) => (all[q.id] = q.answer));
  let g = C.gradeExam(qs, all, KQ.subjects, KQ.groups, 0.6);
  assert.equal(g.correct, 125);
  assert.equal(g.passLine, 75);
  assert.ok(g.passed);
  // fail all of 医療的ケア (group 10) but keep total high → still fails
  const noIryo = { ...all };
  qs.filter((q) => q.subject === 'iryo').forEach((q) => (noIryo[q.id] = 0));
  g = C.gradeExam(qs, noIryo, KQ.subjects, KQ.groups, 0.6);
  assert.equal(g.correct, 120);
  assert.equal(g.passed, false);
  assert.equal(g.zeroGroups.length, 1);
  assert.equal(g.zeroGroups[0].id, KQ.subjects.find((s) => s.id === 'iryo').group);
  // songen+kihon share a group: zero in songen alone is fine
  const noSongen = { ...all };
  qs.filter((q) => q.subject === 'songen').forEach((q) => delete noSongen[q.id]);
  g = C.gradeExam(qs, noSongen, KQ.subjects, KQ.groups, 0.6);
  assert.ok(g.passed);
  // below pass line
  const few = {};
  qs.slice(0, 74).forEach((q) => (few[q.id] = q.answer));
  assert.equal(C.gradeExam(qs, few, KQ.subjects, KQ.groups, 0.6).passed, false);
});

test('gradeOfficial: keys incl. multiple accepted and 全員正解, pass mark + 科目群 rule', () => {
  const ranges = [];
  let from = 1;
  KQ.subjects.forEach((s) => {
    ranges.push({ subject: s.id, from, to: from + s.count - 1 });
    from += s.count;
  });
  const answers = Array.from({ length: 125 }, (_, i) => (i % 5) + 1);
  answers[9] = [1, 3]; // multiple accepted
  answers[10] = 0; // 全員正解
  const exam = { kai: 99, answers, ranges, passMark: { points: 75, total: 125 } };
  const all = {};
  answers.forEach((k, i) => (all[i + 1] = Array.isArray(k) ? k[1] : k === 0 ? 2 : k));
  let g = C.gradeOfficial(exam, all, KQ.subjects, KQ.groups);
  assert.equal(g.correct, 125);
  assert.equal(g.passed, true);
  assert.equal(C.officialSubjectOf(exam, 1), 'songen');
  assert.equal(C.officialSubjectOf(exam, 125), 'sogo');
  // unanswered 全員正解 question still counts
  const blank = C.gradeOfficial(exam, {}, KQ.subjects, KQ.groups);
  assert.equal(blank.correct, 1);
  assert.equal(blank.passed, false);
  // high score but 医療的ケア group zero → fail
  const noIryo = { ...all };
  ranges.find((r) => r.subject === 'iryo');
  const r = ranges.find((x) => x.subject === 'iryo');
  for (let q = r.from; q <= r.to; q++) noIryo[q] = ((answers[q - 1] % 5) + 1);
  g = C.gradeOfficial(exam, noIryo, KQ.subjects, KQ.groups);
  assert.equal(g.correct, 120);
  assert.equal(g.passed, false);
  assert.equal(g.zeroGroups[0].id, KQ.subjects.find((s) => s.id === 'iryo').group);
  // no pass mark published → passed null
  assert.equal(C.gradeOfficial({ ...exam, passMark: null }, all, KQ.subjects, KQ.groups).passed, null);
});

test('buildPractice filters', () => {
  const qs = [mkQ('kihon-001', 'kihon'), mkQ('kihon-002', 'kihon'), mkQ('shakai-001', 'shakai')];
  const p = {};
  C.recordAnswer(p, 'kihon-001', false, NOW);
  C.recordAnswer(p, 'kihon-002', true, NOW);
  assert.deepEqual(C.buildPractice(qs, { subjects: ['kihon'], filter: 'wrong', seed: 1 }, p, {}).map((q) => q.id), ['kihon-001']);
  assert.deepEqual(C.buildPractice(qs, { filter: 'new', seed: 1 }, p, {}).map((q) => q.id), ['shakai-001']);
  assert.deepEqual(C.buildPractice(qs, { filter: 'bookmark', seed: 1 }, p, { 'kihon-002': 1 }).map((q) => q.id), ['kihon-002']);
  assert.equal(C.buildPractice(qs, { count: 2, seed: 3 }, p, {}).length, 2);
  assert.deepEqual(C.buildPractice(qs, { order: 'seq' }, p, {}).map((q) => q.id), ['kihon-001', 'kihon-002', 'shakai-001']);
});

test('isCorrect + acceptAlso; source/kai filters; passPoints override', () => {
  const k = mkQ('k36-046', 'ninchi', { answer: 3, acceptAlso: [4], official: { kai: 36, no: 46 } });
  assert.ok(C.isCorrect(k, 3));
  assert.ok(C.isCorrect(k, 4));
  assert.ok(!C.isCorrect(k, 0));
  assert.ok(!C.isCorrect(k, undefined));
  const own = mkQ('ninchi-001', 'ninchi');
  const k38 = mkQ('k38-081', 'ninchi', { official: { kai: 38, no: 81 } });
  const all = [k, own, k38];
  assert.deepEqual(C.buildPractice(all, { source: 'original', order: 'seq' }).map((q) => q.id), ['ninchi-001']);
  assert.deepEqual(C.buildPractice(all, { source: 'kakomon', order: 'seq' }).map((q) => q.id), ['k36-046', 'k38-081']);
  assert.deepEqual(C.buildPractice(all, { kai: 38, order: 'seq' }).map((q) => q.id), ['k38-081']);
  const g = C.gradeExam([k, own], { 'k36-046': 4, 'ninchi-001': 1 }, KQ.subjects, KQ.groups, 0.6, 1);
  assert.equal(g.correct, 2);
  assert.equal(g.passLine, 1);
});

test('searchQuestions matches JP, VI without diacritics, vocab', () => {
  const qs = [mkQ('kihon-001', 'kihon', { q: '{褥瘡|じょくそう}の{予防|よぼう}', q_vi: 'Phòng ngừa loét do tì đè', vocab: [{ w: '褥瘡', r: 'じょくそう', vi: 'loét' }] }), mkQ('kihon-002', 'kihon')];
  assert.equal(C.searchQuestions(qs, '褥瘡').length, 1);
  assert.equal(C.searchQuestions(qs, 'phong ngua').length, 1);
  assert.equal(C.searchQuestions(qs, 'じょくそう').length, 1);
  assert.equal(C.searchQuestions(qs, '').length, 0);
});

test('buildGlossary dedupes by word and tracks subjects', () => {
  const qs = [
    mkQ('kihon-001', 'kihon', { vocab: [{ w: '尊厳', r: 'そんげん', vi: 'tôn nghiêm' }] }),
    mkQ('songen-001', 'songen', { vocab: [{ w: '尊厳', r: 'そんげん', vi: 'tôn nghiêm' }, { w: '自立', r: 'じりつ', vi: 'tự lập' }] })
  ];
  const g = C.buildGlossary(qs);
  assert.equal(g.length, 2);
  const s = g.find((x) => x.w === '尊厳');
  assert.deepEqual(s.subjects, ['kihon', 'songen']);
  assert.deepEqual(s.qids, ['kihon-001', 'songen-001']);
});

test('optionOrder is a permutation', () => {
  assert.deepEqual(C.optionOrder(5, false), [0, 1, 2, 3, 4]);
  const o = C.optionOrder(5, true, C.mulberry32(9));
  assert.deepEqual([...o].sort(), [0, 1, 2, 3, 4]);
});

test('formatDuration', () => {
  assert.equal(C.formatDuration(65000), '1:05');
  assert.equal(C.formatDuration(3 * 3600000 + 40 * 60000), '3:40:00');
  assert.equal(C.formatDuration(-5), '0:00');
});
