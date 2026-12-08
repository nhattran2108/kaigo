/*
 * 介護福祉士国家試験 公式過去問メタデータ（第36〜38回）
 * 出典: 公益財団法人 社会福祉振興・試験センター 公式サイト（https://www.sssc.or.jp/kaigo/past_exam/index.html）
 *   - 正答・合格基準: 各回 k_kijun_seitou.pdf / 試験日・受験者数等: 各回 k_happyou.pdf
 * 収録内容: PDF/ページURL、正答番号、科目の問題番号範囲、合格基準のみ。
 * 問題文・選択肢の本文は著作物のため収録していない（問題本文は urls の公式PDF/ページを参照）。
 * answers[i] = 問題(i+1) の正答番号。配列 = 複数正答（いずれを選んでも得点）。0 = 全員正解（該当なし）。
 * 正答は公式PDFのテキスト層から独立に再抽出して照合済み（差異0）。
 * minutesAm / minutesPm: 該当回の公式掲載が現サイトに無いため null。第39回の公式時間は KQ.officialExamFormat。
 */
(function (root) {
  var KQ = (root.KQ = root.KQ || {});

  KQ.officialExams = [
    {
      kai: 38,
      year: 2025, nendo: "令和7年度",
      date: "2026-01-25", dateJa: "令和8年1月25日（日）", announced: "2026-03-16",
      minutesAm: null, minutesPm: null,
      urls: {
        am: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/listen_k_am_38.html", // 午前の問題（音声読み上げ用テキストページ。午前/午後一括のPDFは公式に無く、科目別PDFのみ）
        pm: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/listen_k_pm_38.html",
        answers: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_kijun_seitou.pdf",
        happyou: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_happyou.pdf",
        index: "https://www.sssc.or.jp/kaigo/past_exam/index.html",
        subjectPdfs: {
          songen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_01_38.pdf",
          kihon: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_02_38.pdf",
          shakai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_03_38.pdf",
          ningen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_04_38.pdf",
          commu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_05_38.pdf",
          seikatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_am_06_38.pdf",
          kokoro: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_01_38.pdf",
          hattatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_02_38.pdf",
          ninchi: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_03_38.pdf",
          shogai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_04_38.pdf",
          iryo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_05_38.pdf",
          katei: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_06_38.pdf",
          sogo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no38/k_pm_07_38.pdf"
        }
      },
      passMark: {"points": 64, "total": 125, "note": "総得点の60%程度を基準とし問題の難易度で補正。1問1点。かつ11科目群すべてで得点があること（①人間の尊厳と自立・介護の基本 ②社会の理解 ③人間関係とコミュニケーション・コミュニケーション技術 ④生活支援技術 ⑤こころとからだのしくみ ⑥発達と老化の理解 ⑦認知症の理解 ⑧障害の理解 ⑨医療的ケア ⑩介護過程 ⑪総合問題）。", "parts": {"A": {"points": 32.23, "total": 60, "from": 1, "to": 60}, "B": {"points": 20.43, "total": 45, "from": 61, "to": 105}, "C": {"points": 11.33, "total": 20, "from": 106, "to": 125}}, "partNote": "パート合格（第38回から導入）: 全体の合格基準を満たさない者のうち、各パートの基準点以上かつ当該パートの科目群すべてで得点した者はパート合格。パート基準点は全パート受験者の各パート平均得点の比率で全体の合格基準点を按分（小数第2位まで表示）。翌年・翌々年まで有効。"},
      stats: {"examinees": 78469, "passed": 54987, "rate": 70.1, "partPassed": {"A": 3935, "B": 1509, "C": 6181}},
      ranges: [
        { subject: 'songen', from: 1, to: 2, session: 'am' },
        { subject: 'kihon', from: 3, to: 12, session: 'am' },
        { subject: 'shakai', from: 13, to: 24, session: 'am' },
        { subject: 'ningen', from: 25, to: 28, session: 'am' },
        { subject: 'commu', from: 29, to: 34, session: 'am' },
        { subject: 'seikatsu', from: 35, to: 60, session: 'am' },
        { subject: 'kokoro', from: 61, to: 72, session: 'pm' },
        { subject: 'hattatsu', from: 73, to: 80, session: 'pm' },
        { subject: 'ninchi', from: 81, to: 90, session: 'pm' },
        { subject: 'shogai', from: 91, to: 100, session: 'pm' },
        { subject: 'iryo', from: 101, to: 105, session: 'pm' },
        { subject: 'katei', from: 106, to: 113, session: 'pm' },
        { subject: 'sogo', from: 114, to: 125, session: 'pm' }
      ],
      answers: [
        2, 4, 3, 1, 1, 5, 2, 2, 5, 1, // 1-10
        3, 4, 4, 3, 1, 2, 1, 3, 5, 4, // 11-20
        2, 1, 4, 4, 4, 5, 1, 3, 4, 1, // 21-30
        5, 3, 5, 2, 2, 1, 2, 3, 5, 4, // 31-40
        1, 3, 5, 3, 1, 2, 2, 3, 2, 3, // 41-50
        5, 1, 4, 1, 5, 3, 4, 3, 5, 4, // 51-60
        5, 3, 2, 1, 5, 4, 2, 1, 3, 5, // 61-70
        4, 4, 2, 2, 5, 3, 2, 1, 4, 4, // 71-80
        5, 1, 3, 5, 2, 4, 1, 4, 3, 3, // 81-90
        5, 1, 1, 2, 3, 3, 4, 2, 5, 4, // 91-100
        1, 5, 3, 2, 4, 2, 4, 5, 1, 2, // 101-110
        2, 3, 5, 2, 1, 4, 1, 3, 3, 5, // 111-120
        3, 1, 2, 5, 3 // 121-125
      ],
      notes: "第38回から午前=Aパート（人間の尊厳と自立・介護の基本・社会の理解・人間関係とコミュニケーション・コミュニケーション技術・生活支援技術）、午後=Bパート（こころとからだのしくみ〜医療的ケア）＋Cパート（介護過程・総合問題）に出題順が変更。複数正答・全員正解の問題なし（正答PDFに取扱いの記載なし）。試験時間は第38回分が現在の公式サイトに掲載されていないため null（第39回の公式案内は KQ.officialExamFormat を参照）。"
    },
    {
      kai: 37,
      year: 2024, nendo: "令和6年度",
      date: "2025-01-26", dateJa: "令和7年1月26日（日）", announced: "2025-03-24",
      minutesAm: null, minutesPm: null,
      urls: {
        am: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/listen_k_am_37.html", // 午前の問題（音声読み上げ用テキストページ。午前/午後一括のPDFは公式に無く、科目別PDFのみ）
        pm: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/listen_k_pm_37.html",
        answers: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_kijun_seitou.pdf",
        happyou: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_happyou.pdf",
        index: "https://www.sssc.or.jp/kaigo/past_exam/index.html",
        subjectPdfs: {
          songen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_01_37.pdf",
          ningen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_02_37.pdf",
          shakai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_03_37.pdf",
          kokoro: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_04_37.pdf",
          hattatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_05_37.pdf",
          ninchi: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_06_37.pdf",
          shogai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_07_37.pdf",
          iryo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_am_08_37.pdf",
          kihon: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_pm_01_37.pdf",
          commu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_pm_02_37.pdf",
          seikatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_pm_03_37.pdf",
          katei: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_pm_04_37.pdf",
          sogo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no37/k_pm_05_37.pdf"
        }
      },
      passMark: {"points": 70, "total": 125, "note": "総得点の60%程度を基準とし問題の難易度で補正。1問1点。かつ11科目群すべてで得点があること（①人間の尊厳と自立・介護の基本 ②人間関係とコミュニケーション・コミュニケーション技術 ③社会の理解 ④生活支援技術 ⑤介護過程 ⑥こころとからだのしくみ ⑦発達と老化の理解 ⑧認知症の理解 ⑨障害の理解 ⑩医療的ケア ⑪総合問題）。パート合格制度なし。"},
      stats: {"examinees": 75387, "passed": 58992, "rate": 78.3},
      ranges: [
        { subject: 'songen', from: 1, to: 2, session: 'am' },
        { subject: 'ningen', from: 3, to: 6, session: 'am' },
        { subject: 'shakai', from: 7, to: 18, session: 'am' },
        { subject: 'kokoro', from: 19, to: 30, session: 'am' },
        { subject: 'hattatsu', from: 31, to: 38, session: 'am' },
        { subject: 'ninchi', from: 39, to: 48, session: 'am' },
        { subject: 'shogai', from: 49, to: 58, session: 'am' },
        { subject: 'iryo', from: 59, to: 63, session: 'am' },
        { subject: 'kihon', from: 64, to: 73, session: 'pm' },
        { subject: 'commu', from: 74, to: 79, session: 'pm' },
        { subject: 'seikatsu', from: 80, to: 105, session: 'pm' },
        { subject: 'katei', from: 106, to: 113, session: 'pm' },
        { subject: 'sogo', from: 114, to: 125, session: 'pm' }
      ],
      answers: [
        4, 5, 2, 5, 5, 2, 4, 2, 5, 3, // 1-10
        1, 3, 4, 1, 2, 5, 1, 4, 1, 2, // 11-20
        2, 5, 4, 3, 1, 2, 1, 5, 4, 5, // 21-30
        2, 1, 4, 2, 3, 5, 4, 3, 1, 3, // 31-40
        5, 1, 3, 2, 5, 4, 3, 2, 3, 3, // 41-50
        2, 4, 3, 4, 1, 5, 5, 5, 1, 4, // 51-60
        4, 1, 3, 4, 3, 2, 2, 3, 1, 3, // 61-70
        3, 5, 4, 4, 3, 3, 2, 5, 5, 5, // 71-80
        1, 1, 3, 1, 4, 2, 2, 3, 5, 2, // 81-90
        2, 3, 5, 5, 1, 3, 5, 1, 4, 5, // 91-100
        4, 1, 5, 4, 2, 2, 2, 3, 5, 5, // 101-110
        4, 4, 1, 3, 2, 1, 2, 1, 5, 1, // 111-120
        2, 3, 4, 1, 5 // 121-125
      ],
      notes: "旧出題順（午前: 人間と社会・こころとからだのしくみ・医療的ケア / 午後: 介護・総合問題）。複数正答・全員正解の問題なし（正答PDFに取扱いの記載なし）。試験時間は現在の公式サイトに掲載なしのため null。"
    },
    {
      kai: 36,
      year: 2023, nendo: "令和5年度",
      date: "2024-01-28", dateJa: "令和6年1月28日（日）（筆記）／実技試験 令和6年3月3日（日）", announced: "2024-03-25",
      minutesAm: null, minutesPm: null,
      urls: {
        am: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/listen_k_am_36.html", // 午前の問題（音声読み上げ用テキストページ。午前/午後一括のPDFは公式に無く、科目別PDFのみ）
        pm: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/listen_k_pm_36.html",
        answers: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_kijun_seitou.pdf",
        happyou: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_happyou.pdf",
        index: "https://www.sssc.or.jp/kaigo/past_exam/index.html",
        subjectPdfs: {
          songen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_01_36.pdf",
          ningen: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_02_36.pdf",
          shakai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_03_36.pdf",
          kokoro: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_04_36.pdf",
          hattatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_05_36.pdf",
          ninchi: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_06_36.pdf",
          shogai: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_07_36.pdf",
          iryo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_am_08_36.pdf",
          kihon: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_pm_01_36.pdf",
          commu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_pm_02_36.pdf",
          seikatsu: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_pm_03_36.pdf",
          katei: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_pm_04_36.pdf",
          sogo: "https://www.sssc.or.jp/kaigo/past_exam/pdf/no36/k_pm_05_36.pdf"
        }
      },
      passMark: {"points": 67, "total": 125, "note": "筆記試験: 総得点の60%程度を基準とし問題の難易度で補正。1問1点。かつ11科目群すべてで得点があること（科目群の構成は第37回と同じ）。実技試験（対象者のみ）: 総得点100点に対し53.33点以上。"},
      stats: {"examinees": 74595, "passed": 61747, "rate": 82.8},
      ranges: [
        { subject: 'songen', from: 1, to: 2, session: 'am' },
        { subject: 'ningen', from: 3, to: 6, session: 'am' },
        { subject: 'shakai', from: 7, to: 18, session: 'am' },
        { subject: 'kokoro', from: 19, to: 30, session: 'am' },
        { subject: 'hattatsu', from: 31, to: 38, session: 'am' },
        { subject: 'ninchi', from: 39, to: 48, session: 'am' },
        { subject: 'shogai', from: 49, to: 58, session: 'am' },
        { subject: 'iryo', from: 59, to: 63, session: 'am' },
        { subject: 'kihon', from: 64, to: 73, session: 'pm' },
        { subject: 'commu', from: 74, to: 79, session: 'pm' },
        { subject: 'seikatsu', from: 80, to: 105, session: 'pm' },
        { subject: 'katei', from: 106, to: 113, session: 'pm' },
        { subject: 'sogo', from: 114, to: 125, session: 'pm' }
      ],
      answers: [
        5, 2, 5, 3, 4, 1, 1, 3, 5, 5, // 1-10
        2, 3, 5, 4, 4, 1, 3, 2, 3, 1, // 11-20
        3, 1, 1, 4, 5, 4, 2, 2, 5, 4, // 21-30
        3, 2, 5, 1, 4, 5, 3, 4, 1, 1, // 31-40
        4, 2, 5, 3, 3, [4, 5], 1, 2, 1, 2, // 41-50
        5, 2, 4, 3, 3, 2, 5, 4, 5, 4, // 51-60
        1, 2, 3, 5, 5, 3, 2, 3, 4, 1, // 61-70
        3, 4, 5, 2, 3, 2, 2, 1, 4, 3, // 71-80
        1, 4, 2, 5, 4, 5, 3, 5, 1, 2, // 81-90
        3, 3, 2, 4, 5, 1, 1, 5, 4, 2, // 91-100
        5, 3, 4, 2, 3, 2, 4, 1, 3, 5, // 101-110
        4, 3, 1, 1, 1, 4, 4, 3, 5, 5, // 111-120
        2, 3, 4, 3, 2 // 121-125
      ],
      notes: "旧出題順（第37回と同じ）。問題46（認知症の理解）は公式「正答の取扱い」により選択肢4・5のいずれも得点（複数正答）。全員正解の問題なし。試験時間は現在の公式サイトに掲載なしのため null。"
    }
  ];

  // 第39回（令和8年度、試験日 令和9年1月31日）の公式試験概要（https://www.sssc.or.jp/kaigo/tetsuzuki.html）より
  KQ.officialExamFormat = {
    kai: 39,
    source: 'https://www.sssc.or.jp/kaigo/tetsuzuki.html',
    minutesAm: 105, // 午前 10:00〜11:45（Aパート）
    minutesPm: 115, // 午後 13:40〜15:35（B・Cパート）
    partOnlyMinutes: { A: 105, B: 75, C: 40, BC: 115 }, // B のみ 13:40〜14:55、C のみ 13:40〜14:20
    extendedRate: { lowVision: 1.3, braille: 1.5, epa: 1.5, foreignFurigana: 1.5 },
    questions: 125,
    format: '五肢択一を基本とする多肢選択形式（図・表・イラスト・グラフ・写真を用いることがある）',
    parts: {
      A: { session: 'am', questions: 60, subjects: ['songen', 'kihon', 'shakai', 'ningen', 'commu', 'seikatsu'] },
      B: { session: 'pm', questions: 45, subjects: ['kokoro', 'hattatsu', 'ninchi', 'shogai', 'iryo'] },
      C: { session: 'pm', questions: 20, subjects: ['katei', 'sogo'] }
    },
    // 合格基準の11科目群（第38回以降の番号順）
    groups: [['songen', 'kihon'], ['shakai'], ['ningen', 'commu'], ['seikatsu'], ['kokoro'], ['hattatsu'], ['ninchi'], ['shogai'], ['iryo'], ['katei'], ['sogo']],
    partPassValidity: 'パート合格は合格した試験の翌々年まで有効。第39回から不合格パートのみの受験を選択可（不合格パートの一部のみは不可）。'
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = KQ;
})(typeof window !== 'undefined' ? window : globalThis);
