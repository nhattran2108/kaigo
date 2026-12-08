/*
 * 介護福祉士国家試験 科目定義（第38回〜の出題順・パート構成）
 * - count: 本試験での出題数（合計125問）
 * - group: 科目群（11科目群。合格には全科目群で得点が必要）— 番号は公式の科目群順
 * - part: パート（A=午前 60問 / B=午後 45問 / C=午後 20問）
 * - session: am = 午前 / pm = 午後
 * 出典: 社会福祉振興・試験センター（第38回からの出題順変更・パート合格）
 */
(function (root) {
  var KQ = (root.KQ = root.KQ || {});

  KQ.subjects = [
    // ---- Aパート（午前）----
    { id: 'songen',   name: '人間の尊厳と自立',             vi: 'Tôn nghiêm con người và sự tự lập',      area: '人間と社会',             count: 2,  group: 1,  part: 'A', session: 'am', color: '#6366f1' },
    { id: 'kihon',    name: '介護の基本',                   vi: 'Cơ bản về điều dưỡng',                    area: '介護',                   count: 10, group: 1,  part: 'A', session: 'am', color: '#8b5cf6' },
    { id: 'shakai',   name: '社会の理解',                   vi: 'Hiểu biết về xã hội (chế độ, pháp luật)', area: '人間と社会',             count: 12, group: 2,  part: 'A', session: 'am', color: '#14b8a6' },
    { id: 'ningen',   name: '人間関係とコミュニケーション', vi: 'Quan hệ con người và giao tiếp',          area: '人間と社会',             count: 4,  group: 3,  part: 'A', session: 'am', color: '#0ea5e9' },
    { id: 'commu',    name: 'コミュニケーション技術',       vi: 'Kỹ thuật giao tiếp',                      area: '介護',                   count: 6,  group: 3,  part: 'A', session: 'am', color: '#06b6d4' },
    { id: 'seikatsu', name: '生活支援技術',                 vi: 'Kỹ thuật hỗ trợ sinh hoạt',               area: '介護',                   count: 26, group: 4,  part: 'A', session: 'am', color: '#10b981' },
    // ---- Bパート（午後）----
    { id: 'kokoro',   name: 'こころとからだのしくみ',       vi: 'Cơ chế của tâm trí và cơ thể',            area: 'こころとからだのしくみ', count: 12, group: 5,  part: 'B', session: 'pm', color: '#f43f5e' },
    { id: 'hattatsu', name: '発達と老化の理解',             vi: 'Hiểu biết về phát triển và lão hóa',      area: 'こころとからだのしくみ', count: 8,  group: 6,  part: 'B', session: 'pm', color: '#f97316' },
    { id: 'ninchi',   name: '認知症の理解',                 vi: 'Hiểu biết về sa sút trí tuệ',             area: 'こころとからだのしくみ', count: 10, group: 7,  part: 'B', session: 'pm', color: '#a855f7' },
    { id: 'shogai',   name: '障害の理解',                   vi: 'Hiểu biết về khuyết tật',                 area: 'こころとからだのしくみ', count: 10, group: 8,  part: 'B', session: 'pm', color: '#84cc16' },
    { id: 'iryo',     name: '医療的ケア',                   vi: 'Chăm sóc y tế (hút đờm, cho ăn qua ống)',  area: '医療的ケア',             count: 5,  group: 9,  part: 'B', session: 'pm', color: '#ef4444' },
    // ---- Cパート（午後）----
    { id: 'katei',    name: '介護過程',                     vi: 'Quy trình điều dưỡng (kế hoạch chăm sóc)', area: '介護',                   count: 8,  group: 10, part: 'C', session: 'pm', color: '#eab308' },
    { id: 'sogo',     name: '総合問題',                     vi: 'Câu hỏi tổng hợp (tình huống)',           area: '総合問題',               count: 12, group: 11, part: 'C', session: 'pm', color: '#64748b' }
  ];

  KQ.groups = [
    { id: 1,  name: '人間の尊厳と自立・介護の基本' },
    { id: 2,  name: '社会の理解' },
    { id: 3,  name: '人間関係とコミュニケーション・コミュニケーション技術' },
    { id: 4,  name: '生活支援技術' },
    { id: 5,  name: 'こころとからだのしくみ' },
    { id: 6,  name: '発達と老化の理解' },
    { id: 7,  name: '認知症の理解' },
    { id: 8,  name: '障害の理解' },
    { id: 9,  name: '医療的ケア' },
    { id: 10, name: '介護過程' },
    { id: 11, name: '総合問題' }
  ];

  KQ.parts = [
    { id: 'A', name: 'Aパート', session: 'am', minutes: 105, count: 60 },
    { id: 'B', name: 'Bパート', session: 'pm', minutes: 75, count: 45 },
    { id: 'C', name: 'Cパート', session: 'pm', minutes: 40, count: 20 }
  ];

  KQ.questions = KQ.questions || [];
  KQ.cases = KQ.cases || {};

  KQ.addQuestions = function (list) {
    for (var i = 0; i < list.length; i++) KQ.questions.push(list[i]);
  };
  KQ.addCases = function (list) {
    for (var i = 0; i < list.length; i++) KQ.cases[list[i].id] = list[i];
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = KQ;
})(typeof window !== 'undefined' ? window : globalThis);
