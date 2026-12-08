KQ.addQuestions([
  {
    id: 'ninchi-001',
    subject: 'ninchi',
    level: 1,
    tags: ['認知症の定義'],
    q: '{認知症|にんちしょう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về sa sút trí tuệ (認知症).',
    options: [
      '{生|う}まれつき{知的|ちてき}{機能|きのう}が{低|ひく}い{状態|じょうたい}も{含|ふく}まれる。',
      '{加齢|かれい}によるもの{忘|わす}れと{同|おな}じものである。',
      '{意識|いしき}{障害|しょうがい}がある{状態|じょうたい}で{診断|しんだん}される。',
      'いったん{正常|せいじょう}に{発達|はったつ}した{認知|にんち}{機能|きのう}が{低下|ていか}し、{日常|にちじょう}{生活|せいかつ}に{支障|ししょう}をきたした{状態|じょうたい}である。',
      '{原因|げんいん}{疾患|しっかん}にかかわらず、{治療|ちりょう}によって{改善|かいぜん}することはない。'
    ],
    options_vi: [
      'Bao gồm cả tình trạng chức năng trí tuệ thấp bẩm sinh.',
      'Giống với chứng hay quên do tuổi già.',
      'Được chẩn đoán trong tình trạng có rối loạn ý thức.',
      'Là tình trạng chức năng nhận thức đã từng phát triển bình thường bị suy giảm, gây trở ngại cho sinh hoạt hằng ngày.',
      'Bất kể bệnh nguyên nhân là gì, không thể cải thiện bằng điều trị.'
    ],
    answer: 3,
    exp: '正解は4。認知症とは、いったん正常に発達した認知機能が、脳の病気などによって後天的に低下し、日常生活や社会生活に支障をきたした状態をいう。\n1：生まれつき、または発達期に知的機能の障害が生じる状態は知的障害であり、認知症には含まれない。\n2：加齢によるもの忘れは体験の一部を忘れるもので、本人に自覚があり、日常生活への支障はほとんどない。認知症では体験全体を忘れ、生活に支障が生じる。\n3：認知症は意識が清明な状態で診断される。意識障害がある場合はせん妄などとの区別が必要である。\n5：正常圧水頭症や慢性硬膜下血腫、甲状腺機能低下症などによる認知症は、治療によって改善が期待できる。',
    exp_vi: 'Đáp án đúng là 4. Sa sút trí tuệ là tình trạng chức năng nhận thức đã từng phát triển bình thường bị suy giảm về sau (mắc phải) do bệnh lý ở não..., gây trở ngại cho sinh hoạt hằng ngày và sinh hoạt xã hội.\n1: Tình trạng suy giảm chức năng trí tuệ bẩm sinh hoặc trong thời kỳ phát triển là khuyết tật trí tuệ (知的障害), không thuộc sa sút trí tuệ.\n2: Hay quên do tuổi già là quên một phần trải nghiệm, bản thân có ý thức về việc quên và hầu như không ảnh hưởng sinh hoạt. Sa sút trí tuệ thì quên toàn bộ trải nghiệm và gây trở ngại cho sinh hoạt.\n3: Sa sút trí tuệ được chẩn đoán khi ý thức tỉnh táo. Khi có rối loạn ý thức cần phân biệt với mê sảng (せん妄)...\n5: Sa sút trí tuệ do não úng thủy áp lực bình thường, tụ máu dưới màng cứng mạn tính, suy giáp... có thể cải thiện nhờ điều trị.',
    vocab: [
      { w: '認知機能', r: 'にんちきのう', vi: 'chức năng nhận thức' },
      { w: '後天的', r: 'こうてんてき', vi: 'mắc phải về sau (không bẩm sinh)' },
      { w: '意識障害', r: 'いしきしょうがい', vi: 'rối loạn ý thức' }
    ]
  },
  {
    id: 'ninchi-002',
    subject: 'ninchi',
    level: 1,
    tags: ['中核症状', 'BPSD'],
    q: '{認知症|にんちしょう}の{中核|ちゅうかく}{症状|しょうじょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT là triệu chứng cốt lõi (中核症状) của sa sút trí tuệ.',
    options: [
      '{幻覚|げんかく}',
      '{抑|よく}うつ',
      '{実行|じっこう}{機能|きのう}{障害|しょうがい}',
      '{物|もの}{盗|と}られ{妄想|もうそう}',
      '{介護|かいご}への{抵抗|ていこう}'
    ],
    options_vi: [
      'Ảo giác',
      'Trầm uất',
      'Rối loạn chức năng thực hiện (実行機能障害)',
      'Hoang tưởng bị lấy cắp đồ (物盗られ妄想)',
      'Kháng cự lại việc chăm sóc'
    ],
    answer: 2,
    exp: '正解は3。中核症状は、脳の神経細胞の障害によって直接起こる症状で、記憶障害、見当識障害、実行機能障害、失語・失行・失認、判断力の低下などがある。実行機能障害は、計画を立てて順序よく物事を行うことができなくなる障害である（料理の手順がわからなくなる等）。\n1：幻覚はBPSD（行動・心理症状）である。\n2：抑うつはBPSDである。\n4：物盗られ妄想はBPSDである。\n5：介護への抵抗はBPSDである。BPSDは、中核症状に本人の性格や心理状態、環境、人間関係などが影響して現れる。',
    exp_vi: 'Đáp án đúng là 3. Triệu chứng cốt lõi là triệu chứng xảy ra trực tiếp do tổn thương tế bào thần kinh não, gồm rối loạn trí nhớ, rối loạn định hướng, rối loạn chức năng thực hiện, mất ngôn ngữ - mất dùng động tác - mất nhận biết, giảm khả năng phán đoán... Rối loạn chức năng thực hiện là không thể lập kế hoạch và làm việc theo trình tự (ví dụ: không biết các bước nấu ăn).\n1: Ảo giác là BPSD (triệu chứng hành vi - tâm lý).\n2: Trầm uất là BPSD.\n4: Hoang tưởng bị lấy cắp đồ là BPSD.\n5: Kháng cự việc chăm sóc là BPSD. BPSD xuất hiện khi tính cách, trạng thái tâm lý, môi trường, quan hệ con người... của người bệnh tác động lên triệu chứng cốt lõi.',
    vocab: [
      { w: '中核症状', r: 'ちゅうかくしょうじょう', vi: 'triệu chứng cốt lõi' },
      { w: '実行機能障害', r: 'じっこうきのうしょうがい', vi: 'rối loạn chức năng thực hiện' },
      { w: '行動・心理症状', r: 'こうどう・しんりしょうじょう', vi: 'triệu chứng hành vi - tâm lý (BPSD)' }
    ]
  },
  {
    id: 'ninchi-003',
    subject: 'ninchi',
    level: 2,
    tags: ['中核症状', '失行', '事例'],
    q: 'Bさん（78{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{手足|てあし}に{麻痺|まひ}はないが、{上着|うわぎ}の{袖|そで}に{足|あし}を{入|い}れようとしたり、{前後|ぜんご}を{逆|ぎゃく}に{着|き}ようとしたりして、{一人|ひとり}で{服|ふく}を{着|き}ることができなくなった。Bさんにみられる{症状|しょうじょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà B (78 tuổi, nữ, sa sút trí tuệ kiểu Alzheimer) không bị liệt tay chân nhưng cố cho chân vào tay áo khoác, hoặc mặc ngược trước sau, và không còn tự mặc quần áo được. Hãy chọn 1 triệu chứng THÍCH HỢP NHẤT ở bà B.',
    options: [
      '{失語|しつご}',
      '{失認|しつにん}',
      '{見当識|けんとうしき}{障害|しょうがい}',
      '{記憶|きおく}{障害|しょうがい}',
      '{着衣|ちゃくい}{失行|しっこう}'
    ],
    options_vi: [
      'Mất ngôn ngữ (失語)',
      'Mất nhận biết (失認)',
      'Rối loạn định hướng (見当識障害)',
      'Rối loạn trí nhớ (記憶障害)',
      'Mất dùng động tác mặc áo (着衣失行)'
    ],
    answer: 4,
    exp: '正解は5。失行とは、手足の麻痺などの運動機能の障害がないのに、目的に沿った動作ができなくなる状態をいう。服を正しく着られなくなるのは着衣失行である。\n1：失語は、言葉を話す・理解する・読む・書くなどの言語機能が障害された状態である。\n2：失認は、視覚や聴覚などの感覚機能に問題がないのに、対象が何であるかを認識できない状態である。\n3：見当識障害は、時間・場所・人物などがわからなくなる状態である。\n4：記憶障害は、新しいことを覚えられない、覚えたことを思い出せない状態であり、服の着方の動作ができないこととは異なる。',
    exp_vi: 'Đáp án đúng là 5. Mất dùng động tác (失行) là tình trạng không thể thực hiện động tác theo mục đích dù không có rối loạn chức năng vận động như liệt tay chân. Không mặc được quần áo đúng cách là mất dùng động tác mặc áo.\n1: Mất ngôn ngữ là tình trạng chức năng ngôn ngữ như nói, hiểu, đọc, viết bị tổn thương.\n2: Mất nhận biết là tình trạng không nhận ra vật là gì dù chức năng cảm giác như thị giác, thính giác không có vấn đề.\n3: Rối loạn định hướng là tình trạng không biết thời gian, nơi chốn, con người...\n4: Rối loạn trí nhớ là không nhớ được điều mới hoặc không nhớ lại được điều đã nhớ, khác với việc không thực hiện được động tác mặc quần áo.',
    vocab: [
      { w: '失行', r: 'しっこう', vi: 'mất dùng động tác (apraxia)' },
      { w: '失認', r: 'しつにん', vi: 'mất nhận biết (agnosia)' },
      { w: '失語', r: 'しつご', vi: 'mất ngôn ngữ (aphasia)' },
      { w: '麻痺', r: 'まひ', vi: 'liệt' }
    ]
  },
  {
    id: 'ninchi-004',
    subject: 'ninchi',
    level: 2,
    tags: ['BPSD', '物盗られ妄想', '事例'],
    q: 'Cさん（83{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{自宅|じたく}で{長男|ちょうなん}{夫婦|ふうふ}と{暮|く}らしている。{訪問|ほうもん}{介護|かいご}{員|いん}が{訪問|ほうもん}すると、「{財布|さいふ}がない。{嫁|よめ}が{盗|と}ったに{違|ちが}いない」と{興奮|こうふん}して{訴|うった}えた。{訪問|ほうもん}{介護|かいご}{員|いん}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà C (83 tuổi, nữ, sa sút trí tuệ kiểu Alzheimer) sống tại nhà cùng vợ chồng con trai trưởng. Khi nhân viên chăm sóc tại nhà đến thăm, bà kích động than phiền: "Mất ví rồi. Chắc chắn là con dâu lấy". Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc tại nhà.',
    options: [
      '「お{嫁|よめ}さんが{盗|と}るはずはありません」と{否定|ひてい}する。',
      '「それは{心配|しんぱい}ですね。{一緒|いっしょ}に{探|さが}しましょう」と{声|こえ}をかける。',
      '{長男|ちょうなん}の{妻|つま}に、Cさんに{謝|あやま}るよう{伝|つた}える。',
      '{訴|うった}えには{触|ふ}れずに、{予定|よてい}していた{家事|かじ}を{始|はじ}める。',
      '{財布|さいふ}を{見|み}つけたら、「ここにあったでしょう」と{指摘|してき}して{手渡|てわた}す。'
    ],
    options_vi: [
      'Phủ nhận: "Con dâu bà không thể lấy được đâu".',
      'Nói: "Vậy thì lo lắng quá nhỉ. Chúng ta cùng tìm nhé".',
      'Bảo vợ của con trai trưởng xin lỗi bà C.',
      'Không đề cập đến lời than phiền, bắt đầu làm việc nhà như đã định.',
      'Khi tìm thấy ví thì chỉ ra "Nó ở đây đấy thôi" và đưa cho bà.'
    ],
    answer: 1,
    exp: '正解は2。物盗られ妄想は、アルツハイマー型認知症の初期に多くみられ、身近な介護者が対象になりやすい。まずは「ない」ことへの不安な気持ちを受け止め、否定せずに一緒に探すことが適切である。\n1：否定すると、Cさんは自分の訴えを受け入れてもらえないと感じ、不信感や興奮が強まるおそれがある。\n3：盗っていない家族に謝らせることは、家族に不要な負担をかけ、妄想を事実として扱うことにもなる。\n4：訴えを無視すると、Cさんの不安は解消されない。\n5：介護者が見つけて指摘すると、「やはりこの人が隠した」と思われることがある。本人が自分で見つけられるよう、さりげなく誘導するのがよい。',
    exp_vi: 'Đáp án đúng là 2. Hoang tưởng bị lấy cắp đồ thường gặp ở giai đoạn đầu của sa sút trí tuệ kiểu Alzheimer, và người chăm sóc thân cận dễ trở thành đối tượng bị nghi. Trước hết nên đón nhận cảm giác lo lắng vì "mất đồ", không phủ nhận và cùng tìm.\n1: Nếu phủ nhận, bà C sẽ cảm thấy lời mình không được chấp nhận, có thể làm tăng sự nghi ngờ và kích động.\n3: Bắt người nhà không lấy phải xin lỗi sẽ tạo gánh nặng không cần thiết cho gia đình, đồng thời coi hoang tưởng như sự thật.\n4: Phớt lờ lời than phiền thì nỗi lo của bà C không được giải tỏa.\n5: Nếu người chăm sóc tìm thấy và chỉ ra, bà có thể nghĩ "quả nhiên người này đã giấu". Nên khéo léo hướng dẫn để chính bà tự tìm thấy.',
    vocab: [
      { w: '物盗られ妄想', r: 'ものとられもうそう', vi: 'hoang tưởng bị lấy cắp đồ' },
      { w: '否定', r: 'ひてい', vi: 'phủ nhận' },
      { w: '興奮', r: 'こうふん', vi: 'kích động' }
    ]
  },
  {
    id: 'ninchi-005',
    subject: 'ninchi',
    level: 2,
    tags: ['アルツハイマー型認知症'],
    q: 'アルツハイマー{型|がた}{認知症|にんちしょう}の{特徴|とくちょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT là đặc điểm của sa sút trí tuệ kiểu Alzheimer.',
    options: [
      '{初期|しょき}から{近時|きんじ}{記憶|きおく}の{障害|しょうがい}がみられる。',
      '{症状|しょうじょう}は{階段状|かいだんじょう}に{進行|しんこう}する。',
      '{初期|しょき}から{具体的|ぐたいてき}な{幻視|げんし}が{目立|めだ}つ。',
      '{記憶|きおく}{障害|しょうがい}があっても{判断力|はんだんりょく}は{保|たも}たれる「まだら{認知症|にんちしょう}」がみられる。',
      '{前頭葉|ぜんとうよう}と{側頭葉|そくとうよう}の{前方|ぜんぽう}に{限局|げんきょく}した{萎縮|いしゅく}が{特徴的|とくちょうてき}である。'
    ],
    options_vi: [
      'Rối loạn trí nhớ gần (近時記憶) xuất hiện ngay từ giai đoạn đầu.',
      'Triệu chứng tiến triển theo hình bậc thang.',
      'Ảo thị cụ thể nổi bật ngay từ giai đoạn đầu.',
      'Có "sa sút trí tuệ loang lổ" (まだら認知症): dù có rối loạn trí nhớ nhưng khả năng phán đoán vẫn được giữ.',
      'Đặc trưng là teo khu trú ở thùy trán và phần trước thùy thái dương.'
    ],
    answer: 0,
    exp: '正解は1。アルツハイマー型認知症は、海馬を中心とした脳の萎縮がみられ、初期から近時記憶（数分〜数日前の出来事の記憶）の障害が目立つ。症状は緩やかに進行し、見当識障害は一般に時間、場所、人物の順に進む。\n2：階段状に進行するのは血管性認知症である。\n3：初期から具体的な幻視が目立つのはレビー小体型認知症である。\n4：「まだら認知症」は血管性認知症の特徴である。\n5：前頭葉と側頭葉前方の限局した萎縮は前頭側頭型認知症の特徴である。',
    exp_vi: 'Đáp án đúng là 1. Sa sút trí tuệ kiểu Alzheimer có teo não chủ yếu ở hồi hải mã (海馬), rối loạn trí nhớ gần (ký ức về sự việc vài phút đến vài ngày trước) nổi bật từ giai đoạn đầu. Triệu chứng tiến triển từ từ; rối loạn định hướng thường tiến triển theo thứ tự thời gian → nơi chốn → con người.\n2: Tiến triển hình bậc thang là sa sút trí tuệ mạch máu.\n3: Ảo thị cụ thể nổi bật từ giai đoạn đầu là sa sút trí tuệ thể Lewy.\n4: "Sa sút trí tuệ loang lổ" là đặc điểm của sa sút trí tuệ mạch máu.\n5: Teo khu trú ở thùy trán và phần trước thùy thái dương là đặc điểm của sa sút trí tuệ thùy trán - thái dương.',
    vocab: [
      { w: '近時記憶', r: 'きんじきおく', vi: 'trí nhớ gần' },
      { w: '海馬', r: 'かいば', vi: 'hồi hải mã' },
      { w: '萎縮', r: 'いしゅく', vi: 'teo' }
    ]
  },
  {
    id: 'ninchi-006',
    subject: 'ninchi',
    level: 2,
    tags: ['血管性認知症'],
    q: '{血管性|けっかんせい}{認知症|にんちしょう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về sa sút trí tuệ mạch máu (血管性認知症).',
    options: [
      '{認知|にんち}{機能|きのう}が{全般的|ぜんぱんてき}に{均一|きんいつ}に{低下|ていか}する。',
      '{高血圧|こうけつあつ}や{糖尿病|とうにょうびょう}は{危険|きけん}{因子|いんし}にならない。',
      '{症状|しょうじょう}は{発症|はっしょう}{時|じ}から{緩|ゆる}やかに、{一定|いってい}の{速|はや}さで{進行|しんこう}する。',
      '{感情|かんじょう}{失禁|しっきん}がみられることがある。',
      '{脳|のう}の{神経|しんけい}{細胞|さいぼう}にレビー{小体|しょうたい}が{出現|しゅつげん}することで{起|お}こる。'
    ],
    options_vi: [
      'Chức năng nhận thức suy giảm đồng đều trên toàn bộ.',
      'Tăng huyết áp và đái tháo đường không phải là yếu tố nguy cơ.',
      'Triệu chứng tiến triển từ từ với tốc độ ổn định ngay từ khi khởi phát.',
      'Có thể thấy mất kiểm soát cảm xúc (感情失禁).',
      'Xảy ra do thể Lewy xuất hiện trong tế bào thần kinh não.'
    ],
    answer: 3,
    exp: '正解は4。血管性認知症は脳梗塞や脳出血などの脳血管障害によって起こり、わずかな刺激で泣いたり笑ったりする感情失禁がみられることがある。片麻痺や言語障害などの神経症状を伴うことも多い。\n1：障害された部位によって、低下する機能とそうでない機能があり、「まだら認知症」と呼ばれる。\n2：高血圧、糖尿病、脂質異常症などの生活習慣病は脳血管障害の危険因子であり、その管理が予防・再発防止に重要である。\n3：脳血管障害の発作が起こるたびに悪化するため、症状は階段状に進行することが多い。\n5：レビー小体が出現するのはレビー小体型認知症である。',
    exp_vi: 'Đáp án đúng là 4. Sa sút trí tuệ mạch máu xảy ra do bệnh mạch máu não như nhồi máu não, xuất huyết não; có thể thấy mất kiểm soát cảm xúc, tức chỉ cần kích thích nhỏ cũng khóc hoặc cười. Thường kèm các triệu chứng thần kinh như liệt nửa người, rối loạn ngôn ngữ.\n1: Tùy vị trí tổn thương mà có chức năng bị suy giảm và chức năng không bị, gọi là "sa sút trí tuệ loang lổ".\n2: Các bệnh lối sống như tăng huyết áp, đái tháo đường, rối loạn lipid máu là yếu tố nguy cơ của bệnh mạch máu não; kiểm soát chúng rất quan trọng để phòng ngừa và phòng tái phát.\n3: Mỗi lần có cơn bệnh mạch máu não thì triệu chứng nặng lên, nên thường tiến triển theo hình bậc thang.\n5: Thể Lewy xuất hiện là ở sa sút trí tuệ thể Lewy.',
    vocab: [
      { w: '感情失禁', r: 'かんじょうしっきん', vi: 'mất kiểm soát cảm xúc' },
      { w: 'まだら認知症', r: 'まだらにんちしょう', vi: 'sa sút trí tuệ loang lổ' },
      { w: '脳血管障害', r: 'のうけっかんしょうがい', vi: 'bệnh mạch máu não' }
    ]
  },
  {
    id: 'ninchi-007',
    subject: 'ninchi',
    level: 2,
    tags: ['レビー小体型認知症', '事例'],
    q: 'Dさん（76{歳|さい}、{男性|だんせい}）は、{最近|さいきん}、「{部屋|へや}の{隅|すみ}に{知|し}らない{子|こ}どもが{座|すわ}っている」と{言|い}うようになった。また、{小刻|こきざ}みに{歩|ある}くようになり、{頭|あたま}がはっきりしている{日|ひ}とぼんやりしている{日|ひ}の{差|さ}が{大|おお}きい。Dさんに{考|かんが}えられる{疾患|しっかん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông D (76 tuổi, nam) gần đây bắt đầu nói "Có đứa trẻ lạ đang ngồi ở góc phòng". Ngoài ra ông đi bước nhỏ (小刻み歩行), và có sự khác biệt lớn giữa ngày đầu óc minh mẫn và ngày lơ mơ. Hãy chọn 1 bệnh THÍCH HỢP NHẤT có thể nghĩ đến ở ông D.',
    options: [
      'アルツハイマー{型|がた}{認知症|にんちしょう}',
      '{血管性|けっかんせい}{認知症|にんちしょう}',
      'レビー{小体|しょうたい}{型|がた}{認知症|にんちしょう}',
      '{前頭|ぜんとう}{側頭|そくとう}{型|がた}{認知症|にんちしょう}',
      '{正常|せいじょう}{圧|あつ}{水頭症|すいとうしょう}'
    ],
    options_vi: [
      'Sa sút trí tuệ kiểu Alzheimer',
      'Sa sút trí tuệ mạch máu',
      'Sa sút trí tuệ thể Lewy (レビー小体型認知症)',
      'Sa sút trí tuệ thùy trán - thái dương',
      'Não úng thủy áp lực bình thường (正常圧水頭症)'
    ],
    answer: 2,
    exp: '正解は3。レビー小体型認知症は、具体的でありありとした幻視、パーキンソン症状（小刻み歩行、筋固縮、動作緩慢など）、認知機能の変動（日や時間によって状態が大きく変わる）が特徴である。レム睡眠行動障害を伴うことも多い。\n1：アルツハイマー型認知症は記憶障害から始まることが多く、初期に幻視やパーキンソン症状が目立つことは少ない。\n2：血管性認知症では歩行障害がみられることはあるが、具体的な幻視や認知機能の大きな日内・日間変動は特徴ではない。\n4：前頭側頭型認知症は、人格変化、脱抑制、常同行動などが特徴である。\n5：正常圧水頭症は、歩行障害、尿失禁、認知機能障害が三大症状であり、幻視は特徴ではない。',
    exp_vi: 'Đáp án đúng là 3. Sa sút trí tuệ thể Lewy có đặc điểm là ảo thị cụ thể, sống động; triệu chứng Parkinson (đi bước nhỏ, cứng cơ, cử động chậm...); và dao động chức năng nhận thức (trạng thái thay đổi lớn tùy ngày, tùy giờ). Thường kèm rối loạn hành vi giấc ngủ REM.\n1: Sa sút trí tuệ kiểu Alzheimer thường bắt đầu bằng rối loạn trí nhớ, ít khi ảo thị hay triệu chứng Parkinson nổi bật ở giai đoạn đầu.\n2: Sa sút trí tuệ mạch máu có thể có rối loạn dáng đi, nhưng ảo thị cụ thể và dao động lớn chức năng nhận thức không phải đặc điểm.\n4: Sa sút trí tuệ thùy trán - thái dương có đặc điểm là thay đổi nhân cách, mất ức chế, hành vi rập khuôn...\n5: Não úng thủy áp lực bình thường có ba triệu chứng chính là rối loạn dáng đi, tiểu không tự chủ và suy giảm nhận thức; ảo thị không phải đặc điểm.',
    vocab: [
      { w: '幻視', r: 'げんし', vi: 'ảo thị (nhìn thấy thứ không có)' },
      { w: '小刻み歩行', r: 'こきざみほこう', vi: 'đi bước nhỏ' },
      { w: 'レビー小体', r: 'レビーしょうたい', vi: 'thể Lewy' }
    ]
  },
  {
    id: 'ninchi-008',
    subject: 'ninchi',
    level: 2,
    tags: ['レビー小体型認知症', 'レム睡眠行動障害'],
    q: 'レビー{小体|しょうたい}{型|がた}{認知症|にんちしょう}の{人|ひと}への{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT đối với người bị sa sút trí tuệ thể Lewy.',
    options: [
      'パーキンソン{症状|しょうじょう}による{転倒|てんとう}に{注意|ちゅうい}し、{歩行|ほこう}{時|じ}の{見守|みまも}りを{行|おこな}う。',
      '{幻視|げんし}の{訴|うった}えがあったときは、「そんなものはいません」と{強|つよ}く{否定|ひてい}する。',
      '{認知|にんち}{機能|きのう}が{良|よ}い{時間帯|じかんたい}があれば、{認知症|にんちしょう}が{治|なお}ったと{判断|はんだん}する。',
      '{睡眠中|すいみんちゅう}に{大声|おおごえ}を{出|だ}して{手足|てあし}を{動|うご}かしたときは、すぐに{強|つよ}く{揺|ゆ}さぶって{起|お}こす。',
      '{抗精神病薬|こうせいしんびょうやく}を{服用|ふくよう}しても{副作用|ふくさよう}は{出|で}にくいので、{服用|ふくよう}{後|ご}の{観察|かんさつ}は{不要|ふよう}である。'
    ],
    options_vi: [
      'Chú ý té ngã do triệu chứng Parkinson và giám sát khi người đó đi lại.',
      'Khi người đó kể về ảo thị thì phủ nhận mạnh mẽ "Làm gì có thứ đó".',
      'Nếu có khung giờ chức năng nhận thức tốt thì đánh giá là đã khỏi sa sút trí tuệ.',
      'Khi người đó la to và cử động tay chân trong lúc ngủ thì lập tức lay mạnh để đánh thức.',
      'Vì dùng thuốc chống loạn thần cũng ít có tác dụng phụ nên không cần quan sát sau khi uống.'
    ],
    answer: 0,
    exp: '正解は1。レビー小体型認知症では、パーキンソン症状（小刻み歩行、前傾姿勢など）や起立性低血圧により転倒しやすいため、歩行時の見守りや環境整備が重要である。\n2：本人には実際に見えているため、強く否定すると不安や混乱が強まる。訴えを受け止め、見えている物を一緒に確認したり、見間違えやすい物を片付けたりする。\n3：認知機能の変動はレビー小体型認知症の特徴であり、良い時間帯があっても治ったわけではない。\n4：レム睡眠行動障害の際に強く揺さぶると、混乱やけがにつながるおそれがある。周囲の危険な物を取り除いて安全を確保し、必要に応じて穏やかに声をかける。\n5：レビー小体型認知症の人は抗精神病薬に対する過敏性があり、副作用（パーキンソン症状の悪化、意識障害など）が出やすいため、服用後の観察が特に重要である。',
    exp_vi: 'Đáp án đúng là 1. Ở sa sút trí tuệ thể Lewy, người bệnh dễ té ngã do triệu chứng Parkinson (đi bước nhỏ, tư thế cúi về trước...) và hạ huyết áp tư thế đứng, nên việc giám sát khi đi lại và sắp xếp môi trường rất quan trọng.\n2: Vì người bệnh thật sự nhìn thấy nên nếu phủ nhận mạnh sẽ làm tăng lo âu, bối rối. Hãy đón nhận lời kể, cùng kiểm tra thứ họ nhìn thấy hoặc dọn đi những vật dễ nhìn nhầm.\n3: Dao động chức năng nhận thức là đặc điểm của sa sút trí tuệ thể Lewy; có khung giờ tốt không có nghĩa là đã khỏi.\n4: Lay mạnh khi có rối loạn hành vi giấc ngủ REM có thể gây bối rối hoặc chấn thương. Hãy dọn vật nguy hiểm xung quanh để bảo đảm an toàn, và khi cần thì nhẹ nhàng gọi.\n5: Người bị sa sút trí tuệ thể Lewy nhạy cảm quá mức với thuốc chống loạn thần, dễ có tác dụng phụ (triệu chứng Parkinson nặng hơn, rối loạn ý thức...), nên quan sát sau khi uống thuốc đặc biệt quan trọng.',
    vocab: [
      { w: 'レム睡眠行動障害', r: 'レムすいみんこうどうしょうがい', vi: 'rối loạn hành vi giấc ngủ REM' },
      { w: '抗精神病薬', r: 'こうせいしんびょうやく', vi: 'thuốc chống loạn thần' },
      { w: '見守り', r: 'みまもり', vi: 'giám sát, trông chừng' }
    ]
  },
  {
    id: 'ninchi-009',
    subject: 'ninchi',
    level: 3,
    tags: ['前頭側頭型認知症', '常同行動', '事例'],
    q: 'Eさん（60{歳|さい}、{男性|だんせい}、{前頭|ぜんとう}{側頭|そくとう}{型|がた}{認知症|にんちしょう}）は、{毎日|まいにち}{決|き}まった{時刻|じこく}になると{同|おな}じ{道順|みちじゅん}で{散歩|さんぽ}に{出|で}かけ、{止|と}めようとすると{怒|おこ}りだす。Eさんへの{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông E (60 tuổi, nam, sa sút trí tuệ thùy trán - thái dương) hằng ngày cứ đến giờ nhất định là đi dạo theo cùng một lộ trình, nếu ngăn lại thì nổi giận. Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT đối với ông E.',
    options: [
      '{散歩|さんぽ}は{危険|きけん}なので、{外出|がいしゅつ}できないように{玄関|げんかん}に{鍵|かぎ}をかける。',
      '{毎日|まいにち}{違|ちが}う{道順|みちじゅん}を{歩|ある}くように{説得|せっとく}する。',
      '{記憶|きおく}{障害|しょうがい}による{行動|こうどう}なので、{散歩|さんぽ}の{予定|よてい}を{紙|かみ}に{書|か}いて{覚|おぼ}えてもらう。',
      '{怒|おこ}りだすのは{本人|ほんにん}の{性格|せいかく}の{問題|もんだい}なので、{注意|ちゅうい}して{改|あらた}めさせる。',
      '{常同|じょうどう}{行動|こうどう}を{生活|せいかつ}の{日課|にっか}として{取|と}り{入|い}れ、{安全|あんぜん}に{散歩|さんぽ}ができるよう{見守|みまも}る。'
    ],
    options_vi: [
      'Vì đi dạo nguy hiểm nên khóa cửa ra vào để ông không thể ra ngoài.',
      'Thuyết phục ông mỗi ngày đi theo một lộ trình khác.',
      'Vì đây là hành vi do rối loạn trí nhớ nên viết lịch đi dạo ra giấy cho ông ghi nhớ.',
      'Việc nổi giận là vấn đề tính cách của ông nên nhắc nhở để ông sửa đổi.',
      'Đưa hành vi rập khuôn vào làm nếp sinh hoạt hằng ngày và giám sát để ông có thể đi dạo an toàn.'
    ],
    answer: 4,
    exp: '正解は5。前頭側頭型認知症では、毎日同じ時刻に同じ行動を繰り返す常同行動（同じコースを歩く周回など）がみられる。無理にやめさせると混乱や興奮を招くため、常同行動を日課として生活に取り入れ、安全を確保しながら見守るのが適切である。\n1：外出できないように施錠して行動を制限することは、身体拘束にあたるおそれがあり、興奮を強める。\n2：決まった行動へのこだわりが強いため、道順の変更を説得しても受け入れられにくく、混乱を招く。\n3：前頭側頭型認知症では、初期には記憶障害は比較的目立たない。この行動は記憶障害ではなく常同行動によるものである。\n4：怒りやすさは前頭葉の障害による症状であり、性格の問題として注意して改めさせることは適切でない。',
    exp_vi: 'Đáp án đúng là 5. Ở sa sút trí tuệ thùy trán - thái dương có hành vi rập khuôn (常同行動), tức lặp lại cùng hành động vào cùng một giờ mỗi ngày (như đi vòng cùng một lộ trình). Ép dừng lại sẽ gây bối rối, kích động; nên đưa hành vi rập khuôn vào nếp sinh hoạt hằng ngày và giám sát, bảo đảm an toàn.\n1: Khóa cửa để hạn chế hành động có thể bị xem là trói buộc thân thể (身体拘束), và làm tăng kích động.\n2: Vì người bệnh rất cố chấp với hành vi cố định, thuyết phục đổi lộ trình khó được chấp nhận và gây bối rối.\n3: Ở sa sút trí tuệ thùy trán - thái dương, giai đoạn đầu rối loạn trí nhớ tương đối không nổi bật. Hành vi này là do hành vi rập khuôn, không phải do rối loạn trí nhớ.\n4: Dễ nổi giận là triệu chứng do tổn thương thùy trán; nhắc nhở như vấn đề tính cách để bắt sửa đổi là không thích hợp.',
    vocab: [
      { w: '常同行動', r: 'じょうどうこうどう', vi: 'hành vi rập khuôn' },
      { w: '脱抑制', r: 'だつよくせい', vi: 'mất ức chế' },
      { w: '前頭側頭型認知症', r: 'ぜんとうそくとうがたにんちしょう', vi: 'sa sút trí tuệ thùy trán - thái dương' }
    ]
  },
  {
    id: 'ninchi-010',
    subject: 'ninchi',
    level: 2,
    tags: ['正常圧水頭症', '治療可能な認知症'],
    q: '{正常|せいじょう}{圧|あつ}{水頭症|すいとうしょう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về não úng thủy áp lực bình thường (正常圧水頭症).',
    options: [
      '{幻視|げんし}、パーキンソン{症状|しょうじょう}、レム{睡眠|すいみん}{行動|こうどう}{障害|しょうがい}が{三大|さんだい}{症状|しょうじょう}である。',
      'シャント{手術|しゅじゅつ}によって{症状|しょうじょう}が{改善|かいぜん}することがある。',
      '{脳|のう}の{中|なか}の{髄液|ずいえき}が{減少|げんしょう}することで{起|お}こる。',
      '{歩行|ほこう}{障害|しょうがい}がみられることはない。',
      '{治療|ちりょう}{法|ほう}がなく、{症状|しょうじょう}は{進行|しんこう}し{続|つづ}ける。'
    ],
    options_vi: [
      'Ba triệu chứng chính là ảo thị, triệu chứng Parkinson và rối loạn hành vi giấc ngủ REM.',
      'Triệu chứng có thể được cải thiện nhờ phẫu thuật dẫn lưu (シャント手術).',
      'Xảy ra do dịch não tủy trong não bị giảm.',
      'Không có rối loạn dáng đi.',
      'Không có phương pháp điều trị, triệu chứng cứ tiếp tục tiến triển.'
    ],
    answer: 1,
    exp: '正解は2。正常圧水頭症は、髄液が脳室に過剰にたまって脳を圧迫する疾患で、シャント手術（余分な髄液を腹腔などに流す手術）によって症状の改善が期待できる「治療可能な認知症」の1つである。\n1：三大症状は、歩行障害、尿失禁、認知機能障害である。幻視、パーキンソン症状、レム睡眠行動障害はレビー小体型認知症の特徴である。\n3：髄液が減少するのではなく、過剰にたまることで起こる。\n4：歩行障害（小刻み、すり足、開脚歩行など）は代表的な症状で、初期から現れることが多い。\n5：シャント手術という治療法があり、早期に治療すれば改善が期待できる。',
    exp_vi: 'Đáp án đúng là 2. Não úng thủy áp lực bình thường là bệnh dịch não tủy tích tụ quá mức trong não thất và chèn ép não; là một trong các "sa sút trí tuệ có thể điều trị" vì triệu chứng có thể cải thiện nhờ phẫu thuật dẫn lưu (đưa dịch não tủy thừa xuống ổ bụng...).\n1: Ba triệu chứng chính là rối loạn dáng đi, tiểu không tự chủ và suy giảm chức năng nhận thức. Ảo thị, triệu chứng Parkinson, rối loạn hành vi giấc ngủ REM là đặc điểm của sa sút trí tuệ thể Lewy.\n3: Không phải do dịch não tủy giảm, mà do tích tụ quá mức.\n4: Rối loạn dáng đi (bước nhỏ, lê chân, dạng chân khi đi...) là triệu chứng tiêu biểu, thường xuất hiện từ sớm.\n5: Có phương pháp điều trị là phẫu thuật dẫn lưu; nếu điều trị sớm có thể cải thiện.',
    vocab: [
      { w: '正常圧水頭症', r: 'せいじょうあつすいとうしょう', vi: 'não úng thủy áp lực bình thường' },
      { w: '髄液', r: 'ずいえき', vi: 'dịch não tủy' },
      { w: '尿失禁', r: 'にょうしっきん', vi: 'tiểu không tự chủ' }
    ]
  },
  {
    id: 'ninchi-011',
    subject: 'ninchi',
    level: 1,
    tags: ['慢性硬膜下血腫', '治療可能な認知症'],
    q: '{手術|しゅじゅつ}などの{治療|ちりょう}によって{認知|にんち}{機能|きのう}の{改善|かいぜん}が{期待|きたい}できる{疾患|しっかん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 bệnh THÍCH HỢP NHẤT mà chức năng nhận thức có thể được cải thiện nhờ điều trị như phẫu thuật.',
    options: [
      'アルツハイマー{型|がた}{認知症|にんちしょう}',
      'レビー{小体|しょうたい}{型|がた}{認知症|にんちしょう}',
      '{前頭|ぜんとう}{側頭|そくとう}{型|がた}{認知症|にんちしょう}',
      '{慢性|まんせい}{硬膜下|こうまくか}{血腫|けっしゅ}',
      'クロイツフェルト・ヤコブ{病|びょう}'
    ],
    options_vi: [
      'Sa sút trí tuệ kiểu Alzheimer',
      'Sa sút trí tuệ thể Lewy',
      'Sa sút trí tuệ thùy trán - thái dương',
      'Tụ máu dưới màng cứng mạn tính (慢性硬膜下血腫)',
      'Bệnh Creutzfeldt-Jakob'
    ],
    answer: 3,
    exp: '正解は4。慢性硬膜下血腫は、頭部を打った後、数週間から数か月かけて硬膜の下に血液がたまり、脳を圧迫して認知機能の低下や歩行障害、頭痛などを起こす。手術で血腫を取り除くことにより、症状の改善が期待できる。打撲が軽く、本人や家族が覚えていないこともある。\n1：アルツハイマー型認知症は神経変性疾患であり、進行を遅らせる薬はあるが、根本的に治す治療法はない。\n2：レビー小体型認知症も神経変性疾患であり、根本的な治療法はない。\n3：前頭側頭型認知症も神経変性疾患であり、根本的な治療法はない。\n5：クロイツフェルト・ヤコブ病はプリオンというたんぱく質による疾患で、急速に進行し、有効な治療法は確立されていない。',
    exp_vi: 'Đáp án đúng là 4. Tụ máu dưới màng cứng mạn tính là tình trạng sau khi va đập đầu, máu tích tụ dưới màng cứng trong vài tuần đến vài tháng, chèn ép não gây suy giảm nhận thức, rối loạn dáng đi, đau đầu... Phẫu thuật lấy khối máu tụ có thể cải thiện triệu chứng. Đôi khi cú va đập nhẹ đến mức bản thân và gia đình không nhớ.\n1: Sa sút trí tuệ kiểu Alzheimer là bệnh thoái hóa thần kinh; có thuốc làm chậm tiến triển nhưng không có cách điều trị khỏi hẳn.\n2: Sa sút trí tuệ thể Lewy cũng là bệnh thoái hóa thần kinh, không có điều trị triệt để.\n3: Sa sút trí tuệ thùy trán - thái dương cũng là bệnh thoái hóa thần kinh, không có điều trị triệt để.\n5: Bệnh Creutzfeldt-Jakob là bệnh do protein gọi là prion, tiến triển nhanh và chưa có phương pháp điều trị hiệu quả.',
    vocab: [
      { w: '慢性硬膜下血腫', r: 'まんせいこうまくかけっしゅ', vi: 'tụ máu dưới màng cứng mạn tính' },
      { w: '打撲', r: 'だぼく', vi: 'va đập, bầm dập' },
      { w: '神経変性疾患', r: 'しんけいへんせいしっかん', vi: 'bệnh thoái hóa thần kinh' }
    ]
  },
  {
    id: 'ninchi-012',
    subject: 'ninchi',
    level: 2,
    tags: ['若年性認知症'],
    q: '{若年性|じゃくねんせい}{認知症|にんちしょう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về sa sút trí tuệ khởi phát sớm (若年性認知症).',
    options: [
      '65{歳|さい}{未満|みまん}で{発症|はっしょう}した{認知症|にんちしょう}をいう。',
      '40{歳|さい}{以上|いじょう}65{歳|さい}{未満|みまん}の{人|ひと}は、{介護|かいご}{保険|ほけん}サービスを{利用|りよう}できない。',
      '{原因|げんいん}{疾患|しっかん}は、{前頭|ぜんとう}{側頭|そくとう}{型|がた}{認知症|にんちしょう}が{最|もっと}も{多|おお}い。',
      '{精神|せいしん}{障害者|しょうがいしゃ}{保健|ほけん}{福祉|ふくし}{手帳|てちょう}の{対象|たいしょう}にはならない。',
      '{高齢者|こうれいしゃ}の{認知症|にんちしょう}に{比|くら}べて、{就労|しゅうろう}や{経済面|けいざいめん}の{問題|もんだい}が{生|しょう}じにくい。'
    ],
    options_vi: [
      'Là sa sút trí tuệ khởi phát trước 65 tuổi.',
      'Người từ 40 tuổi đến dưới 65 tuổi không thể sử dụng dịch vụ bảo hiểm chăm sóc dài hạn.',
      'Bệnh nguyên nhân thường gặp nhất là sa sút trí tuệ thùy trán - thái dương.',
      'Không thuộc đối tượng được cấp Sổ sức khỏe và phúc lợi cho người khuyết tật tâm thần (精神障害者保健福祉手帳).',
      'So với sa sút trí tuệ ở người cao tuổi, ít phát sinh vấn đề về việc làm và kinh tế.'
    ],
    answer: 0,
    exp: '正解は1。若年性認知症は、65歳未満で発症した認知症をいう。働き盛りの世代で発症することが多く、本人や家族の生活への影響が大きい。\n2：40〜64歳の第2号被保険者でも、「初老期における認知症」は介護保険の特定疾病に含まれるため、要介護認定を受ければ介護保険サービスを利用できる。\n3：近年の全国調査では、原因疾患として最も多いのはアルツハイマー型認知症である。\n4：精神障害者保健福祉手帳の対象となる。障害年金や自立支援医療（精神通院医療）なども利用できる場合がある。\n5：仕事を続けられなくなることで収入が減るなど、就労や経済面の問題が生じやすい。子どもの教育や親の介護が重なることもある。',
    exp_vi: 'Đáp án đúng là 1. Sa sút trí tuệ khởi phát sớm là sa sút trí tuệ khởi phát trước 65 tuổi. Thường khởi phát ở độ tuổi đang làm việc sung sức nhất, nên ảnh hưởng lớn đến cuộc sống của bản thân và gia đình.\n2: Ngay cả người được bảo hiểm số 2 (40–64 tuổi), "sa sút trí tuệ ở tuổi tiền lão" (初老期における認知症) nằm trong các bệnh đặc định (特定疾病) của bảo hiểm chăm sóc dài hạn, nên nếu được công nhận cần chăm sóc thì có thể sử dụng dịch vụ.\n3: Theo khảo sát toàn quốc gần đây, bệnh nguyên nhân thường gặp nhất là sa sút trí tuệ kiểu Alzheimer.\n4: Thuộc đối tượng được cấp Sổ sức khỏe và phúc lợi cho người khuyết tật tâm thần. Cũng có thể sử dụng lương hưu khuyết tật, chế độ y tế hỗ trợ tự lập (khám ngoại trú tâm thần)...\n5: Dễ phát sinh vấn đề về việc làm và kinh tế, như mất thu nhập vì không thể tiếp tục làm việc. Có khi còn trùng với việc nuôi dạy con cái và chăm sóc cha mẹ.',
    vocab: [
      { w: '若年性認知症', r: 'じゃくねんせいにんちしょう', vi: 'sa sút trí tuệ khởi phát sớm' },
      { w: '特定疾病', r: 'とくていしっぺい', vi: 'bệnh đặc định (trong bảo hiểm chăm sóc dài hạn)' },
      { w: '就労', r: 'しゅうろう', vi: 'việc làm, lao động' }
    ]
  },
  {
    id: 'ninchi-013',
    subject: 'ninchi',
    level: 2,
    tags: ['軽度認知障害', 'MCI'],
    q: '{軽度|けいど}{認知|にんち}{障害|しょうがい}（MCI）に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về suy giảm nhận thức nhẹ (MCI).',
    options: [
      'MCIと{診断|しんだん}されると、{必|かなら}ず{認知症|にんちしょう}に{進行|しんこう}する。',
      '{本人|ほんにん}や{家族|かぞく}からの{記憶|きおく}{低下|ていか}の{訴|うった}えはみられない。',
      '{日常|にちじょう}{生活|せいかつ}{動作|どうさ}は、おおむね{自立|じりつ}している。',
      '{重度|じゅうど}の{認知症|にんちしょう}の{段階|だんかい}を{指|さ}す。',
      '{運動|うんどう}などの{予防的|よぼうてき}な{取|と}り{組|く}みの{効果|こうか}は{期待|きたい}できない。'
    ],
    options_vi: [
      'Một khi được chẩn đoán MCI thì nhất định sẽ tiến triển thành sa sút trí tuệ.',
      'Không có lời than phiền về giảm trí nhớ từ bản thân hay gia đình.',
      'Các động tác sinh hoạt hằng ngày nhìn chung vẫn tự lập.',
      'Chỉ giai đoạn sa sút trí tuệ nặng.',
      'Không thể kỳ vọng hiệu quả của các hoạt động phòng ngừa như vận động.'
    ],
    answer: 2,
    exp: '正解は3。軽度認知障害（MCI）は、正常と認知症の中間の状態で、記憶などの認知機能の低下がみられるが、日常生活動作はおおむね自立しており、認知症とは診断されない。\n1：一部は認知症に進行するが、必ず進行するわけではなく、正常な状態に回復する人もいる。\n2：本人や家族から、もの忘れなどの記憶低下の訴えがあることが特徴の1つである。\n4：MCIは認知症の前段階であり、重度の認知症ではない。\n5：運動や社会参加、生活習慣病の管理などの取り組みにより、認知症への進行を遅らせる効果が期待されている。',
    exp_vi: 'Đáp án đúng là 3. Suy giảm nhận thức nhẹ (MCI) là trạng thái trung gian giữa bình thường và sa sút trí tuệ; có suy giảm chức năng nhận thức như trí nhớ nhưng các động tác sinh hoạt hằng ngày nhìn chung vẫn tự lập, nên không được chẩn đoán là sa sút trí tuệ.\n1: Một phần sẽ tiến triển thành sa sút trí tuệ, nhưng không phải nhất định tiến triển; cũng có người hồi phục về trạng thái bình thường.\n2: Một trong các đặc điểm là bản thân hoặc gia đình có than phiền về giảm trí nhớ như hay quên.\n4: MCI là giai đoạn trước sa sút trí tuệ, không phải sa sút trí tuệ nặng.\n5: Các hoạt động như vận động, tham gia xã hội, kiểm soát bệnh lối sống được kỳ vọng có hiệu quả làm chậm tiến triển thành sa sút trí tuệ.',
    vocab: [
      { w: '軽度認知障害', r: 'けいどにんちしょうがい', vi: 'suy giảm nhận thức nhẹ (MCI)' },
      { w: '日常生活動作', r: 'にちじょうせいかつどうさ', vi: 'động tác sinh hoạt hằng ngày (ADL)' },
      { w: '予防', r: 'よぼう', vi: 'phòng ngừa' }
    ]
  },
  {
    id: 'ninchi-014',
    subject: 'ninchi',
    level: 2,
    tags: ['せん妄', '鑑別'],
    q: 'せん{妄|もう}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về mê sảng (せん妄).',
    options: [
      '{意識|いしき}は{清明|せいめい}である。',
      '{症状|しょうじょう}は1{日|にち}の{中|なか}で{変動|へんどう}することはない。',
      '{原因|げんいん}を{取|と}り{除|のぞ}いても{改善|かいぜん}しない。',
      '{脱水|だっすい}や{薬剤|やくざい}が{原因|げんいん}となることはない。',
      '{発症|はっしょう}が{急激|きゅうげき}であることが{多|おお}い。'
    ],
    options_vi: [
      'Ý thức tỉnh táo.',
      'Triệu chứng không dao động trong một ngày.',
      'Dù loại bỏ nguyên nhân cũng không cải thiện.',
      'Mất nước hay thuốc không phải là nguyên nhân.',
      'Thường khởi phát đột ngột.'
    ],
    answer: 4,
    exp: '正解は5。せん妄は、数時間から数日のうちに急激に発症することが多い。軽い意識障害を基盤として、注意力の低下、興奮、幻覚などが現れる。\n1：せん妄は意識障害の一種であり、意識は清明ではない。この点で、意識が清明な認知症と区別される。\n2：症状は1日の中で変動しやすく、特に夕方から夜間に悪化しやすい（夜間せん妄）。\n3：多くは一過性であり、原因を取り除くことで改善が期待できる。\n4：脱水、感染症、発熱、薬剤、手術、入院などの環境の変化が原因となる。認知症の人はせん妄を起こしやすい。',
    exp_vi: 'Đáp án đúng là 5. Mê sảng thường khởi phát đột ngột trong vòng vài giờ đến vài ngày. Trên nền rối loạn ý thức nhẹ, xuất hiện giảm chú ý, kích động, ảo giác...\n1: Mê sảng là một dạng rối loạn ý thức, ý thức không tỉnh táo. Điểm này giúp phân biệt với sa sút trí tuệ (ý thức tỉnh táo).\n2: Triệu chứng dễ dao động trong ngày, đặc biệt dễ nặng lên từ chiều tối đến đêm (mê sảng về đêm).\n3: Phần lớn là tạm thời, loại bỏ nguyên nhân thì có thể cải thiện.\n4: Mất nước, bệnh truyền nhiễm, sốt, thuốc, phẫu thuật, thay đổi môi trường như nhập viện... đều là nguyên nhân. Người bị sa sút trí tuệ dễ bị mê sảng.',
    vocab: [
      { w: 'せん妄', r: 'せんもう', vi: 'mê sảng (delirium)' },
      { w: '清明', r: 'せいめい', vi: 'tỉnh táo, minh mẫn (ý thức)' },
      { w: '一過性', r: 'いっかせい', vi: 'tạm thời, thoáng qua' }
    ]
  },
  {
    id: 'ninchi-015',
    subject: 'ninchi',
    level: 3,
    tags: ['うつ病', '鑑別'],
    q: '{高齢者|こうれいしゃ}のうつ{病|びょう}と{認知症|にんちしょう}の{比較|ひかく}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT khi so sánh bệnh trầm cảm và sa sút trí tuệ ở người cao tuổi.',
    options: [
      'アルツハイマー{型|がた}{認知症|にんちしょう}では、{質問|しつもん}に{対|たい}して{考|かんが}えずに「わからない」と{答|こた}えることが{多|おお}い。',
      'うつ{病|びょう}では、{本人|ほんにん}がもの{忘|わす}れを{自覚|じかく}し、{強|つよ}く{訴|うった}えることが{多|おお}い。',
      'うつ{病|びょう}による{認知|にんち}{機能|きのう}の{低下|ていか}は、{治療|ちりょう}しても{改善|かいぜん}しない。',
      '{高齢者|こうれいしゃ}のうつ{病|びょう}では、{頭痛|ずつう}や{食欲|しょくよく}{不振|ふしん}などの{身体|しんたい}{症状|しょうじょう}の{訴|うった}えは{少|すく}ない。',
      'うつ{病|びょう}では、{抑|よく}うつ{気分|きぶん}がみられない。'
    ],
    options_vi: [
      'Ở sa sút trí tuệ kiểu Alzheimer, khi được hỏi người bệnh thường trả lời "không biết" mà không suy nghĩ.',
      'Ở bệnh trầm cảm, bản thân người bệnh nhận thức được việc hay quên và thường than phiền mạnh mẽ.',
      'Suy giảm chức năng nhận thức do trầm cảm không cải thiện dù được điều trị.',
      'Ở trầm cảm của người cao tuổi, ít khi than phiền triệu chứng cơ thể như đau đầu, chán ăn.',
      'Ở bệnh trầm cảm, không thấy tâm trạng trầm uất.'
    ],
    answer: 1,
    exp: '正解は2。うつ病では、本人がもの忘れや能力の低下を自覚し、実際以上に強く訴える傾向がある。認知症のように見える状態は「仮性認知症」と呼ばれる。\n1：質問に「わからない」とすぐに答えることが多いのはうつ病の特徴である。アルツハイマー型認知症では、わからないことをその場の話でごまかす「取り繕い反応」がみられやすい。\n3：うつ病による認知機能の低下は、うつ病の治療によって改善が期待できる。\n4：高齢者のうつ病では、気分の落ち込みよりも、頭痛、便秘、食欲不振、不眠などの身体症状の訴えが目立つことが多い。\n5：うつ病では、抑うつ気分や意欲の低下がみられる。',
    exp_vi: 'Đáp án đúng là 2. Ở bệnh trầm cảm, người bệnh có xu hướng tự nhận thấy việc hay quên và suy giảm năng lực, và than phiền mạnh hơn thực tế. Trạng thái trông giống sa sút trí tuệ này gọi là "sa sút trí tuệ giả" (仮性認知症).\n1: Thường trả lời ngay "không biết" khi được hỏi là đặc điểm của trầm cảm. Ở sa sút trí tuệ kiểu Alzheimer thường thấy "phản ứng che đậy" (取り繕い反応), tức lấp liếm điều mình không biết bằng câu chuyện tại chỗ.\n3: Suy giảm nhận thức do trầm cảm có thể cải thiện nhờ điều trị trầm cảm.\n4: Ở trầm cảm của người cao tuổi, than phiền triệu chứng cơ thể như đau đầu, táo bón, chán ăn, mất ngủ thường nổi bật hơn tâm trạng sa sút.\n5: Ở bệnh trầm cảm có tâm trạng trầm uất và giảm động lực.',
    vocab: [
      { w: '仮性認知症', r: 'かせいにんちしょう', vi: 'sa sút trí tuệ giả' },
      { w: '取り繕い反応', r: 'とりつくろいはんのう', vi: 'phản ứng che đậy, lấp liếm' },
      { w: '抑うつ気分', r: 'よくうつきぶん', vi: 'tâm trạng trầm uất' }
    ]
  }
]);
