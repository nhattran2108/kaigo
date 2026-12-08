KQ.addQuestions([
  {
    id: 'seikatsu-001',
    subject: 'seikatsu',
    level: 1,
    tags: ['住環境', 'ヒートショック'],
    q: 'ヒートショックを{予防|よぼう}するための{住環境|じゅうかんきょう}の{整備|せいび}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về việc chuẩn bị môi trường nhà ở để phòng ngừa sốc nhiệt (ヒートショック).',
    options: [
      '{浴室|よくしつ}の{窓|まど}を{開|あ}けて{換気|かんき}してから{入浴|にゅうよく}する。',
      '{脱衣所|だついじょ}は{暖房|だんぼう}をせず、{入浴|にゅうよく}{後|ご}にすぐ{涼|すず}めるようにしておく。',
      '{入浴|にゅうよく}{前|まえ}に{脱衣所|だついじょ}と{浴室|よくしつ}を{暖|あたた}めておく。',
      '{湯|ゆ}の{温度|おんど}を42℃{以上|いじょう}に{設定|せってい}する。',
      '{冬|ふゆ}は{深夜|しんや}に{入浴|にゅうよく}することを{勧|すす}める。'
    ],
    options_vi: [
      'Mở cửa sổ phòng tắm cho thông gió rồi mới tắm.',
      'Không sưởi phòng thay đồ, để sau khi tắm có thể làm mát ngay.',
      'Làm ấm phòng thay đồ và phòng tắm trước khi tắm.',
      'Đặt nhiệt độ nước tắm từ 42℃ trở lên.',
      'Vào mùa đông, khuyên người bệnh tắm vào lúc đêm khuya.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。ヒートショックは、暖かい居室と寒い脱衣所・浴室、熱い湯との急激な温度差で血圧が大きく変動して起こる。入浴前に脱衣所と浴室を暖め、温度差を小さくすることが予防になる。\n1：窓を開けると浴室が冷え、温度差が大きくなる。\n2：寒い脱衣所での着脱は血圧上昇の原因となる。脱衣所も暖めておく。\n4：熱い湯は血圧の急な変動を招く。湯温は38〜41℃程度とする。\n5：深夜は気温が低く、また周囲に人がいないため異変に気づかれにくい。避けるべきである。',
    exp_vi: 'Đáp án đúng là 3. Sốc nhiệt (ヒートショック) xảy ra khi huyết áp dao động mạnh do chênh lệch nhiệt độ đột ngột giữa phòng ở ấm với phòng thay đồ, phòng tắm lạnh và nước nóng. Làm ấm phòng thay đồ và phòng tắm trước để giảm chênh lệch nhiệt độ là cách phòng ngừa.\n1: Mở cửa sổ làm phòng tắm lạnh đi, chênh lệch nhiệt độ càng lớn.\n2: Thay đồ ở phòng lạnh là nguyên nhân làm tăng huyết áp. Cần sưởi ấm cả phòng thay đồ.\n4: Nước quá nóng gây biến động huyết áp đột ngột. Nhiệt độ nước nên khoảng 38–41℃.\n5: Đêm khuya nhiệt độ thấp và không có ai xung quanh nên khó phát hiện bất thường. Nên tránh.',
    vocab: [
      { w: '脱衣所', r: 'だついじょ', vi: 'phòng thay đồ (trước phòng tắm)' },
      { w: '浴室', r: 'よくしつ', vi: 'phòng tắm' },
      { w: '暖房', r: 'だんぼう', vi: 'sưởi ấm' }
    ]
  },
  {
    id: 'seikatsu-002',
    subject: 'seikatsu',
    level: 2,
    tags: ['住宅改修', '介護保険'],
    q: '{介護|かいご}{保険|ほけん}の{住宅|じゅうたく}{改修|かいしゅう}の{対象|たいしょう}となるものとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG là đối tượng của cải tạo nhà ở (住宅改修) theo bảo hiểm chăm sóc dài hạn.',
    options: [
      '{浴室|よくしつ}への{暖房|だんぼう}{器具|きぐ}の{設置|せっち}',
      '{階段|かいだん}{昇降機|しょうこうき}の{設置|せっち}',
      '{移動|いどう}{用|よう}リフトの{購入|こうにゅう}',
      '{特殊|とくしゅ}{寝台|しんだい}の{購入|こうにゅう}',
      '{開|ひら}き{戸|ど}から{引|ひ}き{戸|ど}への{扉|とびら}の{取替|とりか}え'
    ],
    options_vi: [
      'Lắp đặt thiết bị sưởi trong phòng tắm',
      'Lắp đặt thang máy leo cầu thang (階段昇降機)',
      'Mua thiết bị nâng di chuyển (移動用リフト)',
      'Mua giường chuyên dụng (特殊寝台)',
      'Thay cửa mở (開き戸) bằng cửa trượt (引き戸)'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。介護保険の住宅改修の対象は、①手すりの取付け、②段差の解消、③滑りの防止・移動の円滑化のための床または通路面の材料の変更、④引き戸等への扉の取替え、⑤洋式便器等への便器の取替え、⑥これらに付帯して必要な工事である。\n1：暖房器具の設置は対象外である。\n2：階段昇降機など動力で段差を解消する機器の設置は住宅改修の対象外である。\n3：移動用リフト（つり具の部分を除く）は福祉用具貸与の対象であり、住宅改修ではない。\n4：特殊寝台は福祉用具貸与の対象であり、住宅改修ではない。',
    exp_vi: 'Đáp án đúng là 5. Đối tượng cải tạo nhà ở của bảo hiểm chăm sóc dài hạn gồm: ① lắp tay vịn, ② xóa bỏ chênh lệch bậc, ③ thay vật liệu sàn/lối đi để chống trơn trượt và di chuyển dễ dàng, ④ thay cửa thành cửa trượt v.v., ⑤ thay bồn cầu thành bồn cầu kiểu ngồi (洋式便器) v.v., ⑥ các công trình phụ kèm theo cần thiết.\n1: Lắp thiết bị sưởi không thuộc đối tượng.\n2: Lắp thiết bị dùng động cơ để vượt bậc như thang leo cầu thang không thuộc đối tượng cải tạo nhà ở.\n3: Thiết bị nâng di chuyển (trừ phần đai treo) thuộc đối tượng cho thuê dụng cụ phúc lợi (福祉用具貸与), không phải cải tạo nhà ở.\n4: Giường chuyên dụng thuộc đối tượng cho thuê dụng cụ phúc lợi, không phải cải tạo nhà ở.',
    vocab: [
      { w: '住宅改修', r: 'じゅうたくかいしゅう', vi: 'cải tạo nhà ở' },
      { w: '引き戸', r: 'ひきど', vi: 'cửa trượt (cửa lùa)' },
      { w: '福祉用具貸与', r: 'ふくしようぐたいよ', vi: 'cho thuê dụng cụ phúc lợi' }
    ]
  },
  {
    id: 'seikatsu-003',
    subject: 'seikatsu',
    level: 2,
    tags: ['住環境', '転倒予防'],
    q: '{高齢者|こうれいしゃ}が{安全|あんぜん}に{暮|く}らすための{住環境|じゅうかんきょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về môi trường nhà ở giúp người cao tuổi sống an toàn.',
    options: [
      '{浴室|よくしつ}の{扉|とびら}は{内開|うちびら}きにする。',
      '{寝室|しんしつ}からトイレまでの{廊下|ろうか}に、{足元|あしもと}を{照|て}らす{照明|しょうめい}を{設置|せっち}する。',
      '{階段|かいだん}の{段差|だんさ}は{床|ゆか}と{同|おな}じ{色|いろ}にして{目立|めだ}たないようにする。',
      '{床|ゆか}は{光沢|こうたく}のある{滑|すべ}らかな{素材|そざい}にする。',
      '{廊下|ろうか}の{手|て}すりは{肩|かた}の{高|たか}さに{取|と}り{付|つ}ける。'
    ],
    options_vi: [
      'Cửa phòng tắm làm loại mở vào trong.',
      'Lắp đèn chiếu sáng dưới chân ở hành lang từ phòng ngủ đến nhà vệ sinh.',
      'Làm bậc cầu thang cùng màu với sàn để không nổi bật.',
      'Sàn nhà dùng vật liệu bóng, trơn láng.',
      'Lắp tay vịn hành lang ở độ cao ngang vai.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。高齢者は夜間にトイレへ行く機会が多く、暗さによる転倒の危険がある。寝室からトイレまでの動線に足元灯などを設置すると転倒予防になる。\n1：内開きの扉は、浴室内で人が倒れた場合に扉が開かず救助が難しくなる。外開きか引き戸が望ましい。\n3：段差は床と異なる色にして目立たせ、認識しやすくする。\n4：光沢のある床は滑りやすく、照明の反射でまぶしい。滑りにくい床材にする。\n5：廊下の手すりは一般に大腿骨大転子の高さ（床から75〜80cm程度）に取り付ける。',
    exp_vi: 'Đáp án đúng là 2. Người cao tuổi thường đi vệ sinh vào ban đêm và có nguy cơ té ngã do trời tối. Lắp đèn chiếu dưới chân trên lối đi từ phòng ngủ đến nhà vệ sinh giúp phòng ngừa té ngã.\n1: Cửa mở vào trong sẽ không mở được nếu có người ngã trong phòng tắm, khó cứu hộ. Nên dùng cửa mở ra ngoài hoặc cửa trượt.\n3: Bậc cần có màu khác với sàn để nổi bật, dễ nhận biết.\n4: Sàn bóng dễ trơn trượt và gây chói do phản chiếu ánh đèn. Nên dùng vật liệu chống trơn.\n5: Tay vịn hành lang thường lắp ngang mấu chuyển lớn xương đùi (大腿骨大転子), khoảng 75–80cm tính từ sàn.',
    vocab: [
      { w: '転倒', r: 'てんとう', vi: 'té ngã' },
      { w: '段差', r: 'だんさ', vi: 'chênh lệch bậc, bậc thềm' },
      { w: '大腿骨大転子', r: 'だいたいこつだいてんし', vi: 'mấu chuyển lớn xương đùi' }
    ]
  },
  {
    id: 'seikatsu-004',
    subject: 'seikatsu',
    level: 1,
    tags: ['ユニバーサルデザイン', '住環境'],
    q: 'ユニバーサルデザインの{説明|せつめい}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT giải thích về thiết kế phổ quát (ユニバーサルデザイン).',
    options: [
      '{年齢|ねんれい}や{障害|しょうがい}の{有無|うむ}にかかわらず、すべての{人|ひと}が{使|つか}いやすいように{最初|さいしょ}から{設計|せっけい}すること。',
      '{障害|しょうがい}のある{人|ひと}の{生活|せいかつ}の{妨|さまた}げとなっている{既存|きそん}の{障壁|しょうへき}を{取|と}り{除|のぞ}くこと。',
      '{障害|しょうがい}のある{人|ひと}{専用|せんよう}の{特別|とくべつ}な{製品|せいひん}を{開発|かいはつ}すること。',
      '{高齢者|こうれいしゃ}の{住宅|じゅうたく}だけを{対象|たいしょう}とした{設計|せっけい}の{考|かんが}え{方|かた}。',
      '{障害|しょうがい}のある{人|ひと}も{地域|ちいき}で{普通|ふつう}の{生活|せいかつ}を{送|おく}れる{社会|しゃかい}を{目指|めざ}す{理念|りねん}。'
    ],
    options_vi: [
      'Thiết kế ngay từ đầu sao cho mọi người đều dễ sử dụng, bất kể tuổi tác hay có khuyết tật hay không.',
      'Loại bỏ những rào cản sẵn có đang cản trở sinh hoạt của người khuyết tật.',
      'Phát triển sản phẩm đặc biệt chỉ dành riêng cho người khuyết tật.',
      'Quan điểm thiết kế chỉ nhắm vào nhà ở của người cao tuổi.',
      'Lý niệm hướng tới một xã hội nơi người khuyết tật cũng có thể sống cuộc sống bình thường trong cộng đồng.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。ユニバーサルデザインは、ロナルド・メイスが提唱した考え方で、年齢・性別・能力・障害の有無にかかわらず、すべての人が使いやすいように最初から製品や環境を設計することである。\n2：既存の障壁を取り除くのはバリアフリーの説明である。\n3：特定の人専用に作るのではなく、すべての人を対象とするのがユニバーサルデザインである。\n4：高齢者の住宅に限らず、製品・建物・街づくりなど広く対象とする。\n5：ノーマライゼーションの説明である。',
    exp_vi: 'Đáp án đúng là 1. Thiết kế phổ quát (ユニバーサルデザイン) là quan điểm do Ronald Mace đề xướng: thiết kế sản phẩm và môi trường ngay từ đầu sao cho mọi người đều dễ sử dụng, bất kể tuổi, giới tính, năng lực hay khuyết tật.\n2: Loại bỏ rào cản sẵn có là giải thích về không rào cản (バリアフリー).\n3: Thiết kế phổ quát hướng đến mọi người, không phải làm riêng cho một nhóm.\n4: Không chỉ nhà ở người cao tuổi mà cả sản phẩm, công trình, quy hoạch đô thị.\n5: Đây là giải thích về bình thường hóa (ノーマライゼーション).',
    vocab: [
      { w: '設計', r: 'せっけい', vi: 'thiết kế' },
      { w: '障壁', r: 'しょうへき', vi: 'rào cản' },
      { w: '理念', r: 'りねん', vi: 'lý niệm, triết lý' }
    ]
  },
  {
    id: 'seikatsu-005',
    subject: 'seikatsu',
    level: 2,
    tags: ['福祉用具', 'シルバーカー'],
    q: 'シルバーカーに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về xe đẩy hỗ trợ đi bộ cho người cao tuổi (シルバーカー).',
    options: [
      '{歩行|ほこう}が{不安定|ふあんてい}で、{体重|たいじゅう}を{預|あず}けて{歩|ある}く{必要|ひつよう}がある{人|ひと}に{適|てき}している。',
      '{介護|かいご}{保険|ほけん}の{福祉|ふくし}{用具|ようぐ}{貸与|たいよ}の{対象|たいしょう}である。',
      '{階段|かいだん}の{昇|のぼ}り{降|お}りに{使用|しよう}できる。',
      '{自力|じりき}で{歩行|ほこう}できる{人|ひと}が、{荷物|にもつ}を{運|はこ}んだり{途中|とちゅう}で{休|やす}んだりするために{使|つか}う。',
      '{片麻痺|かたまひ}のある{人|ひと}が{麻痺|まひ}{側|そく}の{手|て}だけで{操作|そうさ}するものである。'
    ],
    options_vi: [
      'Phù hợp với người đi lại không vững, cần dồn trọng lượng cơ thể lên xe để đi.',
      'Thuộc đối tượng cho thuê dụng cụ phúc lợi của bảo hiểm chăm sóc dài hạn.',
      'Có thể dùng để lên xuống cầu thang.',
      'Người tự đi bộ được dùng để chở đồ hoặc nghỉ giữa đường.',
      'Là dụng cụ để người liệt nửa người điều khiển chỉ bằng tay bên bị liệt.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。シルバーカーは、自力で歩行できる高齢者が外出時に荷物を運んだり、座面に腰かけて休憩したりするための用具である。\n1：シルバーカーは体重を支える構造ではなく、体重を預けると転倒の危険がある。歩行が不安定な人には歩行器（歩行車）などを検討する。\n2：シルバーカーは介護保険の福祉用具貸与の対象外である（歩行器は対象）。\n3：階段では使用できない。\n5：両手でハンドルを握って押すものであり、片麻痺のある人が麻痺側の手だけで操作するものではない。',
    exp_vi: 'Đáp án đúng là 4. シルバーカー là dụng cụ để người cao tuổi tự đi bộ được dùng khi ra ngoài để chở đồ hoặc ngồi nghỉ trên mặt ghế của xe.\n1: Xe không có cấu tạo đỡ trọng lượng cơ thể; dồn trọng lượng lên dễ bị ngã. Người đi không vững nên cân nhắc khung tập đi (歩行器・歩行車).\n2: シルバーカー không thuộc đối tượng cho thuê dụng cụ phúc lợi của bảo hiểm (khung tập đi thì thuộc đối tượng).\n3: Không dùng được trên cầu thang.\n5: Dụng cụ này được đẩy bằng cả hai tay cầm tay lái, không phải để người liệt nửa người điều khiển chỉ bằng tay bên liệt.',
    vocab: [
      { w: '歩行器', r: 'ほこうき', vi: 'khung tập đi' },
      { w: '貸与', r: 'たいよ', vi: 'cho thuê, cho mượn' },
      { w: '麻痺側', r: 'まひそく', vi: 'bên bị liệt' }
    ]
  },
  {
    id: 'seikatsu-006',
    subject: 'seikatsu',
    level: 1,
    tags: ['ボディメカニクス', '移動・移乗'],
    q: 'ボディメカニクスの{原則|げんそく}に{基|もと}づく{介護|かいご}の{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 phương pháp chăm sóc THÍCH HỢP NHẤT dựa trên nguyên tắc cơ học cơ thể (ボディメカニクス).',
    options: [
      '{膝|ひざ}を{伸|の}ばしたまま{腰|こし}を{曲|ま}げて{利用者|りようしゃ}を{持|も}ち{上|あ}げる。',
      '{利用者|りようしゃ}からできるだけ{離|はな}れた{位置|いち}で{介助|かいじょ}する。',
      '{足|あし}を{前後|ぜんご}{左右|さゆう}に{開|ひら}いて{支持|しじ}{基底|きてい}{面|めん}を{広|ひろ}くとる。',
      '{腰|こし}をひねって{利用者|りようしゃ}の{向|む}きを{変|か}える。',
      '{利用者|りようしゃ}を{動|うご}かすときは、{腕|うで}や{指|ゆび}の{小|ちい}さな{筋肉|きんにく}だけを{使|つか}う。'
    ],
    options_vi: [
      'Giữ thẳng đầu gối, cúi lưng để nâng người được chăm sóc.',
      'Hỗ trợ ở vị trí càng xa người được chăm sóc càng tốt.',
      'Dang chân trước–sau, trái–phải để mở rộng mặt chân đế (支持基底面).',
      'Vặn hông để đổi hướng người được chăm sóc.',
      'Khi di chuyển người được chăm sóc, chỉ dùng các cơ nhỏ ở cánh tay và ngón tay.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。支持基底面を広くとり、重心を低くすると姿勢が安定し、介護者の腰への負担が減る。\n1：膝を伸ばしたまま腰を曲げると腰痛の原因となる。膝を曲げて重心を低くする。\n2：利用者に近づき、互いの重心を近づけるほうが少ない力で介助できる。\n4：腰をひねらず、足先を動かす方向に向けて身体全体で向きを変える。\n5：大腿や背部などの大きな筋群を使うことで、負担を分散させる。',
    exp_vi: 'Đáp án đúng là 3. Mở rộng mặt chân đế (支持基底面) và hạ thấp trọng tâm giúp tư thế vững vàng, giảm gánh nặng cho lưng người chăm sóc.\n1: Giữ thẳng gối mà cúi lưng dễ gây đau lưng. Cần gập gối để hạ trọng tâm.\n2: Tiến sát người được chăm sóc, đưa trọng tâm hai người lại gần thì tốn ít sức hơn.\n4: Không vặn hông; hướng mũi chân về phía di chuyển và xoay cả cơ thể.\n5: Dùng các nhóm cơ lớn như đùi, lưng để phân tán gánh nặng.',
    vocab: [
      { w: '支持基底面', r: 'しじきていめん', vi: 'mặt chân đế (diện tích chống đỡ)' },
      { w: '重心', r: 'じゅうしん', vi: 'trọng tâm' },
      { w: '腰痛', r: 'ようつう', vi: 'đau lưng' }
    ]
  },
  {
    id: 'seikatsu-007',
    subject: 'seikatsu',
    level: 2,
    tags: ['体位変換', '移動・移乗'],
    q: '{仰臥位|ぎょうがい}から{側臥位|そくがい}への{体位|たいい}{変換|へんかん}の{介助|かいじょ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách THÍCH HỢP NHẤT khi hỗ trợ thay đổi tư thế từ nằm ngửa (仰臥位) sang nằm nghiêng (側臥位).',
    options: [
      '{声|こえ}をかけずに、{一気|いっき}に{身体|からだ}を{転|ころ}がす。',
      '{利用者|りようしゃ}の{両足|りょうあし}を{伸|の}ばしたままにしておく。',
      '{利用者|りようしゃ}の{両腕|りょううで}を{身体|からだ}の{横|よこ}に{広|ひろ}げておく。',
      '{側臥位|そくがい}にした{後|あと}、{下|した}になった{肩|かた}が{身体|からだ}の{下|した}に{入|はい}り{込|こ}んだままにする。',
      '{利用者|りようしゃ}の{両膝|りょうひざ}を{高|たか}く{立|た}て、{両腕|りょううで}を{胸|むね}の{上|うえ}で{組|く}んでもらう。'
    ],
    options_vi: [
      'Không báo trước mà lăn người một mạch.',
      'Để nguyên hai chân của người được chăm sóc duỗi thẳng.',
      'Để hai tay của người được chăm sóc dang ra hai bên thân.',
      'Sau khi cho nằm nghiêng, để nguyên vai bên dưới bị kẹt dưới thân.',
      'Dựng cao hai đầu gối và cho người được chăm sóc khoanh hai tay trên ngực.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。両膝を高く立て、腕を胸の上で組んでもらうと、身体が小さくまとまり、ベッドとの接触面積が減って少ない力で回転できる（てこの原理も活用できる）。\n1：必ず声をかけて説明し、同意を得てから行う。急な動きは不安や危険につながる。\n2：膝を立てたほうが膝を倒す力で腰が回りやすい。足を伸ばしたままでは回転しにくい。\n3：腕を広げると身体が大きく広がり、回転しにくく、腕を下敷きにする危険もある。\n4：下になった肩が身体の下に入り込むと圧迫される。肩を少し手前に引き出して安楽な姿勢に整える。',
    exp_vi: 'Đáp án đúng là 5. Dựng cao gối và khoanh tay trên ngực giúp cơ thể thu gọn, giảm diện tích tiếp xúc với giường nên xoay được với ít sức (còn tận dụng được nguyên lý đòn bẩy).\n1: Luôn phải báo trước, giải thích và được đồng ý. Động tác đột ngột gây lo lắng và nguy hiểm.\n2: Dựng gối thì lực khi đổ gối giúp hông xoay dễ hơn; duỗi chân thì khó xoay.\n3: Dang tay làm cơ thể trải rộng, khó xoay và có nguy cơ đè lên tay.\n4: Vai bên dưới bị kẹt dưới thân sẽ bị chèn ép. Cần kéo vai ra trước một chút để tư thế thoải mái.',
    vocab: [
      { w: '仰臥位', r: 'ぎょうがい', vi: 'tư thế nằm ngửa' },
      { w: '側臥位', r: 'そくがい', vi: 'tư thế nằm nghiêng' },
      { w: '体位変換', r: 'たいいへんかん', vi: 'thay đổi tư thế' }
    ]
  },
  {
    id: 'seikatsu-008',
    subject: 'seikatsu',
    level: 2,
    tags: ['移乗', '片麻痺', '車いす'],
    q: 'Aさん（78{歳|さい}、{女性|じょせい}）は{脳梗塞|のうこうそく}の{後遺症|こういしょう}で{右|みぎ}{片麻痺|かたまひ}がある。{端座位|たんざい}は{安定|あんてい}しており、{左手|ひだりて}で{何|なに}かにつかまれば{立|た}ち{上|あ}がることができる。ベッドから{車|くるま}いすへの{移乗|いじょう}を{介助|かいじょ}する{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà A (78 tuổi, nữ) bị liệt nửa người bên phải do di chứng nhồi máu não. Bà ngồi mép giường (端座位) vững và có thể đứng dậy nếu tay trái bám vào vật gì đó. Hãy chọn 1 cách THÍCH HỢP NHẤT để hỗ trợ bà chuyển từ giường sang xe lăn (移乗).',
    options: [
      '{車|くるま}いすをAさんの{左側|ひだりがわ}に、ベッドに{対|たい}して20〜30{度|ど}の{角度|かくど}で{置|お}く。',
      '{車|くるま}いすをAさんの{右側|みぎがわ}に、ベッドと{平行|へいこう}に{置|お}く。',
      '{移乗|いじょう}の{前|まえ}に、{車|くるま}いすのブレーキを{解除|かいじょ}しておく。',
      '{介護|かいご}{福祉士|ふくしし}は、Aさんの{左側|ひだりがわ}に{立|た}って{支|ささ}える。',
      'フットサポートを{下|お}ろしたまま{立|た}ち{上|あ}がってもらう。'
    ],
    options_vi: [
      'Đặt xe lăn bên trái của bà A, nghiêng 20–30 độ so với giường.',
      'Đặt xe lăn bên phải của bà A, song song với giường.',
      'Nhả phanh xe lăn trước khi chuyển.',
      'Nhân viên đứng bên trái bà A để đỡ.',
      'Cho bà đứng dậy khi bàn để chân (フットサポート) vẫn đang hạ xuống.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。片麻痺のある人の移乗では、車いすを健側（Aさんの場合は左側）に、ベッドに対して20〜30度の角度で置く。健側の手でアームサポートをつかみ、健側の足を軸にして回転しやすくなり、移動距離も短くなる。\n2：右側は麻痺側であり、麻痺側への移乗は不安定で危険である。\n3：移乗時はブレーキを必ずかけて車いすを固定する。\n4：介護福祉士は、膝折れやバランスを崩しやすい麻痺側（右側）に立って支える。\n5：フットサポートは上げておく。下ろしたままだと足が引っかかり転倒の危険がある。',
    exp_vi: 'Đáp án đúng là 1. Khi chuyển cho người liệt nửa người, đặt xe lăn ở bên khỏe (健側; với bà A là bên trái), nghiêng 20–30 độ so với giường. Người bệnh dùng tay bên khỏe nắm tay vịn xe, lấy chân bên khỏe làm trục để xoay dễ dàng, quãng di chuyển cũng ngắn hơn.\n2: Bên phải là bên liệt; chuyển về phía bên liệt không vững và nguy hiểm.\n3: Khi chuyển phải luôn cài phanh để cố định xe lăn.\n4: Nhân viên đứng ở bên liệt (bên phải), nơi dễ khuỵu gối và mất thăng bằng, để đỡ.\n5: Phải gập bàn để chân lên. Để hạ xuống dễ vướng chân gây té ngã.',
    vocab: [
      { w: '片麻痺', r: 'かたまひ', vi: 'liệt nửa người' },
      { w: '健側', r: 'けんそく', vi: 'bên khỏe (không bị liệt)' },
      { w: '移乗', r: 'いじょう', vi: 'chuyển chỗ (giường ↔ xe lăn...)' }
    ]
  },
  {
    id: 'seikatsu-009',
    subject: 'seikatsu',
    level: 2,
    tags: ['車いす', '移動'],
    q: '{車|くるま}いすの{介助|かいじょ}{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách THÍCH HỢP NHẤT khi hỗ trợ đẩy xe lăn.',
    options: [
      '{段差|だんさ}を{下|お}りるときは、{前向|まえむ}きで{前輪|ぜんりん}から{下|お}ろす。',
      '{急|きゅう}な{下|くだ}り{坂|ざか}では、{後|うし}ろ{向|む}きでゆっくり{下|くだ}る。',
      '{上|のぼ}り{坂|ざか}では、{後|うし}ろ{向|む}きで{進|すす}む。',
      '{段差|だんさ}を{上|あ}がるときは、{後輪|こうりん}を{先|さき}に{段|だん}に{上|あ}げる。',
      '{介護者|かいごしゃ}が{車|くるま}いすから{離|はな}れるときも、ブレーキはかけなくてよい。'
    ],
    options_vi: [
      'Khi xuống bậc, đi hướng về phía trước và hạ bánh trước xuống trước.',
      'Ở dốc xuống gắt, quay lưng về phía trước (đi lùi) và xuống từ từ.',
      'Ở dốc lên, đi lùi (quay lưng về phía trước).',
      'Khi lên bậc, đưa bánh sau lên bậc trước.',
      'Kể cả khi người chăm sóc rời khỏi xe lăn cũng không cần cài phanh.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。急な下り坂を前向きで下ると、利用者が前方に滑り落ちる危険がある。介護者が後ろ向きになり、後方を確認しながらゆっくり下る。\n1：段差を下りるときは後ろ向きになり、後輪から下ろす。前向きでは利用者が前に投げ出される危険がある。\n3：上り坂は前向きで、介護者が脇をしめて押し上げる。\n4：段差を上がるときは、ティッピングレバーを踏んで前輪を上げ、前輪から段に乗せる。\n5：停止時や介護者が離れるときは、必ずブレーキをかける。',
    exp_vi: 'Đáp án đúng là 2. Đi xuôi xuống dốc gắt theo hướng về trước thì người ngồi có nguy cơ trượt ngã về phía trước. Người chăm sóc quay lưng về hướng đi, vừa nhìn phía sau vừa xuống từ từ.\n1: Khi xuống bậc phải đi lùi và hạ bánh sau xuống trước. Đi hướng về trước dễ làm người ngồi bị văng ra trước.\n3: Dốc lên thì đi hướng về trước, người chăm sóc khép nách và đẩy lên.\n4: Khi lên bậc, đạp cần nghiêng (ティッピングレバー) để nâng bánh trước, đặt bánh trước lên bậc trước.\n5: Khi dừng hoặc khi người chăm sóc rời đi, phải luôn cài phanh.',
    vocab: [
      { w: '下り坂', r: 'くだりざか', vi: 'dốc xuống' },
      { w: '前輪', r: 'ぜんりん', vi: 'bánh trước' },
      { w: '後輪', r: 'こうりん', vi: 'bánh sau' }
    ]
  },
  {
    id: 'seikatsu-010',
    subject: 'seikatsu',
    level: 2,
    tags: ['杖歩行', '片麻痺'],
    q: 'Bさん（75{歳|さい}、{男性|だんせい}）は{左|ひだり}{片麻痺|かたまひ}があり、{右手|みぎて}でT{字|じ}{杖|づえ}を{使用|しよう}して{歩行|ほこう}している。{平地|へいち}での{三動作|さんどうさ}{歩行|ほこう}の{順序|じゅんじょ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Ông B (75 tuổi, nam) bị liệt nửa người bên trái, đi bộ bằng gậy chữ T cầm ở tay phải. Hãy chọn 1 thứ tự ĐÚNG của kiểu đi ba nhịp (三動作歩行) trên mặt bằng.',
    options: [
      '{右足|みぎあし}→{杖|つえ}→{左足|ひだりあし}',
      '{左足|ひだりあし}→{杖|つえ}→{右足|みぎあし}',
      '{杖|つえ}→{右足|みぎあし}→{左足|ひだりあし}',
      '{杖|つえ}→{左足|ひだりあし}→{右足|みぎあし}',
      '{杖|つえ}と{右足|みぎあし}を{同時|どうじ}に{出|だ}す→{左足|ひだりあし}'
    ],
    options_vi: [
      'Chân phải → gậy → chân trái',
      'Chân trái → gậy → chân phải',
      'Gậy → chân phải → chân trái',
      'Gậy → chân trái → chân phải',
      'Đưa gậy và chân phải ra cùng lúc → chân trái'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。三動作歩行は「杖→患側の足→健側の足」の順に出す。Bさんは左片麻痺なので、杖→左足（患側）→右足（健側）となる。杖と健側の足で患側を支えながら進むため安定する。\n1・2：最初に足を出すと支えがなく不安定になる。杖を先に出す。\n3：健側の足を先に出すと、患側の足だけで体重を支える時間ができ、不安定になる。\n5：杖と健側の足を同時に出すと患側で体重を支えることになる。なお二動作歩行は「杖と患側の足を同時に出す→健側の足」である。',
    exp_vi: 'Đáp án đúng là 4. Đi ba nhịp (三動作歩行) theo thứ tự "gậy → chân bên liệt (患側) → chân bên khỏe (健側)". Ông B liệt bên trái nên là gậy → chân trái (bên liệt) → chân phải (bên khỏe). Vì luôn có gậy và chân khỏe đỡ cho bên liệt nên vững vàng.\n1, 2: Đưa chân ra trước sẽ không có điểm tựa, mất vững. Phải đưa gậy trước.\n3: Đưa chân khỏe trước thì có lúc chỉ dựa vào chân bên liệt để chịu trọng lượng, rất không vững.\n5: Đưa gậy và chân khỏe cùng lúc thì bên liệt phải chịu trọng lượng. Lưu ý: đi hai nhịp (二動作歩行) là "gậy và chân bên liệt cùng lúc → chân bên khỏe".',
    vocab: [
      { w: '三動作歩行', r: 'さんどうさほこう', vi: 'đi ba nhịp' },
      { w: '患側', r: 'かんそく', vi: 'bên bệnh (bên bị liệt)' },
      { w: 'T字杖', r: 'ティーじづえ', vi: 'gậy chữ T' }
    ]
  },
  {
    id: 'seikatsu-011',
    subject: 'seikatsu',
    level: 2,
    tags: ['杖歩行', '階段', '片麻痺'],
    q: 'Cさん（80{歳|さい}、{女性|じょせい}）は{右|みぎ}{片麻痺|かたまひ}があり、{左手|ひだりて}でT{字|じ}{杖|づえ}を{使用|しよう}している。Cさんが{階段|かいだん}を{下|お}りるときの{介助|かいじょ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà C (80 tuổi, nữ) bị liệt nửa người bên phải, dùng gậy chữ T ở tay trái. Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT khi bà C đi xuống cầu thang.',
    options: [
      '{杖|つえ}→{左足|ひだりあし}→{右足|みぎあし}の{順|じゅん}に{下|お}りてもらう。',
      '{介護|かいご}{福祉士|ふくしし}はCさんの{後方|こうほう}に{立|た}つ。',
      '{杖|つえ}→{右足|みぎあし}→{左足|ひだりあし}の{順|じゅん}に{下|お}りてもらう。',
      '{介護|かいご}{福祉士|ふくしし}はCさんの{左側|ひだりがわ}の{前方|ぜんぽう}に{立|た}つ。',
      '{右足|みぎあし}から{先|さき}に{下|お}ろし、{最後|さいご}に{杖|つえ}をつく。'
    ],
    options_vi: [
      'Cho bà xuống theo thứ tự gậy → chân trái → chân phải.',
      'Nhân viên đứng phía sau bà C.',
      'Cho bà xuống theo thứ tự gậy → chân phải → chân trái.',
      'Nhân viên đứng phía trước bên trái của bà C.',
      'Hạ chân phải xuống trước, cuối cùng mới chống gậy.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。階段を下りるときは「杖→患側の足→健側の足」の順に下りる。Cさんは右片麻痺なので、杖→右足→左足となる。健側の足で体重を支えながら、患側の足を下ろす。（上るときは「杖→健側→患側」。）\n1：健側の足を先に下ろすと、麻痺側の足だけで体重を支えることになり危険である。\n2：下りるときは転落に備え、介護福祉士は患側の前方（1段下）に立つ。後方は上るときの位置である。\n4：左側は健側である。バランスを崩しやすい患側（右側）の前方に立つ。\n5：杖を先について支えを確保してから足を下ろす。',
    exp_vi: 'Đáp án đúng là 3. Khi xuống cầu thang theo thứ tự "gậy → chân bên liệt → chân bên khỏe". Bà C liệt bên phải nên là gậy → chân phải → chân trái. Chân khỏe chịu trọng lượng trong khi hạ chân bên liệt xuống. (Khi đi lên thì "gậy → bên khỏe → bên liệt".)\n1: Hạ chân khỏe xuống trước thì chỉ có chân bên liệt chịu trọng lượng, rất nguy hiểm.\n2: Khi xuống, để phòng bị ngã, nhân viên đứng phía trước bên liệt (thấp hơn 1 bậc). Đứng phía sau là vị trí khi đi lên.\n4: Bên trái là bên khỏe. Phải đứng trước bên liệt (bên phải), nơi dễ mất thăng bằng.\n5: Phải chống gậy trước để có điểm tựa rồi mới hạ chân.',
    vocab: [
      { w: '階段', r: 'かいだん', vi: 'cầu thang' },
      { w: '前方', r: 'ぜんぽう', vi: 'phía trước' },
      { w: '後方', r: 'こうほう', vi: 'phía sau' }
    ]
  },
  {
    id: 'seikatsu-012',
    subject: 'seikatsu',
    level: 1,
    tags: ['視覚障害', '歩行介助'],
    q: '{視覚|しかく}{障害|しょうがい}のある{人|ひと}の{歩行|ほこう}を{介助|かいじょ}する{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách THÍCH HỢP NHẤT để hỗ trợ đi bộ cho người khiếm thị.',
    options: [
      '{介護|かいご}{福祉士|ふくしし}は{利用者|りようしゃ}の{後|うし}ろに{立|た}ち、{背中|せなか}を{押|お}して{誘導|ゆうどう}する。',
      '{利用者|りようしゃ}の{手首|てくび}をつかんで{引|ひ}っ{張|ぱ}る。',
      '{階段|かいだん}の{手前|てまえ}では{止|と}まらずに、そのまま{上|のぼ}り{始|はじ}める。',
      '{狭|せま}い{通路|つうろ}では、{横|よこ}に{並|なら}んだまま{通|とお}る。',
      '{介護|かいご}{福祉士|ふくしし}は{利用者|りようしゃ}の{半歩|はんぽ}{前|まえ}に{立|た}ち、{肘|ひじ}の{少|すこ}し{上|うえ}をつかんでもらう。'
    ],
    options_vi: [
      'Nhân viên đứng sau lưng người khiếm thị, đẩy lưng để dẫn đường.',
      'Nắm cổ tay người khiếm thị kéo đi.',
      'Không dừng trước cầu thang mà cứ thế bắt đầu đi lên.',
      'Ở lối đi hẹp vẫn đi song song cạnh nhau.',
      'Nhân viên đứng trước người khiếm thị nửa bước, để họ nắm vào chỗ hơi cao hơn khuỷu tay mình.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。介護福祉士は利用者の半歩前（斜め前）に立ち、肘の少し上を軽く握ってもらう。介護者の動きが腕を通して伝わり、利用者は安心して歩ける。\n1：後ろから押されると進行方向が分からず、恐怖感を与える。\n2：手首を引っ張ると利用者が受け身になり、不安定で危険である。\n3：階段や段差の手前では一度止まり、上りか下りかを伝えてから進む。\n4：狭い通路では、介護者が腕を背中側に回して合図し、利用者が後ろに入って一列になって進む。',
    exp_vi: 'Đáp án đúng là 5. Nhân viên đứng trước người khiếm thị nửa bước (chếch phía trước), để họ nắm nhẹ chỗ hơi cao hơn khuỷu tay. Chuyển động của người dẫn truyền qua cánh tay nên người khiếm thị đi lại yên tâm.\n1: Bị đẩy từ phía sau thì không biết hướng đi, gây sợ hãi.\n2: Kéo cổ tay khiến người khiếm thị bị động, không vững và nguy hiểm.\n3: Trước cầu thang hoặc bậc phải dừng lại một lần, báo là lên hay xuống rồi mới đi tiếp.\n4: Ở lối hẹp, người dẫn đưa tay ra sau lưng làm tín hiệu, người khiếm thị lùi ra phía sau và đi thành một hàng.',
    vocab: [
      { w: '視覚障害', r: 'しかくしょうがい', vi: 'khiếm thị' },
      { w: '誘導', r: 'ゆうどう', vi: 'dẫn đường' },
      { w: '半歩', r: 'はんぽ', vi: 'nửa bước' }
    ]
  },
  {
    id: 'seikatsu-013',
    subject: 'seikatsu',
    level: 2,
    tags: ['褥瘡予防'],
    q: '{褥瘡|じょくそう}の{予防|よぼう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT để phòng ngừa loét do tì đè (褥瘡).',
    options: [
      'ベッドの{背|せ}{上|あ}げをした{後|あと}は、{背抜|せぬ}きを{行|おこな}う。',
      '{仙骨部|せんこつぶ}に{発赤|ほっせき}があるときは、その{部位|ぶい}をマッサージする。',
      '{円座|えんざ}を{使用|しよう}して{除圧|じょあつ}する。',
      '{皮膚|ひふ}は{湿|しめ}った{状態|じょうたい}に{保|たも}つ。',
      '{同|おな}じ{体位|たいい}を{長時間|ちょうじかん}{保|たも}つ。'
    ],
    options_vi: [
      'Sau khi nâng phần lưng giường (背上げ), thực hiện "rút lưng" (背抜き) để giải phóng lực kéo trượt.',
      'Khi vùng xương cùng bị đỏ da, xoa bóp vùng đó.',
      'Dùng đệm tròn (円座) để giảm áp lực.',
      'Giữ da ở trạng thái ẩm ướt.',
      'Giữ cùng một tư thế trong thời gian dài.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。ベッドの背上げをすると、身体がずり落ちて背部や仙骨部の皮膚に「ずれ」が生じる。背上げ後に背中をいったんベッドから離す「背抜き」を行うと、ずれや圧迫が解消され褥瘡予防になる。\n2：発赤部位のマッサージは組織を傷つけ、悪化させるおそれがあるため行わない。\n3：円座は接触部の周囲を圧迫して血流を妨げるため、使用しない。体圧分散寝具を用いる。\n4：湿潤した皮膚は傷つきやすい。清潔を保ち、適度に乾燥させる。\n5：同一体位の長時間保持は褥瘡の原因となる。定期的に体位変換を行う。',
    exp_vi: 'Đáp án đúng là 1. Khi nâng lưng giường, cơ thể trượt xuống làm da vùng lưng, xương cùng bị "kéo lệch" (ずれ). Sau khi nâng, tách lưng khỏi giường một lần (背抜き) để giải phóng lực kéo lệch và chèn ép, giúp phòng loét.\n2: Xoa bóp vùng da đỏ có thể làm tổn thương mô và làm nặng thêm, nên không làm.\n3: Đệm tròn chèn ép vùng xung quanh, cản trở lưu thông máu nên không dùng. Hãy dùng đệm/nệm phân tán áp lực.\n4: Da ẩm ướt dễ bị tổn thương. Giữ sạch và khô vừa phải.\n5: Giữ một tư thế lâu là nguyên nhân gây loét. Cần thay đổi tư thế định kỳ.',
    vocab: [
      { w: '褥瘡', r: 'じょくそう', vi: 'loét do tì đè' },
      { w: '仙骨部', r: 'せんこつぶ', vi: 'vùng xương cùng' },
      { w: '発赤', r: 'ほっせき', vi: 'đỏ da' },
      { w: '体圧分散', r: 'たいあつぶんさん', vi: 'phân tán áp lực cơ thể' }
    ]
  },
  {
    id: 'seikatsu-014',
    subject: 'seikatsu',
    level: 2,
    tags: ['起き上がり', '片麻痺', '自立支援'],
    q: 'Dさん（72{歳|さい}、{男性|だんせい}）は{右|みぎ}{片麻痺|かたまひ}がある。{仰臥位|ぎょうがい}から{端座位|たんざい}になる{際|さい}、できるだけ{自分|じぶん}の{力|ちから}で{起|お}き{上|あ}がれるように{支援|しえん}したい。{介護|かいご}{福祉士|ふくしし}の{声|こえ}かけとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông D (72 tuổi, nam) bị liệt nửa người bên phải. Khi chuyển từ nằm ngửa sang ngồi mép giường, nhân viên muốn hỗ trợ để ông tự ngồi dậy bằng sức mình càng nhiều càng tốt. Hãy chọn 1 lời hướng dẫn THÍCH HỢP NHẤT của 介護福祉士.',
    options: [
      '「{右側|みぎがわ}を{下|した}にして{横向|よこむ}きになってから{起|お}き{上|あ}がりましょう」',
      '「{右|みぎ}の{足|あし}で{左|ひだり}の{足|あし}をすくって、ベッドの{端|はし}に{下|お}ろしましょう」',
      '「{両足|りょうあし}を{伸|の}ばしたまま、{勢|いきお}いをつけて{起|お}き{上|あ}がりましょう」',
      '「{左|ひだり}の{足|あし}を{右|みぎ}の{足|あし}の{下|した}に{入|い}れて、{左側|ひだりがわ}を{下|した}にして{横向|よこむ}きになりましょう」',
      '「{起|お}き{上|あ}がったら、{足|あし}の{裏|うら}を{床|ゆか}につけずに{座|すわ}りましょう」'
    ],
    options_vi: [
      '"Ông hãy nằm nghiêng với bên phải ở dưới rồi ngồi dậy nhé."',
      '"Ông dùng chân phải móc chân trái rồi đưa xuống mép giường nhé."',
      '"Ông cứ duỗi thẳng hai chân, lấy đà mà ngồi bật dậy nhé."',
      '"Ông luồn chân trái xuống dưới chân phải, rồi nằm nghiêng với bên trái ở dưới nhé."',
      '"Ngồi dậy xong thì ông ngồi mà không cần đặt bàn chân xuống sàn nhé."'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。片麻痺のある人が自力で起き上がるときは、健側（左）の足を患側（右）の足の下に入れて患側の足を支えながら動かし、健側を下にした側臥位になる。その後、健側の肘・手をついて上体を起こす。\n1：麻痺側を下にすると、麻痺側の上肢で身体を支えられず、肩を傷める危険もある。\n2：麻痺側の足では健側の足を動かせない。健側の足で患側の足をすくう。\n3：勢いをつけた起き上がりはバランスを崩しやすく危険である。\n5：端座位では足底を床につけると姿勢が安定する。',
    exp_vi: 'Đáp án đúng là 4. Khi người liệt nửa người tự ngồi dậy, luồn chân bên khỏe (trái) xuống dưới chân bên liệt (phải) để đỡ và di chuyển chân liệt, rồi nằm nghiêng với bên khỏe ở dưới. Sau đó chống khuỷu tay, bàn tay bên khỏe để nâng thân trên dậy.\n1: Nằm với bên liệt ở dưới thì tay bên liệt không chống đỡ được cơ thể, còn có nguy cơ tổn thương vai.\n2: Chân bên liệt không thể di chuyển chân khỏe. Phải dùng chân khỏe móc chân bên liệt.\n3: Lấy đà để bật dậy dễ mất thăng bằng, nguy hiểm.\n5: Khi ngồi mép giường, đặt bàn chân chạm sàn thì tư thế mới vững.',
    vocab: [
      { w: '端座位', r: 'たんざい', vi: 'tư thế ngồi mép giường' },
      { w: '起き上がり', r: 'おきあがり', vi: 'ngồi dậy' },
      { w: '足底', r: 'そくてい', vi: 'lòng bàn chân' }
    ]
  },
  {
    id: 'seikatsu-015',
    subject: 'seikatsu',
    level: 2,
    tags: ['福祉用具', '歩行器', '杖'],
    q: '{福祉|ふくし}{用具|ようぐ}の{使用|しよう}{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách sử dụng dụng cụ phúc lợi THÍCH HỢP NHẤT.',
    options: [
      'T{字|じ}{杖|づえ}は、{片麻痺|かたまひ}のある{人|ひと}の{麻痺|まひ}{側|そく}の{手|て}に{持|も}たせる。',
      '{固定|こてい}{型|がた}{歩行器|ほこうき}は、{両手|りょうて}で{持|も}ち{上|あ}げて{前|まえ}に{出|だ}してから{足|あし}を{踏|ふ}み{出|だ}す。',
      '{杖|つえ}の{長|なが}さは、{立|た}った{状態|じょうたい}で{利用者|りようしゃ}の{肩|かた}の{高|たか}さに{合|あ}わせる。',
      'スライディングボードは、{座位|ざい}を{保|たも}てない{人|ひと}の{移乗|いじょう}に{適|てき}している。',
      '{多点|たてん}{杖|づえ}は、T{字|じ}{杖|づえ}よりも{安定性|あんていせい}が{低|ひく}い。'
    ],
    options_vi: [
      'Cho người liệt nửa người cầm gậy chữ T ở tay bên liệt.',
      'Khung tập đi cố định: dùng hai tay nhấc lên, đặt ra phía trước rồi mới bước chân.',
      'Chiều dài gậy chỉnh bằng độ cao vai của người dùng khi đứng.',
      'Tấm trượt (スライディングボード) phù hợp để chuyển chỗ cho người không giữ được tư thế ngồi.',
      'Gậy nhiều chân (多点杖) kém vững hơn gậy chữ T.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。固定型歩行器（ピックアップ型）は車輪がないため、両手で持ち上げて前方に置き、歩行器で身体を支えながら足を踏み出す。\n1：杖は健側の手に持つ。麻痺側では杖を操作できず支えにならない。\n3：杖の長さは、立位で大腿骨大転子の高さ（肘が軽く曲がる程度）に合わせる。肩の高さでは長すぎる。\n4：スライディングボードは、座位を保持できる人が座ったまま滑るように移乗するための用具である。\n5：多点杖は支持面が広く、T字杖より安定性が高い。',
    exp_vi: 'Đáp án đúng là 2. Khung tập đi cố định (loại nhấc lên – ピックアップ型) không có bánh xe, nên dùng hai tay nhấc lên đặt ra trước, rồi vừa dựa vào khung vừa bước chân.\n1: Gậy cầm ở tay bên khỏe. Tay bên liệt không điều khiển được gậy nên không thể làm điểm tựa.\n3: Chiều dài gậy chỉnh bằng độ cao mấu chuyển lớn xương đùi khi đứng (khuỷu tay hơi gập). Ngang vai là quá dài.\n4: Tấm trượt là dụng cụ để người giữ được tư thế ngồi trượt sang chỗ khác trong khi vẫn ngồi.\n5: Gậy nhiều chân có mặt đế rộng nên vững hơn gậy chữ T.',
    vocab: [
      { w: '固定型歩行器', r: 'こていがたほこうき', vi: 'khung tập đi cố định' },
      { w: '多点杖', r: 'たてんづえ', vi: 'gậy nhiều chân' },
      { w: '座位', r: 'ざい', vi: 'tư thế ngồi' }
    ]
  }
]);
