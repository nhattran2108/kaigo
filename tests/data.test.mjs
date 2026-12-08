// 問題データの整合性テスト
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { loadAll, listQuestionFiles, validate, answerDistribution, checkRuby } from '../tools/validate.mjs';

const files = listQuestionFiles();
const { KQ } = loadAll(files);

test('validator: ruby checker catches mistakes', () => {
  assert.deepEqual(checkRuby('{介護|かいご}する'), []);
  assert.ok(checkRuby('介護する').length, 'bare kanji');
  assert.ok(checkRuby('{介護|kaigo}').length, 'non-kana reading');
  assert.ok(checkRuby('{介護|かいご').length, 'unbalanced');
});

test('question bank passes validation (schema, furigana, explanations)', () => {
  const { errors } = validate(KQ);
  assert.deepEqual(errors.slice(0, 20), [], `${errors.length} errors`);
});

test('every subject has at least the official exam count (full mock possible)', () => {
  const by = {};
  KQ.questions.forEach((q) => (by[q.subject] = (by[q.subject] || 0) + 1));
  for (const s of KQ.subjects) assert.ok((by[s.id] || 0) >= s.count, `${s.id}: ${by[s.id] || 0} < ${s.count}`);
  assert.ok(KQ.questions.length >= 600, 'total ' + KQ.questions.length);
});

test('answer positions are balanced per subject (no position > 35% or < 8%)', () => {
  for (const s of KQ.subjects) {
    const qs = KQ.questions.filter((q) => q.subject === s.id);
    if (qs.length < 10) continue;
    const d = answerDistribution(qs);
    d.forEach((n, i) => {
      const r = n / qs.length;
      assert.ok(r <= 0.35 && r >= 0.08, `${s.id} position ${i + 1}: ${n}/${qs.length}`);
    });
  }
});

test('総合問題 consists of 3-question cases', () => {
  const sogo = KQ.questions.filter((q) => q.subject === 'sogo');
  const byCase = {};
  sogo.forEach((q) => {
    assert.ok(q.caseId, q.id + ' missing caseId');
    byCase[q.caseId] = (byCase[q.caseId] || 0) + 1;
  });
  Object.entries(byCase).forEach(([c, n]) => assert.equal(n, 3, c));
});

test('index.html loads every question file', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const f of files) assert.ok(html.includes(`data/questions/${basename(f)}`), basename(f) + ' not in index.html (run node tools/build.mjs)');
});

test('stems are unique', () => {
  const seen = new Map();
  for (const q of KQ.questions) {
    if (q.caseId) continue;
    const k = q.q.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1');
    assert.ok(!seen.has(k), `${q.id} duplicates ${seen.get(k)}`);
    seen.set(k, q.id);
  }
});
