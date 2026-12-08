#!/usr/bin/env node
// data/questions/*.js を index.html の <script> タグとして登録する
import { readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { loadAll, listQuestionFiles, validate } from './validate.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const files = listQuestionFiles();
const { KQ } = loadAll(files);
const order = KQ.subjects.map((s) => s.id);
const key = (f) => {
  const m = basename(f).match(/^([a-z]+)_(\d+)\.js$/);
  return m ? [order.indexOf(m[1]), Number(m[2])] : [999, 0];
};
files.sort((a, b) => {
  const [sa, na] = key(a);
  const [sb, nb] = key(b);
  return sa - sb || na - nb;
});

const { errors } = validate(KQ);
if (errors.length) {
  console.error(`✗ ${errors.length} validation error(s). Run: node tools/validate.mjs`);
  process.exit(1);
}

const indexPath = join(ROOT, 'index.html');
const html = readFileSync(indexPath, 'utf8');
const start = html.indexOf('<!-- QUESTIONS:START');
const endMarker = '<!-- QUESTIONS:END -->';
const end = html.indexOf(endMarker);
if (start < 0 || end < 0) throw new Error('markers not found in index.html');
const startLineEnd = html.indexOf('-->', start) + 3;
const tags = files.map((f) => `  <script src="data/questions/${basename(f)}"></script>`).join('\n');
const out = html.slice(0, startLineEnd) + '\n' + tags + '\n  ' + html.slice(end);
writeFileSync(indexPath, out);
console.log(`✓ index.html updated: ${files.length} files, ${KQ.questions.length} questions`);
