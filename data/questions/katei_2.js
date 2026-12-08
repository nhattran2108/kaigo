KQ.addCases([
  {
    id: 'katei-case02',
    title: '一人暮らしで糖尿病のあるEさん',
    text: 'Eさん（78{歳|さい}、{男性|だんせい}）は{糖尿病|とうにょうびょう}があり、{要|よう}{介護|かいご}1の{認定|にんてい}を{受|う}けている。2{年|ねん}{前|まえ}に{妻|つま}が{亡|な}くなってから{一人|ひとり}で{暮|く}らしている。{料理|りょうり}はすべて{妻|つま}に{任|まか}せていたため、{食事|しょくじ}はコンビニエンスストアの{弁当|べんとう}や{菓子|かし}パンで{済|す}ませることが{多|おお}い。{主治医|しゅじい}からは、{食事|しょくじ}{療法|りょうほう}を{続|つづ}けるよう{指導|しどう}を{受|う}けている。{週|しゅう}3{回|かい}、{訪問|ほうもん}{介護|かいご}を{利用|りよう}している。ある{日|ひ}、Eさんは{訪問|ほうもん}{介護|かいご}{員|いん}に「{本当|ほんとう}は{自分|じぶん}で{料理|りょうり}ができるようになりたい」と{話|はな}した。',
    text_vi: 'Ông E (78 tuổi, nam) bị bệnh tiểu đường (糖尿病) và được chứng nhận mức cần chăm sóc 1 (要介護1). Từ khi vợ mất cách đây 2 năm, ông sống một mình. Vì trước đây việc nấu ăn đều giao cho vợ nên ông thường ăn tạm cơm hộp hoặc bánh mì ngọt mua ở cửa hàng tiện lợi. Bác sĩ điều trị chính đã hướng dẫn ông duy trì chế độ ăn điều trị (食事療法). Ông sử dụng dịch vụ chăm sóc tại nhà (訪問介護) 3 lần mỗi tuần. Một hôm, ông E nói với nhân viên chăm sóc tại nhà (訪問介護員): "Thật ra tôi muốn tự mình nấu ăn được."'
  }
]);

KQ.addQuestions([
  {
    id: 'katei-010',
    subject: 'katei',
    level: 2,
    tags: ['介護計画', '支援内容', '5W1H'],
    q: 'Dさん（75{歳|さい}、{男性|だんせい}）は{軽度|けいど}の{認知症|にんちしょう}があり、{義歯|ぎし}の{手|て}{入|い}れの{手順|てじゅん}を{忘|わす}れてしまうことがある。Dさんの{介護|かいご}{計画|けいかく}の{支援|しえん}{内容|ないよう}の{記載|きさい}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông D (75 tuổi, nam) bị sa sút trí tuệ nhẹ, đôi khi quên trình tự vệ sinh răng giả (義歯). Hãy chọn 1 cách ghi nội dung hỗ trợ trong kế hoạch chăm sóc của ông D THÍCH HỢP NHẤT.',
    options: [
      '{口腔|こうくう}ケアは、{介護|かいご}{福祉士|ふくしし}が{適宜|てきぎ}{判断|はんだん}して{行|おこな}う。',
      '{義歯|ぎし}の{手|て}{入|い}れは、{必要|ひつよう}に{応|おう}じて{見守|みまも}る。',
      '{口腔|こうくう}ケアを{十分|じゅうぶん}に{行|おこな}い、{清潔|せいけつ}を{保|たも}つ。',
      '{毎食後|まいしょくご}、{洗面所|せんめんじょ}で、Dさんが{自分|じぶん}で{義歯|ぎし}を{外|はず}して{洗|あら}えるよう、{介護|かいご}{福祉士|ふくしし}が{手順|てじゅん}を1つずつ{声|こえ}かけする。',
      '{義歯|ぎし}の{手|て}{入|い}れは、できるだけDさんに{任|まか}せる。'
    ],
    options_vi: [
      'Nhân viên điều dưỡng tự phán đoán tùy lúc để chăm sóc răng miệng.',
      'Trông chừng việc vệ sinh răng giả khi cần thiết.',
      'Chăm sóc răng miệng đầy đủ để giữ sạch sẽ.',
      'Sau mỗi bữa ăn, tại bồn rửa mặt, nhân viên điều dưỡng nhắc từng bước trình tự để ông D có thể tự tháo và rửa răng giả.',
      'Để ông D tự vệ sinh răng giả càng nhiều càng tốt.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。支援内容は、誰が見ても同じ支援ができるよう、いつ（毎食後）、どこで（洗面所）、誰が（介護福祉士）、何を（義歯の手入れ）、なぜ（Dさんが自分でできるよう）、どのように（手順を1つずつ声かけ）という5W1Hを意識して具体的に記載する。\n1：「適宜」「判断して」では、介護福祉士ごとに支援が異なってしまう。\n2：「必要に応じて」は、いつ・どのように見守るのかが不明確である。\n3：「十分に」は抽象的で、具体的な方法が示されていない。\n5：「できるだけ任せる」では、手順を忘れるDさんへの支援方法が示されていない。',
    exp_vi: 'Đáp án đúng là 4. Nội dung hỗ trợ cần ghi cụ thể theo 5W1H để bất kỳ ai đọc cũng có thể hỗ trợ giống nhau: khi nào (sau mỗi bữa), ở đâu (bồn rửa mặt), ai (nhân viên điều dưỡng), cái gì (vệ sinh răng giả), tại sao (để ông D tự làm được), như thế nào (nhắc từng bước).\n1: "Tùy lúc", "tự phán đoán" sẽ khiến mỗi nhân viên hỗ trợ một kiểu khác nhau.\n2: "Khi cần thiết" không rõ trông chừng lúc nào, ra sao.\n3: "Đầy đủ" là trừu tượng, không nêu phương pháp cụ thể.\n5: "Để tự làm càng nhiều càng tốt" không nêu cách hỗ trợ ông D, người hay quên trình tự.',
    vocab: [
      { w: '義歯', r: 'ぎし', vi: 'răng giả' },
      { w: '口腔ケア', r: 'こうくうケア', vi: 'chăm sóc răng miệng' },
      { w: '適宜', r: 'てきぎ', vi: 'tùy lúc, tùy trường hợp' }
    ]
  },
  {
    id: 'katei-011',
    subject: 'katei',
    level: 1,
    tags: ['実施', '記録'],
    q: '{介護|かいご}{計画|けいかく}の{実施|じっし}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về việc thực hiện kế hoạch chăm sóc.',
    options: [
      '{実施|じっし}{中|ちゅう}の{利用者|りようしゃ}の{反応|はんのう}や{変化|へんか}を{観察|かんさつ}し、{記録|きろく}する。',
      '{利用者|りようしゃ}が{拒否|きょひ}しても、{計画|けいかく}どおりに{必|かなら}ず{実施|じっし}する。',
      '{計画|けいかく}の{内容|ないよう}は、{利用者|りようしゃ}に{説明|せつめい}しなくてよい。',
      '{支援|しえん}の{方法|ほうほう}は、{介護|かいご}{福祉士|ふくしし}ごとに{自由|じゆう}に{変|か}えてよい。',
      '{計画|けいかく}にない{利用者|りようしゃ}の{変化|へんか}は、{記録|きろく}しなくてよい。'
    ],
    options_vi: [
      'Quan sát và ghi chép phản ứng, thay đổi của người sử dụng trong khi thực hiện.',
      'Dù người sử dụng từ chối cũng nhất định thực hiện đúng như kế hoạch.',
      'Không cần giải thích nội dung kế hoạch cho người sử dụng.',
      'Mỗi nhân viên điều dưỡng có thể tự do thay đổi phương pháp hỗ trợ.',
      'Không cần ghi chép những thay đổi của người sử dụng không có trong kế hoạch.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。実施の際は、利用者の反応や心身の変化を観察し、事実を記録する。記録は評価の根拠となり、チームでの情報共有にも役立つ。\n2：利用者の意思を尊重する。拒否がある場合は理由を確認し、必要に応じて計画を見直す。\n3：介護計画は利用者に説明し、同意を得たうえで実施する。\n4：チームで統一した方法で支援することで、一貫したケアと正確な評価が可能になる。\n5：計画にない変化も、再アセスメントの重要な情報となるため記録し、報告する。',
    exp_vi: 'Đáp án đúng là 1. Khi thực hiện, cần quan sát phản ứng và thay đổi về thể chất – tinh thần của người sử dụng và ghi chép sự thật. Hồ sơ ghi chép là căn cứ để đánh giá và giúp chia sẻ thông tin trong nhóm.\n2: Phải tôn trọng ý muốn của người sử dụng. Nếu bị từ chối, cần tìm hiểu lý do và xem lại kế hoạch khi cần.\n3: Kế hoạch chăm sóc phải được giải thích cho người sử dụng và thực hiện sau khi có sự đồng ý.\n4: Cả nhóm hỗ trợ theo phương pháp thống nhất thì mới có sự chăm sóc nhất quán và đánh giá chính xác.\n5: Những thay đổi ngoài kế hoạch cũng là thông tin quan trọng cho việc đánh giá lại, nên phải ghi chép và báo cáo.',
    vocab: [
      { w: '反応', r: 'はんのう', vi: 'phản ứng' },
      { w: '拒否', r: 'きょひ', vi: 'từ chối' },
      { w: '同意', r: 'どうい', vi: 'đồng ý' }
    ]
  },
  {
    id: 'katei-012',
    subject: 'katei',
    level: 2,
    tags: ['再アセスメント', '計画の修正'],
    q: '{介護|かいご}{計画|けいかく}の{見直|みなお}し（{再|さい}アセスメント）が{必要|ひつよう}となる{場面|ばめん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 tình huống THÍCH HỢP NHẤT cần xem lại kế hoạch chăm sóc (đánh giá lại – 再アセスメント).',
    options: [
      '{担当|たんとう}の{介護|かいご}{福祉士|ふくしし}が{交代|こうたい}したとき',
      '{目標|もくひょう}が{予定|よてい}どおりに{達成|たっせい}されつつあるとき',
      '{利用者|りようしゃ}が{転倒|てんとう}して{骨折|こっせつ}し、{歩行|ほこう}が{困難|こんなん}になったとき',
      '{利用者|りようしゃ}の{家族|かぞく}が{面会|めんかい}に{来|き}たとき',
      '{施設|しせつ}の{記録|きろく}{用紙|ようし}の{書式|しょしき}が{変|か}わったとき'
    ],
    options_vi: [
      'Khi nhân viên điều dưỡng phụ trách thay đổi',
      'Khi mục tiêu đang được đạt đúng như dự kiến',
      'Khi người sử dụng bị ngã gãy xương và việc đi lại trở nên khó khăn',
      'Khi gia đình người sử dụng đến thăm',
      'Khi mẫu giấy ghi chép của cơ sở thay đổi'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。骨折による歩行困難のように、利用者の心身の状態や生活状況が大きく変化したときは、現在の計画が合わなくなるため、再アセスメントを行い計画を修正する。\n1：担当者が交代しても、利用者の状態や課題が変わらなければ計画を見直す理由にはならない。チームで共有された計画を引き継ぐ。\n2：目標が順調に達成されつつある場合は、計画を継続する。\n4：家族の面会そのものは、計画を見直す理由にはならない。\n5：記録用紙の書式は利用者の状態とは関係がない。',
    exp_vi: 'Đáp án đúng là 3. Khi tình trạng thể chất – tinh thần hoặc hoàn cảnh sinh hoạt của người sử dụng thay đổi lớn, như khó đi lại do gãy xương, kế hoạch hiện tại không còn phù hợp, nên cần đánh giá lại và điều chỉnh kế hoạch.\n1: Dù đổi người phụ trách, nếu tình trạng và vấn đề của người sử dụng không đổi thì không phải lý do để xem lại kế hoạch. Kế hoạch đã chia sẻ trong nhóm được tiếp nối.\n2: Khi mục tiêu đang đạt thuận lợi thì tiếp tục kế hoạch.\n4: Bản thân việc gia đình đến thăm không phải lý do xem lại kế hoạch.\n5: Mẫu giấy ghi chép không liên quan đến tình trạng của người sử dụng.',
    vocab: [
      { w: '再アセスメント', r: 'さいアセスメント', vi: 'đánh giá lại' },
      { w: '骨折', r: 'こっせつ', vi: 'gãy xương' },
      { w: '見直し', r: 'みなおし', vi: 'xem xét lại' }
    ]
  },
  {
    id: 'katei-013',
    subject: 'katei',
    level: 2,
    tags: ['訪問介護計画', '居宅サービス計画', 'チームアプローチ'],
    q: '{訪問|ほうもん}{介護|かいご}{計画|けいかく}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về kế hoạch chăm sóc tại nhà (訪問介護計画).',
    options: [
      '{訪問|ほうもん}{介護|かいご}{計画|けいかく}は、{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}する。',
      '{居宅|きょたく}サービス{計画|けいかく}は、{訪問|ほうもん}{介護|かいご}{計画|けいかく}の{内容|ないよう}に{沿|そ}って{作成|さくせい}する。',
      '{訪問|ほうもん}{介護|かいご}{計画|けいかく}は、{利用者|りようしゃ}への{説明|せつめい}や{同意|どうい}を{必要|ひつよう}としない。',
      '{訪問|ほうもん}{介護|かいご}{計画|けいかく}は、{一度|いちど}{作成|さくせい}したら{変更|へんこう}できない。',
      '{訪問|ほうもん}{介護|かいご}{計画|けいかく}は、{居宅|きょたく}サービス{計画|けいかく}の{内容|ないよう}に{沿|そ}って{作成|さくせい}する。'
    ],
    options_vi: [
      'Kế hoạch chăm sóc tại nhà do chuyên viên hỗ trợ chăm sóc (介護支援専門員 – care manager) lập.',
      'Kế hoạch dịch vụ tại nhà (居宅サービス計画) được lập theo nội dung của kế hoạch chăm sóc tại nhà.',
      'Kế hoạch chăm sóc tại nhà không cần giải thích hay sự đồng ý của người sử dụng.',
      'Kế hoạch chăm sóc tại nhà một khi đã lập thì không thể thay đổi.',
      'Kế hoạch chăm sóc tại nhà được lập theo nội dung của kế hoạch dịch vụ tại nhà (居宅サービス計画).'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。介護支援専門員が作成した居宅サービス計画（ケアプラン）の内容に沿って、訪問介護事業所のサービス提供責任者が訪問介護計画（個別援助計画）を作成する。\n1：訪問介護計画を作成するのはサービス提供責任者である。介護支援専門員は居宅サービス計画を作成する。\n2：関係が逆である。居宅サービス計画が全体の計画で、訪問介護計画はそれに沿った個別の計画である。\n3：訪問介護計画は、内容を利用者またはその家族に説明し、利用者の同意を得て、利用者に交付する。\n4：実施状況を把握し、必要に応じて変更する。',
    exp_vi: 'Đáp án đúng là 5. Người chịu trách nhiệm cung cấp dịch vụ (サービス提供責任者) của cơ sở chăm sóc tại nhà lập kế hoạch chăm sóc tại nhà (kế hoạch hỗ trợ cá nhân) theo nội dung của kế hoạch dịch vụ tại nhà (care plan) do care manager lập.\n1: Người lập kế hoạch chăm sóc tại nhà là サービス提供責任者. Care manager lập kế hoạch dịch vụ tại nhà.\n2: Quan hệ bị đảo ngược. Kế hoạch dịch vụ tại nhà là kế hoạch tổng thể, kế hoạch chăm sóc tại nhà là kế hoạch riêng theo đó.\n3: Kế hoạch chăm sóc tại nhà phải được giải thích cho người sử dụng hoặc gia đình, có sự đồng ý của người sử dụng và được giao cho người sử dụng.\n4: Phải nắm tình hình thực hiện và thay đổi khi cần thiết.',
    vocab: [
      { w: '居宅サービス計画', r: 'きょたくサービスけいかく', vi: 'kế hoạch dịch vụ tại nhà (care plan)' },
      { w: '介護支援専門員', r: 'かいごしえんせんもんいん', vi: 'chuyên viên hỗ trợ chăm sóc (care manager)' },
      { w: 'サービス提供責任者', r: 'サービスていきょうせきにんしゃ', vi: 'người chịu trách nhiệm cung cấp dịch vụ' }
    ]
  },
  {
    id: 'katei-014',
    subject: 'katei',
    level: 2,
    tags: ['サービス担当者会議', '多職種連携'],
    q: 'サービス{担当者|たんとうしゃ}{会議|かいぎ}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về cuộc họp những người phụ trách dịch vụ (サービス担当者会議).',
    options: [
      '{訪問|ほうもん}{介護|かいご}{員|いん}が{主催|しゅさい}して{開催|かいさい}する。',
      '{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{開催|かいさい}し、{居宅|きょたく}サービス{計画|けいかく}の{原案|げんあん}について{専門的|せんもんてき}な{見地|けんち}から{意見|いけん}を{求|もと}める。',
      '{利用者|りようしゃ}{本人|ほんにん}や{家族|かぞく}は{参加|さんか}することができない。',
      '{主治医|しゅじい}の{出席|しゅっせき}がなければ{開催|かいさい}できない。',
      '{会議|かいぎ}で{話|はな}し{合|あ}った{内容|ないよう}は{記録|きろく}しない。'
    ],
    options_vi: [
      'Do nhân viên chăm sóc tại nhà (訪問介護員) chủ trì tổ chức.',
      'Do care manager tổ chức, xin ý kiến từ góc độ chuyên môn về bản dự thảo kế hoạch dịch vụ tại nhà.',
      'Bản thân người sử dụng và gia đình không được tham gia.',
      'Nếu bác sĩ điều trị chính không có mặt thì không thể tổ chức.',
      'Không ghi chép nội dung đã thảo luận trong cuộc họp.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。サービス担当者会議は、介護支援専門員が開催し、居宅サービス計画の原案の内容について、サービス担当者から専門的な見地からの意見を求め、情報を共有する場である。\n1：開催するのは介護支援専門員であり、訪問介護員ではない。\n3：利用者およびその家族の参加を基本とする。\n4：主治医などが出席できない場合は、照会などにより意見を求めることができる。出席は開催の必須条件ではない。\n5：会議の内容は記録し、保存する。',
    exp_vi: 'Đáp án đúng là 2. Cuộc họp những người phụ trách dịch vụ do care manager tổ chức, là nơi xin ý kiến chuyên môn của những người phụ trách dịch vụ về bản dự thảo kế hoạch dịch vụ tại nhà và chia sẻ thông tin.\n1: Người tổ chức là care manager, không phải nhân viên chăm sóc tại nhà.\n3: Về nguyên tắc, người sử dụng và gia đình tham gia.\n4: Nếu bác sĩ điều trị chính không thể tham dự, có thể xin ý kiến qua hình thức hỏi ý kiến (照会). Sự có mặt không phải điều kiện bắt buộc.\n5: Nội dung cuộc họp phải được ghi chép và lưu giữ.',
    vocab: [
      { w: 'サービス担当者会議', r: 'サービスたんとうしゃかいぎ', vi: 'họp những người phụ trách dịch vụ' },
      { w: '原案', r: 'げんあん', vi: 'bản dự thảo' },
      { w: '見地', r: 'けんち', vi: 'góc độ, quan điểm' }
    ]
  },
  {
    id: 'katei-015',
    subject: 'katei',
    level: 2,
    tags: ['事例研究', '倫理', '個人情報保護'],
    q: '{介護|かいご}{福祉士|ふくしし}が{事例|じれい}{研究|けんきゅう}を{行|おこな}う{際|さい}の{倫理的|りんりてき}な{配慮|はいりょ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về sự cân nhắc đạo đức khi nhân viên điều dưỡng thực hiện nghiên cứu ca (事例研究).',
    options: [
      '{研究|けんきゅう}の{目的|もくてき}や{方法|ほうほう}を{説明|せつめい}し、{利用者|りようしゃ}{本人|ほんにん}の{同意|どうい}を{得|え}る。',
      '{施設|しせつ}{内|ない}での{発表|はっぴょう}であれば、{利用者|りようしゃ}の{実名|じつめい}を{使|つか}ってよい。',
      '{施設長|しせつちょう}の{許可|きょか}があれば、{利用者|りようしゃ}への{説明|せつめい}は{省略|しょうりゃく}できる。',
      '{研究|けんきゅう}に{使|つか}う{記録|きろく}は、{自宅|じたく}に{持|も}ち{帰|かえ}って{保管|ほかん}する。',
      '{結果|けっか}が{目的|もくてき}に{合|あ}うように、{都合|つごう}のよいデータだけを{選|えら}んで{使|つか}う。'
    ],
    options_vi: [
      'Giải thích mục đích và phương pháp nghiên cứu, và nhận được sự đồng ý của chính người sử dụng.',
      'Nếu chỉ trình bày trong nội bộ cơ sở thì có thể dùng tên thật của người sử dụng.',
      'Nếu được giám đốc cơ sở cho phép thì có thể bỏ qua việc giải thích cho người sử dụng.',
      'Mang hồ sơ dùng cho nghiên cứu về nhà để cất giữ.',
      'Chỉ chọn dùng những dữ liệu thuận lợi để kết quả phù hợp với mục đích.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。事例研究では、利用者本人（本人が判断できない場合は家族など）に研究の目的・方法、匿名性の確保、協力しなくても不利益がないことなどを説明し、同意を得る。\n2：発表の場にかかわらず、個人が特定されないよう匿名化する。\n3：施設長の許可があっても、本人への説明と同意は省略できない。\n4：個人情報を含む記録の持ち出しは、紛失や漏えいの危険があり不適切である。\n5：都合のよいデータだけを選ぶことは研究の不正（改ざん）にあたる。',
    exp_vi: 'Đáp án đúng là 1. Trong nghiên cứu ca, phải giải thích cho chính người sử dụng (nếu không thể tự phán đoán thì cho gia đình...) về mục đích, phương pháp, việc bảo đảm ẩn danh, không bị bất lợi nếu không hợp tác..., và nhận được sự đồng ý.\n2: Bất kể nơi trình bày, phải ẩn danh để không xác định được cá nhân.\n3: Dù có phép của giám đốc cơ sở cũng không được bỏ qua việc giải thích và xin đồng ý của bản thân người sử dụng.\n4: Mang hồ sơ chứa thông tin cá nhân ra ngoài có nguy cơ thất lạc, rò rỉ, là không thích hợp.\n5: Chỉ chọn dữ liệu thuận lợi là gian lận nghiên cứu (sửa đổi dữ liệu).',
    vocab: [
      { w: '事例研究', r: 'じれいけんきゅう', vi: 'nghiên cứu ca' },
      { w: '倫理的配慮', r: 'りんりてきはいりょ', vi: 'cân nhắc về đạo đức' },
      { w: '匿名化', r: 'とくめいか', vi: 'ẩn danh hóa' }
    ]
  },
  {
    id: 'katei-016',
    subject: 'katei',
    level: 2,
    caseId: 'katei-case02',
    tags: ['生活課題', '事例'],
    q: 'Eさんの{生活|せいかつ}{課題|かだい}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 vấn đề sinh hoạt (生活課題) THÍCH HỢP NHẤT của ông E.',
    options: [
      '{訪問|ほうもん}{介護|かいご}{員|いん}が{毎食|まいしょく}の{食事|しょくじ}を{用意|ようい}する{必要|ひつよう}がある。',
      '{弁当|べんとう}の{配食|はいしょく}サービスを{毎日|まいにち}{利用|りよう}する{必要|ひつよう}がある。',
      '{一人|ひとり}{暮|ぐ}らしをやめて、{施設|しせつ}に{入所|にゅうしょ}する{必要|ひつよう}がある。',
      '{食事|しょくじ}{療法|りょうほう}に{沿|そ}った{食事|しょくじ}を、{自分|じぶん}で{準備|じゅんび}できるようになる{必要|ひつよう}がある。',
      '{糖尿病|とうにょうびょう}の{治療|ちりょう}{薬|やく}を{変更|へんこう}する{必要|ひつよう}がある。'
    ],
    options_vi: [
      'Cần nhân viên chăm sóc tại nhà chuẩn bị tất cả các bữa ăn.',
      'Cần sử dụng dịch vụ giao cơm hộp mỗi ngày.',
      'Cần thôi sống một mình và vào cơ sở chăm sóc.',
      'Cần có thể tự chuẩn bị bữa ăn phù hợp với chế độ ăn điều trị.',
      'Cần thay đổi thuốc điều trị tiểu đường.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。「自分で料理ができるようになりたい」というEさんの意向と、糖尿病で食事療法が必要だが弁当や菓子パンに頼っているという状況を関連づけると、食事療法に沿った食事を自分で準備できるようになることが生活課題となる。\n1：介護者がすべて用意することは、Eさんの意向や自立支援に沿わない。\n2：配食サービスは手段の一つだが、本人の「自分で料理をしたい」という意向に沿った課題とはいえない。\n3：施設入所を望む情報はなく、本人の意向に反する。\n5：薬の変更は医師が判断することで、介護過程の生活課題ではない。',
    exp_vi: 'Đáp án đúng là 4. Liên kết mong muốn "muốn tự nấu ăn được" của ông E với tình trạng bị tiểu đường cần chế độ ăn điều trị nhưng lại phụ thuộc vào cơm hộp, bánh mì ngọt, thì vấn đề sinh hoạt là có thể tự chuẩn bị bữa ăn phù hợp với chế độ ăn điều trị.\n1: Người chăm sóc làm hết không phù hợp với mong muốn của ông E và hỗ trợ tự lập.\n2: Dịch vụ giao cơm là một phương tiện, nhưng không phải vấn đề phù hợp với mong muốn "muốn tự nấu" của ông.\n3: Không có thông tin ông muốn vào cơ sở, trái với ý muốn của ông.\n5: Việc đổi thuốc do bác sĩ quyết định, không phải vấn đề sinh hoạt trong quy trình chăm sóc.',
    vocab: [
      { w: '食事療法', r: 'しょくじりょうほう', vi: 'chế độ ăn điều trị' },
      { w: '糖尿病', r: 'とうにょうびょう', vi: 'bệnh tiểu đường' },
      { w: '自立支援', r: 'じりつしえん', vi: 'hỗ trợ tự lập' }
    ]
  },
  {
    id: 'katei-017',
    subject: 'katei',
    level: 2,
    caseId: 'katei-case02',
    tags: ['支援内容', '訪問介護', '事例'],
    q: 'Eさんの{訪問|ほうもん}{介護|かいご}{計画|けいかく}における{支援|しえん}{内容|ないよう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nội dung hỗ trợ THÍCH HỢP NHẤT trong kế hoạch chăm sóc tại nhà của ông E.',
    options: [
      '{訪問|ほうもん}{介護|かいご}{員|いん}が、1{週間|しゅうかん}{分|ぶん}の{料理|りょうり}をまとめて{作|つく}り{置|お}きする。',
      '{訪問|ほうもん}{介護|かいご}{員|いん}が、Eさんと{一緒|いっしょ}に{主治医|しゅじい}の{指導|しどう}に{沿|そ}った{簡単|かんたん}な{料理|りょうり}を{作|つく}る。',
      '{訪問|ほうもん}{介護|かいご}{員|いん}が、{血糖値|けっとうち}に{合|あ}わせて{薬|くすり}の{量|りょう}を{調整|ちょうせい}する。',
      '{訪問|ほうもん}{介護|かいご}{員|いん}が、{料理|りょうり}の{作|つく}り{方|かた}を{書|か}いた{紙|かみ}を{渡|わた}すだけにする。',
      '{訪問|ほうもん}{介護|かいご}{員|いん}が、Eさんの{好|す}きな{料理|りょうり}を{毎回|まいかい}{作|つく}る。'
    ],
    options_vi: [
      'Nhân viên chăm sóc tại nhà nấu sẵn đồ ăn cho cả 1 tuần.',
      'Nhân viên chăm sóc tại nhà cùng ông E nấu những món đơn giản theo hướng dẫn của bác sĩ điều trị chính.',
      'Nhân viên chăm sóc tại nhà điều chỉnh liều thuốc theo chỉ số đường huyết.',
      'Nhân viên chăm sóc tại nhà chỉ đưa cho ông tờ giấy ghi cách nấu ăn.',
      'Nhân viên chăm sóc tại nhà lần nào cũng nấu món ông E thích.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。Eさんの「自分で料理ができるようになりたい」という意向を尊重し、主治医の指導（食事療法）に沿った簡単な料理を一緒に作ることで、調理の技術を身につけ、自立につなげることができる。\n1：作り置きでは、Eさんが自分で料理できるようになるという目標につながらない。\n3：薬の量の調整は医師の判断で行うもので、訪問介護員が行うことはできない。\n4：紙を渡すだけでは、料理の経験がないEさんへの支援として不十分である。\n5：好きな料理を作るだけでは、食事療法にも自立支援にもつながらない。',
    exp_vi: 'Đáp án đúng là 2. Tôn trọng mong muốn "muốn tự nấu ăn được" của ông E, cùng nấu món đơn giản theo hướng dẫn của bác sĩ (chế độ ăn điều trị) giúp ông học kỹ năng nấu ăn và hướng tới tự lập.\n1: Nấu sẵn không giúp đạt mục tiêu ông E tự nấu được.\n3: Điều chỉnh liều thuốc là do bác sĩ quyết định, nhân viên chăm sóc tại nhà không được làm.\n4: Chỉ đưa tờ giấy là không đủ để hỗ trợ ông E, người chưa từng nấu ăn.\n5: Chỉ nấu món ông thích không giúp ích cho chế độ ăn điều trị hay hỗ trợ tự lập.',
    vocab: [
      { w: '訪問介護員', r: 'ほうもんかいごいん', vi: 'nhân viên chăm sóc tại nhà (home helper)' },
      { w: '主治医', r: 'しゅじい', vi: 'bác sĩ điều trị chính' },
      { w: '血糖値', r: 'けっとうち', vi: 'chỉ số đường huyết' }
    ]
  },
  {
    id: 'katei-018',
    subject: 'katei',
    level: 3,
    caseId: 'katei-case02',
    tags: ['評価', '報告', 'チームアプローチ'],
    q: '{支援|しえん}を{始|はじ}めて2か{月|げつ}{後|ご}、Eさんは「みそ{汁|しる}は{一人|ひとり}で{作|つく}れるようになった。でも{最近|さいきん}、{足|あし}の{先|さき}がしびれて、{台所|だいどころ}に{立|た}っているのがつらい」と{話|はな}した。{訪問|ほうもん}{介護|かいご}{員|いん}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: '2 tháng sau khi bắt đầu hỗ trợ, ông E nói: "Tôi đã tự nấu được canh miso rồi. Nhưng dạo này đầu ngón chân tê, đứng trong bếp thấy khổ sở." Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc tại nhà.',
    options: [
      '{目標|もくひょう}が{達成|たっせい}されたので、{調理|ちょうり}の{支援|しえん}を{終了|しゅうりょう}する。',
      'しびれは{一時的|いちじてき}なものと{考|かんが}えて、{様子|ようす}をみる。',
      'しびれの{状況|じょうきょう}をサービス{提供|ていきょう}{責任者|せきにんしゃ}に{報告|ほうこく}し、{介護|かいご}{支援|しえん}{専門員|せんもんいん}や{医療|いりょう}{職|しょく}と{情報|じょうほう}を{共有|きょうゆう}する。',
      '{足|あし}のしびれを{和|やわ}らげるため、{熱|あつ}い{湯|ゆ}たんぽで{温|あたた}めるよう{勧|すす}める。',
      '{調理|ちょうり}をやめて、{弁当|べんとう}を{買|か}うように{勧|すす}める。'
    ],
    options_vi: [
      'Vì mục tiêu đã đạt được nên kết thúc hỗ trợ nấu ăn.',
      'Cho rằng tê chỉ là tạm thời và theo dõi thêm.',
      'Báo cáo tình trạng tê cho người chịu trách nhiệm cung cấp dịch vụ, và chia sẻ thông tin với care manager và nhân viên y tế.',
      'Khuyên ông chườm túi nước nóng để làm dịu cơn tê ở chân.',
      'Khuyên ông thôi nấu ăn và mua cơm hộp.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。糖尿病のある人の足先のしびれは、糖尿病性神経障害の可能性がある新たな情報である。訪問介護員はサービス提供責任者に報告し、介護支援専門員や医療職と情報を共有して、再アセスメントや計画の見直しにつなげる。\n1：みそ汁が作れたことは一部の達成であり、長期目標まで達成したとはいえない。新たな課題も生じている。\n2：糖尿病による合併症の可能性があり、自己判断で様子をみるのは不適切である。\n4：感覚が低下している足に熱い湯たんぽを使うと、低温やけどの危険がある。\n5：本人の意向に反し、自立に向けたこれまでの成果も失われる。',
    exp_vi: 'Đáp án đúng là 3. Tê đầu ngón chân ở người bị tiểu đường là thông tin mới, có khả năng là biến chứng thần kinh do tiểu đường. Nhân viên chăm sóc tại nhà báo cáo cho người chịu trách nhiệm cung cấp dịch vụ, chia sẻ thông tin với care manager và nhân viên y tế để dẫn tới đánh giá lại và điều chỉnh kế hoạch.\n1: Nấu được canh miso chỉ là đạt một phần, chưa thể nói đã đạt mục tiêu dài hạn. Hơn nữa đã phát sinh vấn đề mới.\n2: Có khả năng là biến chứng của tiểu đường, tự phán đoán rồi theo dõi là không thích hợp.\n4: Dùng túi nước nóng cho chân bị giảm cảm giác có nguy cơ bỏng nhiệt độ thấp (低温やけど).\n5: Trái với mong muốn của ông và làm mất thành quả hướng tới tự lập từ trước đến nay.',
    vocab: [
      { w: '糖尿病性神経障害', r: 'とうにょうびょうせいしんけいしょうがい', vi: 'biến chứng thần kinh do tiểu đường' },
      { w: '報告', r: 'ほうこく', vi: 'báo cáo' },
      { w: '低温やけど', r: 'ていおんやけど', vi: 'bỏng nhiệt độ thấp' }
    ]
  }
]);
