# 問題データ仕様 (Question data spec)

All question files live in `data/questions/` and are plain JavaScript files that call the global
`KQ.addQuestions([...])` (and optionally `KQ.addCases([...])`). They must load both in a browser
(`<script>`) and in Node (`require`). **No `import`/`export`, no other code.**

File naming: `data/questions/<subjectId>_<n>.js` (e.g. `kihon_1.js`, `kihon_2.js`).
Keep each file at **≤ 15 questions** so it can be written in one go.

## Question object

```js
KQ.addQuestions([
  {
    id: 'kihon-001',            // '<subjectId>-<3 digits>', unique, sequential per subject
    subject: 'kihon',           // one of the ids in data/subjects.js
    level: 2,                   // 1 = 基礎, 2 = 標準 (本試験レベル), 3 = 応用
    tags: ['社会福祉士及び介護福祉士法', '義務規定'],   // 1–3 short Japanese topic tags
    q: '{社会|しゃかい}{福祉士|ふくしし}{及|およ}び{介護|かいご}{福祉士|ふくしし}{法|ほう}に{規定|きてい}されている{介護|かいご}{福祉士|ふくしし}の{義務|ぎむ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về nghĩa vụ của 介護福祉士 được quy định trong Luật Nhân viên công tác xã hội và Nhân viên điều dưỡng phúc lợi.',
    options: [
      '{業務|ぎょうむ}{独占|どくせん}の{資格|しかく}であり、{資格|しかく}がない{者|もの}は{介護|かいご}を{行|おこな}ってはならない。',
      '{秘密|ひみつ}{保持|ほじ}{義務|ぎむ}は、{介護|かいご}{福祉士|ふくしし}でなくなった{後|あと}も{課|か}せられる。',
      '{登録|とうろく}の{更新|こうしん}は5{年|ねん}ごとに{必要|ひつよう}である。',
      '{信用|しんよう}{失墜|しっつい}{行為|こうい}の{禁止|きんし}は、{勤務|きんむ}{時間|じかん}{内|ない}に{限|かぎ}られる。',
      '{医師|いし}との{連携|れんけい}{義務|ぎむ}が{規定|きてい}されている。'
    ],
    options_vi: [
      'Là chứng chỉ độc quyền nghiệp vụ, người không có chứng chỉ thì không được làm công việc chăm sóc.',
      'Nghĩa vụ giữ bí mật vẫn áp dụng cả sau khi không còn là 介護福祉士.',
      'Phải gia hạn đăng ký mỗi 5 năm.',
      'Việc cấm hành vi làm mất uy tín chỉ giới hạn trong giờ làm việc.',
      'Có quy định nghĩa vụ phối hợp với bác sĩ.'
    ],
    answer: 1,                  // 0-based index of the correct option (0..4)
    exp: '{正解|せいかい}は2。秘密保持義務（第46条）は「介護福祉士でなくなった後においても、同様とする」と規定されている。\n1：介護福祉士は名称独占の資格であり、業務独占ではない。\n3：登録の更新制度はない。\n4：信用失墜行為の禁止（第45条）は勤務時間外も含む。\n5：規定されているのは医師に限らない「福祉サービス関係者等との連携」（第47条）である。',
    exp_vi: 'Đáp án đúng là 2. Nghĩa vụ giữ bí mật (Điều 46) quy định "kể cả sau khi không còn là 介護福祉士 cũng vậy".\n1: 介護福祉士 là chứng chỉ độc quyền tên gọi (名称独占), không phải độc quyền nghiệp vụ.\n3: Không có chế độ gia hạn đăng ký.\n4: Cấm hành vi làm mất uy tín (Điều 45) áp dụng cả ngoài giờ làm.\n5: Điều được quy định là "phối hợp với những người liên quan đến dịch vụ phúc lợi" (Điều 47), không giới hạn ở bác sĩ.',
    vocab: [
      { w: '名称独占', r: 'めいしょうどくせん', vi: 'độc quyền tên gọi' },
      { w: '秘密保持義務', r: 'ひみつほじぎむ', vi: 'nghĩa vụ giữ bí mật' },
      { w: '信用失墜行為', r: 'しんようしっついこうい', vi: 'hành vi làm mất uy tín' }
    ]
  }
]);
```

### Rules

1. **Original questions only.** Write in the style of the 国家試験 (5 options, 「〜として、最も適切なものを1つ選びなさい。」),
   but never copy a past exam question verbatim.
2. **Exactly 5 options**, exactly one correct `answer` (0–4). Options of similar length/style; no "all of the above".
3. **Spread the answer position**: within a file, use each index 0–4 roughly equally. Do not cluster on one index.
4. Question stem wording: prefer 「最も適切なもの」「適切なもの」「正しいもの」. Use 「適切でないもの」 rarely (≤ 10%),
   and when you do, put 「適切でないもの」 so it is unmistakable.
5. **Furigana** with the notation `{漢字|かな}` — required in `q`, `options` and case `text`
   for every word containing kanji (reading in hiragana; katakana words need no furigana).
   Optional in `exp` (put it only on the first few words if at all). Never put furigana markup in `_vi` fields.
   The base inside `{…|…}` must be kanji (it may include okurigana-less compounds); reading must be kana only.
   Numbers/alphabet need no furigana. Do not nest braces. Do not use `{` or `}` or `|` for anything else.
6. `exp` (Japanese): first line 「正解は N。」 (N = answer index + 1, 1-based like the real exam) + the reason,
   then one line per wrong option 「N：…」 explaining why it is wrong. Separate lines with `\n`.
   `exp_vi`: the same content in natural Vietnamese ("Đáp án đúng là N. …" then "N: …").
7. `q_vi` / `options_vi`: faithful, natural Vietnamese. Keep important Japanese technical terms in Japanese
   in parentheses the first time when it helps learners, e.g. "trợ giúp di chuyển (移乗介助)".
8. `vocab`: 2–5 key technical terms from the question: `w` (kanji), `r` (hiragana reading), `vi` (meaning).
9. **Accuracy is critical.** Content must be correct for an exam held in 2027 (laws as of 2026).
   - Avoid volatile numbers (latest statistics, fee amounts) unless certain; prefer stable principles.
   - Note: from 2025-06-01 「懲役」 became 「拘禁刑」 in the Penal Code. If you mention penalties, use 拘禁刑 or avoid the detail.
   - 介護保険: 第1号被保険者 65歳以上, 第2号 40〜64歳の医療保険加入者, 特定疾病 16種類, etc.
   - When unsure about a fact, do not write that question.
10. Case questions (事例問題): put the shared scenario in `KQ.addCases([{ id: 'sogo-case01', title: '…', text: '…', text_vi: '…' }])`
    and reference it from each question with `caseId: 'sogo-case01'`. Case `text` uses furigana too.
    Single-question 事例 (common in 介護の基本/生活支援技術/介護過程) can just put the scenario in `q` itself.
11. Use person names in cases like 「Aさん（80歳、女性）」 (anonymous letter names, as in the real exam).
12. Strings use single quotes in JS; escape any single quote inside. Use `\n` for line breaks. The file must be valid JS.
