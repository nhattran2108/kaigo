KQ.addQuestions([
  {
    id: 'shakai-031',
    subject: 'shakai',
    level: 1,
    tags: ['介護保険制度', '地域密着型サービス'],
    q: '{介護|かいご}{保険|ほけん}のサービスのうち、{地域|ちいき}{密着型|みっちゃくがた}サービスに{該当|がいとう}するものとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Trong các dịch vụ của bảo hiểm chăm sóc dài hạn (介護保険), hãy chọn 1 dịch vụ ĐÚNG thuộc nhóm dịch vụ gắn kết khu vực (地域密着型サービス).',
    options: [
      '{訪問|ほうもん}{介護|かいご}',
      '{通所|つうしょ}リハビリテーション',
      '{認知症|にんちしょう}{対応型|たいおうがた}{共同|きょうどう}{生活|せいかつ}{介護|かいご}',
      '{短期|たんき}{入所|にゅうしょ}{生活|せいかつ}{介護|かいご}',
      '{介護|かいご}{老人|ろうじん}{保健|ほけん}{施設|しせつ}'
    ],
    options_vi: [
      'Chăm sóc tại nhà (訪問介護)',
      'Phục hồi chức năng ban ngày tại cơ sở (通所リハビリテーション)',
      'Chăm sóc sinh hoạt chung dành cho người sa sút trí tuệ (認知症対応型共同生活介護 – group home)',
      'Chăm sóc sinh hoạt lưu trú ngắn hạn (短期入所生活介護 – short stay)',
      'Cơ sở chăm sóc sức khỏe người cao tuổi (介護老人保健施設)'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。認知症対応型共同生活介護（グループホーム）は地域密着型サービスであり、原則として事業所のある市町村の被保険者が利用する。\n1：訪問介護は居宅サービスである。\n2：通所リハビリテーションは居宅サービスである。\n4：短期入所生活介護は居宅サービスである。\n5：介護老人保健施設は、施設サービスを提供する介護保険施設である。',
    exp_vi: 'Đáp án đúng là 3. Chăm sóc sinh hoạt chung dành cho người sa sút trí tuệ (group home) là dịch vụ gắn kết khu vực; về nguyên tắc chỉ người được bảo hiểm của thành phố/thị trấn/làng nơi có cơ sở mới sử dụng được.\n1: Chăm sóc tại nhà (訪問介護) là dịch vụ tại gia (居宅サービス).\n2: Phục hồi chức năng ban ngày (通所リハビリテーション) là dịch vụ tại gia.\n4: Short stay (短期入所生活介護) là dịch vụ tại gia.\n5: 介護老人保健施設 là cơ sở bảo hiểm chăm sóc (介護保険施設), cung cấp dịch vụ cơ sở (施設サービス).',
    vocab: [
      { w: '地域密着型サービス', r: 'ちいきみっちゃくがたさーびす', vi: 'dịch vụ gắn kết khu vực' },
      { w: '居宅サービス', r: 'きょたくさーびす', vi: 'dịch vụ tại gia' },
      { w: '施設サービス', r: 'しせつさーびす', vi: 'dịch vụ cơ sở (nội trú)' }
    ]
  },
  {
    id: 'shakai-032',
    subject: 'shakai',
    level: 3,
    tags: ['介護保険制度', '予防給付', '要支援'],
    q: 'Aさん（78{歳|さい}、{女性|じょせい}）は、{膝|ひざ}の{手術|しゅじゅつ}を{受|う}けて{退院|たいいん}し、{自宅|じたく}で{暮|く}らしている。{要支援|ようしえん}1の{認定|にんてい}を{受|う}けており、{歩行|ほこう}のリハビリテーションを{続|つづ}けたいと{希望|きぼう}している。Aさんが{予防|よぼう}{給付|きゅうふ}として{利用|りよう}できるサービスとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà A (78 tuổi, nữ) đã phẫu thuật đầu gối, xuất viện và đang sống tại nhà. Bà được công nhận mức cần hỗ trợ 1 (要支援1) và mong muốn tiếp tục tập phục hồi chức năng đi lại. Hãy chọn 1 dịch vụ PHÙ HỢP NHẤT mà bà A có thể sử dụng dưới dạng trợ cấp dự phòng (予防給付).',
    options: [
      '{介護|かいご}{予防|よぼう}{通所|つうしょ}リハビリテーション',
      '{介護|かいご}{老人|ろうじん}{福祉|ふくし}{施設|しせつ}への{入所|にゅうしょ}',
      '{定期|ていき}{巡回|じゅんかい}・{随時|ずいじ}{対応型|たいおうがた}{訪問|ほうもん}{介護|かいご}{看護|かんご}',
      '{看護|かんご}{小規模|しょうきぼ}{多機能型|たきのうがた}{居宅|きょたく}{介護|かいご}',
      '{介護|かいご}{医療院|いりょういん}への{入所|にゅうしょ}'
    ],
    options_vi: [
      'Phục hồi chức năng ban ngày dự phòng (介護予防通所リハビリテーション)',
      'Vào ở viện dưỡng lão đặc biệt (介護老人福祉施設)',
      'Chăm sóc và điều dưỡng tại nhà tuần tra định kỳ – đáp ứng bất cứ lúc nào (定期巡回・随時対応型訪問介護看護)',
      'Chăm sóc tại gia đa chức năng quy mô nhỏ có điều dưỡng (看護小規模多機能型居宅介護)',
      'Vào ở viện y tế chăm sóc dài hạn (介護医療院)'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。要支援者は予防給付を利用でき、介護予防通所リハビリテーションはその一つである。通所により、理学療法士などによる生活機能の維持・向上のためのリハビリテーションを受けられる。\n2：施設サービスは要介護者が対象であり、要支援者は利用できない（介護老人福祉施設は原則要介護3以上）。\n3：定期巡回・随時対応型訪問介護看護は要介護者のみが対象で、介護予防のサービスはない。\n4：看護小規模多機能型居宅介護も要介護者のみが対象である。\n5：介護医療院は施設サービスであり、要支援者は利用できない。',
    exp_vi: 'Đáp án đúng là 1. Người cần hỗ trợ (要支援者) được dùng trợ cấp dự phòng, và phục hồi chức năng ban ngày dự phòng là một trong số đó. Bà A có thể đến cơ sở để được chuyên viên vật lý trị liệu… tập phục hồi nhằm duy trì, nâng cao chức năng sinh hoạt.\n2: Dịch vụ cơ sở chỉ dành cho người cần chăm sóc (要介護者), người cần hỗ trợ không dùng được (viện dưỡng lão đặc biệt về nguyên tắc từ mức cần chăm sóc 3 trở lên).\n3: Dịch vụ tuần tra định kỳ – đáp ứng bất cứ lúc nào chỉ dành cho người cần chăm sóc, không có phiên bản dự phòng.\n4: Dịch vụ đa chức năng quy mô nhỏ có điều dưỡng cũng chỉ dành cho người cần chăm sóc.\n5: 介護医療院 là dịch vụ cơ sở, người cần hỗ trợ không dùng được.',
    vocab: [
      { w: '予防給付', r: 'よぼうきゅうふ', vi: 'trợ cấp dự phòng (cho người cần hỗ trợ)' },
      { w: '要支援', r: 'ようしえん', vi: 'cần hỗ trợ' },
      { w: '要介護者', r: 'ようかいごしゃ', vi: 'người cần chăm sóc' }
    ]
  },
  {
    id: 'shakai-033',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '要介護認定', '有効期間'],
    q: '{介護|かいご}{保険|ほけん}の{要介護|ようかいご}{認定|にんてい}の{有効|ゆうこう}{期間|きかん}などに{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về thời hạn hiệu lực… của việc công nhận mức cần chăm sóc (要介護認定) trong bảo hiểm chăm sóc dài hạn.',
    options: [
      '{要介護|ようかいご}{認定|にんてい}の{効力|こうりょく}は、{認定|にんてい}の{結果|けっか}が{通知|つうち}された{日|ひ}から{生|しょう}じる。',
      '{更新|こうしん}{認定|にんてい}の{申請|しんせい}は、{有効|ゆうこう}{期間|きかん}が{満了|まんりょう}した{後|あと}に{行|おこな}う。',
      '{有効|ゆうこう}{期間|きかん}の{途中|とちゅう}で{心身|しんしん}の{状態|じょうたい}が{変化|へんか}しても、{区分|くぶん}{変更|へんこう}の{申請|しんせい}はできない。',
      '{新規|しんき}{認定|にんてい}の{有効|ゆうこう}{期間|きかん}は、{原則|げんそく}として6か{月|げつ}である。',
      '{一度|いちど}{認定|にんてい}を{受|う}ければ、{有効|ゆうこう}{期間|きかん}はなく{生涯|しょうがい}{有効|ゆうこう}である。'
    ],
    options_vi: [
      'Hiệu lực của việc công nhận phát sinh từ ngày được thông báo kết quả.',
      'Đơn xin công nhận gia hạn (更新認定) được nộp sau khi thời hạn hiệu lực đã hết.',
      'Dù tình trạng thể chất và tinh thần thay đổi giữa chừng thời hạn hiệu lực, cũng không thể xin thay đổi mức (区分変更).',
      'Thời hạn hiệu lực của lần công nhận mới (新規認定) về nguyên tắc là 6 tháng.',
      'Một khi đã được công nhận thì không có thời hạn, có hiệu lực suốt đời.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。新規認定の有効期間は原則6か月（市町村が必要と認める場合は3〜12か月の範囲で設定）であり、更新認定の有効期間は原則12か月である。\n1：認定の効力は、申請日にさかのぼって生じる。\n2：更新認定の申請は、有効期間満了日の60日前から満了日までの間に行う。\n3：心身の状態が変化した場合は、有効期間の途中でも区分変更の申請ができる。\n5：有効期間が定められており、引き続きサービスを利用するには更新認定を受ける必要がある。',
    exp_vi: 'Đáp án đúng là 4. Thời hạn hiệu lực của lần công nhận mới về nguyên tắc là 6 tháng (khi thành phố/thị trấn/làng thấy cần, có thể đặt trong khoảng 3–12 tháng); thời hạn của lần công nhận gia hạn về nguyên tắc là 12 tháng.\n1: Hiệu lực của việc công nhận có tính hồi tố về ngày nộp đơn.\n2: Đơn xin gia hạn được nộp trong khoảng từ 60 ngày trước ngày hết hạn cho đến ngày hết hạn.\n3: Khi tình trạng thay đổi, có thể xin thay đổi mức ngay cả giữa thời hạn hiệu lực.\n5: Có quy định thời hạn hiệu lực; muốn tiếp tục dùng dịch vụ thì phải được công nhận gia hạn.',
    vocab: [
      { w: '有効期間', r: 'ゆうこうきかん', vi: 'thời hạn hiệu lực' },
      { w: '更新認定', r: 'こうしんにんてい', vi: 'công nhận gia hạn' },
      { w: '区分変更', r: 'くぶんへんこう', vi: 'thay đổi mức (phân loại)' }
    ]
  },
  {
    id: 'shakai-034',
    subject: 'shakai',
    level: 3,
    tags: ['介護保険制度', '第2号被保険者', '特定疾病'],
    q: 'Bさん（55{歳|さい}、{男性|だんせい}、{会社員|かいしゃいん}）は{健康|けんこう}{保険|ほけん}に{加入|かにゅう}している。{脳梗塞|のうこうそく}を{発症|はっしょう}して{右|みぎ}{片麻痺|かたまひ}が{残|のこ}り、{退院|たいいん}{後|ご}の{自宅|じたく}での{生活|せいかつ}に{介護|かいご}が{必要|ひつよう}になった。Bさんの{介護|かいご}{保険|ほけん}の{利用|りよう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông B (55 tuổi, nam, nhân viên công ty) tham gia bảo hiểm y tế (健康保険). Ông bị nhồi máu não, còn di chứng liệt nửa người bên phải, và sau khi xuất viện cần được chăm sóc khi sống tại nhà. Hãy chọn 1 mô tả PHÙ HỢP NHẤT về việc ông B sử dụng bảo hiểm chăm sóc dài hạn.',
    options: [
      '65{歳|さい}になるまでは、{介護|かいご}{保険|ほけん}のサービスを{利用|りよう}できない。',
      '{脳血管|のうけっかん}{疾患|しっかん}は{特定|とくてい}{疾病|しっぺい}に{該当|がいとう}するため、{要介護|ようかいご}{認定|にんてい}を{受|う}ければサービスを{利用|りよう}できる。',
      '{第|だい}2{号|ごう}{被保険者|ひほけんしゃ}であるため、サービスの{利用者|りようしゃ}{負担|ふたん}はない。',
      '{要介護|ようかいご}{認定|にんてい}の{申請|しんせい}は、{加入|かにゅう}している{健康|けんこう}{保険|ほけん}の{保険者|ほけんしゃ}に{行|おこな}う。',
      '{身体|しんたい}{障害者|しょうがいしゃ}{手帳|てちょう}を{取得|しゅとく}しなければ、{要介護|ようかいご}{認定|にんてい}を{申請|しんせい}できない。'
    ],
    options_vi: [
      'Cho đến khi 65 tuổi thì không thể sử dụng dịch vụ của bảo hiểm chăm sóc dài hạn.',
      'Bệnh mạch máu não thuộc nhóm bệnh đặc định (特定疾病), nên nếu được công nhận mức cần chăm sóc thì có thể sử dụng dịch vụ.',
      'Vì là người được bảo hiểm số 2 (第2号被保険者) nên không phải tự chi trả phần nào khi dùng dịch vụ.',
      'Đơn xin công nhận mức cần chăm sóc được nộp cho đơn vị bảo hiểm của bảo hiểm y tế mà ông đang tham gia.',
      'Nếu không có sổ người khuyết tật thể chất thì không thể xin công nhận mức cần chăm sóc.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。第2号被保険者（40歳以上65歳未満の医療保険加入者）は、要介護状態の原因が特定疾病（16種類）である場合に保険給付を受けられる。脳血管疾患（脳梗塞など）は特定疾病に含まれる。\n1：第2号被保険者でも、特定疾病が原因であれば65歳前から利用できる。\n3：第2号被保険者の利用者負担は1割である。\n4：要介護認定の申請先は、住所地の市町村である。\n5：障害者手帳の有無は、要介護認定の申請の要件ではない。',
    exp_vi: 'Đáp án đúng là 2. Người được bảo hiểm số 2 (người tham gia bảo hiểm y tế từ 40 đến dưới 65 tuổi) được nhận trợ cấp khi nguyên nhân dẫn đến tình trạng cần chăm sóc là một trong 16 bệnh đặc định. Bệnh mạch máu não (như nhồi máu não) nằm trong số các bệnh đặc định.\n1: Dù là người được bảo hiểm số 2, nếu nguyên nhân là bệnh đặc định thì vẫn dùng được trước 65 tuổi.\n3: Phần tự chi trả của người được bảo hiểm số 2 là 10%.\n4: Nơi nộp đơn xin công nhận là thành phố/thị trấn/làng nơi cư trú.\n5: Việc có sổ khuyết tật hay không không phải là điều kiện để xin công nhận mức cần chăm sóc.',
    vocab: [
      { w: '第2号被保険者', r: 'だいにごうひほけんしゃ', vi: 'người được bảo hiểm số 2 (40–64 tuổi)' },
      { w: '特定疾病', r: 'とくていしっぺい', vi: 'bệnh đặc định' },
      { w: '脳血管疾患', r: 'のうけっかんしっかん', vi: 'bệnh mạch máu não' }
    ]
  },
  {
    id: 'shakai-035',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '地域支援事業', '包括的支援事業'],
    q: '{介護|かいご}{保険|ほけん}{制度|せいど}の{地域|ちいき}{支援|しえん}{事業|じぎょう}のうち、{包括的|ほうかつてき}{支援|しえん}{事業|じぎょう}に{含|ふく}まれるものとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Trong các dự án hỗ trợ khu vực (地域支援事業) của chế độ bảo hiểm chăm sóc dài hạn, hãy chọn 1 nội dung ĐÚNG thuộc dự án hỗ trợ toàn diện (包括的支援事業).',
    options: [
      '{一般|いっぱん}{介護|かいご}{予防|よぼう}{事業|じぎょう}',
      '{訪問型|ほうもんがた}サービス（{第|だい}1{号|ごう}{訪問|ほうもん}{事業|じぎょう}）',
      '{福祉|ふくし}{用具|ようぐ}{貸与|たいよ}',
      '{居宅|きょたく}{療養|りょうよう}{管理|かんり}{指導|しどう}',
      '{在宅|ざいたく}{医療|いりょう}・{介護|かいご}{連携|れんけい}{推進|すいしん}{事業|じぎょう}'
    ],
    options_vi: [
      'Dự án phòng ngừa chăm sóc chung (一般介護予防事業)',
      'Dịch vụ kiểu thăm tại nhà (訪問型サービス – dự án thăm nhà số 1)',
      'Cho thuê dụng cụ phúc lợi (福祉用具貸与)',
      'Hướng dẫn quản lý điều trị tại nhà (居宅療養管理指導)',
      'Dự án thúc đẩy phối hợp y tế – chăm sóc tại nhà (在宅医療・介護連携推進事業)'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。包括的支援事業には、地域包括支援センターの運営（総合相談支援、権利擁護、包括的・継続的ケアマネジメント支援など）のほか、在宅医療・介護連携推進事業、生活支援体制整備事業、認知症総合支援事業、地域ケア会議推進事業が含まれる。\n1：一般介護予防事業は、介護予防・日常生活支援総合事業に含まれる。\n2：訪問型サービスは、介護予防・日常生活支援総合事業の介護予防・生活支援サービス事業に含まれる。\n3：福祉用具貸与は、保険給付の居宅サービスである。\n4：居宅療養管理指導は、保険給付の居宅サービスである。',
    exp_vi: 'Đáp án đúng là 5. Dự án hỗ trợ toàn diện bao gồm việc vận hành Trung tâm hỗ trợ toàn diện khu vực (tư vấn tổng hợp, bảo vệ quyền lợi, hỗ trợ quản lý chăm sóc toàn diện – liên tục…), cùng với dự án thúc đẩy phối hợp y tế – chăm sóc tại nhà, dự án xây dựng hệ thống hỗ trợ sinh hoạt, dự án hỗ trợ tổng hợp về sa sút trí tuệ và dự án thúc đẩy hội nghị chăm sóc khu vực.\n1: Dự án phòng ngừa chăm sóc chung thuộc Dự án tổng hợp phòng ngừa chăm sóc – hỗ trợ sinh hoạt hằng ngày (総合事業).\n2: Dịch vụ kiểu thăm tại nhà thuộc nhóm dịch vụ phòng ngừa – hỗ trợ sinh hoạt của 総合事業.\n3: Cho thuê dụng cụ phúc lợi là dịch vụ tại gia thuộc trợ cấp bảo hiểm.\n4: Hướng dẫn quản lý điều trị tại nhà là dịch vụ tại gia thuộc trợ cấp bảo hiểm.',
    vocab: [
      { w: '地域支援事業', r: 'ちいきしえんじぎょう', vi: 'dự án hỗ trợ khu vực' },
      { w: '包括的支援事業', r: 'ほうかつてきしえんじぎょう', vi: 'dự án hỗ trợ toàn diện' },
      { w: '在宅医療', r: 'ざいたくいりょう', vi: 'y tế tại nhà' }
    ]
  },
  {
    id: 'shakai-036',
    subject: 'shakai',
    level: 2,
    tags: ['介護予防・日常生活支援総合事業', '基本チェックリスト'],
    q: '{介護|かいご}{予防|よぼう}・{日常|にちじょう}{生活|せいかつ}{支援|しえん}{総合|そうごう}{事業|じぎょう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về Dự án tổng hợp phòng ngừa chăm sóc – hỗ trợ sinh hoạt hằng ngày (介護予防・日常生活支援総合事業).',
    options: [
      '{実施|じっし}{主体|しゅたい}は、{都道府県|とどうふけん}である。',
      '{一般|いっぱん}{介護|かいご}{予防|よぼう}{事業|じぎょう}の{対象|たいしょう}は、{要支援|ようしえん}{者|しゃ}に{限|かぎ}られる。',
      '{基本|きほん}チェックリストで{該当|がいとう}した{人|ひと}は、{要介護|ようかいご}{認定|にんてい}を{受|う}けなくても{介護|かいご}{予防|よぼう}・{生活|せいかつ}{支援|しえん}サービス{事業|じぎょう}を{利用|りよう}できる。',
      '{介護|かいご}{給付|きゅうふ}の{一|ひと}つとして{位置|いち}づけられている。',
      'サービスの{担|にな}い{手|て}は、{介護|かいご}{福祉士|ふくしし}などの{専門職|せんもんしょく}に{限|かぎ}られる。'
    ],
    options_vi: [
      'Chủ thể thực hiện là tỉnh/thành phố (都道府県).',
      'Đối tượng của dự án phòng ngừa chăm sóc chung chỉ giới hạn ở người cần hỗ trợ.',
      'Người được xác định là đối tượng qua bảng kiểm cơ bản (基本チェックリスト) có thể dùng dịch vụ phòng ngừa – hỗ trợ sinh hoạt mà không cần được công nhận mức cần chăm sóc.',
      'Được xếp là một loại trong trợ cấp chăm sóc (介護給付).',
      'Người cung cấp dịch vụ chỉ giới hạn ở chuyên viên như 介護福祉士.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。基本チェックリストにより生活機能の低下がみられた人（介護予防・生活支援サービス事業対象者）は、要介護認定を受けずに訪問型サービスや通所型サービスなどを利用できる。\n1：実施主体は市町村である。\n2：一般介護予防事業は、すべての第1号被保険者とその支援のための活動に関わる人が対象である。\n4：総合事業は地域支援事業の一つであり、介護給付ではない。\n5：住民ボランティアやNPOなど、多様な主体がサービスを担うことが想定されている。',
    exp_vi: 'Đáp án đúng là 3. Người được bảng kiểm cơ bản xác định là có suy giảm chức năng sinh hoạt (đối tượng của dự án dịch vụ phòng ngừa – hỗ trợ sinh hoạt) có thể dùng dịch vụ kiểu thăm tại nhà, kiểu đến cơ sở… mà không cần công nhận mức cần chăm sóc.\n1: Chủ thể thực hiện là thành phố/thị trấn/làng (市町村).\n2: Đối tượng của dự án phòng ngừa chăm sóc chung là tất cả người được bảo hiểm số 1 và những người tham gia hoạt động hỗ trợ họ.\n4: 総合事業 là một phần của dự án hỗ trợ khu vực, không phải trợ cấp chăm sóc.\n5: Dự kiến có nhiều chủ thể khác nhau như tình nguyện viên trong cộng đồng, tổ chức NPO… cùng cung cấp dịch vụ.',
    vocab: [
      { w: '総合事業', r: 'そうごうじぎょう', vi: 'dự án tổng hợp (phòng ngừa chăm sóc)' },
      { w: '基本チェックリスト', r: 'きほんちぇっくりすと', vi: 'bảng kiểm cơ bản (25 mục)' },
      { w: '一般介護予防事業', r: 'いっぱんかいごよぼうじぎょう', vi: 'dự án phòng ngừa chăm sóc chung' }
    ]
  },
  {
    id: 'shakai-037',
    subject: 'shakai',
    level: 2,
    tags: ['地域ケア会議', '地域包括ケアシステム'],
    q: '{地域|ちいき}ケア{会議|かいぎ}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả PHÙ HỢP NHẤT về hội nghị chăm sóc khu vực (地域ケア会議).',
    options: [
      '{個別|こべつ}{事例|じれい}の{検討|けんとう}を{通|つう}じて{地域|ちいき}の{課題|かだい}を{把握|はあく}し、{地域|ちいき}づくりや{資源|しげん}{開発|かいはつ}につなげる。',
      '{都道府県|とどうふけん}が{主催|しゅさい}し、{市町村|しちょうそん}は{参加|さんか}しない。',
      '{参加者|さんかしゃ}は{医師|いし}に{限|かぎ}られ、{介護|かいご}{職|しょく}は{参加|さんか}できない。',
      '{介護|かいご}{保険法|ほけんほう}には{規定|きてい}がなく、{法的|ほうてき}な{位置|いち}づけはない。',
      '{個人|こじん}{情報|じょうほう}を{守|まも}るため、{個別|こべつ}の{事例|じれい}は{扱|あつか}わない。'
    ],
    options_vi: [
      'Thông qua thảo luận từng trường hợp cụ thể để nắm bắt vấn đề của khu vực, rồi kết nối tới xây dựng cộng đồng và phát triển nguồn lực.',
      'Do tỉnh/thành phố chủ trì, thành phố/thị trấn/làng không tham gia.',
      'Thành phần tham gia chỉ giới hạn ở bác sĩ, nhân viên chăm sóc không được tham gia.',
      'Không có quy định trong Luật Bảo hiểm chăm sóc dài hạn, không có vị trí pháp lý.',
      'Để bảo vệ thông tin cá nhân nên không bàn về các trường hợp cụ thể.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。地域ケア会議は、個別課題の解決、地域包括支援ネットワークの構築、地域課題の発見、地域づくり・資源開発、政策形成の機能をもつ。\n2：市町村や地域包括支援センターが開催する。\n3：医療・介護の専門職、民生委員、住民など多職種・多様な関係者が参加する。\n4：2015年度から介護保険法に位置づけられ、市町村は会議を置くよう努めることとされている。\n5：個別事例の検討は中心的な機能であり、参加者には守秘義務が課されている。',
    exp_vi: 'Đáp án đúng là 1. Hội nghị chăm sóc khu vực có các chức năng: giải quyết vấn đề của từng cá nhân, xây dựng mạng lưới hỗ trợ toàn diện khu vực, phát hiện vấn đề của khu vực, xây dựng cộng đồng – phát triển nguồn lực, và hình thành chính sách.\n2: Do thành phố/thị trấn/làng hoặc Trung tâm hỗ trợ toàn diện khu vực tổ chức.\n3: Có nhiều ngành nghề và đối tượng tham gia như chuyên viên y tế – chăm sóc, ủy viên dân sinh (民生委員), người dân.\n4: Từ năm tài chính 2015 đã được quy định trong Luật Bảo hiểm chăm sóc dài hạn; thành phố/thị trấn/làng phải nỗ lực thành lập hội nghị này.\n5: Thảo luận từng trường hợp là chức năng trọng tâm; người tham gia có nghĩa vụ giữ bí mật.',
    vocab: [
      { w: '地域ケア会議', r: 'ちいきけあかいぎ', vi: 'hội nghị chăm sóc khu vực' },
      { w: '資源開発', r: 'しげんかいはつ', vi: 'phát triển nguồn lực' },
      { w: '政策形成', r: 'せいさくけいせい', vi: 'hình thành chính sách' }
    ]
  },
  {
    id: 'shakai-038',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '同行援護', '行動援護'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}に{基|もと}づくサービスに{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về các dịch vụ dựa trên Luật Hỗ trợ tổng hợp người khuyết tật (障害者総合支援法).',
    options: [
      '{行動|こうどう}{援護|えんご}は、{肢体|したい}{不自由|ふじゆう}の{人|ひと}の{入浴|にゅうよく}や{排泄|はいせつ}を{介助|かいじょ}するサービスである。',
      '{重度|じゅうど}{訪問|ほうもん}{介護|かいご}は、{障害|しょうがい}の{程度|ていど}が{軽|かる}い{人|ひと}を{対象|たいしょう}とする。',
      '{居宅|きょたく}{介護|かいご}は、{障害者|しょうがいしゃ}{支援|しえん}{施設|しせつ}に{入所|にゅうしょ}している{人|ひと}に{提供|ていきょう}される。',
      '{同行|どうこう}{援護|えんご}は、{視覚|しかく}{障害|しょうがい}により{移動|いどう}に{著|いちじる}しい{困難|こんなん}がある{人|ひと}に、{外出|がいしゅつ}{時|じ}に{同行|どうこう}して{移動|いどう}に{必要|ひつよう}な{情報|じょうほう}を{提供|ていきょう}する。',
      '{共同|きょうどう}{生活|せいかつ}{援助|えんじょ}（グループホーム）は、{介護|かいご}{給付|きゅうふ}に{含|ふく}まれる。'
    ],
    options_vi: [
      'Hỗ trợ hành vi (行動援護) là dịch vụ trợ giúp tắm, bài tiết cho người khuyết tật vận động.',
      'Chăm sóc tại nhà cho người khuyết tật nặng (重度訪問介護) dành cho người có mức độ khuyết tật nhẹ.',
      'Chăm sóc tại nhà (居宅介護) được cung cấp cho người đang ở trong cơ sở hỗ trợ người khuyết tật.',
      'Hỗ trợ đồng hành (同行援護) là đi cùng khi ra ngoài và cung cấp thông tin cần thiết cho việc di chuyển, dành cho người gặp khó khăn rõ rệt khi di chuyển do khiếm thị.',
      'Hỗ trợ sinh hoạt chung (共同生活援助 – group home) nằm trong trợ cấp chăm sóc (介護給付).'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。同行援護は、視覚障害により移動に著しい困難を有する人に、外出時に同行して移動に必要な情報の提供（代筆・代読を含む）や移動の援護などを行う。\n1：行動援護は、知的障害や精神障害により行動上著しい困難があり常時介護を要する人に、危険を回避するための援護や外出時の移動中の介護などを行う。\n2：重度訪問介護は、重度の肢体不自由者などで常時介護を要する人を対象とする。\n3：居宅介護は、自宅で入浴・排泄・食事の介護などを行うサービスである。\n5：共同生活援助は訓練等給付である。',
    exp_vi: 'Đáp án đúng là 4. Hỗ trợ đồng hành là đi cùng người gặp khó khăn rõ rệt khi di chuyển do khiếm thị lúc ra ngoài, cung cấp thông tin cần cho việc di chuyển (kể cả viết hộ, đọc hộ) và hỗ trợ di chuyển.\n1: Hỗ trợ hành vi dành cho người có khó khăn rõ rệt về hành vi do khuyết tật trí tuệ hoặc tâm thần và cần chăm sóc thường xuyên; bao gồm hỗ trợ tránh nguy hiểm và chăm sóc trong khi di chuyển lúc ra ngoài.\n2: 重度訪問介護 dành cho người khuyết tật vận động nặng… cần được chăm sóc thường xuyên.\n3: Chăm sóc tại nhà (居宅介護) là dịch vụ chăm sóc tắm, bài tiết, ăn uống… tại nhà của người dùng.\n5: Hỗ trợ sinh hoạt chung thuộc trợ cấp huấn luyện… (訓練等給付).',
    vocab: [
      { w: '同行援護', r: 'どうこうえんご', vi: 'hỗ trợ đồng hành (cho người khiếm thị)' },
      { w: '行動援護', r: 'こうどうえんご', vi: 'hỗ trợ hành vi' },
      { w: '訓練等給付', r: 'くんれんとうきゅうふ', vi: 'trợ cấp huấn luyện…' }
    ]
  },
  {
    id: 'shakai-039',
    subject: 'shakai',
    level: 3,
    tags: ['障害者総合支援法', '重度訪問介護', '事例'],
    q: 'Cさん（35{歳|さい}、{男性|だんせい}）は、{交通|こうつう}{事故|じこ}による{頸髄|けいずい}{損傷|そんしょう}で{四肢|しし}{麻痺|まひ}があり、{障害|しょうがい}{支援|しえん}{区分|くぶん}5の{認定|にんてい}を{受|う}けている。{自宅|じたく}で{一人|ひとり}{暮|ぐ}らしを{続|つづ}けたいと{希望|きぼう}しており、{食事|しょくじ}や{排泄|はいせつ}の{介護|かいご}に{加|くわ}えて、{長時間|ちょうじかん}の{見守|みまも}りを{含|ふく}む{支援|しえん}が{必要|ひつよう}である。Cさんが{利用|りよう}するサービスとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Anh C (35 tuổi, nam) bị liệt tứ chi do tổn thương tủy sống cổ vì tai nạn giao thông, được công nhận mức hỗ trợ khuyết tật 5 (障害支援区分5). Anh mong muốn tiếp tục sống một mình tại nhà, và ngoài chăm sóc ăn uống, bài tiết, anh còn cần hỗ trợ bao gồm cả việc trông chừng trong thời gian dài. Hãy chọn 1 dịch vụ PHÙ HỢP NHẤT cho anh C.',
    options: [
      '{同行|どうこう}{援護|えんご}',
      '{重度|じゅうど}{訪問|ほうもん}{介護|かいご}',
      '{行動|こうどう}{援護|えんご}',
      '{就労|しゅうろう}{定着|ていちゃく}{支援|しえん}',
      '{放課後|ほうかご}{等|とう}デイサービス'
    ],
    options_vi: [
      'Hỗ trợ đồng hành (同行援護)',
      'Chăm sóc tại nhà cho người khuyết tật nặng (重度訪問介護)',
      'Hỗ trợ hành vi (行動援護)',
      'Hỗ trợ ổn định việc làm (就労定着支援)',
      'Dịch vụ ban ngày sau giờ học (放課後等デイサービス)'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。重度訪問介護は、重度の肢体不自由者などで常時介護を必要とする人（障害支援区分4以上などの要件がある）に、居宅での入浴・排泄・食事の介護から外出時の移動の介護、見守りまでを、長時間にわたり総合的に提供するサービスである。\n1：同行援護は、視覚障害者の外出時の支援である。\n3：行動援護は、知的障害や精神障害により行動上著しい困難がある人が対象である。\n4：就労定着支援は、一般就労した人の職場定着のための生活面の支援である。\n5：放課後等デイサービスは、就学している障害児を対象とする児童福祉法のサービスである。',
    exp_vi: 'Đáp án đúng là 2. 重度訪問介護 cung cấp một cách tổng hợp và trong thời gian dài các hỗ trợ từ chăm sóc tắm, bài tiết, ăn uống tại nhà đến chăm sóc khi di chuyển ra ngoài và trông chừng, dành cho người khuyết tật vận động nặng… cần chăm sóc thường xuyên (có điều kiện như mức hỗ trợ khuyết tật từ 4 trở lên).\n1: Hỗ trợ đồng hành là hỗ trợ người khiếm thị khi ra ngoài.\n3: Hỗ trợ hành vi dành cho người có khó khăn rõ rệt về hành vi do khuyết tật trí tuệ hoặc tâm thần.\n4: Hỗ trợ ổn định việc làm là hỗ trợ về mặt sinh hoạt để người đã đi làm ở doanh nghiệp thông thường giữ được việc.\n5: 放課後等デイサービス là dịch vụ theo Luật Phúc lợi trẻ em, dành cho trẻ khuyết tật đang đi học.',
    vocab: [
      { w: '重度訪問介護', r: 'じゅうどほうもんかいご', vi: 'chăm sóc tại nhà cho người khuyết tật nặng' },
      { w: '頸髄損傷', r: 'けいずいそんしょう', vi: 'tổn thương tủy sống cổ' },
      { w: '障害支援区分', r: 'しょうがいしえんくぶん', vi: 'mức hỗ trợ khuyết tật' }
    ]
  },
  {
    id: 'shakai-040',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '就労継続支援', '就労移行支援'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}の{就労|しゅうろう}に{関|かん}するサービスについての{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về các dịch vụ liên quan đến việc làm theo Luật Hỗ trợ tổng hợp người khuyết tật.',
    options: [
      '{就労|しゅうろう}{継続|けいぞく}{支援|しえん}B{型|がた}では、{利用者|りようしゃ}と{事業所|じぎょうしょ}が{雇用|こよう}{契約|けいやく}を{結|むす}ぶ。',
      '{就労|しゅうろう}{移行|いこう}{支援|しえん}には、{利用|りよう}{期間|きかん}の{定|さだ}めがない。',
      '{就労|しゅうろう}{定着|ていちゃく}{支援|しえん}は、{一般|いっぱん}{企業|きぎょう}に{就職|しゅうしょく}したことのない{人|ひと}を{対象|たいしょう}とする。',
      '{就労|しゅうろう}{継続|けいぞく}{支援|しえん}A{型|がた}は、{介護|かいご}{給付|きゅうふ}に{含|ふく}まれる。',
      '{就労|しゅうろう}{継続|けいぞく}{支援|しえん}A{型|がた}では、{原則|げんそく}として{利用者|りようしゃ}と{事業所|じぎょうしょ}が{雇用|こよう}{契約|けいやく}を{結|むす}ぶ。'
    ],
    options_vi: [
      'Ở hỗ trợ duy trì việc làm loại B (就労継続支援B型), người dùng và cơ sở ký hợp đồng lao động.',
      'Hỗ trợ chuyển tiếp việc làm (就労移行支援) không có quy định về thời gian sử dụng.',
      'Hỗ trợ ổn định việc làm (就労定着支援) dành cho người chưa từng làm việc tại doanh nghiệp thông thường.',
      'Hỗ trợ duy trì việc làm loại A nằm trong trợ cấp chăm sóc (介護給付).',
      'Ở hỗ trợ duy trì việc làm loại A (就労継続支援A型), về nguyên tắc người dùng và cơ sở ký hợp đồng lao động.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。就労継続支援A型は、一般企業での就労が困難な人に、原則として雇用契約に基づいて働く場を提供し、知識や能力の向上のための訓練を行う。\n1：就労継続支援B型は、雇用契約を結ばずに就労や生産活動の機会を提供する。\n2：就労移行支援の標準利用期間は、原則2年である。\n3：就労定着支援は、就労移行支援などを利用して一般就労へ移行した人の、就労に伴う生活面の課題を支援する。\n4：就労継続支援は訓練等給付である。',
    exp_vi: 'Đáp án đúng là 5. Hỗ trợ duy trì việc làm loại A cung cấp nơi làm việc dựa trên hợp đồng lao động (về nguyên tắc) cho người khó làm việc ở doanh nghiệp thông thường, đồng thời huấn luyện nâng cao kiến thức và năng lực.\n1: Loại B cung cấp cơ hội làm việc, hoạt động sản xuất mà không ký hợp đồng lao động.\n2: Thời gian sử dụng tiêu chuẩn của hỗ trợ chuyển tiếp việc làm về nguyên tắc là 2 năm.\n3: Hỗ trợ ổn định việc làm dành cho người đã chuyển sang làm việc ở doanh nghiệp thông thường (qua hỗ trợ chuyển tiếp việc làm…), hỗ trợ các vấn đề sinh hoạt phát sinh do đi làm.\n4: Hỗ trợ duy trì việc làm thuộc trợ cấp huấn luyện… (訓練等給付).',
    vocab: [
      { w: '就労継続支援', r: 'しゅうろうけいぞくしえん', vi: 'hỗ trợ duy trì việc làm' },
      { w: '就労移行支援', r: 'しゅうろういこうしえん', vi: 'hỗ trợ chuyển tiếp việc làm' },
      { w: '雇用契約', r: 'こようけいやく', vi: 'hợp đồng lao động' }
    ]
  },
  {
    id: 'shakai-041',
    subject: 'shakai',
    level: 3,
    tags: ['障害者総合支援法', '就労定着支援', '事例'],
    q: 'Dさん（28{歳|さい}、{女性|じょせい}、{知的|ちてき}{障害|しょうがい}）は、{就労|しゅうろう}{移行|いこう}{支援|しえん}を{利用|りよう}した{後|あと}、{一般|いっぱん}{企業|きぎょう}に{就職|しゅうしょく}して7か{月|げつ}が{経|た}った。{実家|じっか}で{家族|かぞく}と{暮|く}らしているが、{最近|さいきん}{生活|せいかつ}リズムが{乱|みだ}れて{遅刻|ちこく}が{増|ふ}え、{仕事|しごと}を{続|つづ}けられるか{不安|ふあん}を{感|かん}じている。Dさんが{利用|りよう}するサービスとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Chị D (28 tuổi, nữ, khuyết tật trí tuệ) sau khi dùng dịch vụ hỗ trợ chuyển tiếp việc làm đã vào làm ở một doanh nghiệp thông thường được 7 tháng. Chị sống cùng gia đình ở nhà bố mẹ, nhưng gần đây nhịp sinh hoạt bị rối loạn, đi muộn nhiều hơn, và chị lo không biết có tiếp tục làm việc được không. Hãy chọn 1 dịch vụ PHÙ HỢP NHẤT cho chị D.',
    options: [
      '{就労|しゅうろう}{定着|ていちゃく}{支援|しえん}',
      '{就労|しゅうろう}{継続|けいぞく}{支援|しえん}B{型|がた}',
      '{生活|せいかつ}{介護|かいご}',
      '{行動|こうどう}{援護|えんご}',
      '{短期|たんき}{入所|にゅうしょ}'
    ],
    options_vi: [
      'Hỗ trợ ổn định việc làm (就労定着支援)',
      'Hỗ trợ duy trì việc làm loại B (就労継続支援B型)',
      'Chăm sóc sinh hoạt (生活介護)',
      'Hỗ trợ hành vi (行動援護)',
      'Lưu trú ngắn hạn (短期入所)'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。就労定着支援は、就労移行支援などを経て一般就労した人に、就労に伴う生活面の課題について、本人への助言や企業・家族などとの連絡調整を行い、職場への定着を支援する（利用期間は最長3年）。\n2：就労継続支援B型は、一般就労が困難な人に雇用契約なしで働く場を提供するもので、就職しているDさんには適さない。\n3：生活介護は、常時介護が必要な人に日中の介護や創作的活動などを提供するサービスである。\n4：行動援護は、行動上著しい困難がある人の危険回避や外出時の支援である。\n5：短期入所は、介護者の病気などの際に施設で短期間介護を受けるサービスである。',
    exp_vi: 'Đáp án đúng là 1. Hỗ trợ ổn định việc làm dành cho người đã vào làm ở doanh nghiệp thông thường (qua hỗ trợ chuyển tiếp việc làm…): tư vấn cho bản thân, liên lạc điều phối với doanh nghiệp, gia đình… về các vấn đề sinh hoạt phát sinh do đi làm, giúp họ trụ lại nơi làm việc (thời gian sử dụng tối đa 3 năm).\n2: Loại B cung cấp nơi làm việc không có hợp đồng lao động cho người khó làm việc ở doanh nghiệp thông thường, không phù hợp với chị D đang có việc làm.\n3: Chăm sóc sinh hoạt là dịch vụ chăm sóc ban ngày, hoạt động sáng tạo… cho người cần chăm sóc thường xuyên.\n4: Hỗ trợ hành vi là hỗ trợ tránh nguy hiểm và hỗ trợ khi ra ngoài cho người có khó khăn rõ rệt về hành vi.\n5: Lưu trú ngắn hạn là dịch vụ được chăm sóc ngắn ngày tại cơ sở khi người chăm sóc bị ốm…',
    vocab: [
      { w: '就労定着支援', r: 'しゅうろうていちゃくしえん', vi: 'hỗ trợ ổn định việc làm' },
      { w: '一般就労', r: 'いっぱんしゅうろう', vi: 'làm việc ở doanh nghiệp thông thường' },
      { w: '生活介護', r: 'せいかつかいご', vi: 'chăm sóc sinh hoạt (ban ngày)' }
    ]
  },
  {
    id: 'shakai-042',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '自立生活援助', '共同生活援助'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}の{自立|じりつ}{生活|せいかつ}{援助|えんじょ}と{共同|きょうどう}{生活|せいかつ}{援助|えんじょ}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về hỗ trợ sống tự lập (自立生活援助) và hỗ trợ sinh hoạt chung (共同生活援助) theo Luật Hỗ trợ tổng hợp người khuyết tật.',
    options: [
      '{自立|じりつ}{生活|せいかつ}{援助|えんじょ}は、{障害者|しょうがいしゃ}{支援|しえん}{施設|しせつ}に{入所|にゅうしょ}したまま{受|う}けるサービスである。',
      '{共同|きょうどう}{生活|せいかつ}{援助|えんじょ}では、{入浴|にゅうよく}や{食事|しょくじ}などの{介護|かいご}は{一切|いっさい}{提供|ていきょう}されない。',
      '{自立|じりつ}{生活|せいかつ}{援助|えんじょ}は、{施設|しせつ}やグループホームなどから{一人|ひとり}{暮|ぐ}らしに{移行|いこう}した{人|ひと}などに、{定期的|ていきてき}な{訪問|ほうもん}や{随時|ずいじ}の{対応|たいおう}を{行|おこな}う。',
      '{自立|じりつ}{生活|せいかつ}{援助|えんじょ}の{対象|たいしょう}は、65{歳|さい}{以上|いじょう}の{人|ひと}に{限|かぎ}られる。',
      '{共同|きょうどう}{生活|せいかつ}{援助|えんじょ}は、{日中|にっちゅう}に{通所|つうしょ}して{創作的|そうさくてき}{活動|かつどう}を{行|おこな}うサービスである。'
    ],
    options_vi: [
      'Hỗ trợ sống tự lập là dịch vụ nhận được trong khi vẫn đang ở cơ sở hỗ trợ người khuyết tật.',
      'Ở hỗ trợ sinh hoạt chung hoàn toàn không cung cấp chăm sóc tắm, ăn uống…',
      'Hỗ trợ sống tự lập là thăm định kỳ và đáp ứng khi cần cho người đã chuyển từ cơ sở hoặc group home… sang sống một mình.',
      'Đối tượng của hỗ trợ sống tự lập chỉ giới hạn ở người từ 65 tuổi trở lên.',
      'Hỗ trợ sinh hoạt chung là dịch vụ đến cơ sở vào ban ngày để làm hoạt động sáng tạo.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。自立生活援助は、障害者支援施設やグループホームなどから一人暮らしに移行した人などで、地域生活に不安がある人に、定期的な居宅訪問や随時の対応により、生活上の課題を把握して必要な助言や連絡調整を行う。\n1：自立生活援助は、地域で一人暮らしをする人への支援であり、施設に入所したまま受けるものではない。\n2：共同生活援助には、入浴・排泄・食事などの介護を提供する類型（介護サービス包括型など）がある。\n4：年齢による限定はない。\n5：共同生活援助は、主に夜間や休日に、共同生活を営む住居で相談や日常生活上の援助を行うサービスである。日中の創作的活動は生活介護などで行われる。',
    exp_vi: 'Đáp án đúng là 3. Hỗ trợ sống tự lập dành cho người đã chuyển từ cơ sở hỗ trợ người khuyết tật, group home… sang sống một mình và còn lo lắng về cuộc sống trong cộng đồng; thông qua thăm nhà định kỳ và đáp ứng khi cần, nắm bắt vấn đề sinh hoạt rồi tư vấn, liên lạc điều phối cần thiết.\n1: Đây là hỗ trợ người sống một mình trong cộng đồng, không phải dịch vụ nhận khi vẫn ở cơ sở.\n2: Hỗ trợ sinh hoạt chung có loại hình cung cấp chăm sóc tắm, bài tiết, ăn uống (như loại bao gồm dịch vụ chăm sóc – 介護サービス包括型).\n4: Không có giới hạn về tuổi.\n5: Hỗ trợ sinh hoạt chung chủ yếu vào ban đêm, ngày nghỉ, tư vấn và hỗ trợ sinh hoạt hằng ngày tại nơi ở chung. Hoạt động sáng tạo ban ngày được thực hiện ở chăm sóc sinh hoạt (生活介護)…',
    vocab: [
      { w: '自立生活援助', r: 'じりつせいかつえんじょ', vi: 'hỗ trợ sống tự lập' },
      { w: '共同生活援助', r: 'きょうどうせいかつえんじょ', vi: 'hỗ trợ sinh hoạt chung (group home)' },
      { w: '随時', r: 'ずいじ', vi: 'bất cứ lúc nào, khi cần' }
    ]
  },
  {
    id: 'shakai-043',
    subject: 'shakai',
    level: 3,
    tags: ['児童福祉法', '放課後等デイサービス', '事例'],
    q: 'Eさん（10{歳|さい}、{男性|だんせい}、{小学校|しょうがっこう}4{年生|ねんせい}）は{自閉|じへい}スペクトラム{症|しょう}と{診断|しんだん}されている。{両親|りょうしん}は{共働|ともばたら}きで、{放課後|ほうかご}や{夏休|なつやす}みに、Eさんが{生活|せいかつ}{能力|のうりょく}の{向上|こうじょう}のための{支援|しえん}を{受|う}けながら{過|す}ごせる{場所|ばしょ}を{探|さが}している。Eさんが{利用|りよう}するサービスとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Em E (10 tuổi, nam, học sinh lớp 4 tiểu học) được chẩn đoán rối loạn phổ tự kỷ. Bố mẹ em đều đi làm và đang tìm nơi để em có thể ở sau giờ học và trong kỳ nghỉ hè, đồng thời được hỗ trợ nâng cao năng lực sinh hoạt. Hãy chọn 1 dịch vụ PHÙ HỢP NHẤT cho em E.',
    options: [
      '{児童|じどう}{発達|はったつ}{支援|しえん}',
      '{生活|せいかつ}{介護|かいご}',
      '{就労|しゅうろう}{継続|けいぞく}{支援|しえん}B{型|がた}',
      '{放課後|ほうかご}{等|とう}デイサービス',
      '{共同|きょうどう}{生活|せいかつ}{援助|えんじょ}'
    ],
    options_vi: [
      'Hỗ trợ phát triển trẻ em (児童発達支援)',
      'Chăm sóc sinh hoạt (生活介護)',
      'Hỗ trợ duy trì việc làm loại B (就労継続支援B型)',
      'Dịch vụ ban ngày sau giờ học (放課後等デイサービス)',
      'Hỗ trợ sinh hoạt chung (共同生活援助)'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。放課後等デイサービスは児童福祉法に基づく障害児通所支援で、学校に就学している障害児に、放課後や夏休みなどの長期休暇中に、生活能力の向上のために必要な支援や社会との交流の促進などを行う。\n1：児童発達支援は、主に未就学の障害児を対象とする。\n2：生活介護は、常時介護を要する障害者を対象とする障害者総合支援法のサービスである。\n3：就労継続支援B型は、一般就労が困難な障害者に働く場を提供するサービスである。\n5：共同生活援助は、障害者が共同生活を営む住居で援助を受けるサービスである。',
    exp_vi: 'Đáp án đúng là 4. 放課後等デイサービス là hỗ trợ đến cơ sở dành cho trẻ khuyết tật (障害児通所支援) theo Luật Phúc lợi trẻ em; dành cho trẻ khuyết tật đang đi học, cung cấp hỗ trợ cần thiết để nâng cao năng lực sinh hoạt và thúc đẩy giao lưu xã hội sau giờ học và trong các kỳ nghỉ dài như nghỉ hè.\n1: Hỗ trợ phát triển trẻ em chủ yếu dành cho trẻ khuyết tật chưa đến tuổi đi học.\n2: Chăm sóc sinh hoạt là dịch vụ theo Luật Hỗ trợ tổng hợp người khuyết tật, dành cho người khuyết tật cần chăm sóc thường xuyên.\n3: Hỗ trợ duy trì việc làm loại B cung cấp nơi làm việc cho người khuyết tật khó làm việc ở doanh nghiệp thông thường.\n5: Hỗ trợ sinh hoạt chung là dịch vụ hỗ trợ người khuyết tật tại nơi ở chung.',
    vocab: [
      { w: '放課後等デイサービス', r: 'ほうかごとうでいさーびす', vi: 'dịch vụ ban ngày sau giờ học (cho trẻ khuyết tật)' },
      { w: '障害児通所支援', r: 'しょうがいじつうしょしえん', vi: 'hỗ trợ đến cơ sở cho trẻ khuyết tật' },
      { w: '自閉スペクトラム症', r: 'じへいすぺくとらむしょう', vi: 'rối loạn phổ tự kỷ' }
    ]
  },
  {
    id: 'shakai-044',
    subject: 'shakai',
    level: 2,
    tags: ['児童福祉法', '障害児通所支援', '児童発達支援'],
    q: '{児童|じどう}{福祉法|ふくしほう}に{基|もと}づく{障害児|しょうがいじ}{通所|つうしょ}{支援|しえん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về hỗ trợ đến cơ sở cho trẻ khuyết tật (障害児通所支援) dựa trên Luật Phúc lợi trẻ em (児童福祉法).',
    options: [
      '{放課後|ほうかご}{等|とう}デイサービスは、{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}に{基|もと}づくサービスである。',
      '{児童|じどう}{発達|はったつ}{支援|しえん}は、{主|おも}に{未就学|みしゅうがく}の{障害児|しょうがいじ}を{対象|たいしょう}とする。',
      '{利用|りよう}するには、{障害者|しょうがいしゃ}{手帳|てちょう}の{所持|しょじ}が{必須|ひっす}である。',
      '{放課後|ほうかご}{等|とう}デイサービスは、{未就学|みしゅうがく}の{障害児|しょうがいじ}を{対象|たいしょう}とする。',
      '{障害児|しょうがいじ}{支援|しえん}{利用|りよう}{計画|けいかく}は、{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}する。'
    ],
    options_vi: [
      '放課後等デイサービス là dịch vụ dựa trên Luật Hỗ trợ tổng hợp người khuyết tật.',
      'Hỗ trợ phát triển trẻ em (児童発達支援) chủ yếu dành cho trẻ khuyết tật chưa đến tuổi đi học.',
      'Để sử dụng thì bắt buộc phải có sổ người khuyết tật.',
      '放課後等デイサービス dành cho trẻ khuyết tật chưa đến tuổi đi học.',
      'Kế hoạch sử dụng hỗ trợ trẻ khuyết tật (障害児支援利用計画) do chuyên viên hỗ trợ chăm sóc (介護支援専門員) lập.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。児童発達支援は、主に未就学の障害児に、日常生活における基本的な動作や知識技能の習得、集団生活への適応のための支援などを行う。\n1：放課後等デイサービスは、児童福祉法に基づく障害児通所支援である。\n3：障害者手帳がなくても、医師の意見書などにより市町村が支援の必要性を認めれば利用できる。\n4：放課後等デイサービスは、学校に就学している障害児が対象である。\n5：障害児支援利用計画は、障害児相談支援事業者の相談支援専門員が作成する。',
    exp_vi: 'Đáp án đúng là 2. Hỗ trợ phát triển trẻ em chủ yếu dành cho trẻ khuyết tật chưa đến tuổi đi học: hỗ trợ học các động tác cơ bản trong sinh hoạt hằng ngày, kiến thức kỹ năng, thích nghi với sinh hoạt tập thể…\n1: 放課後等デイサービス là hỗ trợ đến cơ sở cho trẻ khuyết tật theo Luật Phúc lợi trẻ em.\n3: Dù không có sổ khuyết tật, nếu thành phố/thị trấn/làng công nhận sự cần thiết dựa trên ý kiến bác sĩ… thì vẫn dùng được.\n4: 放課後等デイサービス dành cho trẻ khuyết tật đang đi học.\n5: Kế hoạch sử dụng hỗ trợ trẻ khuyết tật do chuyên viên hỗ trợ tư vấn (相談支援専門員) của cơ sở tư vấn hỗ trợ trẻ khuyết tật lập.',
    vocab: [
      { w: '児童発達支援', r: 'じどうはったつしえん', vi: 'hỗ trợ phát triển trẻ em' },
      { w: '未就学', r: 'みしゅうがく', vi: 'chưa đến tuổi đi học' },
      { w: '障害児支援利用計画', r: 'しょうがいじしえんりようけいかく', vi: 'kế hoạch sử dụng hỗ trợ trẻ khuyết tật' }
    ]
  },
  {
    id: 'shakai-045',
    subject: 'shakai',
    level: 1,
    tags: ['措置から契約へ', '社会福祉基礎構造改革'],
    q: '「{措置|そち}から{契約|けいやく}へ」の{流|なが}れに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả PHÙ HỢP NHẤT về xu hướng "từ chế độ biện pháp hành chính (措置) sang hợp đồng (契約)".',
    options: [
      '{措置|そち}{制度|せいど}では、{利用者|りようしゃ}がサービスの{事業者|じぎょうしゃ}を{自由|じゆう}に{選|えら}ぶことができた。',
      '{契約|けいやく}{制度|せいど}の{導入|どうにゅう}により、{福祉|ふくし}サービスに{対|たい}する{行政|ぎょうせい}の{責任|せきにん}はなくなった。',
      '{現在|げんざい}、{福祉|ふくし}の{分野|ぶんや}の{措置|そち}{制度|せいど}は、すべて{廃止|はいし}されている。',
      '2003{年|ねん}に{導入|どうにゅう}された{支援費|しえんひ}{制度|せいど}は、{高齢者|こうれいしゃ}を{対象|たいしょう}とする{制度|せいど}である。',
      '{介護|かいご}{保険|ほけん}{制度|せいど}の{導入|どうにゅう}により、{高齢者|こうれいしゃ}の{介護|かいご}サービスの{多|おお}くは、{利用者|りようしゃ}と{事業者|じぎょうしゃ}の{契約|けいやく}によって{利用|りよう}する{仕組|しく}みになった。'
    ],
    options_vi: [
      'Trong chế độ biện pháp hành chính, người dùng có thể tự do chọn đơn vị cung cấp dịch vụ.',
      'Do đưa vào chế độ hợp đồng, trách nhiệm của chính quyền đối với dịch vụ phúc lợi đã không còn.',
      'Hiện nay, chế độ biện pháp hành chính trong lĩnh vực phúc lợi đã bị bãi bỏ hoàn toàn.',
      'Chế độ trợ cấp hỗ trợ (支援費制度) đưa vào năm 2003 là chế độ dành cho người cao tuổi.',
      'Nhờ đưa vào chế độ bảo hiểm chăm sóc dài hạn, phần lớn dịch vụ chăm sóc người cao tuổi đã chuyển sang cơ chế sử dụng thông qua hợp đồng giữa người dùng và đơn vị cung cấp.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。2000年の介護保険制度の施行や社会福祉基礎構造改革（社会福祉事業法から社会福祉法への改正など）により、行政がサービスの内容や提供先を決定する措置制度から、利用者が事業者を選んで契約する利用制度へと転換した。\n1：措置制度では、行政がサービスの内容や提供先を決定していた。\n2：契約制度でも、行政には制度の運営、権利擁護、サービスの質の確保などの責任がある。\n3：養護老人ホームへの入所や、虐待などやむを得ない事由がある場合の措置など、措置制度は現在も残っている。\n4：支援費制度は、障害者を対象とした制度である。',
    exp_vi: 'Đáp án đúng là 5. Qua việc thi hành chế độ bảo hiểm chăm sóc dài hạn năm 2000 và cải cách cơ cấu nền tảng phúc lợi xã hội (như sửa Luật Dự án phúc lợi xã hội thành Luật Phúc lợi xã hội), đã chuyển từ chế độ biện pháp hành chính (chính quyền quyết định nội dung và nơi cung cấp dịch vụ) sang chế độ sử dụng mà người dùng tự chọn đơn vị cung cấp và ký hợp đồng.\n1: Trong chế độ biện pháp hành chính, chính quyền quyết định nội dung và nơi cung cấp dịch vụ.\n2: Ngay cả với chế độ hợp đồng, chính quyền vẫn có trách nhiệm vận hành chế độ, bảo vệ quyền lợi, bảo đảm chất lượng dịch vụ…\n3: Chế độ biện pháp hành chính vẫn còn, ví dụ việc vào viện dưỡng lão bảo hộ (養護老人ホーム) hoặc biện pháp khi có lý do bất khả kháng như bị ngược đãi.\n4: Chế độ trợ cấp hỗ trợ là chế độ dành cho người khuyết tật.',
    vocab: [
      { w: '措置制度', r: 'そちせいど', vi: 'chế độ biện pháp hành chính (chính quyền quyết định)' },
      { w: '契約', r: 'けいやく', vi: 'hợp đồng' },
      { w: '支援費制度', r: 'しえんひせいど', vi: 'chế độ trợ cấp hỗ trợ (cho người khuyết tật, 2003)' }
    ]
  }
]);
