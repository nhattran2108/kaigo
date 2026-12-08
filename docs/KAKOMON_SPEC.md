# 公式過去問データ仕様 (Official past questions)

Basis: the official policy 「過去問題利用にあたっての留意事項等」 (https://www.sssc.or.jp/pastissues/index.html)
allows using past questions in apps **without permission**, on these conditions:

1. **Do not change the wording at all** (「過去問題の文言等について、変更は一切行わない」).
2. Own explanations must be clearly **unrelated to the センター** (the app shows a disclaimer automatically).
3. Some questions may no longer be valid due to later law changes — flag them.

## Source of truth

`data/kakomon/raw/k{36,37,38}.json` (+ `k{kai}_cases.json`) hold the extracted official text.
The validator (`tools/validate.mjs`) checks that, **after removing furigana**, `q`, every option and every case
`text` are **identical character-for-character** to the raw text, that `subject`/`caseId`/`figure` match,
and that `answer` (+ `acceptAlso`) equals the official key in `data/official_exams.js`.

## File & object format

Files: `data/questions/k{kai}_{n}.js` (e.g. `k38_1.js`), same JS wrapper as `docs/QUESTION_SPEC.md`.

```js
KQ.addCases([
  { id: 'k38-case-114', title: '第38回 問題114〜116', intro: '<raw intro verbatim>',
    text: '<raw case text verbatim, with {漢字|かな} furigana added>', text_vi: '<Vietnamese translation>' }
]);
KQ.addQuestions([
  {
    id: 'k38-012',                 // k{kai}-{no 3 digits}
    official: { kai: 38, no: 12 },
    subject: 'kihon',              // = raw.subject
    caseId: null,                  // = raw.caseId (omit or null when none)
    figure: false,                 // = raw.figure; figureNote: raw.figureNote when true
    // qnote: '<raw.note verbatim + furigana>',  // only when raw has a 「（注）…」 note; qnote_vi: translation
    level: 2, tags: ['…'],
    q: '<raw stem verbatim + furigana>',
    q_vi: '…',
    options: ['<raw option verbatim + furigana>', …5],
    options_vi: [ …5 ],
    answer: 2,                     // official key − 1 (0-based)
    // acceptAlso: [4],            // only when the official key accepts several answers (e.g. 第36回 問46)
    exp: '正解は3。…\n1：…\n2：…\n4：…\n5：…',   // own explanation (JP), same rules as QUESTION_SPEC
    exp_vi: 'Đáp án đúng là 3. …',
    vocab: [{ w, r, vi }],
    // outdated: 'Tiếng Việt: điểm đã thay đổi do luật …'  // only if the question/answer is no longer valid today
  }
]);
```

### Rules

- **Never edit the Japanese text.** Only insert furigana as `{漢字|かな}` around kanji words — the text outside the
  braces plus the base inside the braces must reproduce the raw string exactly (same punctuation, spaces,
  full-width characters, line breaks `\n`). Do not "fix" anything, even apparent typos.
- Furigana required on every kanji word in `q`, `options`, case `text` (validator enforces); readings in hiragana.
- Explanations/translations are the app's own work: accurate, based on law/practice **at the time of the exam**;
  if something has changed since, add `outdated` (Vietnamese) explaining the current rule.
- Figure questions (`figure: true`): the app links to the official PDF; write the explanation so it is useful
  with the PDF open, and do not describe the figure in a way that pretends to reproduce it.
