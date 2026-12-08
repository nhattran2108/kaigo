#!/usr/bin/env node
// 問題データ検証スクリプト
// Usage: node tools/validate.mjs            (all files)
//        node tools/validate.mjs data/questions/kihon_1.js [...]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const QDIR = join(ROOT, 'data', 'questions');

export function loadAll(files) {
  const ctx = { console };
  ctx.globalThis = ctx;
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(readFileSync(join(ROOT, 'data', 'subjects.js'), 'utf8'), ctx, { filename: 'subjects.js' });
  const off = join(ROOT, 'data', 'official_exams.js');
  if (existsSync(off)) vm.runInContext(readFileSync(off, 'utf8'), ctx, { filename: 'official_exams.js' });
  const perFile = {};
  for (const f of files) {
    const before = ctx.KQ.questions.length;
    const beforeCases = Object.keys(ctx.KQ.cases).length;
    vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
    perFile[f] = {
      questions: ctx.KQ.questions.slice(before),
      cases: Object.keys(ctx.KQ.cases).length - beforeCases,
    };
  }
  return { KQ: ctx.KQ, perFile };
}

export function listQuestionFiles() {
  return readdirSync(QDIR)
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => join(QDIR, f));
}

const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;
const KANA = /^[ぁ-ゟ゠-ヿー・]+$/;
const KANJI = /[㐀-鿿豈-﫿々〆ヶ]/;

/** Returns list of problems in a ruby-annotated string. */
export function checkRuby(str, { requireRuby = true } = {}) {
  const errs = [];
  if (typeof str !== 'string' || !str.trim()) return ['empty string'];
  let m;
  RUBY.lastIndex = 0;
  while ((m = RUBY.exec(str))) {
    if (!KANA.test(m[2])) errs.push(`reading not kana: {${m[1]}|${m[2]}}`);
    if (!KANJI.test(m[1])) errs.push(`base has no kanji: {${m[1]}|${m[2]}}`);
  }
  const stripped = str.replace(RUBY, '');
  if (/[{}|]/.test(stripped)) errs.push(`stray brace/pipe: ${str.slice(0, 60)}…`);
  if (requireRuby) {
    const bare = stripped.match(/[㐀-鿿々]+/g);
    if (bare) errs.push(`kanji without furigana: ${[...new Set(bare)].slice(0, 8).join(' ')}`);
  }
  return errs;
}

export function validate(KQ) {
  const errors = [];
  const warnings = [];
  const subjectIds = new Set(KQ.subjects.map((s) => s.id));
  const ids = new Set();
  const stems = new Map();

  for (const q of KQ.questions) {
    const where = q && q.id ? q.id : JSON.stringify(q).slice(0, 40);
    const err = (m) => errors.push(`${where}: ${m}`);
    const warn = (m) => warnings.push(`${where}: ${m}`);
    if (!q.id || !/^([a-z]+|k\d{2})-\d{3}$/.test(q.id)) err('bad id format');
    if (ids.has(q.id)) err('duplicate id');
    ids.add(q.id);
    if (!subjectIds.has(q.subject)) err(`unknown subject ${q.subject}`);
    else if (q.official) {
      const want = `k${q.official.kai}-${String(q.official.no).padStart(3, '0')}`;
      if (q.id !== want) err(`official id must be ${want}`);
    } else if (!q.id.startsWith(q.subject + '-')) err('id prefix does not match subject');
    if (q.acceptAlso && (!Array.isArray(q.acceptAlso) || q.acceptAlso.some((x) => !Number.isInteger(x) || x < 0 || x > 4 || x === q.answer)))
      err('acceptAlso must be other option indexes 0-4');
    if (![1, 2, 3].includes(q.level)) err('level must be 1|2|3');
    if (!Array.isArray(q.tags) || q.tags.length < 1 || q.tags.length > 4) err('tags must have 1-4 items');
    if (!Array.isArray(q.options) || q.options.length !== 5) err('options must have 5 items');
    if (!Array.isArray(q.options_vi) || q.options_vi.length !== 5) err('options_vi must have 5 items');
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) err('answer must be 0-4');
    for (const k of ['q', 'q_vi', 'exp', 'exp_vi']) if (typeof q[k] !== 'string' || q[k].trim().length < 5) err(`missing ${k}`);
    if (errors.length && errors[errors.length - 1].startsWith(where + ': missing')) continue;

    for (const e of checkRuby(q.q)) err(`q ${e}`);
    (q.options || []).forEach((o, i) => checkRuby(o).forEach((e) => err(`option${i + 1} ${e}`)));
    for (const e of checkRuby(q.exp, { requireRuby: false })) err(`exp ${e}`);
    for (const k of ['q_vi', 'exp_vi']) if (/[{}]/.test(q[k])) err(`${k} contains brace`);
    (q.options_vi || []).forEach((o, i) => {
      if (typeof o !== 'string' || !o.trim()) err(`options_vi${i + 1} empty`);
      else if (/[{}]/.test(o)) err(`options_vi${i + 1} contains brace`);
    });
    const plainOpts = (q.options || []).map((o) => String(o).replace(RUBY, '$1'));
    if (new Set(plainOpts).size !== plainOpts.length) err('duplicate options');

    const expPlain = q.exp.replace(RUBY, '$1');
    const m = expPlain.match(/^正解は\s*([1-5])/);
    if (!m) err('exp must start with 「正解はN」');
    else if (Number(m[1]) !== q.answer + 1) err(`exp says 正解は${m[1]} but answer is ${q.answer + 1}`);
    const mv = q.exp_vi.match(/^Đáp án đúng là\s*([1-5])/i);
    if (!mv) err('exp_vi must start with "Đáp án đúng là N"');
    else if (Number(mv[1]) !== q.answer + 1) err(`exp_vi says ${mv[1]} but answer is ${q.answer + 1}`);

    if (!Array.isArray(q.vocab) || q.vocab.length < 1) warn('no vocab');
    else
      q.vocab.forEach((v, i) => {
        if (!v.w || !v.r || !v.vi) err(`vocab${i + 1} incomplete`);
        else if (!KANA.test(v.r.replace(/\s/g, ''))) err(`vocab${i + 1} reading not kana: ${v.r}`);
      });

    if (q.caseId && !KQ.cases[q.caseId]) err(`caseId ${q.caseId} not found`);
    const stem = q.q.replace(RUBY, '$1');
    if (stems.has(stem) && !q.caseId) warn(`same stem as ${stems.get(stem)}`);
    stems.set(stem, q.id);
  }

  // ---- official past questions: verbatim + official key ----
  errors.push(...validateOfficial(KQ));

  for (const c of Object.values(KQ.cases)) {
    if (!c.id || !c.text || !c.text_vi) errors.push(`case ${c.id}: missing id/text/text_vi`);
    else for (const e of checkRuby(c.text)) errors.push(`case ${c.id}: ${e}`);
    if (!KQ.questions.some((q) => q.caseId === c.id)) warnings.push(`case ${c.id}: no question references it`);
  }
  return { errors, warnings };
}

const plain = (s) => String(s == null ? '' : s).replace(RUBY, '$1');

/** Past questions must match the extracted official text character-for-character (after removing furigana). */
export function validateOfficial(KQ) {
  const errors = [];
  const rawCache = {};
  const rawCases = {};
  const raw = (kai) => {
    if (!(kai in rawCache)) {
      const f = join(ROOT, 'data', 'kakomon', 'raw', `k${kai}.json`);
      const fc = join(ROOT, 'data', 'kakomon', 'raw', `k${kai}_cases.json`);
      rawCache[kai] = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null;
      rawCases[kai] = existsSync(fc) ? JSON.parse(readFileSync(fc, 'utf8')) : [];
    }
    return rawCache[kai];
  };
  const exams = KQ.officialExams || [];
  for (const q of KQ.questions) {
    if (!q.official) continue;
    const { kai, no } = q.official;
    const err = (m) => errors.push(`${q.id}: ${m}`);
    const list = raw(kai);
    if (!list) {
      err(`raw data/kakomon/raw/k${kai}.json missing`);
      continue;
    }
    const r = list.find((x) => x.no === no);
    if (!r) {
      err('not found in raw');
      continue;
    }
    if (plain(q.q) !== r.stem) err('stem differs from official text');
    (r.options || []).forEach((o, i) => {
      if (plain(q.options[i]) !== o) err(`option${i + 1} differs from official text`);
    });
    if ((r.note || '') !== plain(q.qnote || '')) err('qnote differs from official （注） text');
    if (q.subject !== r.subject) err(`subject ${q.subject} ≠ official ${r.subject}`);
    if ((q.caseId || null) !== (r.caseId || null)) err(`caseId ${q.caseId} ≠ official ${r.caseId}`);
    if (!!q.figure !== !!r.figure) err('figure flag differs from raw');
    const ex = exams.find((e) => e.kai === kai);
    if (ex) {
      const key = ex.answers[no - 1];
      const keys = Array.isArray(key) ? key : [key];
      const mine = [q.answer + 1].concat((q.acceptAlso || []).map((x) => x + 1)).sort();
      if (key !== 0 && JSON.stringify(mine) !== JSON.stringify(keys.slice().sort())) err(`answer ${mine} ≠ official ${keys}`);
    }
  }
  for (const c of Object.values(KQ.cases)) {
    const m = /^k(\d{2})-case-/.exec(c.id);
    if (!m) continue;
    raw(Number(m[1]));
    const rc = (rawCases[Number(m[1])] || []).find((x) => x.id === c.id);
    if (!rc) errors.push(`case ${c.id}: not in raw cases`);
    else if (plain(c.text) !== rc.text) errors.push(`case ${c.id}: text differs from official text`);
  }
  return errors;
}

export function answerDistribution(questions) {
  const d = [0, 0, 0, 0, 0];
  for (const q of questions) if (Number.isInteger(q.answer)) d[q.answer]++;
  return d;
}

// ---- CLI ----
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const files = args.length ? args.map((a) => resolve(a)) : listQuestionFiles();
  let KQ;
  try {
    ({ KQ } = loadAll(files));
  } catch (e) {
    console.error('LOAD ERROR (invalid JS?):', e.message);
    process.exit(1);
  }
  const { errors, warnings } = validate(KQ);
  const bySubject = {};
  for (const q of KQ.questions) bySubject[q.subject] = (bySubject[q.subject] || 0) + 1;
  console.log('Questions:', KQ.questions.length, 'Cases:', Object.keys(KQ.cases).length);
  console.log('By subject:', bySubject);
  console.log('Answer position distribution (1..5):', answerDistribution(KQ.questions).join(' / '));
  for (const w of warnings) console.log('WARN ', w);
  for (const e of errors) console.log('ERROR', e);
  console.log(errors.length ? `✗ ${errors.length} error(s)` : '✓ OK');
  process.exit(errors.length ? 1 : 0);
}
