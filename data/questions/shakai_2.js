KQ.addQuestions([
  {
    id: 'shakai-016',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '障害支援区分'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}における{障害|しょうがい}{支援|しえん}{区分|くぶん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về "phân loại mức hỗ trợ khuyết tật" (障害支援区分) theo Luật Hỗ trợ toàn diện người khuyết tật (障害者総合支援法).',
    options: [
      '{障害|しょうがい}{支援|しえん}{区分|くぶん}の{認定|にんてい}は、{都道府県|とどうふけん}が{行|おこな}う。',
      '{障害|しょうがい}{支援|しえん}{区分|くぶん}の{審査|しんさ}{判定|はんてい}は、{介護|かいご}{認定|にんてい}{審査会|しんさかい}が{行|おこな}う。',
      '{障害|しょうがい}{支援|しえん}{区分|くぶん}は、{区分|くぶん}1から{区分|くぶん}6までの6{段階|だんかい}である。',
      '{訓練|くんれん}{等|とう}{給付|きゅうふ}を{利用|りよう}する{場合|ばあい}は、すべて{障害|しょうがい}{支援|しえん}{区分|くぶん}の{認定|にんてい}が{必要|ひつよう}である。',
      '{障害|しょうがい}{支援|しえん}{区分|くぶん}の{認定|にんてい}には、{有効|ゆうこう}{期間|きかん}がない。'
    ],
    options_vi: [
      'Việc công nhận phân loại mức hỗ trợ khuyết tật do tỉnh/thành phố (都道府県) thực hiện.',
      'Việc thẩm định phân loại mức hỗ trợ khuyết tật do Hội đồng thẩm định công nhận chăm sóc (介護認定審査会) thực hiện.',
      'Phân loại mức hỗ trợ khuyết tật có 6 bậc, từ bậc 1 đến bậc 6.',
      'Khi sử dụng "quyền lợi huấn luyện" (訓練等給付), trong mọi trường hợp đều cần được công nhận phân loại mức hỗ trợ.',
      'Việc công nhận phân loại mức hỗ trợ khuyết tật không có thời hạn hiệu lực.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。障害支援区分は、障害の多様な特性や心身の状態に応じて必要とされる標準的な支援の度合いを総合的に示すもので、区分1〜区分6の6段階（区分6が最も支援の度合いが高い）である（いずれにも該当しない場合は非該当）。\n1：認定を行うのは市町村である。\n2：審査判定を行うのは、市町村に設置される市町村審査会である。\n4：訓練等給付の利用には、原則として障害支援区分の認定は必要ない。\n5：認定には有効期間がある（原則3年）。',
    exp_vi: 'Đáp án đúng là 3. Phân loại mức hỗ trợ khuyết tật thể hiện tổng hợp mức độ hỗ trợ tiêu chuẩn cần thiết tùy theo đặc tính đa dạng của khuyết tật và tình trạng thể chất - tinh thần, gồm 6 bậc từ 1 đến 6 (bậc 6 cần hỗ trợ nhiều nhất); nếu không thuộc bậc nào thì là "không phù hợp" (非該当).\n1: Việc công nhận do 市町村 thực hiện.\n2: Việc thẩm định do "Hội đồng thẩm định 市町村" (市町村審査会) thực hiện.\n4: Sử dụng quyền lợi huấn luyện về nguyên tắc không cần công nhận phân loại mức hỗ trợ.\n5: Việc công nhận có thời hạn hiệu lực (nguyên tắc là 3 năm).',
    vocab: [
      { w: '障害支援区分', r: 'しょうがいしえんくぶん', vi: 'phân loại mức hỗ trợ khuyết tật' },
      { w: '市町村審査会', r: 'しちょうそんしんさかい', vi: 'Hội đồng thẩm định của 市町村' },
      { w: '訓練等給付', r: 'くんれんとうきゅうふ', vi: 'quyền lợi huấn luyện' }
    ]
  },
  {
    id: 'shakai-017',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '訓練等給付', '介護給付'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}に{基|もと}づくサービスのうち、{訓練|くんれん}{等|とう}{給付|きゅうふ}に{該当|がいとう}するものとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Trong các dịch vụ theo Luật Hỗ trợ toàn diện người khuyết tật, hãy chọn 1 dịch vụ ĐÚNG thuộc "quyền lợi huấn luyện" (訓練等給付).',
    options: [
      '{就労|しゅうろう}{移行|いこう}{支援|しえん}',
      '{居宅|きょたく}{介護|かいご}',
      '{生活|せいかつ}{介護|かいご}',
      '{同行|どうこう}{援護|えんご}',
      '{短期|たんき}{入所|にゅうしょ}'
    ],
    options_vi: [
      'Hỗ trợ chuyển tiếp việc làm (就労移行支援)',
      'Chăm sóc tại nhà (居宅介護 - home help)',
      'Chăm sóc sinh hoạt (生活介護)',
      'Hộ tống đồng hành (同行援護)',
      'Lưu trú ngắn hạn (短期入所 - short stay)'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。就労移行支援は、一般就労を希望する障害者に、一定期間、就労に必要な知識・能力の向上のための訓練を行うもので、訓練等給付に該当する。訓練等給付には、ほかに自立訓練、就労継続支援（A型・B型）、就労定着支援、自立生活援助、共同生活援助などがある。\n2：居宅介護（ホームヘルプ）は介護給付である。\n3：生活介護は介護給付である。\n4：同行援護（視覚障害者の外出支援）は介護給付である。\n5：短期入所（ショートステイ）は介護給付である。',
    exp_vi: 'Đáp án đúng là 1. Hỗ trợ chuyển tiếp việc làm là dịch vụ huấn luyện trong một thời gian nhất định để nâng cao kiến thức, năng lực cần cho việc làm, dành cho người khuyết tật muốn làm việc thông thường; thuộc quyền lợi huấn luyện. Quyền lợi huấn luyện còn có: huấn luyện tự lập, hỗ trợ duy trì việc làm (loại A, B), hỗ trợ ổn định việc làm, hỗ trợ sống tự lập, hỗ trợ sinh hoạt tập thể (group home)...\n2: Chăm sóc tại nhà thuộc "quyền lợi chăm sóc" (介護給付).\n3: Chăm sóc sinh hoạt thuộc quyền lợi chăm sóc.\n4: Hộ tống đồng hành (hỗ trợ người khiếm thị ra ngoài) thuộc quyền lợi chăm sóc.\n5: Lưu trú ngắn hạn thuộc quyền lợi chăm sóc.',
    vocab: [
      { w: '就労移行支援', r: 'しゅうろういこうしえん', vi: 'hỗ trợ chuyển tiếp việc làm' },
      { w: '介護給付', r: 'かいごきゅうふ', vi: 'quyền lợi chăm sóc' },
      { w: '同行援護', r: 'どうこうえんご', vi: 'hộ tống đồng hành (cho người khiếm thị)' }
    ]
  },
  {
    id: 'shakai-018',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '自立支援医療', '地域生活支援事業'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về Luật Hỗ trợ toàn diện người khuyết tật.',
    options: [
      '{補装具費|ほそうぐひ}の{支給|しきゅう}は、{地域|ちいき}{生活|せいかつ}{支援|しえん}{事業|じぎょう}として{行|おこな}われる。',
      '{移動|いどう}{支援|しえん}{事業|じぎょう}は、{介護|かいご}{給付|きゅうふ}に{含|ふく}まれる。',
      '{地域|ちいき}{生活|せいかつ}{支援|しえん}{事業|じぎょう}の{実施|じっし}{主体|しゅたい}は、{国|くに}である。',
      '{日常|にちじょう}{生活|せいかつ}{用具|ようぐ}は、{補装具|ほそうぐ}に{含|ふく}まれる。',
      '{自立|じりつ}{支援|しえん}{医療|いりょう}には、{更生|こうせい}{医療|いりょう}、{育成|いくせい}{医療|いりょう}、{精神|せいしん}{通院|つういん}{医療|いりょう}がある。'
    ],
    options_vi: [
      'Việc chi trả phí dụng cụ chỉnh hình - bổ trợ (補装具費) được thực hiện như một "dự án hỗ trợ sinh hoạt cộng đồng" (地域生活支援事業).',
      'Dự án hỗ trợ di chuyển (移動支援事業) nằm trong quyền lợi chăm sóc (介護給付).',
      'Chủ thể thực hiện dự án hỗ trợ sinh hoạt cộng đồng là nhà nước.',
      'Dụng cụ sinh hoạt hằng ngày (日常生活用具) nằm trong dụng cụ chỉnh hình - bổ trợ.',
      'Y tế hỗ trợ tự lập (自立支援医療) gồm y tế phục hồi (更生医療), y tế nuôi dưỡng (育成医療) và y tế ngoại trú tâm thần (精神通院医療).'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。自立支援医療は、心身の障害の軽減などを目的とする医療の自己負担を軽減する制度で、更生医療（18歳以上の身体障害者）、育成医療（18歳未満の障害児）、精神通院医療（精神疾患で通院する人）の3つがある。\n1：補装具費の支給は、自立支援給付の1つであり、地域生活支援事業ではない。\n2：移動支援事業は、市町村が行う地域生活支援事業である。\n3：地域生活支援事業の実施主体は、市町村と都道府県である。\n4：日常生活用具の給付・貸与は、市町村の地域生活支援事業（日常生活用具給付等事業）として行われ、補装具とは別の制度である。',
    exp_vi: 'Đáp án đúng là 5. Y tế hỗ trợ tự lập là chế độ giảm phần tự trả chi phí y tế nhằm làm giảm khuyết tật thể chất - tinh thần, gồm 3 loại: y tế phục hồi (người khuyết tật thể chất từ 18 tuổi), y tế nuôi dưỡng (trẻ khuyết tật dưới 18 tuổi), y tế ngoại trú tâm thần (người đi khám ngoại trú vì bệnh tâm thần).\n1: Chi trả phí dụng cụ chỉnh hình là một loại "quyền lợi hỗ trợ tự lập" (自立支援給付), không phải dự án hỗ trợ sinh hoạt cộng đồng.\n2: Hỗ trợ di chuyển là dự án hỗ trợ sinh hoạt cộng đồng do 市町村 thực hiện.\n3: Chủ thể thực hiện là 市町村 và 都道府県.\n4: Cấp/cho thuê dụng cụ sinh hoạt hằng ngày là dự án hỗ trợ sinh hoạt cộng đồng của 市町村, là chế độ khác với dụng cụ chỉnh hình.',
    vocab: [
      { w: '自立支援医療', r: 'じりつしえんいりょう', vi: 'y tế hỗ trợ tự lập' },
      { w: '補装具', r: 'ほそうぐ', vi: 'dụng cụ chỉnh hình - bổ trợ (xe lăn, chân giả...)' },
      { w: '地域生活支援事業', r: 'ちいきせいかつしえんじぎょう', vi: 'dự án hỗ trợ sinh hoạt cộng đồng' }
    ]
  },
  {
    id: 'shakai-019',
    subject: 'shakai',
    level: 2,
    tags: ['障害者総合支援法', '相談支援', 'サービス等利用計画'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援法|しえんほう}における{相談|そうだん}{支援|しえん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về hỗ trợ tư vấn (相談支援) theo Luật Hỗ trợ toàn diện người khuyết tật.',
    options: [
      'サービス{等|とう}{利用|りよう}{計画|けいかく}は、{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}しなければならない。',
      'サービス{等|とう}{利用|りよう}{計画|けいかく}{案|あん}は、{指定|してい}{特定|とくてい}{相談|そうだん}{支援|しえん}{事業者|じぎょうしゃ}の{相談|そうだん}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}する。',
      'サービス{等|とう}{利用|りよう}{計画|けいかく}を{本人|ほんにん}が{作成|さくせい}すること（セルフプラン）は{認|みと}められていない。',
      'サービス{等|とう}{利用|りよう}{計画|けいかく}は、サービスの{利用|りよう}が{始|はじ}まってから{作成|さくせい}すればよい。',
      '{基幹|きかん}{相談|そうだん}{支援|しえん}センターは、{都道府県|とどうふけん}が{設置|せっち}する{機関|きかん}である。'
    ],
    options_vi: [
      'Kế hoạch sử dụng dịch vụ (サービス等利用計画) phải do chuyên viên hỗ trợ chăm sóc (介護支援専門員) lập.',
      'Dự thảo kế hoạch sử dụng dịch vụ do chuyên viên hỗ trợ tư vấn (相談支援専門員) của cơ sở hỗ trợ tư vấn đặc định được chỉ định lập.',
      'Không được phép để người dùng tự lập kế hoạch sử dụng dịch vụ (self plan).',
      'Kế hoạch sử dụng dịch vụ chỉ cần lập sau khi đã bắt đầu sử dụng dịch vụ.',
      'Trung tâm hỗ trợ tư vấn nòng cốt (基幹相談支援センター) là cơ quan do tỉnh/thành phố (都道府県) thành lập.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。サービス等利用計画案は、指定特定相談支援事業者の相談支援専門員が、本人の意向や生活状況を踏まえて作成する（計画相談支援）。\n1：介護支援専門員は介護保険のケアプランを作成する職種である。障害福祉サービスの計画は相談支援専門員が作成する。\n3：本人や家族などが作成するセルフプランも認められている。\n4：市町村は支給決定の前にサービス等利用計画案の提出を求め、それを勘案して支給決定を行う。\n5：基幹相談支援センターは、地域における相談支援の中核的な役割を担う機関であり、市町村が設置する（委託も可能）。',
    exp_vi: 'Đáp án đúng là 2. Dự thảo kế hoạch sử dụng dịch vụ do chuyên viên hỗ trợ tư vấn của cơ sở hỗ trợ tư vấn đặc định được chỉ định lập, dựa trên mong muốn và tình trạng sinh hoạt của người dùng (hỗ trợ tư vấn kế hoạch - 計画相談支援).\n1: 介護支援専門員 là người lập care plan của bảo hiểm chăm sóc. Kế hoạch dịch vụ phúc lợi người khuyết tật do 相談支援専門員 lập.\n3: Self plan do người dùng hoặc gia đình lập cũng được chấp nhận.\n4: 市町村 yêu cầu nộp dự thảo kế hoạch TRƯỚC khi quyết định cấp dịch vụ và xem xét nó khi quyết định.\n5: Trung tâm hỗ trợ tư vấn nòng cốt là cơ quan giữ vai trò trung tâm của hỗ trợ tư vấn trong khu vực, do 市町村 thành lập (có thể ủy thác).',
    vocab: [
      { w: '相談支援専門員', r: 'そうだんしえんせんもんいん', vi: 'chuyên viên hỗ trợ tư vấn' },
      { w: 'サービス等利用計画', r: 'サービスとうりようけいかく', vi: 'kế hoạch sử dụng dịch vụ' },
      { w: '基幹相談支援センター', r: 'きかんそうだんしえんセンター', vi: 'trung tâm hỗ trợ tư vấn nòng cốt' }
    ]
  },
  {
    id: 'shakai-020',
    subject: 'shakai',
    level: 2,
    tags: ['障害者差別解消法', '合理的配慮'],
    q: '{障害者|しょうがいしゃ}{差別|さべつ}{解消法|かいしょうほう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về Luật Xóa bỏ phân biệt đối xử với người khuyết tật (障害者差別解消法).',
    options: [
      '{行政|ぎょうせい}{機関|きかん}{等|とう}による{合理的|ごうりてき}{配慮|はいりょ}の{提供|ていきょう}は、{努力|どりょく}{義務|ぎむ}である。',
      '{合理的|ごうりてき}{配慮|はいりょ}は、{過重|かじゅう}な{負担|ふたん}となる{場合|ばあい}であっても{必|かなら}ず{提供|ていきょう}しなければならない。',
      '{対象|たいしょう}となる{障害者|しょうがいしゃ}は、{障害者|しょうがいしゃ}{手帳|てちょう}を{持|も}っている{人|ひと}に{限|かぎ}られる。',
      '2024{年|ねん}4{月|がつ}から、{事業者|じぎょうしゃ}による{合理的|ごうりてき}{配慮|はいりょ}の{提供|ていきょう}が{法的|ほうてき}{義務|ぎむ}となった。',
      '{事業者|じぎょうしゃ}による{不当|ふとう}な{差別的|さべつてき}{取扱|とりあつか}いの{禁止|きんし}は、{努力|どりょく}{義務|ぎむ}である。'
    ],
    options_vi: [
      'Việc cung cấp điều chỉnh hợp lý (合理的配慮) của cơ quan hành chính là nghĩa vụ nỗ lực (努力義務).',
      'Điều chỉnh hợp lý phải luôn được cung cấp, kể cả khi gây gánh nặng quá mức.',
      'Người khuyết tật thuộc đối tượng chỉ giới hạn ở người có sổ khuyết tật (障害者手帳).',
      'Từ tháng 4 năm 2024, việc doanh nghiệp cung cấp điều chỉnh hợp lý đã trở thành nghĩa vụ pháp lý.',
      'Việc cấm doanh nghiệp đối xử phân biệt bất công chỉ là nghĩa vụ nỗ lực.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。2021年の法改正により、2024年4月1日から、事業者による合理的配慮の提供が努力義務から法的義務に改められた。\n1：行政機関等による合理的配慮の提供は、法の施行当初（2016年）から法的義務である。\n2：合理的配慮は、実施に伴う負担が過重でない範囲で提供するものである。過重な負担となる場合は、理由を説明し、代わりの方法を話し合うなど建設的対話が求められる。\n3：対象は障害者手帳の有無に限らず、障害や社会的障壁により継続的に日常生活や社会生活に相当な制限を受ける状態にある人である。\n5：不当な差別的取扱いは、行政機関等・事業者ともに禁止されている（法的義務）。',
    exp_vi: 'Đáp án đúng là 4. Theo sửa đổi luật năm 2021, từ ngày 1/4/2024 việc doanh nghiệp cung cấp điều chỉnh hợp lý đã chuyển từ nghĩa vụ nỗ lực thành nghĩa vụ pháp lý.\n1: Đối với cơ quan hành chính, đây là nghĩa vụ pháp lý ngay từ khi luật có hiệu lực (2016).\n2: Điều chỉnh hợp lý được cung cấp trong phạm vi gánh nặng không quá mức. Nếu gánh nặng quá mức thì cần giải thích lý do và đối thoại xây dựng như cùng bàn phương án thay thế.\n3: Đối tượng không phụ thuộc có sổ khuyết tật hay không, mà là người bị hạn chế đáng kể liên tục trong sinh hoạt hằng ngày, đời sống xã hội do khuyết tật và rào cản xã hội.\n5: Đối xử phân biệt bất công bị cấm đối với cả cơ quan hành chính lẫn doanh nghiệp (nghĩa vụ pháp lý).',
    vocab: [
      { w: '合理的配慮', r: 'ごうりてきはいりょ', vi: 'điều chỉnh hợp lý (reasonable accommodation)' },
      { w: '過重な負担', r: 'かじゅうなふたん', vi: 'gánh nặng quá mức' },
      { w: '不当な差別的取扱い', r: 'ふとうなさべつてきとりあつかい', vi: 'đối xử phân biệt bất công' }
    ]
  },
  {
    id: 'shakai-021',
    subject: 'shakai',
    level: 1,
    tags: ['高齢者虐待防止法', '虐待の類型'],
    q: '{高齢者|こうれいしゃ}{虐待|ぎゃくたい}{防止法|ぼうしほう}における{虐待|ぎゃくたい}の{類型|るいけい}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về các loại ngược đãi (虐待の類型) theo Luật Phòng chống ngược đãi người cao tuổi (高齢者虐待防止法).',
    options: [
      '{家族|かぞく}が{高齢者|こうれいしゃ}の{年金|ねんきん}を{本人|ほんにん}に{無断|むだん}で{使|つか}うことは、{経済的|けいざいてき}{虐待|ぎゃくたい}にあたる。',
      '{高齢者|こうれいしゃ}を{怒鳴|どな}りつけたり{無視|むし}したりすることは、{身体的|しんたいてき}{虐待|ぎゃくたい}にあたる。',
      '{必要|ひつよう}な{食事|しょくじ}や{介護|かいご}を{与|あた}えずに{放置|ほうち}することは、{心理的|しんりてき}{虐待|ぎゃくたい}にあたる。',
      '{施設|しせつ}における{身体|しんたい}{拘束|こうそく}は、どのような{場合|ばあい}も{虐待|ぎゃくたい}に{該当|がいとう}しない。',
      '{高齢者|こうれいしゃ}{虐待|ぎゃくたい}{防止法|ぼうしほう}に{定|さだ}められている{虐待|ぎゃくたい}の{類型|るいけい}は、3{種類|しゅるい}である。'
    ],
    options_vi: [
      'Việc gia đình tự ý sử dụng lương hưu của người cao tuổi mà không được sự cho phép là ngược đãi kinh tế (経済的虐待).',
      'Quát mắng hoặc phớt lờ người cao tuổi là ngược đãi thể chất (身体的虐待).',
      'Bỏ mặc, không cho ăn uống và chăm sóc cần thiết là ngược đãi tâm lý (心理的虐待).',
      'Trói buộc thân thể (身体拘束) tại cơ sở trong bất kỳ trường hợp nào cũng không phải là ngược đãi.',
      'Luật Phòng chống ngược đãi người cao tuổi quy định 3 loại ngược đãi.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。高齢者の財産を不当に処分することや、高齢者から不当に財産上の利益を得ることは経済的虐待にあたる。虐待の類型は、身体的虐待、介護・世話の放棄・放任（ネグレクト）、心理的虐待、性的虐待、経済的虐待の5つである。\n2：怒鳴る、無視するなど著しい暴言や拒絶的な対応は心理的虐待にあたる。\n3：必要な食事や介護を与えずに放置することは、介護・世話の放棄・放任（ネグレクト）にあたる。\n4：緊急やむを得ない場合（切迫性・非代替性・一時性の3要件を満たし、慎重な手続きを経た場合）を除き、身体拘束は原則として虐待に該当する。\n5：類型は5種類である。',
    exp_vi: 'Đáp án đúng là 1. Xử lý tài sản của người cao tuổi một cách bất chính hoặc thu lợi bất chính về tài sản từ người cao tuổi là ngược đãi kinh tế. Có 5 loại ngược đãi: thể chất, bỏ mặc chăm sóc (neglect - 介護・世話の放棄・放任), tâm lý, tình dục, kinh tế.\n2: Quát mắng, phớt lờ - lời nói thô bạo hay thái độ cự tuyệt nghiêm trọng là ngược đãi tâm lý.\n3: Bỏ mặc không cho ăn uống, chăm sóc cần thiết là bỏ mặc chăm sóc (neglect).\n4: Trừ trường hợp khẩn cấp bất khả kháng (đáp ứng 3 điều kiện: cấp bách, không có cách thay thế, tạm thời, và đã qua thủ tục thận trọng), trói buộc thân thể về nguyên tắc là ngược đãi.\n5: Có 5 loại.',
    vocab: [
      { w: '経済的虐待', r: 'けいざいてきぎゃくたい', vi: 'ngược đãi kinh tế' },
      { w: '心理的虐待', r: 'しんりてきぎゃくたい', vi: 'ngược đãi tâm lý' },
      { w: '身体拘束', r: 'しんたいこうそく', vi: 'trói buộc thân thể' }
    ]
  },
  {
    id: 'shakai-022',
    subject: 'shakai',
    level: 2,
    tags: ['高齢者虐待防止法', '通報義務'],
    q: '{高齢者|こうれいしゃ}{虐待|ぎゃくたい}{防止法|ぼうしほう}における{通報|つうほう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về việc thông báo (通報) theo Luật Phòng chống ngược đãi người cao tuổi.',
    options: [
      '{通報|つうほう}{先|さき}は、{警察|けいさつ}に{限|かぎ}られている。',
      '{通報|つうほう}は、{虐待|ぎゃくたい}の{事実|じじつ}が{確認|かくにん}できた{場合|ばあい}に{限|かぎ}って{行|おこな}う。',
      '{介護|かいご}{職員|しょくいん}が{通報|つうほう}すると、{守秘|しゅひ}{義務|ぎむ}{違反|いはん}に{問|と}われる。',
      '{養介護|ようかいご}{施設|しせつ}{従事者|じゅうじしゃ}{等|とう}は、{自分|じぶん}が{働|はたら}く{施設|しせつ}で{虐待|ぎゃくたい}を{受|う}けたと{思|おも}われる{高齢者|こうれいしゃ}を{発見|はっけん}した{場合|ばあい}、{速|すみ}やかに{市町村|しちょうそん}に{通報|つうほう}しなければならない。',
      '{施設|しせつ}が、{通報|つうほう}したことを{理由|りゆう}に{職員|しょくいん}を{解雇|かいこ}することは{認|みと}められている。'
    ],
    options_vi: [
      'Nơi nhận thông báo chỉ giới hạn ở cảnh sát.',
      'Chỉ thông báo khi đã xác nhận được sự thật về ngược đãi.',
      'Nếu nhân viên chăm sóc thông báo thì sẽ bị coi là vi phạm nghĩa vụ giữ bí mật.',
      'Nhân viên cơ sở chăm sóc (養介護施設従事者等) khi phát hiện người cao tuổi được cho là bị ngược đãi tại cơ sở mình làm việc thì phải nhanh chóng thông báo cho 市町村.',
      'Cơ sở được phép sa thải nhân viên với lý do nhân viên đó đã thông báo.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。養介護施設従事者等は、その業務に従事する施設・事業所で、従事者による虐待を受けたと思われる高齢者を発見した場合、速やかに市町村に通報しなければならない（義務）。\n1：通報先は市町村である。\n2：「虐待を受けたと思われる」段階で通報する。虐待の事実が確認できるまで待つ必要はない。\n3：守秘義務に関する法律の規定は、通報をすることを妨げるものと解釈してはならないとされている。\n5：通報をしたことを理由として、解雇その他不利益な取扱いを受けないと規定されている。\nなお、養護者による虐待の場合は、高齢者の生命・身体に重大な危険が生じているときは通報義務、それ以外は努力義務である。',
    exp_vi: 'Đáp án đúng là 4. Nhân viên cơ sở chăm sóc khi phát hiện người cao tuổi được cho là bị nhân viên ngược đãi tại cơ sở/doanh nghiệp mình làm việc thì phải nhanh chóng thông báo cho 市町村 (nghĩa vụ).\n1: Nơi nhận thông báo là 市町村.\n2: Thông báo ngay ở giai đoạn "được cho là bị ngược đãi", không cần chờ đến khi xác nhận sự thật.\n3: Luật quy định không được giải thích các quy định về nghĩa vụ giữ bí mật là cản trở việc thông báo.\n5: Luật quy định người thông báo không bị sa thải hay đối xử bất lợi vì lý do đã thông báo.\nNgoài ra, với ngược đãi do người chăm sóc trong gia đình (養護者), nếu có nguy hiểm nghiêm trọng đến tính mạng, thân thể thì có nghĩa vụ thông báo, các trường hợp khác là nghĩa vụ nỗ lực.',
    vocab: [
      { w: '通報', r: 'つうほう', vi: 'thông báo, báo cáo (cho cơ quan chức năng)' },
      { w: '養介護施設従事者', r: 'ようかいごしせつじゅうじしゃ', vi: 'nhân viên cơ sở/dịch vụ chăm sóc' },
      { w: '守秘義務', r: 'しゅひぎむ', vi: 'nghĩa vụ giữ bí mật' }
    ]
  },
  {
    id: 'shakai-023',
    subject: 'shakai',
    level: 3,
    tags: ['成年後見制度', '市町村長申立て'],
    q: 'Aさん（82{歳|さい}、{女性|じょせい}）は{一人|ひとり}{暮|ぐ}らしで、{親族|しんぞく}はいない。{認知症|にんちしょう}が{進行|しんこう}して{常|つね}に{判断|はんだん}{能力|のうりょく}を{欠|か}く{状態|じょうたい}となり、{介護|かいご}サービスの{契約|けいやく}や{預貯金|よちょきん}の{管理|かんり}ができなくなっている。Aさんの{権利|けんり}を{守|まも}るための{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà A (82 tuổi, nữ) sống một mình, không có người thân. Sa sút trí tuệ tiến triển khiến bà thường xuyên mất khả năng phán đoán, không thể tự ký hợp đồng dịch vụ chăm sóc hay quản lý tiền gửi tiết kiệm. Hãy chọn 1 cách xử lý THÍCH HỢP NHẤT để bảo vệ quyền lợi của bà A.',
    options: [
      '{担当|たんとう}の{介護|かいご}{支援|しえん}{専門員|せんもんいん}が、{自|みずか}ら{成年|せいねん}{後見人|こうけんにん}に{就任|しゅうにん}して{契約|けいやく}を{行|おこな}う。',
      '{地域|ちいき}{包括|ほうかつ}{支援|しえん}センターが、{成年|せいねん}{後見人|こうけんにん}を{選任|せんにん}する。',
      '{市町村長|しちょうそんちょう}が、{家庭|かてい}{裁判所|さいばんしょ}に{後見|こうけん}{開始|かいし}の{審判|しんぱん}を{申|もう}し{立|た}てる。',
      'Aさんに{任意|にんい}{後見|こうけん}{契約|けいやく}を{結|むす}んでもらう。',
      '{民生|みんせい}{委員|いいん}が、Aさんの{代|か}わりに{契約書|けいやくしょ}に{署名|しょめい}する。'
    ],
    options_vi: [
      'Chuyên viên hỗ trợ chăm sóc phụ trách tự nhận làm người giám hộ thành niên (成年後見人) và ký hợp đồng.',
      'Trung tâm hỗ trợ toàn diện cộng đồng chọn và bổ nhiệm người giám hộ thành niên.',
      'Thị trưởng/trưởng 市町村 nộp đơn lên Tòa án gia đình (家庭裁判所) yêu cầu quyết định bắt đầu giám hộ.',
      'Để bà A ký hợp đồng giám hộ tự nguyện (任意後見契約).',
      'Ủy viên phúc lợi khu vực (民生委員) ký vào hợp đồng thay cho bà A.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。身寄りがなく申立てをする親族がいない場合などには、市町村長が老人福祉法などに基づき、家庭裁判所に後見開始の審判を申し立てることができる（市町村長申立て）。法定後見には、判断能力の程度に応じて後見（常に欠く）・保佐（著しく不十分）・補助（不十分）の3類型がある。\n1：成年後見人等は家庭裁判所が選任する。支援者が自ら就任することはできない。\n2：地域包括支援センターは権利擁護業務として申立ての支援などを行うが、成年後見人を選任する権限はない。\n4：任意後見契約は、本人に十分な判断能力があるうちに公正証書で結ぶものであり、常に判断能力を欠く状態では結ぶことができない。\n5：民生委員には本人に代わって契約する権限はない。',
    exp_vi: 'Đáp án đúng là 3. Khi không có người thân để nộp đơn, thị trưởng/trưởng 市町村 có thể căn cứ Luật Phúc lợi người cao tuổi... nộp đơn lên Tòa án gia đình yêu cầu quyết định bắt đầu giám hộ (đơn của trưởng 市町村). Giám hộ theo luật định có 3 loại tùy mức khả năng phán đoán: giám hộ (後見 - thường xuyên mất), bảo trợ (保佐 - thiếu nghiêm trọng), hỗ trợ (補助 - không đầy đủ).\n1: Người giám hộ thành niên do Tòa án gia đình bổ nhiệm; người hỗ trợ không thể tự nhận.\n2: Trung tâm hỗ trợ toàn diện hỗ trợ việc nộp đơn trong nghiệp vụ bảo vệ quyền lợi nhưng không có quyền bổ nhiệm người giám hộ.\n4: Hợp đồng giám hộ tự nguyện được ký bằng văn bản công chứng (公正証書) khi người đó còn đủ khả năng phán đoán; không thể ký khi đã thường xuyên mất khả năng phán đoán.\n5: Ủy viên phúc lợi khu vực không có quyền ký hợp đồng thay.',
    vocab: [
      { w: '成年後見人', r: 'せいねんこうけんにん', vi: 'người giám hộ thành niên' },
      { w: '家庭裁判所', r: 'かていさいばんしょ', vi: 'Tòa án gia đình' },
      { w: '任意後見', r: 'にんいこうけん', vi: 'giám hộ tự nguyện' },
      { w: '申立て', r: 'もうしたて', vi: 'nộp đơn yêu cầu (lên tòa)' }
    ]
  },
  {
    id: 'shakai-024',
    subject: 'shakai',
    level: 2,
    tags: ['日常生活自立支援事業', '社会福祉協議会'],
    q: '{日常|にちじょう}{生活|せいかつ}{自立|じりつ}{支援|しえん}{事業|じぎょう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về "Dự án hỗ trợ tự lập trong sinh hoạt hằng ngày" (日常生活自立支援事業).',
    options: [
      '{利用|りよう}するには、{家庭|かてい}{裁判所|さいばんしょ}の{審判|しんぱん}が{必要|ひつよう}である。',
      '{契約|けいやく}の{内容|ないよう}をまったく{理解|りかい}できない{人|ひと}も{利用|りよう}できる。',
      '{不動産|ふどうさん}の{売却|ばいきゃく}や{遺産|いさん}{分割|ぶんかつ}の{手続|てつづ}きを{代理|だいり}で{行|おこな}う。',
      '{利用料|りようりょう}は、すべての{利用者|りようしゃ}について{無料|むりょう}である。',
      '{実施|じっし}{主体|しゅたい}は、{都道府県|とどうふけん}・{指定|してい}{都市|とし}{社会|しゃかい}{福祉|ふくし}{協議会|きょうぎかい}である。'
    ],
    options_vi: [
      'Để sử dụng cần có quyết định của Tòa án gia đình.',
      'Người hoàn toàn không hiểu được nội dung hợp đồng cũng có thể sử dụng.',
      'Dự án thực hiện thay các thủ tục bán bất động sản hay phân chia di sản.',
      'Phí sử dụng miễn phí cho tất cả người dùng.',
      'Chủ thể thực hiện là Hội đồng phúc lợi xã hội (社会福祉協議会) cấp tỉnh và cấp thành phố được chỉ định (指定都市).'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。日常生活自立支援事業の実施主体は都道府県・指定都市社会福祉協議会であり、窓口業務などは市区町村社会福祉協議会等に委託できる。\n1：本人と社会福祉協議会との契約に基づく事業であり、家庭裁判所の審判は必要ない。\n2：対象は、判断能力が不十分であるが、事業の契約内容を理解できる能力がある人である。\n3：支援内容は、福祉サービスの利用援助、日常的金銭管理サービス、書類等の預かりサービスなどであり、不動産の売却や遺産分割などの法律行為の代理は成年後見制度の領域である。\n4：利用料は原則として利用者負担がある（生活保護受給世帯は無料など）。',
    exp_vi: 'Đáp án đúng là 5. Chủ thể thực hiện là Hội đồng phúc lợi xã hội cấp tỉnh và thành phố được chỉ định; nghiệp vụ tiếp nhận có thể ủy thác cho Hội đồng phúc lợi xã hội cấp quận/thành phố/thị trấn...\n1: Đây là dự án dựa trên hợp đồng giữa người dùng và Hội đồng phúc lợi xã hội, không cần quyết định của Tòa án gia đình.\n2: Đối tượng là người có khả năng phán đoán không đầy đủ nhưng vẫn có năng lực hiểu nội dung hợp đồng của dự án.\n3: Nội dung hỗ trợ gồm hỗ trợ sử dụng dịch vụ phúc lợi, quản lý tiền chi tiêu hằng ngày, giữ giấy tờ...; đại diện các hành vi pháp lý như bán bất động sản, phân chia di sản thuộc phạm vi chế độ giám hộ thành niên.\n4: Về nguyên tắc người dùng phải trả phí (hộ đang nhận trợ cấp sinh hoạt thì miễn phí...).',
    vocab: [
      { w: '日常生活自立支援事業', r: 'にちじょうせいかつじりつしえんじぎょう', vi: 'dự án hỗ trợ tự lập trong sinh hoạt hằng ngày' },
      { w: '社会福祉協議会', r: 'しゃかいふくしきょうぎかい', vi: 'Hội đồng phúc lợi xã hội' },
      { w: '日常的金銭管理', r: 'にちじょうてききんせんかんり', vi: 'quản lý tiền chi tiêu hằng ngày' }
    ]
  },
  {
    id: 'shakai-025',
    subject: 'shakai',
    level: 2,
    tags: ['生活保護', '補足性の原理'],
    q: '{生活保護法|せいかつほごほう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về Luật Trợ cấp sinh hoạt (生活保護法).',
    options: [
      '{保護|ほご}の{種類|しゅるい}は、{生活|せいかつ}{扶助|ふじょ}、{住宅|じゅうたく}{扶助|ふじょ}など6{種類|しゅるい}である。',
      '{保護|ほご}は、{利用|りよう}し{得|う}る{資産|しさん}や{能力|のうりょく}その{他|た}あらゆるものを{活用|かつよう}することを{要件|ようけん}として{行|おこな}われる。',
      '{医療|いりょう}{扶助|ふじょ}は、{原則|げんそく}として{金銭|きんせん}{給付|きゅうふ}で{行|おこな}われる。',
      '{保護|ほご}は、{申請|しんせい}がなくても{職権|しょっけん}で{開始|かいし}することが{原則|げんそく}である。',
      '{保護|ほご}の{要否|ようひ}や{程度|ていど}は、{原則|げんそく}として{個人|こじん}を{単位|たんい}として{定|さだ}められる。'
    ],
    options_vi: [
      'Các loại trợ cấp gồm 6 loại như trợ cấp sinh hoạt, trợ cấp nhà ở...',
      'Trợ cấp được thực hiện với điều kiện người đó phải tận dụng tài sản, năng lực và mọi thứ khác có thể sử dụng.',
      'Trợ cấp y tế (医療扶助) về nguyên tắc được thực hiện bằng tiền mặt.',
      'Về nguyên tắc, trợ cấp được bắt đầu theo thẩm quyền (職権) của cơ quan dù không có đơn xin.',
      'Việc có cần trợ cấp hay không và mức độ trợ cấp về nguyên tắc được xác định theo đơn vị cá nhân.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。これは「補足性の原理」（第4条）である。また、民法に定める扶養義務者の扶養や他の法律による扶助は、生活保護に優先して行われる。\n1：扶助は、生活扶助、教育扶助、住宅扶助、医療扶助、介護扶助、出産扶助、生業扶助、葬祭扶助の8種類である。\n3：医療扶助と介護扶助は、原則として現物給付で行われる。\n4：「申請保護の原則」により、保護は本人、扶養義務者または同居の親族の申請に基づいて開始する。急迫した状況にあるときは、申請がなくても必要な保護を行うことができる。\n5：「世帯単位の原則」により、保護の要否や程度は原則として世帯を単位として定められる。',
    exp_vi: 'Đáp án đúng là 2. Đây là "nguyên lý bổ sung" (補足性の原理 - Điều 4). Ngoài ra, việc phụng dưỡng của người có nghĩa vụ phụng dưỡng theo Bộ luật Dân sự và trợ giúp theo các luật khác được ưu tiên trước trợ cấp sinh hoạt.\n1: Có 8 loại trợ cấp: sinh hoạt, giáo dục, nhà ở, y tế, chăm sóc, sinh đẻ, sinh kế (生業), tang lễ.\n3: Trợ cấp y tế và trợ cấp chăm sóc về nguyên tắc được cấp bằng hiện vật/dịch vụ (現物給付).\n4: Theo "nguyên tắc bảo hộ theo đơn" (申請保護の原則), trợ cấp bắt đầu dựa trên đơn của người đó, người có nghĩa vụ phụng dưỡng hoặc người thân sống chung. Khi ở tình trạng khẩn cấp thì có thể trợ cấp dù không có đơn.\n5: Theo "nguyên tắc đơn vị hộ" (世帯単位の原則), việc cần trợ cấp và mức độ về nguyên tắc được xác định theo đơn vị hộ.',
    vocab: [
      { w: '補足性の原理', r: 'ほそくせいのげんり', vi: 'nguyên lý bổ sung' },
      { w: '申請保護の原則', r: 'しんせいほごのげんそく', vi: 'nguyên tắc bảo hộ theo đơn xin' },
      { w: '現物給付', r: 'げんぶつきゅうふ', vi: 'cấp bằng hiện vật/dịch vụ' },
      { w: '世帯単位', r: 'せたいたんい', vi: 'đơn vị hộ' }
    ]
  },
  {
    id: 'shakai-026',
    subject: 'shakai',
    level: 2,
    tags: ['生活困窮者自立支援制度'],
    q: '{生活|せいかつ}{困窮者|こんきゅうしゃ}{自立|じりつ}{支援|しえん}{制度|せいど}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về chế độ hỗ trợ tự lập cho người gặp khó khăn trong sinh hoạt (生活困窮者自立支援制度).',
    options: [
      '{生活|せいかつ}{保護|ほご}を{受給|じゅきゅう}している{人|ひと}だけが{対象|たいしょう}である。',
      '{実施|じっし}{主体|しゅたい}は、{国|くに}である。',
      '{住居|じゅうきょ}{確保|かくほ}{給付金|きゅうふきん}の{支給|しきゅう}は、{任意|にんい}{事業|じぎょう}である。',
      '2000{年|ねん}の{介護|かいご}{保険|ほけん}{制度|せいど}の{開始|かいし}と{同時|どうじ}に{施行|しこう}された。',
      '{自立|じりつ}{相談|そうだん}{支援|しえん}{事業|じぎょう}は、{必須|ひっす}{事業|じぎょう}である。'
    ],
    options_vi: [
      'Chỉ người đang nhận trợ cấp sinh hoạt mới là đối tượng.',
      'Chủ thể thực hiện là nhà nước.',
      'Việc chi trả trợ cấp đảm bảo nhà ở (住居確保給付金) là dự án tùy chọn.',
      'Chế độ được thi hành cùng lúc với khởi đầu chế độ bảo hiểm chăm sóc năm 2000.',
      'Dự án hỗ trợ tư vấn tự lập (自立相談支援事業) là dự án bắt buộc.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。生活困窮者自立支援法では、自立相談支援事業と住居確保給付金の支給が必須事業である。ほかに、就労準備支援事業、家計改善支援事業、一時生活支援事業、子どもの学習・生活支援事業などがある。\n1：対象は、現に経済的に困窮し、最低限度の生活を維持することができなくなるおそれのある人であり、生活保護に至る前の段階での支援を目的としている。\n2：実施主体は、福祉事務所を設置する自治体（都道府県・市・福祉事務所設置町村）である（事業の委託も可能）。\n3：住居確保給付金の支給は必須事業である。\n4：生活困窮者自立支援法は2015年4月に施行された。',
    exp_vi: 'Đáp án đúng là 5. Theo Luật Hỗ trợ tự lập cho người gặp khó khăn sinh hoạt, dự án hỗ trợ tư vấn tự lập và chi trả trợ cấp đảm bảo nhà ở là các dự án bắt buộc. Ngoài ra còn có hỗ trợ chuẩn bị việc làm, hỗ trợ cải thiện chi tiêu gia đình, hỗ trợ sinh hoạt tạm thời, hỗ trợ học tập - sinh hoạt cho trẻ em...\n1: Đối tượng là người hiện đang khó khăn về kinh tế, có nguy cơ không duy trì được mức sống tối thiểu; mục đích là hỗ trợ ở giai đoạn trước khi phải nhận trợ cấp sinh hoạt.\n2: Chủ thể thực hiện là chính quyền địa phương có đặt văn phòng phúc lợi (福祉事務所) - tỉnh, thành phố, thị trấn/làng có văn phòng phúc lợi (có thể ủy thác).\n3: Chi trả trợ cấp đảm bảo nhà ở là dự án bắt buộc.\n4: Luật được thi hành vào tháng 4 năm 2015.',
    vocab: [
      { w: '生活困窮者', r: 'せいかつこんきゅうしゃ', vi: 'người gặp khó khăn trong sinh hoạt' },
      { w: '自立相談支援事業', r: 'じりつそうだんしえんじぎょう', vi: 'dự án hỗ trợ tư vấn tự lập' },
      { w: '住居確保給付金', r: 'じゅうきょかくほきゅうふきん', vi: 'trợ cấp đảm bảo nhà ở' }
    ]
  },
  {
    id: 'shakai-027',
    subject: 'shakai',
    level: 3,
    tags: ['個人情報保護法', '第三者提供'],
    q: '{訪問|ほうもん}{介護員|かいごいん}が{利用者|りようしゃ}{宅|たく}を{訪問|ほうもん}すると、Bさん（78{歳|さい}、{男性|だんせい}）が{倒|たお}れており、{呼|よ}びかけに{応|おう}じなかった。{救急車|きゅうきゅうしゃ}を{呼|よ}んだところ、{到着|とうちゃく}した{救急|きゅうきゅう}{隊員|たいいん}からBさんの{既往歴|きおうれき}と{服薬|ふくやく}{状況|じょうきょう}を{尋|たず}ねられた。{個人|こじん}{情報|じょうほう}{保護法|ほごほう}の{考|かんが}え{方|かた}に{基|もと}づく{訪問|ほうもん}{介護員|かいごいん}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Khi nhân viên chăm sóc tại nhà (訪問介護員) đến nhà người dùng thì thấy ông B (78 tuổi, nam) ngã gục, gọi không phản ứng. Đã gọi xe cấp cứu, và nhân viên cấp cứu đến nơi hỏi về tiền sử bệnh và tình trạng dùng thuốc của ông B. Hãy chọn 1 cách xử lý THÍCH HỢP NHẤT của nhân viên chăm sóc theo quan điểm của Luật Bảo vệ thông tin cá nhân (個人情報保護法).',
    options: [
      'Bさん{本人|ほんにん}の{同意|どうい}が{得|え}られないため、{何|なに}も{伝|つた}えない。',
      '{生命|せいめい}を{守|まも}るために{必要|ひつよう}であり、{本人|ほんにん}の{同意|どうい}を{得|え}ることが{困難|こんなん}なため、{知|し}っている{情報|じょうほう}を{伝|つた}える。',
      '{家族|かぞく}に{連絡|れんらく}して{同意|どうい}が{得|え}られるまで、{伝|つた}えるのを{待|ま}ってもらう。',
      '{事業所|じぎょうしょ}の{管理者|かんりしゃ}から{文書|ぶんしょ}で{許可|きょか}を{得|え}てから{伝|つた}える。',
      '{既往歴|きおうれき}は{要配慮|ようはいりょ}{個人|こじん}{情報|じょうほう}にあたらないため、{自由|じゆう}に{提供|ていきょう}してよい。'
    ],
    options_vi: [
      'Vì không có được sự đồng ý của chính ông B nên không nói gì.',
      'Vì cần thiết để bảo vệ tính mạng và khó có được sự đồng ý của chính người đó, nên cung cấp những thông tin mình biết.',
      'Yêu cầu nhân viên cấp cứu chờ đến khi liên lạc được với gia đình và có sự đồng ý.',
      'Chỉ cung cấp sau khi có giấy phép bằng văn bản của người quản lý cơ sở.',
      'Tiền sử bệnh không phải là "thông tin cá nhân cần lưu ý đặc biệt" nên có thể cung cấp tự do.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。個人データの第三者提供には原則として本人の同意が必要だが、「人の生命、身体又は財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき」は、本人の同意なく提供することができる。\n1：救命に必要な情報を伝えないことは、本人の生命を危険にさらす。例外規定に該当するため伝えるべきである。\n3：家族の同意を待つと救命処置が遅れる。この場面では本人の同意がなくても提供できる。\n4：緊急時に文書の許可を待つ必要はない。事後に事業所へ報告し、記録を残す。\n5：病歴は要配慮個人情報にあたり、通常は取扱いに特に配慮が必要である。',
    exp_vi: 'Đáp án đúng là 2. Cung cấp dữ liệu cá nhân cho bên thứ ba về nguyên tắc cần sự đồng ý của người đó, nhưng "khi cần thiết để bảo vệ tính mạng, thân thể hoặc tài sản của con người và khó có được sự đồng ý của người đó" thì có thể cung cấp mà không cần đồng ý.\n1: Không cung cấp thông tin cần cho cấp cứu sẽ đặt tính mạng người đó vào nguy hiểm. Trường hợp này thuộc quy định ngoại lệ nên cần cung cấp.\n3: Chờ sự đồng ý của gia đình sẽ làm chậm cấp cứu. Trong tình huống này có thể cung cấp không cần đồng ý.\n4: Khi khẩn cấp không cần chờ giấy phép bằng văn bản. Sau đó báo cáo cơ sở và lưu hồ sơ.\n5: Tiền sử bệnh là "thông tin cá nhân cần lưu ý đặc biệt" (要配慮個人情報), bình thường cần xử lý đặc biệt cẩn trọng.',
    vocab: [
      { w: '個人情報保護法', r: 'こじんじょうほうほごほう', vi: 'Luật Bảo vệ thông tin cá nhân' },
      { w: '要配慮個人情報', r: 'ようはいりょこじんじょうほう', vi: 'thông tin cá nhân cần lưu ý đặc biệt' },
      { w: '既往歴', r: 'きおうれき', vi: 'tiền sử bệnh' },
      { w: '第三者提供', r: 'だいさんしゃていきょう', vi: 'cung cấp cho bên thứ ba' }
    ]
  },
  {
    id: 'shakai-028',
    subject: 'shakai',
    level: 2,
    tags: ['消費者保護', 'クーリング・オフ'],
    q: '{特定|とくてい}{商取引法|しょうとりひきほう}に{基|もと}づくクーリング・オフに{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về chế độ cooling-off (クーリング・オフ) theo Luật Giao dịch thương mại đặc định (特定商取引法).',
    options: [
      '{訪問|ほうもん}{販売|はんばい}では、{法定|ほうてい}の{契約|けいやく}{書面|しょめん}を{受|う}け{取|と}った{日|ひ}から{8日|ようか}{以内|いない}であれば、{無条件|むじょうけん}で{契約|けいやく}を{解除|かいじょ}できる。',
      '{通信|つうしん}{販売|はんばい}で{購入|こうにゅう}した{商品|しょうひん}も、クーリング・オフの{対象|たいしょう}となる。',
      'クーリング・オフは、{電話|でんわ}による{口頭|こうとう}の{連絡|れんらく}で{行|おこな}わなければならない。',
      '{訪問|ほうもん}{販売|はんばい}のクーリング・オフ{期間|きかん}は、{契約|けいやく}から1か{月|げつ}{以内|いない}である。',
      'クーリング・オフをするには、{事業者|じぎょうしゃ}に{理由|りゆう}を{説明|せつめい}し、{違約金|いやくきん}を{支払|しはら}う{必要|ひつよう}がある。'
    ],
    options_vi: [
      'Với bán hàng tận nhà (訪問販売), nếu trong vòng 8 ngày kể từ ngày nhận văn bản hợp đồng theo luật định thì có thể hủy hợp đồng vô điều kiện.',
      'Hàng mua qua bán hàng từ xa (通信販売 - mua qua mạng, qua TV...) cũng thuộc đối tượng cooling-off.',
      'Cooling-off phải được thực hiện bằng cách gọi điện thông báo miệng.',
      'Thời hạn cooling-off của bán hàng tận nhà là trong vòng 1 tháng kể từ khi ký hợp đồng.',
      'Để cooling-off, phải giải thích lý do cho doanh nghiệp và trả tiền phạt vi phạm hợp đồng.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。訪問販売や電話勧誘販売では、法定の契約書面を受け取った日から8日以内であれば、理由を問わず無条件で契約を解除できる（連鎖販売取引などは20日以内）。\n2：通信販売にはクーリング・オフ制度はない（広告に返品の特約の表示がない場合は、商品を受け取った日から8日以内であれば返品できる）。\n3：クーリング・オフは、書面または電磁的記録（電子メールなど）で行う。証拠が残る方法で行うことが大切である。\n4：訪問販売のクーリング・オフ期間は8日以内である。\n5：理由の説明は不要であり、違約金や損害賠償を請求されることもない。',
    exp_vi: 'Đáp án đúng là 1. Với bán hàng tận nhà, bán hàng qua chào mời điện thoại, trong vòng 8 ngày kể từ ngày nhận văn bản hợp đồng luật định thì có thể hủy hợp đồng vô điều kiện, không cần lý do (giao dịch bán hàng đa cấp... là trong vòng 20 ngày).\n2: Bán hàng từ xa không có chế độ cooling-off (nếu quảng cáo không ghi điều khoản đặc biệt về trả hàng thì có thể trả hàng trong vòng 8 ngày kể từ ngày nhận hàng).\n3: Cooling-off được thực hiện bằng văn bản hoặc bản ghi điện tử (email...). Quan trọng là dùng cách để lại bằng chứng.\n4: Thời hạn của bán hàng tận nhà là trong vòng 8 ngày.\n5: Không cần giải thích lý do, cũng không bị đòi tiền phạt hay bồi thường thiệt hại.',
    vocab: [
      { w: '訪問販売', r: 'ほうもんはんばい', vi: 'bán hàng tận nhà' },
      { w: '通信販売', r: 'つうしんはんばい', vi: 'bán hàng từ xa (online, TV...)' },
      { w: '契約解除', r: 'けいやくかいじょ', vi: 'hủy hợp đồng' }
    ]
  },
  {
    id: 'shakai-029',
    subject: 'shakai',
    level: 2,
    tags: ['災害', '業務継続計画', '福祉避難所'],
    q: '{災害|さいがい}への{備|そな}えに{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về sự chuẩn bị ứng phó thảm họa (災害).',
    options: [
      '{福祉|ふくし}{避難所|ひなんじょ}は、{要配慮者|ようはいりょしゃ}に{限|かぎ}らず、すべての{住民|じゅうみん}が{最初|さいしょ}に{避難|ひなん}する{場所|ばしょ}である。',
      '{避難|ひなん}{行動|こうどう}{要支援者|ようしえんしゃ}{名簿|めいぼ}の{作成|さくせい}は、{都道府県|とどうふけん}に{義務|ぎむ}づけられている。',
      '{災害|さいがい}が{発生|はっせい}しても、{避難|ひなん}{行動|こうどう}{要支援者|ようしえんしゃ}{名簿|めいぼ}の{情報|じょうほう}を{本人|ほんにん}の{同意|どうい}なく{提供|ていきょう}することはできない。',
      '{介護|かいご}サービス{事業者|じぎょうしゃ}は、{感染症|かんせんしょう}や{非常|ひじょう}{災害|さいがい}に{備|そな}えた{業務|ぎょうむ}{継続|けいぞく}{計画|けいかく}（BCP）を{策定|さくてい}しなければならない。',
      '{業務|ぎょうむ}{継続|けいぞく}{計画|けいかく}は、{一度|いちど}{策定|さくてい}すれば{見直|みなお}す{必要|ひつよう}はない。'
    ],
    options_vi: [
      'Nơi sơ tán phúc lợi (福祉避難所) là nơi mà tất cả cư dân, không chỉ người cần quan tâm đặc biệt, sơ tán đến đầu tiên.',
      'Việc lập danh sách người cần hỗ trợ khi sơ tán (避難行動要支援者名簿) là nghĩa vụ của tỉnh/thành phố (都道府県).',
      'Dù thảm họa xảy ra cũng không được cung cấp thông tin trong danh sách người cần hỗ trợ sơ tán khi chưa có sự đồng ý của người đó.',
      'Doanh nghiệp dịch vụ chăm sóc phải lập Kế hoạch duy trì hoạt động kinh doanh (業務継続計画 - BCP) để chuẩn bị cho dịch bệnh truyền nhiễm và thiên tai, thảm họa (非常災害).',
      'Kế hoạch duy trì hoạt động kinh doanh chỉ cần lập một lần, không cần xem xét lại.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。2021年度の介護報酬改定で、すべての介護サービス事業者に、感染症と自然災害に関する業務継続計画（BCP）の策定、研修・訓練の実施などが義務づけられ、3年間の経過措置を経て2024年4月から完全に義務化された。\n1：福祉避難所は、高齢者や障害者など、一般の避難所での生活に特別な配慮を要する人（要配慮者）のための避難所である。\n2：避難行動要支援者名簿の作成は、市町村に義務づけられている。\n3：災害が発生し、またはそのおそれがある場合で、避難支援等に特に必要があるときは、本人の同意がなくても名簿情報を避難支援等関係者などに提供することができる。\n5：業務継続計画は、定期的に見直し、必要に応じて変更することが求められている。',
    exp_vi: 'Đáp án đúng là 4. Trong lần sửa đổi phí dịch vụ chăm sóc năm tài chính 2021, tất cả doanh nghiệp dịch vụ chăm sóc bị bắt buộc lập BCP về dịch bệnh truyền nhiễm và thiên tai, tổ chức đào tạo và diễn tập...; sau 3 năm chuyển tiếp, từ tháng 4/2024 đã trở thành bắt buộc hoàn toàn.\n1: Nơi sơ tán phúc lợi dành cho người cần quan tâm đặc biệt (要配慮者) như người cao tuổi, người khuyết tật... khó sinh hoạt ở nơi sơ tán thông thường.\n2: Việc lập danh sách là nghĩa vụ của 市町村.\n3: Khi thảm họa xảy ra hoặc có nguy cơ xảy ra và đặc biệt cần cho việc hỗ trợ sơ tán, có thể cung cấp thông tin danh sách cho những người liên quan hỗ trợ sơ tán... dù không có sự đồng ý của người đó.\n5: BCP cần được xem xét lại định kỳ và thay đổi khi cần.',
    vocab: [
      { w: '業務継続計画', r: 'ぎょうむけいぞくけいかく', vi: 'kế hoạch duy trì hoạt động kinh doanh (BCP)' },
      { w: '福祉避難所', r: 'ふくしひなんじょ', vi: 'nơi sơ tán phúc lợi' },
      { w: '要配慮者', r: 'ようはいりょしゃ', vi: 'người cần quan tâm đặc biệt (khi thảm họa)' },
      { w: '避難行動要支援者', r: 'ひなんこうどうようしえんしゃ', vi: 'người cần hỗ trợ khi sơ tán' }
    ]
  },
  {
    id: 'shakai-030',
    subject: 'shakai',
    level: 1,
    tags: ['民生委員', '社会福祉協議会', '社会福祉法'],
    q: '{民生|みんせい}{委員|いいん}と{社会|しゃかい}{福祉|ふくし}{協議会|きょうぎかい}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về ủy viên phúc lợi khu vực (民生委員) và Hội đồng phúc lợi xã hội (社会福祉協議会).',
    options: [
      '{民生|みんせい}{委員|いいん}は、{市町村長|しちょうそんちょう}から{委嘱|いしょく}される。',
      '{民生|みんせい}{委員|いいん}には、{活動|かつどう}に{応|おう}じた{給与|きゅうよ}が{支給|しきゅう}される。',
      '{民生|みんせい}{委員|いいん}は、{児童|じどう}{福祉法|ふくしほう}に{基|もと}づく{児童|じどう}{委員|いいん}を{兼|か}ねる。',
      '{社会|しゃかい}{福祉|ふくし}{協議会|きょうぎかい}は、{介護|かいご}{保険法|ほけんほう}に{基|もと}づいて{設置|せっち}される。',
      '{社会|しゃかい}{福祉|ふくし}{協議会|きょうぎかい}は、{営利|えいり}を{目的|もくてき}とする{団体|だんたい}である。'
    ],
    options_vi: [
      'Ủy viên phúc lợi khu vực được thị trưởng/trưởng 市町村 ủy nhiệm.',
      'Ủy viên phúc lợi khu vực được trả lương tương ứng với hoạt động.',
      'Ủy viên phúc lợi khu vực kiêm nhiệm ủy viên trẻ em (児童委員) theo Luật Phúc lợi trẻ em.',
      'Hội đồng phúc lợi xã hội được thành lập theo Luật Bảo hiểm chăm sóc dài hạn.',
      'Hội đồng phúc lợi xã hội là tổ chức hoạt động vì mục đích lợi nhuận.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。民生委員は、児童福祉法の規定により児童委員を兼ねる。\n1：民生委員は、都道府県知事の推薦によって厚生労働大臣が委嘱する（任期は3年）。\n2：民生委員法により、民生委員には給与を支給しないとされている。\n4：社会福祉協議会は、社会福祉法に「地域福祉の推進を図ることを目的とする団体」として規定されている。\n5：社会福祉協議会は営利を目的としない民間の団体であり、多くは社会福祉法人である。',
    exp_vi: 'Đáp án đúng là 3. Theo quy định của Luật Phúc lợi trẻ em, ủy viên phúc lợi khu vực kiêm nhiệm ủy viên trẻ em.\n1: Ủy viên phúc lợi khu vực do Bộ trưởng Bộ Y tế, Lao động và Phúc lợi ủy nhiệm theo đề cử của thống đốc tỉnh (nhiệm kỳ 3 năm).\n2: Luật Ủy viên phúc lợi khu vực quy định không trả lương cho ủy viên.\n4: Hội đồng phúc lợi xã hội được quy định trong Luật Phúc lợi xã hội (社会福祉法) là "tổ chức có mục đích thúc đẩy phúc lợi cộng đồng".\n5: Hội đồng phúc lợi xã hội là tổ chức tư nhân phi lợi nhuận, phần lớn là pháp nhân phúc lợi xã hội.',
    vocab: [
      { w: '民生委員', r: 'みんせいいいん', vi: 'ủy viên phúc lợi khu vực' },
      { w: '児童委員', r: 'じどういいん', vi: 'ủy viên trẻ em' },
      { w: '委嘱', r: 'いしょく', vi: 'ủy nhiệm, ủy thác' }
    ]
  }
]);
