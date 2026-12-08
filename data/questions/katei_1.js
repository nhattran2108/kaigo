KQ.addCases([
  {
    id: 'katei-case01',
    title: '介護老人福祉施設に入所したCさん',
    text: 'Cさん（82{歳|さい}、{女性|じょせい}）は、{脳梗塞|のうこうそく}の{後遺症|こういしょう}で{右|みぎ}{片麻痺|かたまひ}があり、{車|くるま}いすを{使用|しよう}している。1か{月|げつ}{前|まえ}に{介護|かいご}{老人|ろうじん}{福祉|ふくし}{施設|しせつ}に{入所|にゅうしょ}した。{食事|しょくじ}は{左手|ひだりて}でスプーンを{使|つか}って{自分|じぶん}で{食|た}べることができる。{自宅|じたく}では{長年|ながねん}、{毎朝|まいあさ}{庭|にわ}の{花|はな}の{手|て}{入|い}れをするのが{日課|にっか}で、{近所|きんじょ}の{人|ひと}に{花|はな}を{分|わ}けて{喜|よろこ}ばれていた。{入所|にゅうしょ}{後|ご}は{居室|きょしつ}で{過|す}ごすことが{多|おお}く、レクリエーションにも{参加|さんか}していない。ある{日|ひ}、{担当|たんとう}の{介護|かいご}{福祉士|ふくしし}に「ここでは{何|なに}もすることがない。{花|はな}の{世話|せわ}をしていた{頃|ころ}は{楽|たの}しかった」と{話|はな}した。',
    text_vi: 'Bà C (82 tuổi, nữ) bị liệt nửa người bên phải (右片麻痺) do di chứng nhồi máu não và đang sử dụng xe lăn. Bà vào sống tại viện dưỡng lão đặc biệt (介護老人福祉施設) cách đây 1 tháng. Bà có thể tự ăn bằng tay trái với thìa. Khi còn ở nhà, suốt nhiều năm, việc chăm sóc hoa trong vườn mỗi sáng là thói quen hằng ngày của bà, và bà thường chia hoa cho hàng xóm, được mọi người quý mến. Sau khi vào viện, bà thường ở trong phòng riêng và không tham gia các hoạt động giải trí (レクリエーション). Một hôm, bà nói với nhân viên điều dưỡng phụ trách: "Ở đây chẳng có việc gì để làm cả. Hồi còn chăm hoa thật là vui."'
  }
]);

KQ.addQuestions([
  {
    id: 'katei-001',
    subject: 'katei',
    level: 1,
    tags: ['介護過程の意義', '根拠のある介護'],
    q: '{介護|かいご}{過程|かてい}の{目的|もくてき}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về mục đích của quy trình chăm sóc (介護過程).',
    options: [
      '{介護|かいご}{職員|しょくいん}の{業務|ぎょうむ}を{効率|こうりつ}よく{進|すす}めることを{最|さい}{優先|ゆうせん}にする。',
      '{施設|しせつ}の{日課|にっか}に{合|あ}わせて{利用者|りようしゃ}の{生活|せいかつ}を{整|ととの}える。',
      '{利用者|りようしゃ}の{望|のぞ}む{生活|せいかつ}の{実現|じつげん}に{向|む}けて、{根拠|こんきょ}に{基|もと}づく{個別|こべつ}の{介護|かいご}を{提供|ていきょう}する。',
      '{介護|かいご}{福祉士|ふくしし}の{経験|けいけん}と{勘|かん}だけを{頼|たよ}りに{介護|かいご}を{行|おこな}う。',
      'すべての{利用者|りようしゃ}に{同|おな}じ{方法|ほうほう}で{介護|かいご}を{提供|ていきょう}する。'
    ],
    options_vi: [
      'Ưu tiên hàng đầu việc thực hiện công việc của nhân viên chăm sóc một cách hiệu quả.',
      'Sắp xếp sinh hoạt của người sử dụng dịch vụ cho phù hợp với lịch sinh hoạt cố định của cơ sở.',
      'Cung cấp sự chăm sóc mang tính cá nhân, dựa trên căn cứ, hướng tới hiện thực hóa cuộc sống mà người sử dụng mong muốn.',
      'Chỉ dựa vào kinh nghiệm và cảm tính của nhân viên điều dưỡng (介護福祉士) để chăm sóc.',
      'Cung cấp sự chăm sóc bằng cùng một phương pháp cho tất cả người sử dụng.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。介護過程は、利用者の望む生活（よりよい生活・よりよい人生）の実現を目指し、アセスメントで得た情報と専門的知識に基づいて、根拠のある個別ケアを計画的に提供するための思考と実践の過程である。\n1：業務の効率化は介護過程の目的ではない。目的は利用者の生活の実現である。\n2：施設の日課に利用者を合わせるのではなく、利用者一人ひとりの生活習慣や意向に合わせて支援する。\n4：経験や勘だけに頼る介護は根拠が不明確である。介護過程は根拠に基づく介護を行うための方法である。\n5：介護過程は個別ケアを実現するためのものであり、画一的な介護とは逆の考え方である。',
    exp_vi: 'Đáp án đúng là 3. Quy trình chăm sóc (介護過程) là quá trình tư duy và thực hành nhằm cung cấp sự chăm sóc cá nhân hóa có căn cứ một cách có kế hoạch, dựa trên thông tin thu được từ đánh giá (アセスメント) và kiến thức chuyên môn, hướng tới hiện thực hóa cuộc sống mà người sử dụng mong muốn.\n1: Nâng cao hiệu quả công việc không phải là mục đích của quy trình chăm sóc. Mục đích là hiện thực hóa cuộc sống của người sử dụng.\n2: Không bắt người sử dụng theo lịch của cơ sở, mà hỗ trợ phù hợp với thói quen sinh hoạt và mong muốn của từng người.\n4: Chăm sóc chỉ dựa vào kinh nghiệm và cảm tính thì không có căn cứ rõ ràng. Quy trình chăm sóc là phương pháp để chăm sóc dựa trên căn cứ.\n5: Quy trình chăm sóc nhằm thực hiện chăm sóc cá nhân hóa (個別ケア), trái ngược với chăm sóc rập khuôn, đồng loạt.',
    vocab: [
      { w: '介護過程', r: 'かいごかてい', vi: 'quy trình chăm sóc' },
      { w: '根拠', r: 'こんきょ', vi: 'căn cứ, cơ sở' },
      { w: '個別ケア', r: 'こべつケア', vi: 'chăm sóc cá nhân hóa' }
    ]
  },
  {
    id: 'katei-002',
    subject: 'katei',
    level: 1,
    tags: ['介護過程の展開'],
    q: '{介護|かいご}{過程|かてい}の{展開|てんかい}の{順序|じゅんじょ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 thứ tự ĐÚNG về các bước triển khai quy trình chăm sóc (介護過程).',
    options: [
      'アセスメント → {介護|かいご}{計画|けいかく}の{立案|りつあん} → {実施|じっし} → {評価|ひょうか}',
      '{介護|かいご}{計画|けいかく}の{立案|りつあん} → アセスメント → {実施|じっし} → {評価|ひょうか}',
      '{実施|じっし} → アセスメント → {評価|ひょうか} → {介護|かいご}{計画|けいかく}の{立案|りつあん}',
      'アセスメント → {実施|じっし} → {介護|かいご}{計画|けいかく}の{立案|りつあん} → {評価|ひょうか}',
      '{評価|ひょうか} → {介護|かいご}{計画|けいかく}の{立案|りつあん} → アセスメント → {実施|じっし}'
    ],
    options_vi: [
      'Đánh giá ban đầu (アセスメント) → Lập kế hoạch chăm sóc → Thực hiện → Đánh giá kết quả',
      'Lập kế hoạch chăm sóc → Đánh giá ban đầu → Thực hiện → Đánh giá kết quả',
      'Thực hiện → Đánh giá ban đầu → Đánh giá kết quả → Lập kế hoạch chăm sóc',
      'Đánh giá ban đầu → Thực hiện → Lập kế hoạch chăm sóc → Đánh giá kết quả',
      'Đánh giá kết quả → Lập kế hoạch chăm sóc → Đánh giá ban đầu → Thực hiện'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。介護過程は、アセスメント（情報収集、情報の解釈・関連づけ・統合化、生活課題の明確化）→介護計画の立案→実施→評価の順に展開する。評価の結果は再アセスメントに生かされ、過程は循環する。\n2：介護計画はアセスメントで明確にした生活課題に基づいて立案するため、アセスメントより先にはならない。\n3：計画なしに実施すると根拠のない介護になる。\n4：実施は介護計画に基づいて行うため、計画の立案は実施より先である。\n5：評価は実施した支援の結果を確認するもので、実施の後に行う。',
    exp_vi: 'Đáp án đúng là 1. Quy trình chăm sóc triển khai theo thứ tự: đánh giá ban đầu (thu thập thông tin; giải thích, liên kết, tổng hợp thông tin; làm rõ vấn đề sinh hoạt) → lập kế hoạch chăm sóc → thực hiện → đánh giá kết quả. Kết quả đánh giá được dùng cho lần đánh giá lại (再アセスメント), và quy trình lặp lại theo vòng tuần hoàn.\n2: Kế hoạch được lập dựa trên các vấn đề sinh hoạt đã làm rõ trong bước đánh giá ban đầu, nên không thể đứng trước bước này.\n3: Thực hiện mà không có kế hoạch sẽ là chăm sóc không có căn cứ.\n4: Việc thực hiện dựa trên kế hoạch, nên lập kế hoạch phải đi trước thực hiện.\n5: Đánh giá kết quả là xác nhận kết quả của hỗ trợ đã thực hiện, nên phải làm sau khi thực hiện.',
    vocab: [
      { w: '立案', r: 'りつあん', vi: 'lập kế hoạch' },
      { w: '実施', r: 'じっし', vi: 'thực hiện' },
      { w: '評価', r: 'ひょうか', vi: 'đánh giá (kết quả)' }
    ]
  },
  {
    id: 'katei-003',
    subject: 'katei',
    level: 1,
    tags: ['情報収集', '客観的情報'],
    q: '{介護|かいご}{過程|かてい}における{客観的|きゃっかんてき}{情報|じょうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT là thông tin khách quan (客観的情報) trong quy trình chăm sóc.',
    options: [
      '「{夜|よる}はあまり{眠|ねむ}れない」という{利用者|りようしゃ}の{訴|うった}え',
      '「{最近|さいきん}、{食欲|しょくよく}がない」という{利用者|りようしゃ}の{言葉|ことば}',
      '「{早|はや}く{家|いえ}に{帰|かえ}りたい」という{利用者|りようしゃ}の{思|おも}い',
      '「{膝|ひざ}が{痛|いた}くて{歩|ある}きたくない」という{利用者|りようしゃ}の{発言|はつげん}',
      '{介護|かいご}{福祉士|ふくしし}が{観察|かんさつ}した、{昼食|ちゅうしょく}を{半分|はんぶん}{残|のこ}したという{事実|じじつ}'
    ],
    options_vi: [
      'Lời than phiền của người sử dụng: "Ban đêm tôi không ngủ được mấy"',
      'Lời nói của người sử dụng: "Dạo này tôi không thấy thèm ăn"',
      'Mong muốn của người sử dụng: "Tôi muốn sớm về nhà"',
      'Phát ngôn của người sử dụng: "Đầu gối đau nên tôi không muốn đi"',
      'Sự thật mà nhân viên điều dưỡng quan sát được: người sử dụng đã để thừa một nửa bữa trưa'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。客観的情報とは、観察や測定、記録などによって得られる事実の情報である。介護福祉士が観察した「昼食を半分残した」は客観的情報にあたる。\n1：本人の訴えであり、主観的情報である。\n2：本人の言葉であり、主観的情報である。\n3：本人の思いであり、主観的情報である。\n4：本人の発言であり、主観的情報である。なお、主観的情報も利用者の意向や感じ方を知るための重要な情報であり、客観的情報と合わせて活用する。',
    exp_vi: 'Đáp án đúng là 5. Thông tin khách quan là thông tin về sự thật thu được qua quan sát, đo lường, ghi chép... Việc nhân viên quan sát thấy "để thừa một nửa bữa trưa" là thông tin khách quan.\n1: Là lời than phiền của bản thân người sử dụng, là thông tin chủ quan (主観的情報).\n2: Là lời nói của bản thân người sử dụng, là thông tin chủ quan.\n3: Là suy nghĩ, mong muốn của bản thân, là thông tin chủ quan.\n4: Là phát ngôn của bản thân, là thông tin chủ quan. Lưu ý: thông tin chủ quan cũng rất quan trọng để hiểu mong muốn và cảm nhận của người sử dụng, cần kết hợp với thông tin khách quan.',
    vocab: [
      { w: '客観的情報', r: 'きゃっかんてきじょうほう', vi: 'thông tin khách quan' },
      { w: '主観的情報', r: 'しゅかんてきじょうほう', vi: 'thông tin chủ quan' },
      { w: '観察', r: 'かんさつ', vi: 'quan sát' }
    ]
  },
  {
    id: 'katei-004',
    subject: 'katei',
    level: 2,
    tags: ['アセスメント', '情報の統合化'],
    q: '{介護|かいご}{過程|かてい}のアセスメントに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về bước đánh giá ban đầu (アセスメント) trong quy trình chăm sóc.',
    options: [
      '{情報|じょうほう}{収集|しゅうしゅう}は、{介護|かいご}{福祉士|ふくしし}が{関心|かんしん}のある{情報|じょうほう}に{限|かぎ}って{行|おこな}う。',
      '{情報|じょうほう}の{解釈|かいしゃく}は、{介護|かいご}{福祉士|ふくしし}{個人|こじん}の{価値観|かちかん}に{基|もと}づいて{行|おこな}う。',
      '{一|ひと}つの{情報|じょうほう}だけで、{利用者|りようしゃ}の{状態|じょうたい}を{判断|はんだん}する。',
      '{収集|しゅうしゅう}した{情報|じょうほう}を{関連|かんれん}づけて{統合|とうごう}し、{生活|せいかつ}{課題|かだい}を{明確|めいかく}にする。',
      'アセスメントは、{利用|りよう}{開始|かいし}{時|じ}に1{回|かい}だけ{行|おこな}う。'
    ],
    options_vi: [
      'Chỉ thu thập những thông tin mà nhân viên điều dưỡng quan tâm.',
      'Giải thích thông tin dựa trên giá trị quan cá nhân của nhân viên điều dưỡng.',
      'Đánh giá tình trạng của người sử dụng chỉ dựa vào một thông tin duy nhất.',
      'Liên kết và tổng hợp các thông tin đã thu thập để làm rõ vấn đề sinh hoạt (生活課題).',
      'Chỉ đánh giá ban đầu một lần khi bắt đầu sử dụng dịch vụ.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。アセスメントでは、多面的に情報を収集し、その情報を専門的な知識を用いて解釈し、情報どうしを関連づけ・統合化することで、利用者の生活課題を明確にする。\n1：情報収集は、利用者の心身の状態、生活歴、意向、環境など、全体像を把握できるよう多面的に行う。\n2：解釈は個人の価値観ではなく、専門的知識に基づいて客観的に行う。\n3：一つの情報だけでは誤った判断につながる。複数の情報を関連づけて判断する。\n5：アセスメントは状態の変化や評価の結果に応じて繰り返し行う（再アセスメント）。',
    exp_vi: 'Đáp án đúng là 4. Trong bước đánh giá ban đầu, cần thu thập thông tin từ nhiều phương diện, dùng kiến thức chuyên môn để giải thích, liên kết và tổng hợp (統合化) các thông tin với nhau nhằm làm rõ vấn đề sinh hoạt của người sử dụng.\n1: Thu thập thông tin phải đa chiều (tình trạng thể chất – tinh thần, tiểu sử sinh hoạt, mong muốn, môi trường...) để nắm được toàn cảnh.\n2: Giải thích thông tin phải khách quan, dựa trên kiến thức chuyên môn chứ không phải giá trị quan cá nhân.\n3: Chỉ dựa vào một thông tin dễ dẫn đến phán đoán sai. Cần liên kết nhiều thông tin.\n5: Đánh giá được thực hiện lặp lại tùy theo thay đổi tình trạng hay kết quả đánh giá (đánh giá lại – 再アセスメント).',
    vocab: [
      { w: '解釈', r: 'かいしゃく', vi: 'giải thích, diễn giải' },
      { w: '統合化', r: 'とうごうか', vi: 'tổng hợp hóa' },
      { w: '生活課題', r: 'せいかつかだい', vi: 'vấn đề/nhu cầu sinh hoạt' }
    ]
  },
  {
    id: 'katei-005',
    subject: 'katei',
    level: 2,
    tags: ['生活課題', '優先順位'],
    q: '{生活|せいかつ}{課題|かだい}の{優先|ゆうせん}{順位|じゅんい}を{決|き}めるときに、{最|もっと}も{優先|ゆうせん}すべきものを1つ{選|えら}びなさい。',
    q_vi: 'Khi xác định thứ tự ưu tiên của các vấn đề sinh hoạt (生活課題), hãy chọn 1 vấn đề CẦN ƯU TIÊN NHẤT.',
    options: [
      '{介護|かいご}{福祉士|ふくしし}が{取|と}り{組|く}みやすい{課題|かだい}',
      '{解決|かいけつ}までに{時間|じかん}がかかる{課題|かだい}',
      '{家族|かぞく}が{最|もっと}も{強|つよ}く{希望|きぼう}している{課題|かだい}',
      '{利用者|りようしゃ}の{生命|せいめい}や{安全|あんぜん}に{関|かか}わる{課題|かだい}',
      '{施設|しせつ}の{運営|うんえい}{方針|ほうしん}に{沿|そ}った{課題|かだい}'
    ],
    options_vi: [
      'Vấn đề mà nhân viên điều dưỡng dễ giải quyết',
      'Vấn đề cần nhiều thời gian mới giải quyết được',
      'Vấn đề mà gia đình mong muốn mạnh mẽ nhất',
      'Vấn đề liên quan đến tính mạng và sự an toàn của người sử dụng',
      'Vấn đề phù hợp với phương châm vận hành của cơ sở'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。生活課題の優先順位は、生命や安全に関わる課題を最優先とする（マズローの欲求階層説の生理的欲求・安全の欲求の考え方が参考になる）。そのうえで利用者の意向を尊重して決める。\n1：介護福祉士の取り組みやすさは優先順位の基準ではない。\n2：解決に要する時間の長さで優先度は決まらない。\n3：家族の意向は参考にするが、利用者本人の意向と生命・安全を優先する。\n5：施設の都合や方針ではなく、利用者にとっての必要性で判断する。',
    exp_vi: 'Đáp án đúng là 4. Khi xếp thứ tự ưu tiên, vấn đề liên quan đến tính mạng và an toàn được ưu tiên hàng đầu (có thể tham khảo thuyết tháp nhu cầu của Maslow: nhu cầu sinh lý, nhu cầu an toàn). Trên cơ sở đó tôn trọng mong muốn của người sử dụng.\n1: Việc nhân viên dễ thực hiện hay không không phải là tiêu chí ưu tiên.\n2: Thời gian cần để giải quyết không quyết định mức độ ưu tiên.\n3: Mong muốn của gia đình chỉ để tham khảo; ưu tiên mong muốn của chính người sử dụng và tính mạng, an toàn.\n5: Phán đoán dựa trên sự cần thiết đối với người sử dụng, không phải theo tiện lợi hay phương châm của cơ sở.',
    vocab: [
      { w: '優先順位', r: 'ゆうせんじゅんい', vi: 'thứ tự ưu tiên' },
      { w: '生命', r: 'せいめい', vi: 'tính mạng, sinh mệnh' },
      { w: '欲求階層説', r: 'よっきゅうかいそうせつ', vi: 'thuyết tháp nhu cầu' }
    ]
  },
  {
    id: 'katei-006',
    subject: 'katei',
    level: 2,
    tags: ['目標設定', '短期目標'],
    q: 'Bさん（80{歳|さい}、{女性|じょせい}）は、{杖|つえ}を{使|つか}えば{歩|ある}けるが、{転倒|てんとう}への{不安|ふあん}から{居室|きょしつ}で{過|す}ごすことが{多|おお}い。Bさんは「{食堂|しょくどう}でみんなと{食事|しょくじ}をしたい」と{話|はな}している。Bさんの{短期|たんき}{目標|もくひょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà B (80 tuổi, nữ) có thể đi lại nếu dùng gậy, nhưng vì lo sợ bị ngã nên thường ở trong phòng. Bà B nói: "Tôi muốn ăn cơm cùng mọi người ở phòng ăn." Hãy chọn 1 mục tiêu ngắn hạn (短期目標) THÍCH HỢP NHẤT cho bà B.',
    options: [
      'Bさんが、{杖|つえ}を{使|つか}って{昼食|ちゅうしょく}{時|じ}に{食堂|しょくどう}まで{歩|ある}いて{行|い}くことができる。',
      '{介護|かいご}{福祉士|ふくしし}が、Bさんの{歩行|ほこう}を{毎日|まいにち}{見守|みまも}る。',
      'Bさんが、{元気|げんき}に{楽|たの}しく{過|す}ごすことができる。',
      'Bさんの{歩行|ほこう}{能力|のうりょく}を{向上|こうじょう}させる。',
      'Bさんが、{転倒|てんとう}の{不安|ふあん}をなくすように{努力|どりょく}する。'
    ],
    options_vi: [
      'Bà B có thể dùng gậy đi bộ đến phòng ăn vào giờ ăn trưa.',
      'Nhân viên điều dưỡng hằng ngày trông chừng việc đi lại của bà B.',
      'Bà B có thể sống khỏe mạnh và vui vẻ.',
      'Làm cho khả năng đi lại của bà B được nâng cao.',
      'Bà B cố gắng để xóa bỏ nỗi lo bị ngã.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。目標は利用者を主語にし、本人の意向（食堂でみんなと食事をしたい）に沿って、具体的で評価可能な表現にする。「杖を使って昼食時に食堂まで歩いて行く」は、達成できたかどうかを観察で確認できる。\n2：主語が介護福祉士であり、支援内容（方法）の表現である。目標は利用者を主語にする。\n3：「元気に楽しく」は抽象的で、達成度を評価しにくい。\n4：「向上させる」は介護者側の視点の表現であり、具体性もない。\n5：「努力する」は行動が具体的でなく、評価しにくい。',
    exp_vi: 'Đáp án đúng là 1. Mục tiêu phải lấy người sử dụng làm chủ ngữ, phù hợp với mong muốn của bản thân (muốn ăn cùng mọi người ở phòng ăn), và được diễn đạt cụ thể, có thể đánh giá được. "Dùng gậy đi bộ đến phòng ăn vào giờ ăn trưa" có thể xác nhận đạt hay chưa bằng quan sát.\n2: Chủ ngữ là nhân viên điều dưỡng, đây là cách diễn đạt nội dung (phương pháp) hỗ trợ. Mục tiêu phải lấy người sử dụng làm chủ ngữ.\n3: "Khỏe mạnh, vui vẻ" là trừu tượng, khó đánh giá mức độ đạt được.\n4: "Làm cho được nâng cao" là cách diễn đạt từ góc nhìn người chăm sóc và không cụ thể.\n5: "Cố gắng" không chỉ rõ hành động cụ thể, khó đánh giá.',
    vocab: [
      { w: '短期目標', r: 'たんきもくひょう', vi: 'mục tiêu ngắn hạn' },
      { w: '主語', r: 'しゅご', vi: 'chủ ngữ' },
      { w: '転倒', r: 'てんとう', vi: 'ngã, té ngã' }
    ]
  },
  {
    id: 'katei-007',
    subject: 'katei',
    level: 2,
    caseId: 'katei-case01',
    tags: ['情報の解釈', '事例'],
    q: 'Cさんの{発言|はつげん}について、{介護|かいご}{福祉士|ふくしし}の{解釈|かいしゃく}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Về phát ngôn của bà C, hãy chọn 1 cách giải thích (解釈) THÍCH HỢP NHẤT của nhân viên điều dưỡng.',
    options: [
      '{施設|しせつ}での{生活|せいかつ}に{十分|じゅうぶん}{満足|まんぞく}している。',
      '{以前|いぜん}のように{役割|やくわり}や{楽|たの}しみのある{生活|せいかつ}を{送|おく}りたいと{思|おも}っている。',
      '{集団|しゅうだん}での{活動|かつどう}が{嫌|きら}いなので、{一人|ひとり}で{過|す}ごしたいと{思|おも}っている。',
      '{右|みぎ}{片麻痺|かたまひ}があるため、{何|なに}もしたくないと{思|おも}っている。',
      '{自宅|じたく}に{帰|かえ}って{一人|ひとり}で{暮|く}らしたいと{思|おも}っている。'
    ],
    options_vi: [
      'Bà hoàn toàn hài lòng với cuộc sống ở viện.',
      'Bà mong muốn có một cuộc sống có vai trò và niềm vui như trước đây.',
      'Bà ghét các hoạt động tập thể nên muốn ở một mình.',
      'Vì bị liệt nửa người bên phải nên bà không muốn làm gì cả.',
      'Bà muốn về nhà và sống một mình.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。「何もすることがない」「花の世話をしていた頃は楽しかった」という発言と、毎朝花の手入れが日課で近所の人に喜ばれていたという生活歴を関連づけると、以前のような役割や楽しみのある生活を望んでいると解釈できる。\n1：「何もすることがない」という発言から、満足しているとは解釈できない。\n3：レクリエーションに参加していないだけで、集団活動が嫌いだと判断する根拠はない。\n4：「楽しかった」と過去の活動を肯定的に語っており、意欲がないとは言えない。麻痺を理由に決めつけるのは不適切である。\n5：帰宅や一人暮らしを望む発言はなく、根拠がない。',
    exp_vi: 'Đáp án đúng là 2. Liên kết lời nói "chẳng có việc gì để làm", "hồi chăm hoa thật vui" với tiểu sử sinh hoạt (mỗi sáng chăm hoa là thói quen, được hàng xóm quý mến), có thể giải thích rằng bà mong muốn một cuộc sống có vai trò và niềm vui như trước.\n1: Từ câu "chẳng có việc gì để làm" không thể giải thích là bà hài lòng.\n3: Chỉ vì không tham gia hoạt động giải trí thì không có căn cứ để cho rằng bà ghét hoạt động tập thể.\n4: Bà kể về hoạt động trước đây một cách tích cực ("thật vui"), nên không thể nói bà không có động lực. Quy kết vì bị liệt là không thích hợp.\n5: Không có lời nói nào thể hiện muốn về nhà hay sống một mình, không có căn cứ.',
    vocab: [
      { w: '片麻痺', r: 'かたまひ', vi: 'liệt nửa người' },
      { w: '生活歴', r: 'せいかつれき', vi: 'tiểu sử sinh hoạt' },
      { w: '役割', r: 'やくわり', vi: 'vai trò' }
    ]
  },
  {
    id: 'katei-008',
    subject: 'katei',
    level: 2,
    caseId: 'katei-case01',
    tags: ['目標設定', '事例'],
    q: 'Cさんの{生活|せいかつ}{課題|かだい}に{対|たい}する{短期|たんき}{目標|もくひょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mục tiêu ngắn hạn THÍCH HỢP NHẤT đối với vấn đề sinh hoạt của bà C.',
    options: [
      '{介護|かいご}{福祉士|ふくしし}が、{毎日|まいにち}Cさんをレクリエーションに{誘|さそ}う。',
      'Cさんが、{施設|しせつ}のプランターの{花|はな}に、{週|しゅう}3{回|かい}{水|みず}やりをすることができる。',
      'Cさんが、{施設|しせつ}で{楽|たの}しく{過|す}ごすことができる。',
      'Cさんが、{右手|みぎて}で{花|はな}の{手|て}{入|い}れができるようになる。',
      'Cさんが、{毎日|まいにち}すべてのレクリエーションに{参加|さんか}する。'
    ],
    options_vi: [
      'Nhân viên điều dưỡng mời bà C tham gia hoạt động giải trí mỗi ngày.',
      'Bà C có thể tưới nước cho hoa trong chậu (プランター) của viện 3 lần mỗi tuần.',
      'Bà C có thể sống vui vẻ ở viện.',
      'Bà C có thể chăm sóc hoa bằng tay phải.',
      'Bà C tham gia tất cả các hoạt động giải trí mỗi ngày.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。Cさんの「花の世話」という楽しみや役割を生かし、利用者を主語にして、頻度まで具体的に示した評価可能な目標である。左手を使えば車いすでも実現可能な内容である。\n1：主語が介護福祉士であり、支援方法の表現である。\n3：「楽しく過ごす」は抽象的で、評価しにくい。\n4：右片麻痺のあるCさんにとって現実的でなく、短期目標として達成が難しい。\n5：Cさんの意向（花の世話）に基づいておらず、「毎日すべて」は本人の意思を尊重していない。',
    exp_vi: 'Đáp án đúng là 2. Đây là mục tiêu lấy người sử dụng làm chủ ngữ, tận dụng niềm vui và vai trò "chăm hoa" của bà C, nêu cụ thể cả tần suất nên có thể đánh giá được. Dùng tay trái thì dù ngồi xe lăn bà vẫn có thể thực hiện.\n1: Chủ ngữ là nhân viên điều dưỡng, là cách diễn đạt phương pháp hỗ trợ.\n3: "Sống vui vẻ" trừu tượng, khó đánh giá.\n4: Với bà C bị liệt nửa người bên phải, mục tiêu này không thực tế, khó đạt được trong ngắn hạn.\n5: Không dựa trên mong muốn của bà C (chăm hoa), và "tất cả mỗi ngày" không tôn trọng ý muốn của bản thân.',
    vocab: [
      { w: '短期目標', r: 'たんきもくひょう', vi: 'mục tiêu ngắn hạn' },
      { w: '評価', r: 'ひょうか', vi: 'đánh giá' },
      { w: '意向', r: 'いこう', vi: 'ý hướng, mong muốn' }
    ]
  },
  {
    id: 'katei-009',
    subject: 'katei',
    level: 2,
    caseId: 'katei-case01',
    tags: ['評価', '事例'],
    q: 'Cさんの{介護|かいご}{計画|けいかく}を{実施|じっし}して1か{月|げつ}{後|ご}に{評価|ひょうか}を{行|おこな}うことになった。{評価|ひょうか}の{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Sau 1 tháng thực hiện kế hoạch chăm sóc của bà C, sẽ tiến hành đánh giá. Hãy chọn 1 phương pháp đánh giá THÍCH HỢP NHẤT.',
    options: [
      '{介護|かいご}{福祉士|ふくしし}の{満足度|まんぞくど}を{基準|きじゅん}にして{評価|ひょうか}する。',
      '{長期|ちょうき}{目標|もくひょう}の{期間|きかん}が{終|お}わるまで{評価|ひょうか}は{行|おこな}わない。',
      '{目標|もくひょう}が{達成|たっせい}できていなければ、すぐに{支援|しえん}を{中止|ちゅうし}する。',
      '{計画|けいかく}を{立|た}てた{介護|かいご}{福祉士|ふくしし}だけで{評価|ひょうか}する。',
      '{記録|きろく}されたCさんの{反応|はんのう}や{行動|こうどう}をもとに、{短期|たんき}{目標|もくひょう}の{達成度|たっせいど}を{評価|ひょうか}する。'
    ],
    options_vi: [
      'Đánh giá dựa trên mức độ hài lòng của nhân viên điều dưỡng.',
      'Không đánh giá cho đến khi hết thời hạn của mục tiêu dài hạn.',
      'Nếu chưa đạt mục tiêu thì ngừng hỗ trợ ngay.',
      'Chỉ nhân viên điều dưỡng lập kế hoạch tự đánh giá một mình.',
      'Đánh giá mức độ đạt được mục tiêu ngắn hạn dựa trên phản ứng và hành động của bà C đã được ghi chép.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。評価では、あらかじめ設定した評価日に、記録された利用者の反応や行動などの事実をもとに目標の達成度を確認する。あわせて、計画どおりに実施されたか、支援方法が適切だったかも検討する。\n1：評価の基準は目標の達成度と利用者の満足度などであり、介護福祉士の満足度ではない。\n2：短期目標ごとに評価日を設定して評価する。長期目標の終了まで待たない。\n3：達成できなかった場合は、その理由を分析し、計画を修正する。すぐに中止するのは不適切である。\n4：評価は利用者の意見も聞きながら、チームで多角的に行う。',
    exp_vi: 'Đáp án đúng là 5. Khi đánh giá, vào ngày đánh giá đã định trước, xác nhận mức độ đạt mục tiêu dựa trên sự thật như phản ứng, hành động của người sử dụng đã được ghi chép. Đồng thời xem xét kế hoạch có được thực hiện đúng không, phương pháp hỗ trợ có thích hợp không.\n1: Tiêu chí đánh giá là mức độ đạt mục tiêu và sự hài lòng của người sử dụng, không phải sự hài lòng của nhân viên.\n2: Đặt ngày đánh giá cho từng mục tiêu ngắn hạn để đánh giá, không đợi đến khi kết thúc mục tiêu dài hạn.\n3: Nếu chưa đạt thì phân tích lý do và điều chỉnh kế hoạch. Ngừng ngay là không thích hợp.\n4: Đánh giá cần lắng nghe ý kiến của người sử dụng và thực hiện đa chiều bởi cả nhóm.',
    vocab: [
      { w: '達成度', r: 'たっせいど', vi: 'mức độ đạt được' },
      { w: '評価日', r: 'ひょうかび', vi: 'ngày đánh giá' },
      { w: '記録', r: 'きろく', vi: 'ghi chép, hồ sơ' }
    ]
  }
]);
