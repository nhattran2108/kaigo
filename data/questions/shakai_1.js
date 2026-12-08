KQ.addQuestions([
  {
    id: 'shakai-001',
    subject: 'shakai',
    level: 2,
    tags: ['地域包括ケアシステム', '自助・互助・共助・公助'],
    q: '{地域|ちいき}{包括|ほうかつ}ケアシステムにおける「{自助|じじょ}・{互助|ごじょ}・{共助|きょうじょ}・{公助|こうじょ}」の{考|かんが}え{方|かた}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về quan niệm "tự giúp - giúp lẫn nhau - cùng giúp - công trợ" (自助・互助・共助・公助) trong Hệ thống chăm sóc toàn diện tại cộng đồng (地域包括ケアシステム).',
    options: [
      '{生活|せいかつ}{保護|ほご}は「{互助|ごじょ}」にあたる。',
      '{介護|かいご}{保険|ほけん}などの{社会|しゃかい}{保険|ほけん}{制度|せいど}は「{共助|きょうじょ}」にあたる。',
      '{住民|じゅうみん}によるボランティア{活動|かつどう}は「{公助|こうじょ}」にあたる。',
      '{市場|しじょう}のサービスを{自分|じぶん}で{購入|こうにゅう}することは「{共助|きょうじょ}」にあたる。',
      '{地域|ちいき}{包括|ほうかつ}ケアシステムは、{都道府県|とどうふけん}を{単位|たんい}として{構築|こうちく}される。'
    ],
    options_vi: [
      'Trợ cấp sinh hoạt (生活保護) thuộc "giúp lẫn nhau" (互助).',
      'Các chế độ bảo hiểm xã hội như bảo hiểm chăm sóc dài hạn (介護保険) thuộc "cùng giúp" (共助).',
      'Hoạt động tình nguyện của cư dân thuộc "công trợ" (公助).',
      'Việc tự mua dịch vụ trên thị trường thuộc "cùng giúp" (共助).',
      'Hệ thống chăm sóc toàn diện tại cộng đồng được xây dựng theo đơn vị tỉnh/thành phố (都道府県).'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。共助とは、介護保険・医療保険など、リスクを共有する被保険者の保険料負担によって支え合う社会保険制度とそのサービスをいう。\n1：生活保護は、税による公の負担で行われるため「公助」である。\n3：住民のボランティア活動や住民組織の活動など、費用負担が制度的に裏付けられていない自発的な支え合いは「互助」である。\n4：自分の力で、または市場サービスを購入して生活課題を解決することは「自助」である。\n5：地域包括ケアシステムは、おおむね30分以内に必要なサービスが提供される日常生活圏域（具体的には中学校区）を単位として想定されている。',
    exp_vi: 'Đáp án đúng là 2. "Cùng giúp" (共助) là các chế độ bảo hiểm xã hội như bảo hiểm chăm sóc, bảo hiểm y tế và dịch vụ của chúng, được duy trì nhờ phí bảo hiểm của những người tham gia cùng chia sẻ rủi ro.\n1: Trợ cấp sinh hoạt được chi trả bằng thuế (gánh nặng công) nên là "công trợ" (公助).\n3: Hoạt động tình nguyện, hoạt động của tổ chức cư dân... là sự hỗ trợ tự nguyện không có cơ sở chế độ về chi phí, nên là "giúp lẫn nhau" (互助).\n4: Tự giải quyết vấn đề sinh hoạt bằng sức mình hoặc bằng cách mua dịch vụ thị trường là "tự giúp" (自助).\n5: Hệ thống này được thiết kế theo đơn vị "khu vực sinh hoạt hằng ngày" (日常生活圏域), nơi có thể cung cấp dịch vụ cần thiết trong khoảng 30 phút (cụ thể là phạm vi trường trung học cơ sở).',
    vocab: [
      { w: '自助', r: 'じじょ', vi: 'tự giúp mình' },
      { w: '互助', r: 'ごじょ', vi: 'giúp đỡ lẫn nhau (tự nguyện)' },
      { w: '共助', r: 'きょうじょ', vi: 'cùng giúp (bảo hiểm xã hội)' },
      { w: '公助', r: 'こうじょ', vi: 'công trợ (hỗ trợ của nhà nước bằng thuế)' }
    ]
  },
  {
    id: 'shakai-002',
    subject: 'shakai',
    level: 2,
    tags: ['地域共生社会', '社会福祉法'],
    q: '「{地域|ちいき}{共生|きょうせい}{社会|しゃかい}」の{説明|せつめい}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 giải thích THÍCH HỢP NHẤT về "xã hội cộng sinh tại cộng đồng" (地域共生社会).',
    options: [
      '{高齢者|こうれいしゃ}だけを{対象|たいしょう}として、{介護|かいご}サービスを{充実|じゅうじつ}させる{社会|しゃかい}である。',
      '{福祉|ふくし}の{課題|かだい}は{行政|ぎょうせい}だけが{解決|かいけつ}し、{住民|じゅうみん}は{関|かか}わらない{社会|しゃかい}である。',
      '{支援|しえん}が{必要|ひつよう}な{人|ひと}は、できるだけ{施設|しせつ}に{入所|にゅうしょ}して{暮|く}らす{社会|しゃかい}である。',
      '{制度|せいど}・{分野|ぶんや}ごとの「{縦割|たてわ}り」や「{支|ささ}え{手|て}」「{受|う}け{手|て}」という{関係|かんけい}を{超|こ}えて、{地域|ちいき}の{多様|たよう}な{主体|しゅたい}がつながる{社会|しゃかい}である。',
      '{家族|かぞく}による{扶養|ふよう}と{介護|かいご}を{義務|ぎむ}として{強化|きょうか}する{社会|しゃかい}である。'
    ],
    options_vi: [
      'Là xã hội chỉ hướng tới người cao tuổi và làm phong phú dịch vụ chăm sóc.',
      'Là xã hội mà các vấn đề phúc lợi chỉ do cơ quan hành chính giải quyết, cư dân không tham gia.',
      'Là xã hội mà người cần hỗ trợ, trong khả năng có thể, đều vào sống trong cơ sở chăm sóc (施設に入所).',
      'Là xã hội vượt qua sự "chia cắt theo chiều dọc" (縦割り) giữa các chế độ, lĩnh vực và quan hệ "người hỗ trợ" - "người được hỗ trợ", nơi các chủ thể đa dạng trong cộng đồng kết nối với nhau.',
      'Là xã hội tăng cường nghĩa vụ phụng dưỡng và chăm sóc của gia đình.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。地域共生社会とは、制度・分野ごとの「縦割り」や「支え手」「受け手」という関係を超えて、地域住民や地域の多様な主体が参画し、人と人、人と資源が世代や分野を超えてつながることで、一人ひとりの暮らしと生きがい、地域をともに創っていく社会である。2020年の社会福祉法改正では、その実現に向けて重層的支援体制整備事業が創設された。\n1：高齢者に限らず、障害者、子ども、生活困窮者など、すべての人が対象である。\n2：行政だけでなく、住民が主体的に参画することが重視される。\n3：施設入所の推進ではなく、住み慣れた地域での暮らしを支えることをめざしている。\n5：家族の扶養義務を強化する考え方ではなく、地域全体で支え合う考え方である。',
    exp_vi: 'Đáp án đúng là 4. Xã hội cộng sinh tại cộng đồng là xã hội vượt qua sự chia cắt theo chế độ/lĩnh vực và quan hệ "người hỗ trợ - người được hỗ trợ"; cư dân và các chủ thể đa dạng cùng tham gia, con người với con người, con người với nguồn lực kết nối vượt qua thế hệ và lĩnh vực, để cùng nhau tạo nên cuộc sống, lẽ sống của mỗi người và cộng đồng. Sửa đổi Luật Phúc lợi xã hội năm 2020 đã lập ra "Dự án xây dựng hệ thống hỗ trợ đa tầng" (重層的支援体制整備事業) để hiện thực hóa điều này.\n1: Đối tượng là tất cả mọi người, không chỉ người cao tuổi mà cả người khuyết tật, trẻ em, người gặp khó khăn sinh hoạt...\n2: Coi trọng sự tham gia chủ động của cư dân, không chỉ riêng hành chính.\n3: Mục tiêu là hỗ trợ cuộc sống tại nơi quen thuộc, không phải thúc đẩy vào cơ sở.\n5: Đây không phải tư tưởng tăng cường nghĩa vụ phụng dưỡng của gia đình mà là cả cộng đồng cùng hỗ trợ nhau.',
    vocab: [
      { w: '地域共生社会', r: 'ちいききょうせいしゃかい', vi: 'xã hội cộng sinh tại cộng đồng' },
      { w: '縦割り', r: 'たてわり', vi: 'chia cắt theo chiều dọc (theo ngành)' },
      { w: '重層的支援体制整備事業', r: 'じゅうそうてきしえんたいせいせいびじぎょう', vi: 'dự án xây dựng hệ thống hỗ trợ đa tầng' }
    ]
  },
  {
    id: 'shakai-003',
    subject: 'shakai',
    level: 1,
    tags: ['家族', '世帯'],
    q: '{家族|かぞく}と{世帯|せたい}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về gia đình (家族) và hộ (世帯).',
    options: [
      '{世帯|せたい}とは、{住居|じゅうきょ}と{生計|せいけい}を{共|とも}にしている{人|ひと}の{集|あつ}まりをいう。',
      '{核家族|かくかぞく}には、{夫婦|ふうふ}と{未婚|みこん}の{子|こ}に{加|くわ}えて{祖父母|そふぼ}が{同居|どうきょ}する{世帯|せたい}も{含|ふく}まれる。',
      '{自分|じぶん}が{生|う}まれ{育|そだ}った{家族|かぞく}を、{生殖|せいしょく}{家族|かぞく}という。',
      '{一人|ひとり}{暮|ぐ}らしの{人|ひと}は、{世帯|せたい}として{数|かぞ}えられない。',
      '{世帯|せたい}は、{血縁|けつえん}{関係|かんけい}のある{人|ひと}だけで{構成|こうせい}される。'
    ],
    options_vi: [
      'Hộ (世帯) là tập hợp những người cùng chung chỗ ở và chung chi tiêu sinh hoạt.',
      'Gia đình hạt nhân (核家族) bao gồm cả hộ có ông bà sống chung cùng vợ chồng và con chưa kết hôn.',
      'Gia đình nơi bản thân được sinh ra và lớn lên được gọi là "gia đình sinh sản" (生殖家族).',
      'Người sống một mình không được tính là một hộ.',
      'Hộ chỉ gồm những người có quan hệ huyết thống.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。世帯とは「住居と生計を共にしている人の集まり」であり、国勢調査などの統計で用いられる単位である。\n2：核家族は「夫婦のみ」「夫婦と未婚の子」「ひとり親と未婚の子」からなる世帯をいう。祖父母が同居する世帯は三世代世帯（拡大家族）である。\n3：自分が生まれ育った家族は「定位家族」（出生家族）という。生殖家族は、結婚して自分がつくる家族である。\n4：一人暮らしは「単独世帯」として数えられる。\n5：世帯は住居と生計を共にしているかどうかで判断され、血縁関係は問わない。',
    exp_vi: 'Đáp án đúng là 1. Hộ là "tập hợp những người cùng chung chỗ ở và chung chi tiêu", là đơn vị dùng trong thống kê như điều tra dân số (国勢調査).\n2: Gia đình hạt nhân là hộ gồm "chỉ vợ chồng", "vợ chồng và con chưa kết hôn" hoặc "cha/mẹ đơn thân và con chưa kết hôn". Hộ có ông bà sống chung là hộ ba thế hệ (gia đình mở rộng - 拡大家族).\n3: Gia đình nơi mình sinh ra và lớn lên gọi là "gia đình định hướng" (定位家族). Gia đình sinh sản là gia đình do mình kết hôn và tạo lập.\n4: Người sống một mình được tính là "hộ đơn thân" (単独世帯).\n5: Hộ được xác định bởi việc chung chỗ ở và chi tiêu, không xét quan hệ huyết thống.',
    vocab: [
      { w: '世帯', r: 'せたい', vi: 'hộ (hộ gia đình)' },
      { w: '核家族', r: 'かくかぞく', vi: 'gia đình hạt nhân' },
      { w: '定位家族', r: 'ていいかぞく', vi: 'gia đình định hướng (nơi sinh ra)' },
      { w: '単独世帯', r: 'たんどくせたい', vi: 'hộ một người' }
    ]
  },
  {
    id: 'shakai-004',
    subject: 'shakai',
    level: 1,
    tags: ['社会保障の体系', '国民皆保険・皆年金'],
    q: '{日本|にほん}の{社会|しゃかい}{保障|ほしょう}{制度|せいど}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về chế độ an sinh xã hội (社会保障制度) của Nhật Bản.',
    options: [
      '{生活|せいかつ}{保護|ほご}は、{社会|しゃかい}{保険|ほけん}に{分類|ぶんるい}される。',
      '{雇用|こよう}{保険|ほけん}は、{公的|こうてき}{扶助|ふじょ}に{分類|ぶんるい}される。',
      '{公衆|こうしゅう}{衛生|えいせい}には、{年金|ねんきん}{制度|せいど}が{含|ふく}まれる。',
      '{介護|かいご}{保険|ほけん}{制度|せいど}は、1973{年|ねん}に{施行|しこう}された。',
      '{国民皆保険|こくみんかいほけん}・{皆年金|かいねんきん}は、1961{年|ねん}に{実現|じつげん}した。'
    ],
    options_vi: [
      'Trợ cấp sinh hoạt (生活保護) được phân loại vào bảo hiểm xã hội.',
      'Bảo hiểm việc làm (雇用保険) được phân loại vào trợ giúp công (公的扶助).',
      'Y tế công cộng (公衆衛生) bao gồm chế độ hưu trí.',
      'Chế độ bảo hiểm chăm sóc dài hạn được thi hành vào năm 1973.',
      'Chế độ "toàn dân có bảo hiểm y tế - toàn dân có lương hưu" (国民皆保険・皆年金) được thực hiện vào năm 1961.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。1961年（昭和36年）に、すべての国民が公的医療保険と公的年金に加入する国民皆保険・皆年金が実現した。\n1：生活保護は、税を財源とする「公的扶助」に分類される。\n2：雇用保険は、保険料を主な財源とする「社会保険」に分類される。\n3：公衆衛生は感染症予防、予防接種、健康づくりなどであり、年金は社会保険に含まれる。\n4：介護保険法は1997年に成立し、2000年4月に施行された。1973年は老人医療費の無料化などが行われ「福祉元年」と呼ばれた年である。',
    exp_vi: 'Đáp án đúng là 5. Năm 1961 (Showa 36), Nhật Bản thực hiện chế độ toàn dân tham gia bảo hiểm y tế công và lương hưu công (国民皆保険・皆年金).\n1: Trợ cấp sinh hoạt lấy nguồn từ thuế, được phân loại vào "trợ giúp công" (公的扶助).\n2: Bảo hiểm việc làm có nguồn chính từ phí bảo hiểm, thuộc "bảo hiểm xã hội".\n3: Y tế công cộng gồm phòng chống bệnh truyền nhiễm, tiêm chủng, nâng cao sức khỏe...; lương hưu thuộc bảo hiểm xã hội.\n4: Luật Bảo hiểm chăm sóc được ban hành năm 1997 và thi hành tháng 4 năm 2000. Năm 1973 là năm được gọi là "năm đầu tiên của phúc lợi" (福祉元年) với việc miễn phí y tế cho người cao tuổi...',
    vocab: [
      { w: '国民皆保険', r: 'こくみんかいほけん', vi: 'toàn dân có bảo hiểm y tế' },
      { w: '公的扶助', r: 'こうてきふじょ', vi: 'trợ giúp công (bằng thuế)' },
      { w: '公衆衛生', r: 'こうしゅうえいせい', vi: 'y tế công cộng' }
    ]
  },
  {
    id: 'shakai-005',
    subject: 'shakai',
    level: 2,
    tags: ['社会保険', '労災保険', '年金・医療保険'],
    q: '{日本|にほん}の{社会|しゃかい}{保険|ほけん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về bảo hiểm xã hội (社会保険) của Nhật Bản.',
    options: [
      '{国民|こくみん}{年金|ねんきん}は、18{歳|さい}{以上|いじょう}のすべての{人|ひと}に{加入|かにゅう}が{義務|ぎむ}づけられている。',
      '{雇用|こよう}{保険|ほけん}の{保険者|ほけんしゃ}は、{市町村|しちょうそん}である。',
      '{労働者|ろうどうしゃ}{災害|さいがい}{補償|ほしょう}{保険|ほけん}の{保険料|ほけんりょう}は、{全額|ぜんがく}を{事業主|じぎょうぬし}が{負担|ふたん}する。',
      '{後期|こうき}{高齢者|こうれいしゃ}{医療|いりょう}{制度|せいど}の{対象|たいしょう}は、{原則|げんそく}として70{歳|さい}{以上|いじょう}の{人|ひと}である。',
      '{自営業者|じえいぎょうしゃ}は、{原則|げんそく}として{健康|けんこう}{保険|ほけん}（{被用者|ひようしゃ}{保険|ほけん}）に{加入|かにゅう}する。'
    ],
    options_vi: [
      'Lương hưu quốc dân (国民年金) bắt buộc tham gia đối với tất cả mọi người từ 18 tuổi trở lên.',
      'Bên bảo hiểm (保険者) của bảo hiểm việc làm là thành phố/thị trấn/làng (市町村).',
      'Phí bảo hiểm tai nạn lao động (労災保険) do chủ doanh nghiệp chịu toàn bộ.',
      'Đối tượng của chế độ y tế cho người cao tuổi giai đoạn sau (後期高齢者医療制度) về nguyên tắc là người từ 70 tuổi trở lên.',
      'Người tự kinh doanh về nguyên tắc tham gia bảo hiểm y tế dành cho người làm công (健康保険).'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。労災保険の保険料は全額事業主負担であり、労働者の負担はない。業務災害だけでなく通勤災害も給付の対象となる。\n1：国民年金への加入義務があるのは、原則として20歳以上60歳未満の人である。\n2：雇用保険の保険者は政府（国）である。\n4：後期高齢者医療制度の対象は、75歳以上の人と、65歳以上75歳未満で一定の障害があると認定された人である。\n5：自営業者などは、都道府県・市町村や国民健康保険組合が運営する国民健康保険に加入する。',
    exp_vi: 'Đáp án đúng là 3. Phí bảo hiểm tai nạn lao động do chủ doanh nghiệp chịu toàn bộ, người lao động không phải đóng. Không chỉ tai nạn khi làm việc mà tai nạn trên đường đi làm cũng được chi trả.\n1: Nghĩa vụ tham gia lương hưu quốc dân về nguyên tắc áp dụng cho người từ 20 tuổi đến dưới 60 tuổi.\n2: Bên bảo hiểm của bảo hiểm việc làm là Chính phủ (nhà nước).\n4: Đối tượng là người từ 75 tuổi trở lên và người từ 65 đến dưới 75 tuổi được công nhận có khuyết tật nhất định.\n5: Người tự kinh doanh tham gia bảo hiểm y tế quốc dân (国民健康保険) do tỉnh/thành phố, thị trấn hoặc hiệp hội bảo hiểm y tế quốc dân vận hành.',
    vocab: [
      { w: '労働者災害補償保険', r: 'ろうどうしゃさいがいほしょうほけん', vi: 'bảo hiểm bồi thường tai nạn lao động' },
      { w: '事業主', r: 'じぎょうぬし', vi: 'chủ doanh nghiệp, người sử dụng lao động' },
      { w: '後期高齢者医療制度', r: 'こうきこうれいしゃいりょうせいど', vi: 'chế độ y tế cho người cao tuổi giai đoạn sau (75 tuổi trở lên)' }
    ]
  },
  {
    id: 'shakai-006',
    subject: 'shakai',
    level: 1,
    tags: ['介護保険制度', '被保険者', '保険者'],
    q: '{介護|かいご}{保険|ほけん}{制度|せいど}の{保険者|ほけんしゃ}と{被保険者|ひほけんしゃ}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về bên bảo hiểm (保険者) và người được bảo hiểm (被保険者) của chế độ bảo hiểm chăm sóc dài hạn.',
    options: [
      '{介護|かいご}{保険|ほけん}の{保険者|ほけんしゃ}は、{都道府県|とどうふけん}である。',
      '{第|だい}1{号|ごう}{被保険者|ひほけんしゃ}は、70{歳|さい}{以上|いじょう}の{人|ひと}である。',
      '{第|だい}2{号|ごう}{被保険者|ひほけんしゃ}は、40{歳|さい}{以上|いじょう}65{歳|さい}{未満|みまん}の{医療|いりょう}{保険|ほけん}{加入者|かにゅうしゃ}である。',
      '{第|だい}2{号|ごう}{被保険者|ひほけんしゃ}は、{原因|げんいん}を{問|と}わず{要介護|ようかいご}{状態|じょうたい}になれば{保険|ほけん}{給付|きゅうふ}を{受|う}けられる。',
      '{第|だい}1{号|ごう}{被保険者|ひほけんしゃ}の{保険料|ほけんりょう}は、{全国|ぜんこく}{一律|いちりつ}である。'
    ],
    options_vi: [
      'Bên bảo hiểm của bảo hiểm chăm sóc là tỉnh/thành phố (都道府県).',
      'Người được bảo hiểm số 1 (第1号被保険者) là người từ 70 tuổi trở lên.',
      'Người được bảo hiểm số 2 (第2号被保険者) là người từ 40 tuổi đến dưới 65 tuổi đang tham gia bảo hiểm y tế.',
      'Người được bảo hiểm số 2 được hưởng quyền lợi bảo hiểm khi rơi vào tình trạng cần chăm sóc, bất kể nguyên nhân.',
      'Phí bảo hiểm của người được bảo hiểm số 1 thống nhất trên toàn quốc.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。第2号被保険者は、市町村の区域内に住所を有する40歳以上65歳未満の医療保険加入者である。\n1：保険者は市町村及び特別区（東京23区）である。\n2：第1号被保険者は、市町村の区域内に住所を有する65歳以上の人である。\n4：第2号被保険者が保険給付を受けられるのは、要介護・要支援状態の原因が特定疾病（16種類）である場合に限られる。\n5：第1号被保険者の保険料は市町村ごとに設定され（所得段階別）、地域によって異なる。',
    exp_vi: 'Đáp án đúng là 3. Người được bảo hiểm số 2 là người từ 40 đến dưới 65 tuổi có địa chỉ trong khu vực của 市町村 và đang tham gia bảo hiểm y tế.\n1: Bên bảo hiểm là 市町村 và các quận đặc biệt (特別区 - 23 quận Tokyo).\n2: Người được bảo hiểm số 1 là người từ 65 tuổi trở lên có địa chỉ trong khu vực của 市町村.\n4: Người được bảo hiểm số 2 chỉ được hưởng quyền lợi khi nguyên nhân cần chăm sóc/cần hỗ trợ là "bệnh đặc định" (特定疾病 - 16 loại).\n5: Phí bảo hiểm của người số 1 do từng 市町村 quy định (theo bậc thu nhập) nên khác nhau theo địa phương.',
    vocab: [
      { w: '保険者', r: 'ほけんしゃ', vi: 'bên bảo hiểm (cơ quan vận hành bảo hiểm)' },
      { w: '被保険者', r: 'ひほけんしゃ', vi: 'người được bảo hiểm' },
      { w: '特別区', r: 'とくべつく', vi: 'quận đặc biệt (23 quận Tokyo)' }
    ]
  },
  {
    id: 'shakai-007',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '特定疾病'],
    q: '{介護|かいご}{保険法|ほけんほう}で{定|さだ}められている{特定|とくてい}{疾病|しっぺい}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 bệnh ĐÚNG là "bệnh đặc định" (特定疾病) được quy định trong Luật Bảo hiểm chăm sóc dài hạn.',
    options: [
      '{統合|とうごう}{失調症|しっちょうしょう}',
      '{心筋|しんきん}{梗塞|こうそく}',
      '{高血圧症|こうけつあつしょう}',
      '{白内障|はくないしょう}',
      '{慢性|まんせい}{閉塞性|へいそくせい}{肺疾患|はいしっかん}'
    ],
    options_vi: [
      'Tâm thần phân liệt (統合失調症)',
      'Nhồi máu cơ tim (心筋梗塞)',
      'Tăng huyết áp (高血圧症)',
      'Đục thủy tinh thể (白内障)',
      'Bệnh phổi tắc nghẽn mạn tính - COPD (慢性閉塞性肺疾患)'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。慢性閉塞性肺疾患（COPD）は特定疾病16種類の1つである。特定疾病には、ほかに、がん（医師が回復の見込みがない状態に至ったと判断したもの）、関節リウマチ、筋萎縮性側索硬化症、脳血管疾患、初老期における認知症、パーキンソン病関連疾患、骨折を伴う骨粗鬆症などがある。\n1：統合失調症は特定疾病に含まれない。\n2：心筋梗塞は特定疾病に含まれない。\n3：高血圧症は特定疾病に含まれない。\n4：白内障は特定疾病に含まれない（糖尿病性網膜症は含まれる）。',
    exp_vi: 'Đáp án đúng là 5. COPD là một trong 16 bệnh đặc định. Ngoài ra còn có: ung thư (giai đoạn bác sĩ đánh giá không còn khả năng hồi phục), viêm khớp dạng thấp, xơ cứng teo cơ một bên (ALS), bệnh mạch máu não, sa sút trí tuệ ở tuổi tiền lão, các bệnh liên quan Parkinson, loãng xương kèm gãy xương...\n1: Tâm thần phân liệt không thuộc bệnh đặc định.\n2: Nhồi máu cơ tim không thuộc bệnh đặc định.\n3: Tăng huyết áp không thuộc bệnh đặc định.\n4: Đục thủy tinh thể không thuộc bệnh đặc định (bệnh võng mạc do đái tháo đường thì có).',
    vocab: [
      { w: '特定疾病', r: 'とくていしっぺい', vi: 'bệnh đặc định (16 loại)' },
      { w: '慢性閉塞性肺疾患', r: 'まんせいへいそくせいはいしっかん', vi: 'bệnh phổi tắc nghẽn mạn tính (COPD)' },
      { w: '脳血管疾患', r: 'のうけっかんしっかん', vi: 'bệnh mạch máu não' }
    ]
  },
  {
    id: 'shakai-008',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '要介護認定', '介護認定審査会'],
    q: '{介護|かいご}{保険|ほけん}の{要介護|ようかいご}{認定|にんてい}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về việc công nhận mức độ cần chăm sóc (要介護認定) của bảo hiểm chăm sóc dài hạn.',
    options: [
      '{二次|にじ}{判定|はんてい}は、{市町村|しちょうそん}に{設置|せっち}される{介護|かいご}{認定|にんてい}{審査会|しんさかい}が{行|おこな}う。',
      '{要介護|ようかいご}{認定|にんてい}の{申請|しんせい}は、{都道府県|とどうふけん}に{行|おこな}う。',
      '{主治医|しゅじい}{意見書|いけんしょ}は、{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}する。',
      '{一次|いちじ}{判定|はんてい}は、{介護|かいご}{認定|にんてい}{審査会|しんさかい}の{委員|いいん}が{話|はな}し{合|あ}って{行|おこな}う。',
      '{認定|にんてい}{結果|けっか}は、{原則|げんそく}として{申請|しんせい}から90{日|にち}{以内|いない}に{通知|つうち}される。'
    ],
    options_vi: [
      'Đánh giá lần 2 (二次判定) do Hội đồng thẩm định công nhận chăm sóc (介護認定審査会) đặt tại 市町村 thực hiện.',
      'Đơn xin công nhận mức độ cần chăm sóc được nộp cho tỉnh/thành phố (都道府県).',
      'Ý kiến của bác sĩ điều trị (主治医意見書) do chuyên viên hỗ trợ chăm sóc (介護支援専門員) lập.',
      'Đánh giá lần 1 (一次判定) do các ủy viên Hội đồng thẩm định thảo luận và quyết định.',
      'Kết quả công nhận về nguyên tắc được thông báo trong vòng 90 ngày kể từ khi nộp đơn.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。二次判定は、保健・医療・福祉の学識経験者で構成される介護認定審査会（市町村に設置）が、一次判定の結果、認定調査の特記事項、主治医意見書をもとに審査・判定する。\n2：申請先は保険者である市町村（特別区）である。\n3：主治医意見書は、申請者の主治医が作成する。\n4：一次判定は、認定調査の結果などをもとにコンピュータで行われる。\n5：認定結果は、原則として申請日から30日以内に通知される。',
    exp_vi: 'Đáp án đúng là 1. Đánh giá lần 2 do Hội đồng thẩm định công nhận chăm sóc (đặt tại 市町村, gồm các chuyên gia y tế - bảo vệ sức khỏe - phúc lợi) thẩm định dựa trên kết quả đánh giá lần 1, ghi chú đặc biệt của cuộc điều tra công nhận và ý kiến bác sĩ điều trị.\n2: Nơi nộp đơn là 市町村 (quận đặc biệt) - bên bảo hiểm.\n3: Ý kiến bác sĩ do bác sĩ điều trị của người nộp đơn lập.\n4: Đánh giá lần 1 được thực hiện bằng máy tính dựa trên kết quả điều tra công nhận.\n5: Kết quả về nguyên tắc được thông báo trong vòng 30 ngày kể từ ngày nộp đơn.',
    vocab: [
      { w: '要介護認定', r: 'ようかいごにんてい', vi: 'công nhận mức độ cần chăm sóc' },
      { w: '介護認定審査会', r: 'かいごにんていしんさかい', vi: 'Hội đồng thẩm định công nhận chăm sóc' },
      { w: '主治医意見書', r: 'しゅじいいけんしょ', vi: 'văn bản ý kiến của bác sĩ điều trị' },
      { w: '二次判定', r: 'にじはんてい', vi: 'đánh giá lần 2' }
    ]
  },
  {
    id: 'shakai-009',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '地域支援事業'],
    q: '{介護|かいご}{保険|ほけん}{制度|せいど}における{地域|ちいき}{支援|しえん}{事業|じぎょう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về "dự án hỗ trợ cộng đồng" (地域支援事業) trong chế độ bảo hiểm chăm sóc dài hạn.',
    options: [
      '{地域|ちいき}{支援|しえん}{事業|じぎょう}の{実施|じっし}{主体|しゅたい}は、{都道府県|とどうふけん}である。',
      '{地域|ちいき}{支援|しえん}{事業|じぎょう}には、{介護|かいご}{予防|よぼう}・{日常|にちじょう}{生活|せいかつ}{支援|しえん}{総合|そうごう}{事業|じぎょう}が{含|ふく}まれる。',
      '{介護|かいご}{予防|よぼう}・{日常|にちじょう}{生活|せいかつ}{支援|しえん}{総合|そうごう}{事業|じぎょう}の{対象|たいしょう}は、{要介護|ようかいご}3{以上|いじょう}の{人|ひと}に{限|かぎ}られる。',
      '{地域|ちいき}{支援|しえん}{事業|じぎょう}の{財源|ざいげん}には、{介護|かいご}{保険料|ほけんりょう}は{使|つか}われない。',
      '{包括的|ほうかつてき}{支援|しえん}{事業|じぎょう}には、{介護|かいご}{保険|ほけん}{施設|しせつ}での{施設|しせつ}サービスの{提供|ていきょう}が{含|ふく}まれる。'
    ],
    options_vi: [
      'Chủ thể thực hiện dự án hỗ trợ cộng đồng là tỉnh/thành phố (都道府県).',
      'Dự án hỗ trợ cộng đồng bao gồm "Dự án tổng hợp phòng ngừa chăm sóc và hỗ trợ sinh hoạt hằng ngày" (介護予防・日常生活支援総合事業).',
      'Đối tượng của Dự án tổng hợp phòng ngừa chăm sóc chỉ giới hạn ở người cần chăm sóc cấp 3 trở lên.',
      'Nguồn tài chính của dự án hỗ trợ cộng đồng không sử dụng phí bảo hiểm chăm sóc.',
      'Dự án hỗ trợ toàn diện (包括的支援事業) bao gồm việc cung cấp dịch vụ tại cơ sở bảo hiểm chăm sóc.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。地域支援事業は、①介護予防・日常生活支援総合事業、②包括的支援事業、③任意事業で構成される。\n1：実施主体は市町村（特別区）である。\n3：総合事業の対象は、要支援者、基本チェックリストに該当した人（事業対象者）、すべての第1号被保険者などであり、要介護3以上に限るものではない。\n4：財源は公費と介護保険料で構成されている。\n5：包括的支援事業は、地域包括支援センターの運営（総合相談支援業務、権利擁護業務など）、在宅医療・介護連携推進事業、認知症総合支援事業、生活支援体制整備事業などであり、施設サービスは含まれない。',
    exp_vi: 'Đáp án đúng là 2. Dự án hỗ trợ cộng đồng gồm: (1) Dự án tổng hợp phòng ngừa chăm sóc và hỗ trợ sinh hoạt hằng ngày, (2) Dự án hỗ trợ toàn diện, (3) Dự án tùy chọn (任意事業).\n1: Chủ thể thực hiện là 市町村 (quận đặc biệt).\n3: Đối tượng của dự án tổng hợp là người cần hỗ trợ (要支援者), người phù hợp với bảng kiểm tra cơ bản (事業対象者), toàn bộ người được bảo hiểm số 1..., không giới hạn ở cấp 3 trở lên.\n4: Nguồn tài chính gồm ngân sách công và phí bảo hiểm chăm sóc.\n5: Dự án hỗ trợ toàn diện gồm vận hành Trung tâm hỗ trợ toàn diện cộng đồng (tư vấn tổng hợp, bảo vệ quyền lợi...), thúc đẩy liên kết y tế tại nhà - chăm sóc, hỗ trợ tổng hợp sa sút trí tuệ, xây dựng hệ thống hỗ trợ sinh hoạt...; không bao gồm dịch vụ tại cơ sở.',
    vocab: [
      { w: '地域支援事業', r: 'ちいきしえんじぎょう', vi: 'dự án hỗ trợ cộng đồng' },
      { w: '包括的支援事業', r: 'ほうかつてきしえんじぎょう', vi: 'dự án hỗ trợ toàn diện' },
      { w: '任意事業', r: 'にんいじぎょう', vi: 'dự án tùy chọn' }
    ]
  },
  {
    id: 'shakai-010',
    subject: 'shakai',
    level: 1,
    tags: ['地域包括支援センター', '専門職'],
    q: '{地域|ちいき}{包括|ほうかつ}{支援|しえん}センターに{配置|はいち}される{専門職|せんもんしょく}の{組|く}み{合|あ}わせとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 tổ hợp ĐÚNG các chuyên viên được bố trí tại Trung tâm hỗ trợ toàn diện cộng đồng (地域包括支援センター).',
    options: [
      '{医師|いし}・{看護師|かんごし}・{薬剤師|やくざいし}',
      '{介護|かいご}{福祉士|ふくしし}・{理学|りがく}{療法士|りょうほうし}・{作業|さぎょう}{療法士|りょうほうし}',
      '{精神|せいしん}{保健|ほけん}{福祉士|ふくしし}・{管理|かんり}{栄養士|えいようし}・{歯科|しか}{衛生士|えいせいし}',
      '{保健師|ほけんし}・{社会|しゃかい}{福祉士|ふくしし}・{主任|しゅにん}{介護|かいご}{支援|しえん}{専門員|せんもんいん}',
      '{弁護士|べんごし}・{司法書士|しほうしょし}・{行政書士|ぎょうせいしょし}'
    ],
    options_vi: [
      'Bác sĩ - Điều dưỡng - Dược sĩ',
      'Nhân viên điều dưỡng phúc lợi (介護福祉士) - Chuyên viên vật lý trị liệu - Chuyên viên hoạt động trị liệu',
      'Nhân viên phúc lợi sức khỏe tâm thần - Chuyên viên dinh dưỡng quản lý - Vệ sinh viên nha khoa',
      'Y tá y tế công cộng (保健師) - Nhân viên công tác xã hội (社会福祉士) - Chuyên viên hỗ trợ chăm sóc chủ nhiệm (主任介護支援専門員)',
      'Luật sư - Thư ký tư pháp - Thư ký hành chính'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。地域包括支援センターには、原則として保健師、社会福祉士、主任介護支援専門員（またはそれぞれに準ずる者）の3職種が配置され、チームで総合相談支援、権利擁護、包括的・継続的ケアマネジメント支援、介護予防ケアマネジメントなどを行う。設置主体は市町村である（法人への委託も可能）。\n1：医師・看護師・薬剤師は必置の職種ではない。\n2：介護福祉士・理学療法士・作業療法士は必置の職種ではない。\n3：精神保健福祉士・管理栄養士・歯科衛生士は必置の職種ではない。\n5：弁護士・司法書士・行政書士は必置の職種ではない（権利擁護で連携することはある）。',
    exp_vi: 'Đáp án đúng là 4. Trung tâm hỗ trợ toàn diện cộng đồng về nguyên tắc bố trí 3 chức danh: y tá y tế công cộng, nhân viên công tác xã hội, chuyên viên hỗ trợ chăm sóc chủ nhiệm (hoặc người tương đương), làm việc theo nhóm để tư vấn tổng hợp, bảo vệ quyền lợi, hỗ trợ quản lý chăm sóc toàn diện - liên tục, quản lý chăm sóc phòng ngừa... Chủ thể thành lập là 市町村 (có thể ủy thác cho pháp nhân).\n1: Bác sĩ, điều dưỡng, dược sĩ không phải chức danh bắt buộc.\n2: 介護福祉士, PT, OT không phải chức danh bắt buộc.\n3: Nhân viên phúc lợi sức khỏe tâm thần, chuyên viên dinh dưỡng, vệ sinh viên nha khoa không phải chức danh bắt buộc.\n5: Luật sư, thư ký tư pháp, thư ký hành chính không phải chức danh bắt buộc (có thể phối hợp trong bảo vệ quyền lợi).',
    vocab: [
      { w: '地域包括支援センター', r: 'ちいきほうかつしえんセンター', vi: 'Trung tâm hỗ trợ toàn diện cộng đồng' },
      { w: '保健師', r: 'ほけんし', vi: 'y tá y tế công cộng' },
      { w: '主任介護支援専門員', r: 'しゅにんかいごしえんせんもんいん', vi: 'chuyên viên hỗ trợ chăm sóc chủ nhiệm' }
    ]
  },
  {
    id: 'shakai-011',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '財源構成'],
    q: '{介護|かいご}{保険|ほけん}の{介護|かいご}{給付費|きゅうふひ}（{利用者|りようしゃ}{負担|ふたん}を{除|のぞ}く）の{財源|ざいげん}{構成|こうせい}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về cơ cấu nguồn tài chính của chi phí quyền lợi chăm sóc (介護給付費, không kể phần người dùng tự trả) của bảo hiểm chăm sóc dài hạn.',
    options: [
      '{全額|ぜんがく}を{公費|こうひ}（{税金|ぜいきん}）でまかなっている。',
      '{保険料|ほけんりょう}が75%、{公費|こうひ}が25%である。',
      '{公費|こうひ}のうち、{市町村|しちょうそん}の{負担|ふたん}{割合|わりあい}が{最|もっと}も{大|おお}きい。',
      '{公費|こうひ}と{保険料|ほけんりょう}で、それぞれ50%ずつを{負担|ふたん}している。',
      '{第|だい}2{号|ごう}{被保険者|ひほけんしゃ}の{保険料|ほけんりょう}は、{財源|ざいげん}に{含|ふく}まれない。'
    ],
    options_vi: [
      'Toàn bộ được chi trả bằng ngân sách công (thuế).',
      'Phí bảo hiểm chiếm 75%, ngân sách công chiếm 25%.',
      'Trong ngân sách công, tỷ lệ gánh vác của 市町村 là lớn nhất.',
      'Ngân sách công và phí bảo hiểm mỗi bên gánh 50%.',
      'Phí bảo hiểm của người được bảo hiểm số 2 không nằm trong nguồn tài chính.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。介護給付費は、公費50%（国・都道府県・市町村）と保険料50%（第1号被保険者と第2号被保険者）で構成されている。\n1：全額公費ではなく、半分は保険料でまかなわれている。\n2：保険料の割合は50%である。\n3：公費のうち最も大きいのは国の負担（居宅給付費25%、施設等給付費20%）であり、都道府県は12.5%（施設等給付費は17.5%）、市町村は12.5%である。\n5：第2号被保険者の保険料も財源の一部である。医療保険者が医療保険料と一体的に徴収し、社会保険診療報酬支払基金を通じて市町村に交付される。',
    exp_vi: 'Đáp án đúng là 4. Chi phí quyền lợi chăm sóc gồm 50% ngân sách công (nhà nước, tỉnh, 市町村) và 50% phí bảo hiểm (người được bảo hiểm số 1 và số 2).\n1: Không phải toàn bộ từ ngân sách công, một nửa là phí bảo hiểm.\n2: Tỷ lệ phí bảo hiểm là 50%.\n3: Phần lớn nhất trong ngân sách công là của nhà nước (25% với quyền lợi tại nhà, 20% với quyền lợi tại cơ sở); tỉnh 12,5% (cơ sở 17,5%), 市町村 12,5%.\n5: Phí bảo hiểm của người số 2 cũng là một phần nguồn tài chính; bên bảo hiểm y tế thu cùng với phí bảo hiểm y tế và chuyển cho 市町村 qua Quỹ thanh toán phí điều trị bảo hiểm xã hội (社会保険診療報酬支払基金).',
    vocab: [
      { w: '公費', r: 'こうひ', vi: 'ngân sách công' },
      { w: '財源', r: 'ざいげん', vi: 'nguồn tài chính' },
      { w: '介護給付費', r: 'かいごきゅうふひ', vi: 'chi phí quyền lợi chăm sóc' }
    ]
  },
  {
    id: 'shakai-012',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '利用者負担'],
    q: '{介護|かいご}{保険|ほけん}サービスの{利用者|りようしゃ}{負担|ふたん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về phần chi phí người dùng tự trả (利用者負担) khi sử dụng dịch vụ bảo hiểm chăm sóc.',
    options: [
      '{利用者|りようしゃ}{負担|ふたん}は{原則|げんそく}1{割|わり}で、{一定|いってい}{以上|いじょう}の{所得|しょとく}がある{第|だい}1{号|ごう}{被保険者|ひほけんしゃ}は2{割|わり}または3{割|わり}となる。',
      '{利用者|りようしゃ}{負担|ふたん}は、{所得|しょとく}にかかわらず{全員|ぜんいん}3{割|わり}である。',
      '{第|だい}2{号|ごう}{被保険者|ひほけんしゃ}には、{利用者|りようしゃ}{負担|ふたん}がない。',
      '{施設|しせつ}サービスの{食費|しょくひ}と{居住費|きょじゅうひ}は、{全額|ぜんがく}が{保険|ほけん}から{給付|きゅうふ}される。',
      '1か{月|げつ}の{利用者|りようしゃ}{負担|ふたん}が{高額|こうがく}になっても、{払|はら}い{戻|もど}される{制度|せいど}はない。'
    ],
    options_vi: [
      'Phần tự trả về nguyên tắc là 10%; người được bảo hiểm số 1 có thu nhập từ mức nhất định trở lên trả 20% hoặc 30%.',
      'Phần tự trả là 30% cho tất cả mọi người, không phân biệt thu nhập.',
      'Người được bảo hiểm số 2 không phải tự trả.',
      'Tiền ăn và tiền ở của dịch vụ tại cơ sở được bảo hiểm chi trả toàn bộ.',
      'Dù phần tự trả trong 1 tháng trở nên cao thì cũng không có chế độ hoàn trả.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。利用者負担は原則1割であり、一定以上の所得がある第1号被保険者は2割、特に所得の高い人は3割となる。\n2：全員一律3割ではない。\n3：第2号被保険者にも利用者負担があり、所得にかかわらず1割である。\n4：施設サービスの食費・居住費（滞在費）は、原則として保険給付の対象外で自己負担である。低所得者には特定入所者介護サービス費（補足給付）による軽減がある。\n5：高額介護サービス費の制度により、所得に応じた負担上限額を超えた分が払い戻される。',
    exp_vi: 'Đáp án đúng là 1. Phần tự trả về nguyên tắc là 10%; người số 1 có thu nhập nhất định trở lên là 20%, người thu nhập đặc biệt cao là 30%.\n2: Không phải tất cả đều 30%.\n3: Người số 2 cũng phải tự trả, mức 10% bất kể thu nhập.\n4: Tiền ăn và tiền ở (lưu trú) tại cơ sở về nguyên tắc không thuộc quyền lợi bảo hiểm, người dùng tự trả. Người thu nhập thấp được giảm nhờ "chi phí dịch vụ chăm sóc cho người nhập cơ sở đặc định" (補足給付).\n5: Có chế độ "chi phí dịch vụ chăm sóc cao" (高額介護サービス費), hoàn trả phần vượt quá mức trần theo thu nhập.',
    vocab: [
      { w: '利用者負担', r: 'りようしゃふたん', vi: 'phần chi phí người dùng tự trả' },
      { w: '高額介護サービス費', r: 'こうがくかいごサービスひ', vi: 'chế độ hoàn trả chi phí chăm sóc cao' },
      { w: '居住費', r: 'きょじゅうひ', vi: 'tiền ở' }
    ]
  },
  {
    id: 'shakai-013',
    subject: 'shakai',
    level: 1,
    tags: ['介護保険制度', '介護保険施設'],
    q: '{介護|かいご}{保険法|ほけんほう}に{基|もと}づく{介護|かいご}{保険|ほけん}{施設|しせつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cơ sở ĐÚNG là "cơ sở bảo hiểm chăm sóc" (介護保険施設) theo Luật Bảo hiểm chăm sóc dài hạn.',
    options: [
      '{有料|ゆうりょう}{老人|ろうじん}ホーム',
      '{養護|ようご}{老人|ろうじん}ホーム',
      '{介護|かいご}{医療院|いりょういん}',
      'サービス{付|つ}き{高齢者|こうれいしゃ}{向|む}け{住宅|じゅうたく}',
      '{認知症|にんちしょう}{対応型|たいおうがた}{共同|きょうどう}{生活|せいかつ}{介護|かいご}（グループホーム）'
    ],
    options_vi: [
      'Nhà dưỡng lão có thu phí (有料老人ホーム)',
      'Nhà dưỡng lão bảo hộ (養護老人ホーム)',
      'Viện y tế chăm sóc (介護医療院)',
      'Nhà ở cho người cao tuổi có kèm dịch vụ (サービス付き高齢者向け住宅)',
      'Chăm sóc sinh hoạt tập thể dành cho người sa sút trí tuệ (nhà nhóm - グループホーム)'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。介護保険施設は、介護老人福祉施設（特別養護老人ホーム）、介護老人保健施設、介護医療院の3種類である（介護療養型医療施設は2024年3月末で廃止された）。なお、介護老人福祉施設への新規入所は、原則として要介護3以上の人が対象である。\n1：有料老人ホームは老人福祉法に規定される施設であり、介護保険では特定施設入居者生活介護（居宅サービス）の指定を受けることがあるが、介護保険施設ではない。\n2：養護老人ホームは老人福祉法に基づく措置による施設であり、介護保険施設ではない。\n4：サービス付き高齢者向け住宅は高齢者住まい法に基づく住宅であり、介護保険施設ではない。\n5：認知症対応型共同生活介護は地域密着型サービスであり、介護保険施設ではない。',
    exp_vi: 'Đáp án đúng là 3. Cơ sở bảo hiểm chăm sóc gồm 3 loại: cơ sở phúc lợi chăm sóc người cao tuổi (nhà dưỡng lão đặc biệt - 特別養護老人ホーム), cơ sở bảo vệ sức khỏe chăm sóc người cao tuổi (介護老人保健施設), viện y tế chăm sóc (介護医療院). (Cơ sở y tế loại điều dưỡng chăm sóc đã bị bãi bỏ vào cuối tháng 3/2024.) Ngoài ra, việc nhập mới vào nhà dưỡng lão đặc biệt về nguyên tắc dành cho người cần chăm sóc cấp 3 trở lên.\n1: Nhà dưỡng lão có thu phí là cơ sở theo Luật Phúc lợi người cao tuổi; có thể được chỉ định là "chăm sóc sinh hoạt cho người vào cơ sở đặc định" (dịch vụ tại nhà) nhưng không phải cơ sở bảo hiểm chăm sóc.\n2: Nhà dưỡng lão bảo hộ là cơ sở theo biện pháp hành chính (措置) của Luật Phúc lợi người cao tuổi.\n4: Nhà ở có kèm dịch vụ là nhà ở theo Luật về nhà ở cho người cao tuổi.\n5: Nhà nhóm cho người sa sút trí tuệ là dịch vụ gắn kết cộng đồng (地域密着型サービス).',
    vocab: [
      { w: '介護保険施設', r: 'かいごほけんしせつ', vi: 'cơ sở bảo hiểm chăm sóc' },
      { w: '介護医療院', r: 'かいごいりょういん', vi: 'viện y tế chăm sóc' },
      { w: '地域密着型サービス', r: 'ちいきみっちゃくがたサービス', vi: 'dịch vụ gắn kết cộng đồng' }
    ]
  },
  {
    id: 'shakai-014',
    subject: 'shakai',
    level: 2,
    tags: ['介護支援専門員', 'ケアプラン'],
    q: '{介護|かいご}{保険|ほけん}{制度|せいど}における{介護|かいご}{支援|しえん}{専門員|せんもんいん}（ケアマネジャー）の{資格|しかく}や{業務|ぎょうむ}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về tư cách (đăng ký, thẻ chứng nhận) và nghiệp vụ của chuyên viên hỗ trợ chăm sóc (介護支援専門員 - care manager) trong chế độ bảo hiểm chăm sóc dài hạn.',
    options: [
      '{介護|かいご}{支援|しえん}{専門員|せんもんいん}の{登録|とうろく}は、{市町村長|しちょうそんちょう}が{行|おこな}う。',
      '{居宅|きょたく}サービス{計画|けいかく}は、{利用者|りようしゃ}{本人|ほんにん}が{作成|さくせい}することはできない。',
      '{介護|かいご}{保険|ほけん}{施設|しせつ}には、{介護|かいご}{支援|しえん}{専門員|せんもんいん}を{配置|はいち}する{必要|ひつよう}はない。',
      '{居宅|きょたく}サービス{計画|けいかく}は、{利用者|りようしゃ}の{同意|どうい}を{得|え}なくても{確定|かくてい}できる。',
      '{介護|かいご}{支援|しえん}{専門員|せんもんいん}になるには、{都道府県|とどうふけん}{知事|ちじ}が{行|おこな}う{試験|しけん}に{合格|ごうかく}し、{実務|じつむ}{研修|けんしゅう}を{修了|しゅうりょう}する{必要|ひつよう}がある。'
    ],
    options_vi: [
      'Việc đăng ký chuyên viên hỗ trợ chăm sóc do thị trưởng/trưởng 市町村 thực hiện.',
      'Người dùng không thể tự lập kế hoạch dịch vụ tại nhà (居宅サービス計画).',
      'Cơ sở bảo hiểm chăm sóc không cần bố trí chuyên viên hỗ trợ chăm sóc.',
      'Kế hoạch dịch vụ tại nhà có thể được xác định mà không cần sự đồng ý của người dùng.',
      'Để trở thành chuyên viên hỗ trợ chăm sóc, cần đỗ kỳ thi do thống đốc tỉnh (都道府県知事) tổ chức và hoàn thành khóa đào tạo thực hành (実務研修).'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。介護支援専門員になるには、一定の実務経験を満たしたうえで都道府県知事が行う介護支援専門員実務研修受講試験に合格し、介護支援専門員実務研修を修了して、都道府県知事の登録を受ける必要がある。\n1：介護支援専門員の登録は都道府県知事が行う。\n2：居宅サービス計画は、利用者本人が作成すること（いわゆるセルフケアプラン）も認められている。\n3：介護保険施設には介護支援専門員の配置が義務づけられており、施設サービス計画を作成する。\n4：計画の原案は利用者・家族に説明し、文書により利用者の同意を得たうえで交付しなければならない。',
    exp_vi: 'Đáp án đúng là 5. Để trở thành chuyên viên hỗ trợ chăm sóc, cần có đủ kinh nghiệm thực tế nhất định, đỗ kỳ thi sát hạch dự khóa đào tạo thực hành do thống đốc tỉnh tổ chức (介護支援専門員実務研修受講試験), hoàn thành khóa đào tạo thực hành (実務研修) và được thống đốc tỉnh đăng ký.\n1: Việc đăng ký do thống đốc tỉnh (都道府県知事) thực hiện.\n2: Người dùng được phép tự lập kế hoạch (gọi là "self care plan").\n3: Cơ sở bảo hiểm chăm sóc bắt buộc phải bố trí chuyên viên hỗ trợ chăm sóc để lập kế hoạch dịch vụ tại cơ sở.\n4: Bản dự thảo kế hoạch phải được giải thích cho người dùng và gia đình, có sự đồng ý bằng văn bản của người dùng rồi mới giao.',
    vocab: [
      { w: '介護支援専門員', r: 'かいごしえんせんもんいん', vi: 'chuyên viên hỗ trợ chăm sóc (care manager)' },
      { w: '居宅サービス計画', r: 'きょたくサービスけいかく', vi: 'kế hoạch dịch vụ tại nhà (care plan)' },
      { w: '有効期間', r: 'ゆうこうきかん', vi: 'thời hạn hiệu lực' }
    ]
  },
  {
    id: 'shakai-015',
    subject: 'shakai',
    level: 2,
    tags: ['介護保険制度', '住宅改修', '福祉用具'],
    q: '{介護|かいご}{保険|ほけん}の{住宅|じゅうたく}{改修|かいしゅう}と{福祉|ふくし}{用具|ようぐ}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả ĐÚNG về sửa chữa nhà ở (住宅改修) và dụng cụ phúc lợi (福祉用具) của bảo hiểm chăm sóc.',
    options: [
      '{階段|かいだん}{昇降機|しょうこうき}の{設置|せっち}は、{住宅|じゅうたく}{改修費|かいしゅうひ}の{支給|しきゅう}{対象|たいしょう}である。',
      '{手|て}すりの{取付|とりつ}けは、{住宅|じゅうたく}{改修費|かいしゅうひ}の{支給|しきゅう}{対象|たいしょう}である。',
      '{腰掛|こしかけ}{便座|べんざ}は、{福祉|ふくし}{用具|ようぐ}{貸与|たいよ}の{対象|たいしょう}である。',
      '{特殊|とくしゅ}{寝台|しんだい}は、{特定|とくてい}{福祉|ふくし}{用具|ようぐ}{販売|はんばい}の{対象|たいしょう}である。',
      '{住宅|じゅうたく}{改修費|かいしゅうひ}の{支給|しきゅう}{限度|げんど}{基準|きじゅん}{額|がく}は、{要介護度|ようかいごど}ごとに{異|こと}なる。'
    ],
    options_vi: [
      'Lắp đặt máy nâng cầu thang (階段昇降機) thuộc đối tượng chi trả phí sửa chữa nhà ở.',
      'Lắp tay vịn (手すり) thuộc đối tượng chi trả phí sửa chữa nhà ở.',
      'Bệ ngồi vệ sinh (腰掛便座) thuộc đối tượng cho thuê dụng cụ phúc lợi.',
      'Giường đặc biệt (特殊寝台) thuộc đối tượng bán dụng cụ phúc lợi đặc định.',
      'Mức trần chi trả phí sửa chữa nhà ở khác nhau theo mức độ cần chăm sóc.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。住宅改修費の支給対象は、手すりの取付け、段差の解消、滑りの防止や移動の円滑化のための床材の変更、引き戸等への扉の取替え、洋式便器等への便器の取替え、およびこれらに付帯して必要な工事である。\n1：階段昇降機やリフトなど、動力によって動く機器の設置は対象外である。\n3：腰掛便座は、肌に直接触れるなど貸与になじまないため「特定福祉用具販売」（購入費の支給）の対象である。\n4：特殊寝台は「福祉用具貸与」の対象である。\n5：支給限度基準額は、要介護度にかかわらず一律20万円（自己負担分を含む）である。',
    exp_vi: 'Đáp án đúng là 2. Đối tượng chi trả phí sửa chữa nhà ở gồm: lắp tay vịn, xóa bỏ chênh lệch bậc, thay vật liệu sàn để chống trơn trượt/di chuyển thuận lợi, thay cửa thành cửa trượt..., thay bồn cầu sang kiểu bệt..., và các công trình phụ kèm theo cần thiết.\n1: Lắp các thiết bị chạy bằng động cơ như máy nâng cầu thang, máy nâng (lift) không thuộc đối tượng.\n3: Bệ ngồi vệ sinh tiếp xúc trực tiếp với da, không phù hợp để cho thuê, nên thuộc "bán dụng cụ phúc lợi đặc định" (chi trả phí mua).\n4: Giường đặc biệt thuộc "cho thuê dụng cụ phúc lợi".\n5: Mức trần là 200.000 yên thống nhất (bao gồm phần tự trả), không phụ thuộc mức độ cần chăm sóc.',
    vocab: [
      { w: '住宅改修', r: 'じゅうたくかいしゅう', vi: 'sửa chữa nhà ở' },
      { w: '福祉用具貸与', r: 'ふくしようぐたいよ', vi: 'cho thuê dụng cụ phúc lợi' },
      { w: '特定福祉用具販売', r: 'とくていふくしようぐはんばい', vi: 'bán dụng cụ phúc lợi đặc định' }
    ]
  }
]);
