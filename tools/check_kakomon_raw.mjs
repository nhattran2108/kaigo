#!/usr/bin/env node
// 公式過去問（第36〜38回）の原文データ data/kakomon/raw/ の構造チェック
// Usage: node tools/check_kakomon_raw.mjs
import { readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'data', 'kakomon', 'raw');

const ctx = {};
ctx.globalThis = ctx;
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(join(ROOT, 'data', 'official_exams.js'), 'utf8'), ctx, { filename: 'official_exams.js' });
const exams = ctx.KQ.officialExams;

let errors = 0;
const err = (m) => { errors++; console.log('  NG ' + m); };
const BAD = /[｛｝⟦⟧⟨⟩\u0001 �]|  |^\s|\s$/;

for (const kai of [36, 37, 38]) {
  const exam = exams.find((e) => e.kai === kai);
  const qs = JSON.parse(readFileSync(join(RAW, `k${kai}.json`), 'utf8'));
  const cases = JSON.parse(readFileSync(join(RAW, `k${kai}_cases.json`), 'utf8'));
  const caseById = new Map(cases.map((c) => [c.id, c]));
  const subjOf = (n) => (exam.ranges.find((r) => n >= r.from && n <= r.to) || {}).subject;
  console.log(`第${kai}回: ${qs.length}問, 事例 ${cases.length}件`);
  if (qs.length !== 125) err(`${kai}: entries ${qs.length} != 125`);
  qs.forEach((q, i) => {
    const id = `${kai}-${q.no}`;
    if (q.kai !== kai) err(`${id}: kai`);
    if (q.no !== i + 1) err(`${id}: number order (index ${i})`);
    if (q.subject !== subjOf(q.no)) err(`${id}: subject ${q.subject} != ranges ${subjOf(q.no)}`);
    if (typeof q.stem !== 'string' || !q.stem) err(`${id}: empty stem`);
    else {
      if (!/選びなさい。$/.test(q.stem)) err(`${id}: stem does not end with 選びなさい。`);
      if (q.stem.split('\n').some((p) => BAD.test(p))) err(`${id}: stem has bad chars/spacing`);
    }
    if (!Array.isArray(q.options) || q.options.length !== 5) err(`${id}: options length`);
    else q.options.forEach((o, k) => {
      if (typeof o !== 'string' || !o.trim()) err(`${id}: option ${k + 1} empty`);
      else if (BAD.test(o) || o.includes('\n')) err(`${id}: option ${k + 1} bad chars/spacing`);
      else if (/^[1-5１-５][\s　]/.test(o)) err(`${id}: option ${k + 1} still has its number`);
    });
    if (typeof q.figure !== 'boolean') err(`${id}: figure not boolean`);
    if (q.figure !== (typeof q.figureNote === 'string' && q.figureNote.length > 0)) err(`${id}: figure/figureNote mismatch`);
    if (q.caseId !== null) {
      const c = caseById.get(q.caseId);
      if (!c) err(`${id}: caseId ${q.caseId} not found`);
      else if (!c.questions.includes(q.no)) err(`${id}: case ${q.caseId} does not list this question`);
    }
  });
  for (const c of cases) {
    if (c.kai !== kai) err(`${c.id}: kai`);
    if (c.id !== `k${kai}-case-${c.questions[0]}`) err(`${c.id}: id/questions mismatch`);
    if (!/^次の事例を読んで/.test(c.intro)) err(`${c.id}: intro`);
    if (!c.text || c.text.split('\n').some((p) => !p || BAD.test(p))) err(`${c.id}: text`);
    for (const n of c.questions) {
      const q = qs[n - 1];
      if (!q || q.caseId !== c.id) err(`${c.id}: question ${n} does not point back`);
    }
  }
  const figs = qs.filter((q) => q.figure).map((q) => q.no);
  console.log(`  figure: [${figs.join(', ')}]  note付き: [${qs.filter((q) => q.note).map((q) => q.no).join(', ')}]`);
}
console.log(errors ? `NG: ${errors} error(s)` : 'OK: all checks passed');
process.exit(errors ? 1 : 0);
