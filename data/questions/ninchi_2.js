KQ.addQuestions([
  {
    id: 'ninchi-016',
    subject: 'ninchi',
    level: 1,
    tags: ['認知症の評価', 'HDS-R', 'MMSE'],
    q: '{改訂|かいてい}{長谷川式|はせがわしき}{簡易|かんい}{知能|ちのう}{評価|ひょうか}スケール（HDS-R）に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về Thang đánh giá trí năng giản lược Hasegawa sửa đổi (HDS-R).',
    options: [
      '{満点|まんてん}は100{点|てん}である。',
      '30{点|てん}{満点|まんてん}で、20{点|てん}{以下|いか}の{場合|ばあい}に{認知症|にんちしょう}の{疑|うたが}いがあるとされる。',
      '{図形|ずけい}を{模写|もしゃ}する{課題|かだい}が{含|ふく}まれている。',
      '{点数|てんすう}だけで{認知症|にんちしょう}の{確定|かくてい}{診断|しんだん}ができる。',
      '{本人|ほんにん}に{質問|しつもん}せず、{日常|にちじょう}{生活|せいかつ}の{様子|ようす}を{観察|かんさつ}して{評価|ひょうか}する。'
    ],
    options_vi: [
      'Điểm tối đa là 100 điểm.',
      'Tối đa 30 điểm, nếu từ 20 điểm trở xuống thì được cho là nghi ngờ sa sút trí tuệ.',
      'Có bài tập sao chép (vẽ lại) hình.',
      'Chỉ dựa vào điểm số là có thể chẩn đoán xác định sa sút trí tuệ.',
      'Không hỏi người bệnh mà đánh giá bằng cách quan sát sinh hoạt hằng ngày.'
    ],
    answer: 1,
    exp: '正解は2。HDS-Rは30点満点で、20点以下の場合に認知症の疑いがあるとされる。年齢、日時や場所の見当識、言葉の記銘と遅延再生、計算、数字の逆唱、物品の記銘、野菜の名前を挙げる言語の流暢性などの9項目からなる。\n1：満点は30点である。\n3：図形の模写の課題はHDS-Rには含まれない。図形の模写があるのはMMSE（ミニメンタルステート検査、30点満点で23点以下が認知症の疑い）である。\n4：HDS-Rはスクリーニング検査であり、点数だけで確定診断はできない。診断は医師が画像検査などを含めて総合的に行う。\n5：HDS-Rは本人に質問して答えてもらう質問式の検査である。日常生活の様子を観察して評価する観察式の尺度にはFASTなどがある。',
    exp_vi: 'Đáp án đúng là 2. HDS-R tối đa 30 điểm, nếu từ 20 điểm trở xuống thì nghi ngờ sa sút trí tuệ. Gồm 9 mục như tuổi, định hướng ngày giờ và nơi chốn, ghi nhớ và nhắc lại có trì hoãn các từ, tính toán, đọc ngược dãy số, ghi nhớ đồ vật, tính lưu loát ngôn ngữ (kể tên rau củ)...\n1: Điểm tối đa là 30 điểm.\n3: HDS-R không có bài sao chép hình. Bài sao chép hình có trong MMSE (Mini-Mental State Examination, tối đa 30 điểm, từ 23 điểm trở xuống là nghi ngờ sa sút trí tuệ).\n4: HDS-R là xét nghiệm sàng lọc, không thể chẩn đoán xác định chỉ bằng điểm số. Bác sĩ chẩn đoán tổng hợp, bao gồm cả chẩn đoán hình ảnh.\n5: HDS-R là xét nghiệm dạng hỏi - đáp, hỏi trực tiếp người bệnh. Thang đo dạng quan sát sinh hoạt hằng ngày có FAST...',
    vocab: [
      { w: '改訂長谷川式簡易知能評価スケール', r: 'かいていはせがわしきかんいちのうひょうかスケール', vi: 'Thang đánh giá trí năng giản lược Hasegawa sửa đổi (HDS-R)' },
      { w: '確定診断', r: 'かくていしんだん', vi: 'chẩn đoán xác định' },
      { w: '模写', r: 'もしゃ', vi: 'sao chép, vẽ lại' }
    ]
  },
  {
    id: 'ninchi-017',
    subject: 'ninchi',
    level: 3,
    tags: ['認知症の治療薬'],
    q: '{認知症|にんちしょう}の{治療|ちりょう}{薬|やく}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về thuốc điều trị sa sút trí tuệ.',
    options: [
      'ドネペジル{塩酸塩|えんさんえん}は、{認知症|にんちしょう}を{完治|かんち}させる{薬|くすり}である。',
      'メマンチン{塩酸塩|えんさんえん}は、コリンエステラーゼ{阻害|そがい}{薬|やく}である。',
      '{抗|こう}アミロイドβ{抗体|こうたい}{薬|やく}は、{重度|じゅうど}のアルツハイマー{型|がた}{認知症|にんちしょう}の{人|ひと}が{対象|たいしょう}である。',
      'リバスチグミンには、{皮膚|ひふ}に{貼|は}って{使用|しよう}する{貼付|ちょうふ}{剤|ざい}がある。',
      '{認知症|にんちしょう}の{治療|ちりょう}{薬|やく}には、{副作用|ふくさよう}がない。'
    ],
    options_vi: [
      'Donepezil hydrochloride là thuốc chữa khỏi hoàn toàn sa sút trí tuệ.',
      'Memantine hydrochloride là thuốc ức chế cholinesterase.',
      'Thuốc kháng thể kháng amyloid β dành cho người bị sa sút trí tuệ kiểu Alzheimer mức độ nặng.',
      'Rivastigmine có dạng miếng dán (貼付剤) dùng dán lên da.',
      'Thuốc điều trị sa sút trí tuệ không có tác dụng phụ.'
    ],
    answer: 3,
    exp: '正解は4。リバスチグミンはコリンエステラーゼ阻害薬で、皮膚に貼る貼付剤（パッチ）がある。1日1回貼り替えて使用し、貼った部位の皮膚のかぶれなどに注意が必要である。\n1：ドネペジル塩酸塩はコリンエステラーゼ阻害薬で、症状の進行を遅らせる効果が期待される薬であり、認知症を完治させるものではない。\n2：メマンチン塩酸塩はNMDA受容体拮抗薬であり、中等度から高度のアルツハイマー型認知症に用いられる。\n3：抗アミロイドβ抗体薬（レカネマブ、ドナネマブ）は、アルツハイマー病による軽度認知障害（MCI）と軽度の認知症の人が対象である。\n5：吐き気や食欲不振などの消化器症状、興奮、めまいなどの副作用があるため、服薬後の様子の観察が重要である。',
    exp_vi: 'Đáp án đúng là 4. Rivastigmine là thuốc ức chế cholinesterase, có dạng miếng dán lên da. Thay miếng dán mỗi ngày 1 lần, cần chú ý viêm da, mẩn ngứa ở vùng dán.\n1: Donepezil hydrochloride là thuốc ức chế cholinesterase, được kỳ vọng làm chậm tiến triển triệu chứng, không chữa khỏi hoàn toàn sa sút trí tuệ.\n2: Memantine hydrochloride là thuốc đối kháng thụ thể NMDA, dùng cho sa sút trí tuệ kiểu Alzheimer mức độ trung bình đến nặng.\n3: Thuốc kháng thể kháng amyloid β (lecanemab, donanemab) dành cho người bị suy giảm nhận thức nhẹ (MCI) do bệnh Alzheimer và sa sút trí tuệ mức độ nhẹ.\n5: Có tác dụng phụ như triệu chứng tiêu hóa (buồn nôn, chán ăn), kích động, chóng mặt..., nên việc quan sát sau khi uống thuốc là quan trọng.',
    vocab: [
      { w: 'コリンエステラーゼ阻害薬', r: 'コリンエステラーゼそがいやく', vi: 'thuốc ức chế cholinesterase' },
      { w: '貼付剤', r: 'ちょうふざい', vi: 'thuốc dạng miếng dán' },
      { w: '副作用', r: 'ふくさよう', vi: 'tác dụng phụ' }
    ]
  },
  {
    id: 'ninchi-018',
    subject: 'ninchi',
    level: 2,
    tags: ['パーソン・センタード・ケア', 'BPSD', '事例'],
    q: 'Fさん（85{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{介護|かいご}{老人|ろうじん}{福祉|ふくし}{施設|しせつ}に{入所|にゅうしょ}している。{夕方|ゆうがた}になると「{子|こ}どもが{帰|かえ}ってくるから、{家|いえ}に{帰|かえ}らないと」と{言|い}って、{落|お}ち{着|つ}かない{様子|ようす}で{出口|でぐち}を{探|さが}し{始|はじ}める。パーソン・センタード・ケアの{考|かんが}え{方|かた}に{基|もと}づく{介護|かいご}{福祉|ふくし}{職|しょく}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà F (85 tuổi, nữ, sa sút trí tuệ kiểu Alzheimer) đang sống tại cơ sở phúc lợi chăm sóc người cao tuổi (介護老人福祉施設). Cứ đến chiều tối, bà nói "Con sắp về rồi, tôi phải về nhà thôi" và bắt đầu đi tìm lối ra với vẻ bồn chồn. Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc dựa trên quan điểm chăm sóc lấy con người làm trung tâm (パーソン・センタード・ケア).',
    options: [
      'Fさんの{気持|きも}ちを{受|う}け{止|と}め、{家|いえ}や{子|こ}どものことについて{話|はなし}を{聴|き}く。',
      '「ここがFさんの{家|いえ}です」と{繰|く}り{返|かえ}し{説明|せつめい}して{納得|なっとく}してもらう。',
      '{出口|でぐち}に{近|ちか}づかないよう、{居室|きょしつ}で{過|す}ごしてもらう。',
      '「お{子|こ}さんはもう{大人|おとな}ですよ」と{事実|じじつ}を{伝|つた}える。',
      '{落|お}ち{着|つ}くまで{声|こえ}をかけずに、{離|はな}れた{場所|ばしょ}から{様子|ようす}を{見|み}る。'
    ],
    options_vi: [
      'Đón nhận cảm xúc của bà F, lắng nghe bà kể về ngôi nhà và các con.',
      'Giải thích nhiều lần "Đây là nhà của bà F" để bà chấp nhận.',
      'Cho bà ở trong phòng để bà không đến gần lối ra.',
      'Nói cho bà biết sự thật "Con của bà đã là người lớn rồi".',
      'Không lên tiếng cho đến khi bà bình tĩnh lại, quan sát từ chỗ xa.'
    ],
    answer: 0,
    exp: '正解は1。パーソン・センタード・ケアは、トム・キットウッド（Kitwood, T.）が提唱した考え方で、認知症の人を一人の「人」として尊重し、その人の視点や立場に立って理解し、ケアを行う。「帰りたい」という言動の背景にある不安や母親としての役割への思いを受け止め、話を聴くことが適切である。\n2：繰り返し説明して納得させようとすることは、Fさんの思いを否定することになり、不安や混乱を強めるおそれがある。\n3：居室にとどめて行動を制限することは、Fさんの思いに寄り添っておらず、不安を強める。\n4：事実を突きつけることは、Fさんの世界を否定することになり、混乱や悲しみを招くおそれがある。\n5：声をかけずに離れて見ているだけでは、Fさんの不安に寄り添えない。',
    exp_vi: 'Đáp án đúng là 1. Chăm sóc lấy con người làm trung tâm là quan điểm do Tom Kitwood đề xướng, tôn trọng người sa sút trí tuệ như một "con người", hiểu và chăm sóc họ từ góc nhìn, lập trường của chính họ. Nên đón nhận nỗi lo lắng và tình cảm với vai trò người mẹ đằng sau lời nói "muốn về nhà", và lắng nghe bà.\n2: Giải thích lặp đi lặp lại để bắt bà chấp nhận là phủ nhận tâm tư của bà F, có thể làm tăng lo âu và bối rối.\n3: Giữ bà trong phòng để hạn chế hành động là không đồng cảm với tâm tư của bà F, làm tăng lo âu.\n4: Đưa ra sự thật là phủ nhận thế giới của bà F, có thể gây bối rối và buồn bã.\n5: Chỉ đứng xa quan sát mà không lên tiếng thì không thể đồng hành cùng nỗi lo của bà F.',
    vocab: [
      { w: '帰宅願望', r: 'きたくがんぼう', vi: 'mong muốn về nhà' },
      { w: '尊重', r: 'そんちょう', vi: 'tôn trọng' },
      { w: '受け止める', r: 'うけとめる', vi: 'đón nhận' }
    ]
  },
  {
    id: 'ninchi-019',
    subject: 'ninchi',
    level: 2,
    tags: ['認知症ケア', 'バリデーション', 'ユマニチュード'],
    q: '{認知症|にんちしょう}ケアの{方法|ほうほう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về các phương pháp chăm sóc người sa sút trí tuệ.',
    options: [
      'バリデーションは、トム・キットウッド（Kitwood, T.）が{提唱|ていしょう}した。',
      'バリデーションでは、{認知症|にんちしょう}の{人|ひと}の{言動|げんどう}を{否定|ひてい}し、{現実|げんじつ}に{引|ひ}き{戻|もど}すことを{重視|じゅうし}する。',
      '{回想法|かいそうほう}は、{新|あたら}しい{情報|じょうほう}を{記憶|きおく}する{訓練|くんれん}である。',
      'リアリティ・オリエンテーションは、{過去|かこ}の{思|おも}い{出|で}を{語|かた}り{合|あ}うことで{心|こころ}の{安定|あんてい}を{図|はか}る{方法|ほうほう}である。',
      'ユマニチュードは、「{見|み}る」「{話|はな}す」「{触|ふ}れる」「{立|た}つ」を{柱|はしら}とするケアの{技法|ぎほう}である。'
    ],
    options_vi: [
      'Validation (バリデーション) do Tom Kitwood đề xướng.',
      'Trong validation, coi trọng việc phủ nhận lời nói và hành động của người sa sút trí tuệ để kéo họ về thực tại.',
      'Liệu pháp hồi tưởng (回想法) là bài tập ghi nhớ thông tin mới.',
      'Định hướng thực tại (リアリティ・オリエンテーション) là phương pháp ổn định tâm lý bằng cách cùng kể lại kỷ niệm quá khứ.',
      'Humanitude (ユマニチュード) là kỹ thuật chăm sóc lấy "nhìn", "nói", "chạm" và "đứng" làm trụ cột.'
    ],
    answer: 4,
    exp: '正解は5。ユマニチュードは、フランスのイヴ・ジネスト（Gineste, Y.）とロゼット・マレスコッティ（Marescotti, R.）が考案したケアの技法で、「見る」「話す」「触れる」「立つ」の4つを柱としている。\n1：バリデーションを提唱したのはナオミ・フェイル（Feil, N.）である。トム・キットウッドはパーソン・センタード・ケアを提唱した。\n2：バリデーションは、認知症の人の言動を否定せず、その背景にある感情を受け止め、共感することを重視する。\n3：回想法は、バトラー（Butler, R.）が提唱した方法で、過去の思い出を語り合うことで、精神的な安定や自尊心の回復などを図る。\n4：リアリティ・オリエンテーションは、日時や場所、人物などの現実の情報を繰り返し伝えることで、見当識を高める方法である。',
    exp_vi: 'Đáp án đúng là 5. Humanitude là kỹ thuật chăm sóc do Yves Gineste và Rosette Marescotti (Pháp) xây dựng, lấy 4 trụ cột là "nhìn", "nói", "chạm" và "đứng".\n1: Người đề xướng validation là Naomi Feil. Tom Kitwood đề xướng chăm sóc lấy con người làm trung tâm.\n2: Validation coi trọng việc không phủ nhận lời nói, hành động của người sa sút trí tuệ, đón nhận và đồng cảm với cảm xúc đằng sau chúng.\n3: Liệu pháp hồi tưởng do Butler đề xướng, nhằm ổn định tinh thần, phục hồi lòng tự trọng... bằng cách cùng kể lại kỷ niệm quá khứ.\n4: Định hướng thực tại là phương pháp nâng cao khả năng định hướng bằng cách nhắc đi nhắc lại thông tin thực tế như ngày giờ, nơi chốn, con người.',
    vocab: [
      { w: '回想法', r: 'かいそうほう', vi: 'liệu pháp hồi tưởng' },
      { w: '見当識', r: 'けんとうしき', vi: 'khả năng định hướng' },
      { w: '共感', r: 'きょうかん', vi: 'đồng cảm' }
    ]
  },
  {
    id: 'ninchi-020',
    subject: 'ninchi',
    level: 1,
    tags: ['環境づくり', '認知症ケア'],
    q: '{認知症|にんちしょう}の{人|ひと}が{安心|あんしん}して{暮|く}らせる{環境|かんきょう}づくりとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách THÍCH HỢP NHẤT để tạo môi trường giúp người sa sút trí tuệ sống an tâm.',
    options: [
      '{刺激|しげき}を{与|あた}えるために、{居室|きょしつ}の{家具|かぐ}の{配置|はいち}を{頻繁|ひんぱん}に{変|か}える。',
      'トイレの{場所|ばしょ}は、{小|ちい}さな{文字|もじ}だけで{表示|ひょうじ}する。',
      '{自宅|じたく}で{使|つか}い{慣|な}れた{家具|かぐ}や{日用品|にちようひん}を{居室|きょしつ}に{置|お}く。',
      '{居室|きょしつ}の{照明|しょうめい}は{薄暗|うすぐら}くし、{家具|かぐ}の{影|かげ}ができるようにする。',
      'できるだけ{多|おお}くの{人|ひと}が{集|あつ}まる、にぎやかな{場所|ばしょ}で{過|す}ごしてもらう。'
    ],
    options_vi: [
      'Thường xuyên thay đổi cách bố trí đồ đạc trong phòng để tạo kích thích.',
      'Chỉ biểu thị vị trí nhà vệ sinh bằng chữ nhỏ.',
      'Đặt trong phòng những đồ đạc, đồ dùng hằng ngày quen thuộc mà người đó đã dùng ở nhà.',
      'Để đèn trong phòng mờ tối, tạo bóng của đồ đạc.',
      'Cho người đó ở nơi náo nhiệt, càng nhiều người tụ tập càng tốt.'
    ],
    answer: 2,
    exp: '正解は3。使い慣れた家具や日用品などなじみの物を置くことで、環境の変化による混乱や不安（リロケーションダメージ）を和らげ、安心して過ごせるようになる。\n1：家具の配置を頻繁に変えると、場所がわからなくなり混乱を招く。\n2：トイレの場所は、大きな文字や絵（ピクトグラム）などで、わかりやすく表示する。\n4：薄暗い照明や影は、見間違い（錯視）や幻視、転倒の原因になる。適度な明るさを保つ。\n5：大勢の人や騒がしい環境は刺激が強すぎて混乱を招きやすい。少人数で落ち着いた環境が望ましい。',
    exp_vi: 'Đáp án đúng là 3. Đặt những đồ vật quen thuộc như đồ đạc, đồ dùng hằng ngày đã dùng quen giúp giảm bối rối và lo âu do thay đổi môi trường (relocation damage), giúp người đó sống an tâm.\n1: Thường xuyên thay đổi bố trí đồ đạc khiến người đó không biết vị trí và gây bối rối.\n2: Vị trí nhà vệ sinh nên được biểu thị dễ hiểu bằng chữ to, hình vẽ (pictogram)...\n4: Đèn mờ và bóng tối là nguyên nhân gây nhìn nhầm (ảo ảnh thị giác), ảo thị và té ngã. Nên giữ độ sáng vừa phải.\n5: Nơi đông người, ồn ào có kích thích quá mạnh, dễ gây bối rối. Môi trường yên tĩnh, ít người là đáng mong muốn.',
    vocab: [
      { w: 'なじみの物', r: 'なじみのもの', vi: 'đồ vật quen thuộc' },
      { w: '錯視', r: 'さくし', vi: 'ảo ảnh thị giác, nhìn nhầm' },
      { w: '居室', r: 'きょしつ', vi: 'phòng ở (của người sử dụng dịch vụ)' }
    ]
  },
  {
    id: 'ninchi-021',
    subject: 'ninchi',
    level: 2,
    tags: ['家族支援', '認知症カフェ'],
    q: '{認知症|にんちしょう}の{人|ひと}の{家族|かぞく}への{支援|しえん}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về hỗ trợ gia đình của người sa sút trí tuệ.',
    options: [
      '{認知症|にんちしょう}カフェは、{認知症|にんちしょう}の{人|ひと}や{家族|かぞく}、{地域|ちいき}{住民|じゅうみん}、{専門|せんもん}{職|しょく}などが{集|つど}い、{交流|こうりゅう}する{場|ば}である。',
      '{認知症|にんちしょう}カフェを{利用|りよう}できるのは、{要介護|ようかいご}{認定|にんてい}を{受|う}けた{人|ひと}に{限|かぎ}られる。',
      '{家族|かぞく}の{介護|かいご}{負担|ふたん}を{軽減|けいげん}するために、ショートステイなどのレスパイトケアを{利用|りよう}することは{望|のぞ}ましくない。',
      '{家族|かぞく}が{認知症|にんちしょう}の{人|ひと}に{怒|いか}りの{感情|かんじょう}を{持|も}つことは、{介護者|かいごしゃ}として{不適切|ふてきせつ}であると{指導|しどう}する。',
      '「{認知症|にんちしょう}の{人|ひと}と{家族|かぞく}の{会|かい}」は、{国|くに}が{設置|せっち}した{行政|ぎょうせい}{機関|きかん}である。'
    ],
    options_vi: [
      'Cà phê sa sút trí tuệ (認知症カフェ) là nơi người sa sút trí tuệ, gia đình, cư dân địa phương, chuyên gia... tụ họp và giao lưu.',
      'Chỉ người đã được công nhận cần chăm sóc (要介護認定) mới được sử dụng cà phê sa sút trí tuệ.',
      'Sử dụng chăm sóc thay thế tạm thời (レスパイトケア) như lưu trú ngắn ngày để giảm gánh nặng chăm sóc cho gia đình là không đáng mong muốn.',
      'Hướng dẫn gia đình rằng việc có cảm xúc tức giận với người sa sút trí tuệ là không phù hợp với tư cách người chăm sóc.',
      '"Hội người sa sút trí tuệ và gia đình" (認知症の人と家族の会) là cơ quan hành chính do nhà nước thành lập.'
    ],
    answer: 0,
    exp: '正解は1。認知症カフェは、認知症の人やその家族、地域住民、専門職など誰もが参加でき、情報交換や相談、交流ができる場である。家族の孤立を防ぎ、介護負担の軽減にもつながる。\n2：認知症カフェは要介護認定の有無にかかわらず、誰でも利用できる。\n3：レスパイトケアは、介護者が一時的に介護から離れて休息をとるための支援であり、在宅介護を続けるうえで積極的に活用することが望ましい。\n4：介護者が戸惑いや否定、怒りなどの感情を持つことは自然な心理過程である。その感情を受け止めて支援することが大切である。\n5：「認知症の人と家族の会」は、1980年に京都で結成された民間の当事者団体（公益社団法人）であり、行政機関ではない。',
    exp_vi: 'Đáp án đúng là 1. Cà phê sa sút trí tuệ là nơi mọi người như người sa sút trí tuệ, gia đình họ, cư dân địa phương, chuyên gia... đều có thể tham gia, trao đổi thông tin, tư vấn và giao lưu. Nó giúp gia đình không bị cô lập và giảm gánh nặng chăm sóc.\n2: Cà phê sa sút trí tuệ ai cũng có thể sử dụng, bất kể có được công nhận cần chăm sóc hay không.\n3: Chăm sóc thay thế tạm thời là hỗ trợ để người chăm sóc tạm rời việc chăm sóc và nghỉ ngơi; nên tích cực sử dụng để tiếp tục chăm sóc tại nhà.\n4: Việc người chăm sóc có những cảm xúc như bối rối, phủ nhận, tức giận là quá trình tâm lý tự nhiên. Điều quan trọng là đón nhận những cảm xúc đó và hỗ trợ họ.\n5: "Hội người sa sút trí tuệ và gia đình" là tổ chức dân sự của chính những người trong cuộc (pháp nhân xã đoàn công ích), thành lập năm 1980 tại Kyoto, không phải cơ quan hành chính.',
    vocab: [
      { w: '認知症カフェ', r: 'にんちしょうカフェ', vi: 'cà phê sa sút trí tuệ (nơi giao lưu)' },
      { w: '介護負担', r: 'かいごふたん', vi: 'gánh nặng chăm sóc' },
      { w: '軽減', r: 'けいげん', vi: 'giảm nhẹ' }
    ]
  },
  {
    id: 'ninchi-022',
    subject: 'ninchi',
    level: 2,
    tags: ['認知症基本法', '制度・施策'],
    q: '「{共生|きょうせい}{社会|しゃかい}の{実現|じつげん}を{推進|すいしん}するための{認知症|にんちしょう}{基本法|きほんほう}」に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về "Luật cơ bản về sa sút trí tuệ nhằm thúc đẩy hiện thực hóa xã hội cộng sinh" (共生社会の実現を推進するための認知症基本法).',
    options: [
      '2000{年|ねん}（{平成|へいせい}12{年|ねん}）に{施行|しこう}された。',
      '{対象|たいしょう}は、65{歳|さい}{以上|いじょう}の{認知症|にんちしょう}の{人|ひと}に{限|かぎ}られる。',
      '{認知症|にんちしょう}の{人|ひと}を、{保護|ほご}される{対象|たいしょう}としてのみ{位置|いち}づけている。',
      '9{月|がつ}21{日|にち}を「{認知症|にんちしょう}の{日|ひ}」と{定|さだ}めている。',
      '{介護|かいご}{保険法|ほけんほう}の{一部|いちぶ}として{定|さだ}められている。'
    ],
    options_vi: [
      'Được thi hành vào năm 2000 (năm Heisei 12).',
      'Đối tượng chỉ giới hạn ở người sa sút trí tuệ từ 65 tuổi trở lên.',
      'Chỉ coi người sa sút trí tuệ là đối tượng được bảo vệ.',
      'Quy định ngày 21 tháng 9 là "Ngày sa sút trí tuệ" (認知症の日).',
      'Được quy định như một phần của Luật Bảo hiểm chăm sóc dài hạn.'
    ],
    answer: 3,
    exp: '正解は4。認知症基本法では、国民の認知症への関心と理解を深めるため、9月21日を「認知症の日」、9月を「認知症月間」と定めている。\n1：認知症基本法は2023年（令和5年）6月に成立し、2024年（令和6年）1月1日に施行された。2000年は介護保険法が施行された年である。\n2：年齢による限定はなく、若年性認知症の人も含めたすべての認知症の人が対象である。\n3：認知症の人が尊厳を保持しつつ希望を持って暮らせるよう、自らの意思によって日常生活や社会生活を営む主体として位置づけ、意見を表明する機会や社会参加の機会の確保をうたっている。\n5：介護保険法とは別の、独立した法律である。',
    exp_vi: 'Đáp án đúng là 4. Luật cơ bản về sa sút trí tuệ quy định ngày 21 tháng 9 là "Ngày sa sút trí tuệ" và tháng 9 là "Tháng sa sút trí tuệ" nhằm nâng cao sự quan tâm và hiểu biết của người dân về sa sút trí tuệ.\n1: Luật được thông qua vào tháng 6 năm 2023 (Reiwa 5) và thi hành từ ngày 1 tháng 1 năm 2024 (Reiwa 6). Năm 2000 là năm Luật Bảo hiểm chăm sóc dài hạn được thi hành.\n2: Không giới hạn theo tuổi; đối tượng là tất cả người sa sút trí tuệ, bao gồm cả người bị sa sút trí tuệ khởi phát sớm.\n3: Để người sa sút trí tuệ có thể sống với hy vọng trong khi giữ được tôn nghiêm, luật coi họ là chủ thể tự mình quyết định sinh hoạt hằng ngày và sinh hoạt xã hội, và nêu rõ việc bảo đảm cơ hội bày tỏ ý kiến và tham gia xã hội.\n5: Đây là luật độc lập, tách biệt với Luật Bảo hiểm chăm sóc dài hạn.',
    vocab: [
      { w: '共生社会', r: 'きょうせいしゃかい', vi: 'xã hội cộng sinh' },
      { w: '施行', r: 'しこう', vi: 'thi hành (luật)' },
      { w: '尊厳', r: 'そんげん', vi: 'tôn nghiêm, phẩm giá' }
    ]
  },
  {
    id: 'ninchi-023',
    subject: 'ninchi',
    level: 2,
    tags: ['認知症初期集中支援チーム', '制度・施策'],
    q: '{認知症|にんちしょう}{初期|しょき}{集中|しゅうちゅう}{支援|しえん}チームに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về Đội hỗ trợ tập trung giai đoạn đầu cho người sa sút trí tuệ (認知症初期集中支援チーム).',
    options: [
      '{支援|しえん}の{期間|きかん}は、おおむね2{年|ねん}である。',
      '{介護|かいご}{保険|ほけん}{施設|しせつ}に{入所|にゅうしょ}している{人|ひと}を{対象|たいしょう}とする。',
      '{複数|ふくすう}の{専門|せんもん}{職|しょく}が{自宅|じたく}を{訪問|ほうもん}し、{初期|しょき}の{支援|しえん}を{包括的|ほうかつてき}・{集中的|しゅうちゅうてき}に{行|おこな}う。',
      '{介護|かいご}{福祉士|ふくしし}1{名|めい}のみで{構成|こうせい}される。',
      '{認知症|にんちしょう}の{確定|かくてい}{診断|しんだん}を{受|う}けた{人|ひと}だけが{対象|たいしょう}となる。'
    ],
    options_vi: [
      'Thời gian hỗ trợ khoảng 2 năm.',
      'Đối tượng là người đang sống trong cơ sở bảo hiểm chăm sóc dài hạn.',
      'Nhiều chuyên gia đến thăm tại nhà và thực hiện hỗ trợ giai đoạn đầu một cách toàn diện, tập trung.',
      'Chỉ gồm 1 nhân viên chăm sóc phúc lợi (介護福祉士).',
      'Chỉ người đã được chẩn đoán xác định sa sút trí tuệ mới là đối tượng.'
    ],
    answer: 2,
    exp: '正解は3。認知症初期集中支援チームは、医療と介護の専門職および専門医で構成され、認知症の人や認知症が疑われる人とその家族を訪問し、アセスメントや家族支援などの初期の支援を包括的・集中的に行う。地域包括支援センターなどに配置される。\n1：支援期間はおおむね6か月である。\n2：対象は、在宅で生活している人である。\n4：医療と介護の複数の専門職と専門医で構成される。\n5：認知症が疑われる人も対象であり、医療や介護のサービスにつながっていない人などを早期に適切な支援につなげることが目的である。',
    exp_vi: 'Đáp án đúng là 3. Đội hỗ trợ tập trung giai đoạn đầu gồm các chuyên gia y tế, chăm sóc và bác sĩ chuyên khoa; đến thăm người sa sút trí tuệ hoặc người bị nghi ngờ sa sút trí tuệ cùng gia đình họ, thực hiện hỗ trợ giai đoạn đầu như đánh giá (assessment), hỗ trợ gia đình một cách toàn diện và tập trung. Đội được bố trí tại Trung tâm hỗ trợ toàn diện khu vực (地域包括支援センター)...\n1: Thời gian hỗ trợ khoảng 6 tháng.\n2: Đối tượng là người đang sống tại nhà.\n4: Gồm nhiều chuyên gia y tế, chăm sóc và bác sĩ chuyên khoa.\n5: Người bị nghi ngờ sa sút trí tuệ cũng là đối tượng; mục đích là sớm kết nối những người chưa tiếp cận dịch vụ y tế, chăm sóc... với sự hỗ trợ thích hợp.',
    vocab: [
      { w: '初期集中支援', r: 'しょきしゅうちゅうしえん', vi: 'hỗ trợ tập trung giai đoạn đầu' },
      { w: '専門医', r: 'せんもんい', vi: 'bác sĩ chuyên khoa' },
      { w: '地域包括支援センター', r: 'ちいきほうかつしえんセンター', vi: 'Trung tâm hỗ trợ toàn diện khu vực' }
    ]
  },
  {
    id: 'ninchi-024',
    subject: 'ninchi',
    level: 2,
    tags: ['認知症サポーター', '制度・施策'],
    q: '{認知症|にんちしょう}の{人|ひと}を{地域|ちいき}で{支|ささ}える{取|と}り{組|く}みに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về các hoạt động hỗ trợ người sa sút trí tuệ tại cộng đồng.',
    options: [
      '{認知症|にんちしょう}サポーターは、{国家|こっか}{資格|しかく}である。',
      '{認知症|にんちしょう}サポーターは、{養成|ようせい}{講座|こうざ}を{受講|じゅこう}し、{認知症|にんちしょう}の{人|ひと}や{家族|かぞく}を{温|あたた}かく{見守|みまも}り、{応援|おうえん}する{人|ひと}である。',
      '{認知症|にんちしょう}{地域|ちいき}{支援|しえん}{推進員|すいしんいん}は、{認知症|にんちしょう}の{人|ひと}の{財産|ざいさん}を{管理|かんり}する{役割|やくわり}を{担|にな}う。',
      '{認知症|にんちしょう}{疾患|しっかん}{医療|いりょう}センターは、{認知症|にんちしょう}の{鑑別|かんべつ}{診断|しんだん}を{行|おこな}わない。',
      'キャラバン・メイトは、{認知症|にんちしょう}の{人|ひと}の{施設|しせつ}{入所|にゅうしょ}を{決定|けってい}する{役割|やくわり}を{担|にな}う。'
    ],
    options_vi: [
      'Người hỗ trợ sa sút trí tuệ (認知症サポーター) là một chứng chỉ quốc gia.',
      'Người hỗ trợ sa sút trí tuệ là người đã tham gia khóa đào tạo, ân cần trông chừng và ủng hộ người sa sút trí tuệ cùng gia đình họ.',
      'Nhân viên thúc đẩy hỗ trợ sa sút trí tuệ khu vực (認知症地域支援推進員) đảm nhận vai trò quản lý tài sản của người sa sút trí tuệ.',
      'Trung tâm y tế bệnh sa sút trí tuệ (認知症疾患医療センター) không thực hiện chẩn đoán phân biệt sa sút trí tuệ.',
      'Caravan mate (キャラバン・メイト) đảm nhận vai trò quyết định việc vào cơ sở của người sa sút trí tuệ.'
    ],
    answer: 1,
    exp: '正解は2。認知症サポーターは、認知症サポーター養成講座を受講し、認知症について正しく理解して、認知症の人や家族を温かく見守り、応援する人である。特別な資格ではない。\n1：認知症サポーターは国家資格ではなく、養成講座を受講すれば誰でもなることができる。\n3：認知症地域支援推進員は、市町村に配置され、医療・介護などの関係機関の連携づくりや、認知症の人と家族への相談支援などを行う。財産管理は成年後見制度などで行われる。\n4：認知症疾患医療センターは、都道府県・指定都市が指定する医療機関で、鑑別診断や専門医療相談、BPSDや身体合併症への対応、地域の関係機関との連携などを行う。\n5：キャラバン・メイトは、認知症サポーター養成講座の講師役を務める人である。',
    exp_vi: 'Đáp án đúng là 2. Người hỗ trợ sa sút trí tuệ là người đã tham gia khóa đào tạo người hỗ trợ sa sút trí tuệ, hiểu đúng về sa sút trí tuệ, ân cần trông chừng và ủng hộ người sa sút trí tuệ cùng gia đình họ. Đây không phải chứng chỉ đặc biệt.\n1: Người hỗ trợ sa sút trí tuệ không phải chứng chỉ quốc gia; ai tham gia khóa đào tạo cũng có thể trở thành.\n3: Nhân viên thúc đẩy hỗ trợ sa sút trí tuệ khu vực được bố trí ở các thành phố, thị trấn, làng (市町村), xây dựng sự phối hợp giữa các cơ quan liên quan như y tế, chăm sóc, và hỗ trợ tư vấn cho người sa sút trí tuệ cùng gia đình. Quản lý tài sản được thực hiện qua chế độ giám hộ người thành niên (成年後見制度)...\n4: Trung tâm y tế bệnh sa sút trí tuệ là cơ sở y tế do tỉnh (都道府県) hoặc thành phố được chỉ định theo pháp lệnh (指定都市) chỉ định, thực hiện chẩn đoán phân biệt, tư vấn y tế chuyên môn, xử trí BPSD và bệnh thể chất đi kèm, phối hợp với các cơ quan trong khu vực...\n5: Caravan mate là người làm giảng viên cho khóa đào tạo người hỗ trợ sa sút trí tuệ.',
    vocab: [
      { w: '認知症サポーター', r: 'にんちしょうサポーター', vi: 'người hỗ trợ sa sút trí tuệ' },
      { w: '鑑別診断', r: 'かんべつしんだん', vi: 'chẩn đoán phân biệt' },
      { w: '認知症地域支援推進員', r: 'にんちしょうちいきしえんすいしんいん', vi: 'nhân viên thúc đẩy hỗ trợ sa sút trí tuệ khu vực' }
    ]
  },
  {
    id: 'ninchi-025',
    subject: 'ninchi',
    level: 2,
    tags: ['BPSD', '介護への抵抗', '事例'],
    q: 'Gさん（80{歳|さい}、{男性|だんせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、グループホームで{生活|せいかつ}している。{入浴|にゅうよく}に{誘|さそ}うと「{今日|きょう}はいい」と{言|い}って{断|ことわ}ることが{続|つづ}いている。Gさんへの{介護|かいご}{福祉|ふくし}{職|しょく}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông G (80 tuổi, nam, sa sút trí tuệ kiểu Alzheimer) đang sống ở nhóm nhà chung (グループホーム). Liên tục nhiều lần, khi được mời đi tắm ông đều từ chối "Hôm nay thôi". Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc đối với ông G.',
    options: [
      '{複数|ふくすう}の{職員|しょくいん}で{浴室|よくしつ}まで{連|つ}れて{行|い}く。',
      '「{入浴|にゅうよく}しないと{夕食|ゆうしょく}は{出|で}ません」と{伝|つた}える。',
      '{本人|ほんにん}が{嫌|いや}がっているので、{今後|こんご}は{入浴|にゅうよく}に{誘|さそ}わないことにする。',
      '{理由|りゆう}を{考|かんが}えずに、{毎回|まいかい}{同|おな}じ{言葉|ことば}で{繰|く}り{返|かえ}し{説得|せっとく}する。',
      '{拒否|きょひ}の{理由|りゆう}を{探|さぐ}りながら、{誘|さそ}う{時間|じかん}や{声|こえ}をかける{職員|しょくいん}を{変|か}えてみる。'
    ],
    options_vi: [
      'Nhiều nhân viên cùng đưa ông đến phòng tắm.',
      'Nói với ông "Nếu không tắm thì sẽ không có bữa tối".',
      'Vì ông không thích nên từ nay sẽ không mời ông đi tắm nữa.',
      'Không suy nghĩ lý do, mỗi lần đều thuyết phục lặp lại bằng cùng một câu.',
      'Vừa tìm hiểu lý do từ chối, vừa thử thay đổi thời điểm mời hoặc nhân viên lên tiếng mời.'
    ],
    answer: 4,
    exp: '正解は5。入浴を拒否する背景には、入浴の意味がわからない、服を脱ぐことへの羞恥心、寒さ、体調不良、過去の嫌な体験など、さまざまな理由が考えられる。理由を探りながら、時間帯や誘い方、声をかける職員を変えるなどの工夫をする。\n1：複数の職員で無理に連れて行くことは、恐怖心や不信感を与え、拒否を強めることになる。\n2：食事を条件にして入浴を強いることは、Gさんの尊厳を傷つける不適切な対応である。\n3：入浴は清潔の保持や健康の維持に必要であり、誘わないことにするのは適切ではない。誘い方を工夫して、本人が納得して入浴できるよう支援する。\n4：理由を考えずに同じ言葉で説得を繰り返しても、拒否の原因は解消されない。',
    exp_vi: 'Đáp án đúng là 5. Đằng sau việc từ chối tắm có thể có nhiều lý do như không hiểu ý nghĩa của việc tắm, xấu hổ khi cởi quần áo, lạnh, không khỏe, trải nghiệm khó chịu trong quá khứ... Cần vừa tìm hiểu lý do vừa thay đổi khung giờ, cách mời, nhân viên lên tiếng mời...\n1: Nhiều nhân viên cưỡng ép đưa đi sẽ gây sợ hãi, mất lòng tin và làm sự từ chối mạnh hơn.\n2: Lấy bữa ăn làm điều kiện để ép tắm là ứng xử không thích hợp, làm tổn thương phẩm giá của ông G.\n3: Tắm cần thiết để giữ vệ sinh và duy trì sức khỏe; quyết định không mời nữa là không thích hợp. Nên cải tiến cách mời để hỗ trợ ông tắm khi đã đồng ý.\n4: Không suy nghĩ lý do mà cứ lặp lại cùng một câu thuyết phục thì nguyên nhân từ chối không được giải quyết.',
    vocab: [
      { w: '拒否', r: 'きょひ', vi: 'từ chối' },
      { w: '羞恥心', r: 'しゅうちしん', vi: 'lòng xấu hổ, ngượng ngùng' },
      { w: '説得', r: 'せっとく', vi: 'thuyết phục' }
    ]
  }
]);
