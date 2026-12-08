KQ.addQuestions([
  {
    id: 'kihon-016',
    subject: 'kihon',
    level: 1,
    tags: ['リスクマネジメント', 'ヒヤリ・ハット'],
    q: '{介護|かいご}{現場|げんば}におけるリスクマネジメントとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều PHÙ HỢP NHẤT về quản lý rủi ro (リスクマネジメント) tại nơi làm việc chăm sóc.',
    options: [
      '{事故|じこ}が{起|お}きた{場合|ばあい}は、{当事者|とうじしゃ}である{職員|しょくいん}の{責任|せきにん}{追及|ついきゅう}を{中心|ちゅうしん}に{行|おこな}う。',
      'ヒヤリ・ハットは{事故|じこ}に{至|いた}っていないため、{報告|ほうこく}しなくてよい。',
      '{事故|じこ}の{内容|ないよう}は、{利用者|りようしゃ}の{家族|かぞく}には{知|し}らせない。',
      'ヒヤリ・ハット{事例|じれい}を{収集|しゅうしゅう}・{分析|ぶんせき}し、{職員|しょくいん}{間|かん}で{共有|きょうゆう}して{事故|じこ}の{予防|よぼう}に{生|い}かす。',
      '{事故|じこ}を{防|ふせ}ぐため、{利用者|りようしゃ}の{行動|こうどう}をできる{限|かぎ}り{制限|せいげん}する。'
    ],
    options_vi: [
      'Khi xảy ra sự cố, tập trung truy cứu trách nhiệm của nhân viên liên quan trực tiếp.',
      'Hiyari-hatto (suýt xảy ra sự cố) chưa dẫn đến sự cố nên không cần báo cáo.',
      'Không thông báo nội dung sự cố cho gia đình người sử dụng dịch vụ.',
      'Thu thập, phân tích các trường hợp hiyari-hatto, chia sẻ giữa các nhân viên và tận dụng để phòng ngừa sự cố.',
      'Hạn chế hành động của người sử dụng dịch vụ tối đa để phòng ngừa sự cố.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。ヒヤリ・ハット（事故には至らなかったが「ヒヤリ」「ハッ」とした事例）を報告・分析し、職員間で共有して対策を立てることは、重大事故の予防につながる。\n1：個人の責任追及を中心にすると報告がされにくくなる。事故の原因を組織として分析し、再発防止につなげることが重要である。\n2：ヒヤリ・ハットこそ事故の予兆であり、積極的に報告することが求められる。\n3：事故が発生した場合は、利用者の家族等に速やかに連絡し、誠実に説明する必要がある。\n5：過度な行動制限は利用者の自立や尊厳を損ない、身体拘束にもつながるおそれがある。',
    exp_vi: 'Đáp án đúng là 4. Báo cáo, phân tích các trường hợp hiyari-hatto (chưa thành sự cố nhưng khiến "giật mình, thót tim"), chia sẻ giữa nhân viên và đưa ra biện pháp sẽ giúp phòng ngừa sự cố nghiêm trọng.\n1: Nếu tập trung truy cứu trách nhiệm cá nhân thì nhân viên sẽ ngại báo cáo. Quan trọng là tổ chức phân tích nguyên nhân sự cố và ngăn tái diễn.\n2: Chính hiyari-hatto là dấu hiệu báo trước của sự cố, cần tích cực báo cáo.\n3: Khi xảy ra sự cố, cần nhanh chóng liên lạc và giải thích trung thực cho gia đình người sử dụng v.v.\n5: Hạn chế hành động quá mức làm tổn hại sự tự lập và tôn nghiêm của người sử dụng, còn có thể dẫn đến trói buộc thân thể.',
    vocab: [
      { w: '事故', r: 'じこ', vi: 'sự cố, tai nạn' },
      { w: '責任追及', r: 'せきにんついきゅう', vi: 'truy cứu trách nhiệm' },
      { w: '再発防止', r: 'さいはつぼうし', vi: 'ngăn ngừa tái diễn' }
    ]
  },
  {
    id: 'kihon-017',
    subject: 'kihon',
    level: 1,
    tags: ['ハインリッヒの法則', 'リスクマネジメント'],
    q: 'ハインリッヒ（Heinrich, H.）の{法則|ほうそく}において、1{件|けん}の{重大|じゅうだい}な{事故|じこ}の{背景|はいけい}にあるとされる{軽微|けいび}な{事故|じこ}と、{事故|じこ}に{至|いた}らなかったヒヤリ・ハットの{件数|けんすう}の{組|く}み{合|あ}わせとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Theo định luật Heinrich (ハインリッヒの法則), hãy chọn 1 tổ hợp ĐÚNG về số sự cố nhẹ và số trường hợp hiyari-hatto (chưa thành sự cố) được cho là nằm phía sau 1 sự cố nghiêm trọng.',
    options: [
      '{軽微|けいび}な{事故|じこ}29{件|けん}　―　ヒヤリ・ハット300{件|けん}',
      '{軽微|けいび}な{事故|じこ}10{件|けん}　―　ヒヤリ・ハット100{件|けん}',
      '{軽微|けいび}な{事故|じこ}30{件|けん}　―　ヒヤリ・ハット600{件|けん}',
      '{軽微|けいび}な{事故|じこ}100{件|けん}　―　ヒヤリ・ハット1000{件|けん}',
      '{軽微|けいび}な{事故|じこ}3{件|けん}　―　ヒヤリ・ハット30{件|けん}'
    ],
    options_vi: [
      'Sự cố nhẹ 29 vụ — hiyari-hatto 300 vụ',
      'Sự cố nhẹ 10 vụ — hiyari-hatto 100 vụ',
      'Sự cố nhẹ 30 vụ — hiyari-hatto 600 vụ',
      'Sự cố nhẹ 100 vụ — hiyari-hatto 1000 vụ',
      'Sự cố nhẹ 3 vụ — hiyari-hatto 30 vụ'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。ハインリッヒの法則では、1件の重大な事故の背景には29件の軽微な事故があり、さらにその背景には300件の事故に至らなかった事例（ヒヤリ・ハット）があるとされる（1：29：300）。小さな事例の段階で対策を講じることが重大事故の防止につながる。\n2〜5：いずれもハインリッヒの法則の数値（1：29：300）とは異なる。',
    exp_vi: 'Đáp án đúng là 1. Theo định luật Heinrich, phía sau 1 sự cố nghiêm trọng có 29 sự cố nhẹ, và phía sau đó nữa có 300 trường hợp chưa thành sự cố (hiyari-hatto) (tỷ lệ 1 : 29 : 300). Có biện pháp ngay từ giai đoạn các trường hợp nhỏ sẽ giúp ngăn ngừa sự cố nghiêm trọng.\n2–5: Đều khác với con số của định luật Heinrich (1 : 29 : 300).',
    vocab: [
      { w: '重大', r: 'じゅうだい', vi: 'nghiêm trọng' },
      { w: '軽微', r: 'けいび', vi: 'nhẹ, không đáng kể' },
      { w: '法則', r: 'ほうそく', vi: 'định luật, quy tắc' }
    ]
  },
  {
    id: 'kihon-018',
    subject: 'kihon',
    level: 2,
    tags: ['事故対応', '事例'],
    q: 'Dさん（88{歳|さい}、{女性|じょせい}）は{介護|かいご}{老人|ろうじん}{福祉|ふくし}{施設|しせつ}に{入所|にゅうしょ}している。ある{日|ひ}、{介護|かいご}{福祉士|ふくしし}は、トイレの{前|まえ}で{床|ゆか}に{座|すわ}り{込|こ}んでいるDさんを{発見|はっけん}した。Dさんは{右|みぎ}の{太|ふと}ももの{付|つ}け{根|ね}の{痛|いた}みを{訴|うった}えている。{介護|かいご}{福祉士|ふくしし}が{最初|さいしょ}に{行|おこな}う{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà D (88 tuổi, nữ) đang sống tại cơ sở phúc lợi chăm sóc người cao tuổi. Một hôm, 介護福祉士 phát hiện bà D đang ngồi bệt dưới sàn trước nhà vệ sinh. Bà D kêu đau ở phần gốc đùi bên phải. Hãy chọn 1 việc PHÙ HỢP NHẤT mà 介護福祉士 cần làm đầu tiên.',
    options: [
      'すぐに{抱|かか}え{上|あ}げて、{居室|きょしつ}のベッドに{戻|もど}す。',
      '{立|た}ち{上|あ}がって{歩|ある}けるかどうかを{確認|かくにん}する。',
      '{無理|むり}に{動|うご}かさずに{声|こえ}をかけ、{看護|かんご}{職員|しょくいん}に{連絡|れんらく}する。',
      '{痛|いた}みが{治|おさ}まるまで{様子|ようす}を{見|み}て、{翌日|よくじつ}に{報告|ほうこく}する。',
      '{家族|かぞく}に{心配|しんぱい}をかけないよう、{事故|じこ}の{報告|ほうこく}は{施設|しせつ}{内|ない}にとどめる。'
    ],
    options_vi: [
      'Bế bà lên ngay và đưa về giường trong phòng.',
      'Kiểm tra xem bà có thể đứng dậy và đi được không.',
      'Không cố di chuyển bà, vừa trấn an bà vừa liên lạc với nhân viên điều dưỡng.',
      'Theo dõi cho đến khi hết đau rồi báo cáo vào ngày hôm sau.',
      'Để gia đình không lo lắng, chỉ báo cáo sự cố trong nội bộ cơ sở.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。転倒後に太ももの付け根の痛みを訴えている場合、大腿骨頸部骨折などの可能性がある。無理に動かさず、声をかけて安心させながら、速やかに看護職員など医療職に連絡し、状態の確認を依頼する。\n1：骨折している場合、無理に動かすと症状を悪化させるおそれがある。\n2：骨折の可能性があるのに立たせたり歩かせたりすることは危険である。\n4：骨折などの見逃しにつながる。事故は速やかに報告する必要がある。\n5：事故が発生した場合は、家族や市町村等へ連絡し、事故の状況や処置を記録することが求められている。',
    exp_vi: 'Đáp án đúng là 3. Khi người bệnh kêu đau ở gốc đùi sau khi té ngã, có khả năng bị gãy cổ xương đùi (大腿骨頸部骨折) v.v. Không cố di chuyển, vừa nói chuyện trấn an vừa nhanh chóng liên lạc với nhân viên y tế như điều dưỡng để nhờ kiểm tra tình trạng.\n1: Nếu bị gãy xương, cố di chuyển có thể làm tình trạng xấu đi.\n2: Cho đứng dậy hoặc đi lại khi có khả năng gãy xương là nguy hiểm.\n4: Có thể bỏ sót gãy xương v.v. Sự cố cần được báo cáo ngay.\n5: Khi xảy ra sự cố, cơ sở được yêu cầu liên lạc với gia đình, 市町村 v.v. và ghi chép tình hình sự cố cùng cách xử lý.',
    vocab: [
      { w: '転倒', r: 'てんとう', vi: 'té ngã' },
      { w: '大腿骨頸部骨折', r: 'だいたいこつけいぶこっせつ', vi: 'gãy cổ xương đùi' },
      { w: '看護職員', r: 'かんごしょくいん', vi: 'nhân viên điều dưỡng' }
    ]
  },
  {
    id: 'kihon-019',
    subject: 'kihon',
    level: 1,
    tags: ['感染対策', '標準予防策'],
    q: '{標準|ひょうじゅん}{予防|よぼう}{策|さく}（スタンダードプリコーション）に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nhận định ĐÚNG về biện pháp phòng ngừa chuẩn (標準予防策, standard precautions).',
    options: [
      '{感染症|かんせんしょう}と{診断|しんだん}された{利用者|りようしゃ}に{対|たい}してのみ{行|おこな}う。',
      '{感染症|かんせんしょう}の{有無|うむ}にかかわらず、すべての{利用者|りようしゃ}に{対|たい}して{行|おこな}う。',
      '{汗|あせ}は{感染|かんせん}の{可能性|かのうせい}があるものとして{扱|あつか}う。',
      '{使|つか}い{捨|す}て{手袋|てぶくろ}を{着用|ちゃくよう}していれば、{外|はず}した{後|あと}の{手洗|てあら}いは{不要|ふよう}である。',
      '{使|つか}い{捨|す}て{手袋|てぶくろ}は、{複数|ふくすう}の{利用者|りようしゃ}に{続|つづ}けて{使用|しよう}してよい。'
    ],
    options_vi: [
      'Chỉ thực hiện đối với người sử dụng đã được chẩn đoán mắc bệnh truyền nhiễm.',
      'Thực hiện đối với tất cả người sử dụng, bất kể có hay không có bệnh truyền nhiễm.',
      'Mồ hôi được coi là có khả năng lây nhiễm.',
      'Nếu đã đeo găng tay dùng một lần thì không cần rửa tay sau khi tháo găng.',
      'Có thể dùng liên tục một đôi găng tay dùng một lần cho nhiều người sử dụng.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。標準予防策は、感染症の有無にかかわらず、すべての人の血液、体液、分泌物（汗を除く）、排泄物、傷のある皮膚、粘膜を感染の可能性があるものとして扱う考え方である。\n1：感染症の診断の有無にかかわらず、すべての利用者に行う。\n3：汗は感染の可能性があるものから除かれている。\n4：手袋にはピンホールがあることや外す際に手が汚染されることがあるため、外した後も手洗いを行う。\n5：手袋は利用者ごと（ケアごと）に交換する。',
    exp_vi: 'Đáp án đúng là 2. Biện pháp phòng ngừa chuẩn là quan điểm coi máu, dịch cơ thể, chất tiết (trừ mồ hôi), chất bài tiết, da bị tổn thương và niêm mạc của tất cả mọi người là có khả năng lây nhiễm, bất kể có bệnh truyền nhiễm hay không.\n1: Thực hiện với tất cả người sử dụng, bất kể đã được chẩn đoán hay chưa.\n3: Mồ hôi được loại trừ khỏi những thứ có khả năng lây nhiễm.\n4: Găng tay có thể có lỗ nhỏ và tay có thể bị nhiễm bẩn khi tháo găng, nên phải rửa tay cả sau khi tháo.\n5: Phải thay găng tay cho mỗi người sử dụng (mỗi lần chăm sóc).',
    vocab: [
      { w: '標準予防策', r: 'ひょうじゅんよぼうさく', vi: 'biện pháp phòng ngừa chuẩn' },
      { w: '体液', r: 'たいえき', vi: 'dịch cơ thể' },
      { w: '排泄物', r: 'はいせつぶつ', vi: 'chất bài tiết' }
    ]
  },
  {
    id: 'kihon-020',
    subject: 'kihon',
    level: 2,
    tags: ['感染対策', 'ノロウイルス'],
    q: 'ノロウイルス{感染症|かんせんしょう}の{利用者|りようしゃ}の{嘔吐物|おうとぶつ}の{処理|しょり}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách PHÙ HỢP NHẤT để xử lý chất nôn của người sử dụng bị nhiễm norovirus (ノロウイルス).',
    options: [
      '{消毒|しょうどく}{用|よう}エタノールで{拭|ふ}き{取|と}れば{十分|じゅうぶん}である。',
      '{乾燥|かんそう}させてから{掃除機|そうじき}で{吸|す}い{取|と}る。',
      '{周囲|しゅうい}に{広|ひろ}がらないよう、{窓|まど}を{閉|し}め{切|き}って{処理|しょり}する。',
      '{素手|すで}で{速|すみ}やかに{片付|かたづ}ける。',
      '{使|つか}い{捨|す}ての{手袋|てぶくろ}・マスク・エプロンを{着用|ちゃくよう}し、{次亜塩素酸|じあえんそさん}ナトリウム{溶液|ようえき}で{消毒|しょうどく}する。'
    ],
    options_vi: [
      'Chỉ cần lau bằng cồn ethanol sát khuẩn là đủ.',
      'Để khô rồi hút bằng máy hút bụi.',
      'Đóng kín cửa sổ khi xử lý để không lan ra xung quanh.',
      'Nhanh chóng dọn bằng tay không.',
      'Đeo găng tay, khẩu trang, tạp dề dùng một lần và khử trùng bằng dung dịch natri hypoclorit (次亜塩素酸ナトリウム).'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。ノロウイルスはアルコールが効きにくいため、嘔吐物や便の処理には次亜塩素酸ナトリウム溶液（嘔吐物には約0.1％）を用いる。処理する人は使い捨ての手袋・マスク・エプロンを着用し、終了後は十分に手洗いをする。\n1：エタノールはノロウイルスに対する効果が十分ではない。\n2：嘔吐物が乾燥するとウイルスが空気中に舞い上がり、感染が広がるおそれがある。速やかに処理する。\n3：処理中・処理後は十分に換気を行う。\n4：素手での処理は感染の危険が高い。必ず手袋等を着用する。',
    exp_vi: 'Đáp án đúng là 5. Norovirus khó bị cồn tiêu diệt, nên khi xử lý chất nôn và phân phải dùng dung dịch natri hypoclorit (với chất nôn khoảng 0,1%). Người xử lý đeo găng tay, khẩu trang, tạp dề dùng một lần và rửa tay kỹ sau khi xong.\n1: Ethanol không đủ hiệu quả đối với norovirus.\n2: Khi chất nôn khô, virus có thể bay lên trong không khí và làm lây lan rộng. Cần xử lý nhanh chóng.\n3: Cần thông gió đầy đủ trong và sau khi xử lý.\n4: Xử lý bằng tay không có nguy cơ lây nhiễm cao. Nhất định phải đeo găng tay v.v.',
    vocab: [
      { w: '嘔吐物', r: 'おうとぶつ', vi: 'chất nôn' },
      { w: '次亜塩素酸ナトリウム', r: 'じあえんそさんナトリウム', vi: 'natri hypoclorit (chất tẩy javel)' },
      { w: '換気', r: 'かんき', vi: 'thông gió' }
    ]
  },
  {
    id: 'kihon-021',
    subject: 'kihon',
    level: 2,
    tags: ['感染対策', '疥癬'],
    q: '{疥癬|かいせん}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nhận định ĐÚNG về bệnh ghẻ (疥癬).',
    options: [
      'ヒゼンダニが{皮膚|ひふ}に{寄生|きせい}して{起|お}こる。',
      'ウイルスの{感染|かんせん}によって{起|お}こる。',
      '{角化型|かくかがた}{疥癬|かいせん}（ノルウェー{疥癬|かいせん}）は、{通常|つうじょう}の{疥癬|かいせん}より{感染力|かんせんりょく}が{弱|よわ}い。',
      '{主|おも}な{感染|かんせん}{経路|けいろ}は{空気|くうき}{感染|かんせん}である。',
      'かゆみは{夜間|やかん}より{日中|にっちゅう}に{強|つよ}くなる。'
    ],
    options_vi: [
      'Do cái ghẻ (ヒゼンダニ) ký sinh trên da gây ra.',
      'Do nhiễm virus gây ra.',
      'Ghẻ dạng sừng hóa (角化型疥癬, ghẻ Na Uy) có sức lây yếu hơn ghẻ thông thường.',
      'Đường lây chủ yếu là lây qua không khí.',
      'Cơn ngứa vào ban ngày mạnh hơn ban đêm.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。疥癬は、ヒゼンダニが皮膚の角質層に寄生して起こる皮膚の感染症で、強いかゆみを伴う。\n2：原因はダニであり、ウイルスではない。\n3：角化型疥癬（ノルウェー疥癬）は寄生するダニの数が非常に多く、感染力が強い。一定期間の個室管理などが必要になる。\n4：主な感染経路は、皮膚と皮膚の直接接触や、寝具・衣類などを介した接触感染である。\n5：かゆみは夜間、特に布団に入って体が温まると強くなるのが特徴である。',
    exp_vi: 'Đáp án đúng là 1. Ghẻ là bệnh nhiễm trùng da do cái ghẻ (ヒゼンダニ) ký sinh ở lớp sừng của da, kèm theo ngứa dữ dội.\n2: Nguyên nhân là một loại ve (cái ghẻ), không phải virus.\n3: Ghẻ dạng sừng hóa (ghẻ Na Uy) có số lượng cái ghẻ ký sinh rất lớn nên sức lây mạnh. Cần cách ly phòng riêng trong một thời gian v.v.\n4: Đường lây chủ yếu là lây qua tiếp xúc: da tiếp xúc trực tiếp với da, hoặc qua chăn gối, quần áo v.v.\n5: Đặc trưng là ngứa mạnh vào ban đêm, nhất là khi vào chăn và cơ thể ấm lên.',
    vocab: [
      { w: '疥癬', r: 'かいせん', vi: 'bệnh ghẻ' },
      { w: '寄生', r: 'きせい', vi: 'ký sinh' },
      { w: '接触感染', r: 'せっしょくかんせん', vi: 'lây nhiễm qua tiếp xúc' }
    ]
  },
  {
    id: 'kihon-022',
    subject: 'kihon',
    level: 2,
    tags: ['感染対策', '結核'],
    q: '{結核|けっかく}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nhận định ĐÚNG về bệnh lao (結核).',
    options: [
      '{現在|げんざい}の{日本|にほん}では{根絶|こんぜつ}された{感染症|かんせんしょう}である。',
      '{高齢者|こうれいしゃ}では、{過去|かこ}に{感染|かんせん}した{結核菌|けっかくきん}が{再|ふたた}び{活動|かつどう}して{発病|はつびょう}することはない。',
      '2{週間|しゅうかん}{以上|いじょう}{続|つづ}く{咳|せき}があっても、{結核|けっかく}を{疑|うたが}う{必要|ひつよう}はない。',
      '{主|おも}な{感染|かんせん}{経路|けいろ}は{空気|くうき}{感染|かんせん}である。',
      '{排菌|はいきん}している{患者|かんじゃ}に{接|せっ}する{介護|かいご}{職員|しょくいん}は、サージカルマスクを{着用|ちゃくよう}すれば{十分|じゅうぶん}である。'
    ],
    options_vi: [
      'Là bệnh truyền nhiễm đã bị xóa sổ ở Nhật Bản hiện nay.',
      'Ở người cao tuổi, vi khuẩn lao đã nhiễm trước đây không bao giờ hoạt động trở lại và phát bệnh.',
      'Dù ho kéo dài từ 2 tuần trở lên cũng không cần nghi ngờ bệnh lao.',
      'Đường lây chủ yếu là lây qua không khí.',
      'Nhân viên chăm sóc tiếp xúc với bệnh nhân đang thải vi khuẩn chỉ cần đeo khẩu trang y tế (サージカルマスク) là đủ.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。結核は結核菌による感染症で、主な感染経路は空気感染（飛沫核感染）である。\n1：日本では現在も毎年多くの新規患者が発生しており、根絶されていない。高齢者の割合が高い。\n2：高齢者では、若い頃に感染して体内に潜んでいた結核菌が、免疫力の低下などにより再び活動して発病することが多い。\n3：2週間以上続く咳や痰、微熱、体重減少などがある場合は結核を疑い、受診につなげる。\n5：排菌している患者に接する職員は、N95マスクを着用する。サージカルマスクは患者側が着用するものである。',
    exp_vi: 'Đáp án đúng là 4. Lao là bệnh truyền nhiễm do vi khuẩn lao gây ra, đường lây chủ yếu là qua không khí (lây qua giọt bắn siêu nhỏ, 飛沫核感染).\n1: Ở Nhật Bản hiện nay vẫn có nhiều bệnh nhân mới mỗi năm, chưa bị xóa sổ. Tỷ lệ người cao tuổi cao.\n2: Ở người cao tuổi, vi khuẩn lao nhiễm từ khi còn trẻ và tiềm ẩn trong cơ thể thường hoạt động trở lại và phát bệnh do miễn dịch suy giảm v.v.\n3: Khi ho, có đờm kéo dài từ 2 tuần trở lên, sốt nhẹ, sụt cân v.v. thì cần nghi ngờ bệnh lao và đưa đi khám.\n5: Nhân viên tiếp xúc với bệnh nhân đang thải vi khuẩn phải đeo khẩu trang N95. Khẩu trang y tế là loại bệnh nhân đeo.',
    vocab: [
      { w: '結核', r: 'けっかく', vi: 'bệnh lao' },
      { w: '空気感染', r: 'くうきかんせん', vi: 'lây nhiễm qua không khí' },
      { w: '排菌', r: 'はいきん', vi: 'thải vi khuẩn ra ngoài' }
    ]
  },
  {
    id: 'kihon-023',
    subject: 'kihon',
    level: 1,
    tags: ['感染対策', 'インフルエンザ'],
    q: '{介護|かいご}{施設|しせつ}におけるインフルエンザ{対策|たいさく}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 biện pháp PHÙ HỢP NHẤT phòng chống cúm (インフルエンザ) tại cơ sở chăm sóc.',
    options: [
      '{発熱|はつねつ}した{利用者|りようしゃ}にも、{普段|ふだん}どおり{食堂|しょくどう}で{食事|しょくじ}をしてもらう。',
      '{症状|しょうじょう}のある{職員|しょくいん}も、{人手|ひとで}{不足|ぶそく}のため{通常|つうじょう}どおり{勤務|きんむ}する。',
      '{流行|りゅうこう}{前|まえ}に{予防|よぼう}{接種|せっしゅ}を{勧|すす}め、{手洗|てあら}いや{咳|せき}エチケットを{徹底|てってい}する。',
      '{抗菌薬|こうきんやく}を{利用者|りようしゃ}{全員|ぜんいん}に{予防的|よぼうてき}に{投与|とうよ}する。',
      '{感染|かんせん}を{防|ふせ}ぐため、{居室|きょしつ}の{換気|かんき}は{行|おこな}わない。'
    ],
    options_vi: [
      'Người sử dụng bị sốt cũng vẫn ăn ở nhà ăn như mọi khi.',
      'Nhân viên có triệu chứng cũng vẫn làm việc bình thường vì thiếu người.',
      'Khuyến khích tiêm phòng trước mùa dịch, thực hiện triệt để rửa tay và quy tắc khi ho (咳エチケット).',
      'Cho tất cả người sử dụng dùng thuốc kháng khuẩn (kháng sinh) để phòng ngừa.',
      'Không thông gió phòng ở để phòng lây nhiễm.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。インフルエンザの主な感染経路は飛沫感染と接触感染である。流行前の予防接種に加え、手洗い、咳エチケット（マスクの着用など）を徹底することが基本となる。\n1：発熱など症状のある利用者は、居室で過ごしてもらうなど、他の利用者との接触を減らす。\n2：症状のある職員は勤務を控え、施設内に感染を持ち込まないようにする。\n4：抗菌薬（抗生物質）は細菌に作用する薬であり、ウイルスであるインフルエンザには効果がない。\n5：適切な換気は感染対策として有効である。',
    exp_vi: 'Đáp án đúng là 3. Đường lây chủ yếu của cúm là lây qua giọt bắn và qua tiếp xúc. Ngoài tiêm phòng trước mùa dịch, việc cơ bản là thực hiện triệt để rửa tay và quy tắc khi ho (đeo khẩu trang v.v.).\n1: Người sử dụng có triệu chứng như sốt nên ở trong phòng v.v. để giảm tiếp xúc với người khác.\n2: Nhân viên có triệu chứng nên nghỉ làm để không mang mầm bệnh vào cơ sở.\n4: Thuốc kháng khuẩn (kháng sinh) tác dụng lên vi khuẩn, không có hiệu quả với cúm vốn do virus gây ra.\n5: Thông gió phù hợp là biện pháp phòng chống lây nhiễm hiệu quả.',
    vocab: [
      { w: '予防接種', r: 'よぼうせっしゅ', vi: 'tiêm phòng' },
      { w: '飛沫感染', r: 'ひまつかんせん', vi: 'lây nhiễm qua giọt bắn' },
      { w: '抗菌薬', r: 'こうきんやく', vi: 'thuốc kháng khuẩn (kháng sinh)' }
    ]
  },
  {
    id: 'kihon-024',
    subject: 'kihon',
    level: 1,
    tags: ['介護従事者の健康管理', '腰痛予防'],
    q: '{介護|かいご}{職員|しょくいん}の{腰痛|ようつう}{予防|よぼう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều PHÙ HỢP NHẤT về phòng ngừa đau lưng (腰痛予防) cho nhân viên chăm sóc.',
    options: [
      '{膝|ひざ}を{伸|の}ばしたまま{腰|こし}を{曲|ま}げて、{利用者|りようしゃ}を{持|も}ち{上|あ}げる。',
      '{移乗|いじょう}{介助|かいじょ}では、リフトなどの{福祉|ふくし}{用具|ようぐ}を{積極的|せっきょくてき}に{活用|かつよう}する。',
      '{人力|じんりき}による{抱|かか}え{上|あ}げを、{移乗|いじょう}{介助|かいじょ}の{原則|げんそく}とする。',
      '{体|からだ}をねじった{姿勢|しせい}で{移乗|いじょう}を{行|おこな}う。',
      'ベッドの{高|たか}さは、{作業|さぎょう}の{内容|ないよう}にかかわらず{最|もっと}も{低|ひく}くしておく。'
    ],
    options_vi: [
      'Giữ thẳng đầu gối, cúi gập lưng để nâng người sử dụng lên.',
      'Khi hỗ trợ di chuyển (移乗介助), tích cực sử dụng dụng cụ phúc lợi như máy nâng (リフト).',
      'Lấy việc bế nâng bằng sức người làm nguyên tắc khi hỗ trợ di chuyển.',
      'Thực hiện di chuyển người sử dụng trong tư thế vặn người.',
      'Luôn để giường ở mức thấp nhất bất kể nội dung công việc.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。厚生労働省の「職場における腰痛予防対策指針」では、介護作業において、人力による人の抱上げは原則として行わせず、リフトなどの福祉用具を積極的に使用することとされている。\n1：膝を伸ばしたまま腰を曲げると腰への負担が大きい。膝を曲げて重心を低くし、利用者に近づいて行う。\n3：人力での抱え上げは腰への負担が大きく、原則として行わない。\n4：体をねじる姿勢は腰痛の原因となる。足先を動かす方向に向けて行う。\n5：ベッドの高さは、作業者が前かがみにならないよう作業に応じて調整する。',
    exp_vi: 'Đáp án đúng là 2. Theo "Hướng dẫn biện pháp phòng ngừa đau lưng tại nơi làm việc" (職場における腰痛予防対策指針) của Bộ Y tế, Lao động và Phúc lợi, trong công việc chăm sóc về nguyên tắc không bế nâng người bằng sức người mà tích cực sử dụng dụng cụ phúc lợi như máy nâng.\n1: Giữ thẳng đầu gối và cúi lưng gây gánh nặng lớn cho lưng. Cần gập gối, hạ thấp trọng tâm và áp sát người sử dụng.\n3: Bế nâng bằng sức người gây gánh nặng lớn cho lưng, về nguyên tắc không làm.\n4: Tư thế vặn người là nguyên nhân gây đau lưng. Hướng mũi chân về phía di chuyển.\n5: Chiều cao giường cần được điều chỉnh tùy theo công việc để người làm không phải cúi gập người.',
    vocab: [
      { w: '腰痛', r: 'ようつう', vi: 'đau lưng' },
      { w: '移乗介助', r: 'いじょうかいじょ', vi: 'hỗ trợ di chuyển (chuyển chỗ)' },
      { w: '福祉用具', r: 'ふくしようぐ', vi: 'dụng cụ phúc lợi' }
    ]
  },
  {
    id: 'kihon-025',
    subject: 'kihon',
    level: 2,
    tags: ['介護従事者の健康管理', 'バーンアウト'],
    q: 'バーンアウト（{燃|も}え{尽|つ}き{症候群|しょうこうぐん}）の{特徴|とくちょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 đặc điểm PHÙ HỢP NHẤT của burnout (バーンアウト, hội chứng kiệt sức).',
    options: [
      '{仕事|しごと}に{熱心|ねっしん}でない{人|ひと}に{起|お}こりやすい。',
      '{個人的|こじんてき}な{達成感|たっせいかん}が{高|たか}まる。',
      '{仕事|しごと}への{意欲|いよく}が{過剰|かじょう}に{高|たか}まり、{休|やす}まず{働|はたら}き{続|つづ}ける。',
      '{休養|きゅうよう}をとらずに{働|はたら}き{続|つづ}ければ、{自然|しぜん}に{回復|かいふく}する。',
      '{利用者|りようしゃ}に{対|たい}して{思|おも}いやりのない{対応|たいおう}をするなど、{脱人格化|だつじんかくか}がみられる。'
    ],
    options_vi: [
      'Dễ xảy ra ở người không nhiệt tình với công việc.',
      'Cảm giác thành tựu cá nhân tăng lên.',
      'Động lực làm việc tăng quá mức, làm việc liên tục không nghỉ.',
      'Nếu tiếp tục làm việc mà không nghỉ ngơi thì sẽ tự hồi phục.',
      'Xuất hiện tình trạng phi nhân cách hóa (脱人格化), chẳng hạn đối xử thiếu sự quan tâm với người sử dụng.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。バーンアウトは、対人援助職などで熱心に仕事に取り組んできた人が、心身のエネルギーを使い果たして意欲を失う状態である。主な症状として、情緒的消耗感、脱人格化（利用者に対する思いやりのない、機械的な対応）、個人的達成感の低下がある。\n1：仕事に熱心に取り組んできた人ほど起こりやすいとされる。\n2：個人的達成感は低下する。\n3：意欲が失われていく状態である。\n4：休養やストレスへの対処、職場での支援が必要であり、働き続けるだけでは回復しない。',
    exp_vi: 'Đáp án đúng là 5. Burnout là trạng thái người làm nghề hỗ trợ con người v.v., vốn nhiệt tình với công việc, cạn kiệt năng lượng thể chất và tinh thần rồi mất đi động lực. Các triệu chứng chính gồm: kiệt quệ cảm xúc, phi nhân cách hóa (đối xử máy móc, thiếu quan tâm với người sử dụng) và giảm cảm giác thành tựu cá nhân.\n1: Người càng nhiệt tình với công việc càng dễ bị.\n2: Cảm giác thành tựu cá nhân giảm đi.\n3: Đây là trạng thái mất dần động lực.\n4: Cần nghỉ ngơi, đối phó với căng thẳng và được hỗ trợ tại nơi làm việc; chỉ tiếp tục làm việc thì không thể hồi phục.',
    vocab: [
      { w: '燃え尽き症候群', r: 'もえつきしょうこうぐん', vi: 'hội chứng kiệt sức (burnout)' },
      { w: '脱人格化', r: 'だつじんかくか', vi: 'phi nhân cách hóa' },
      { w: '達成感', r: 'たっせいかん', vi: 'cảm giác thành tựu' }
    ]
  },
  {
    id: 'kihon-026',
    subject: 'kihon',
    level: 2,
    tags: ['育児・介護休業法', '介護休業'],
    q: '{育児|いくじ}・{介護|かいご}{休業|きゅうぎょう}{法|ほう}に{定|さだ}められた{介護|かいご}{休業|きゅうぎょう}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nhận định ĐÚNG về nghỉ chăm sóc gia đình (介護休業) được quy định trong Luật Nghỉ chăm con và chăm sóc gia đình (育児・介護休業法).',
    options: [
      '{対象|たいしょう}となる{家族|かぞく}は{配偶者|はいぐうしゃ}に{限|かぎ}られる。',
      '{同|おな}じ{対象|たいしょう}{家族|かぞく}について、{取得|しゅとく}できるのは1{回|かい}に{限|かぎ}られる。',
      '{対象|たいしょう}{家族|かぞく}{一人|ひとり}につき{通算|つうさん}93{日|にち}まで、3{回|かい}を{上限|じょうげん}として{分割|ぶんかつ}して{取得|しゅとく}できる。',
      '{対象|たいしょう}{家族|かぞく}が{要介護|ようかいご}{認定|にんてい}を{受|う}けていなければ{取得|しゅとく}できない。',
      '{事業主|じぎょうぬし}が{許可|きょか}した{場合|ばあい}に{限|かぎ}り{取得|しゅとく}できる。'
    ],
    options_vi: [
      'Gia đình là đối tượng chỉ giới hạn ở vợ/chồng.',
      'Đối với cùng một người thân, chỉ được nghỉ 1 lần.',
      'Mỗi người thân là đối tượng được nghỉ tổng cộng tối đa 93 ngày, có thể chia nhỏ tối đa 3 lần.',
      'Nếu người thân chưa được chứng nhận cần chăm sóc (要介護認定) thì không được nghỉ.',
      'Chỉ được nghỉ khi chủ doanh nghiệp cho phép.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。介護休業は、要介護状態にある対象家族一人につき、通算93日まで、3回を上限として分割して取得することができる。\n1：対象家族は、配偶者（事実婚を含む）、父母、子、配偶者の父母、祖父母、兄弟姉妹、孫である。\n2：3回まで分割して取得できる。\n4：ここでいう要介護状態とは「負傷、疾病又は身体上若しくは精神上の障害により、2週間以上の期間にわたり常時介護を必要とする状態」であり、介護保険の要介護認定を受けていることは要件ではない。\n5：要件を満たす労働者からの申出があった場合、事業主は原則としてこれを拒むことができない。',
    exp_vi: 'Đáp án đúng là 3. Nghỉ chăm sóc gia đình có thể lấy tổng cộng tối đa 93 ngày cho mỗi người thân đang ở trạng thái cần chăm sóc, chia nhỏ tối đa 3 lần.\n1: Người thân là đối tượng gồm vợ/chồng (kể cả hôn nhân thực tế), cha mẹ, con, cha mẹ của vợ/chồng, ông bà, anh chị em, cháu.\n2: Có thể chia ra nghỉ tối đa 3 lần.\n4: "Trạng thái cần chăm sóc" ở đây là "trạng thái cần được chăm sóc thường xuyên trong thời gian từ 2 tuần trở lên do chấn thương, bệnh tật hoặc khuyết tật về thể chất hay tinh thần"; việc đã được chứng nhận cần chăm sóc của bảo hiểm chăm sóc dài hạn không phải là điều kiện.\n5: Khi người lao động đáp ứng điều kiện đề nghị nghỉ, về nguyên tắc chủ doanh nghiệp không được từ chối.',
    vocab: [
      { w: '介護休業', r: 'かいごきゅうぎょう', vi: 'nghỉ chăm sóc gia đình' },
      { w: '通算', r: 'つうさん', vi: 'tính gộp, tổng cộng' },
      { w: '分割', r: 'ぶんかつ', vi: 'chia nhỏ' }
    ]
  },
  {
    id: 'kihon-027',
    subject: 'kihon',
    level: 2,
    tags: ['個人情報', '秘密保持'],
    q: '{介護|かいご}{事業所|じぎょうしょ}における{利用者|りようしゃ}の{個人|こじん}{情報|じょうほう}の{取扱|とりあつか}いとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách xử lý thông tin cá nhân của người sử dụng dịch vụ PHÙ HỢP NHẤT tại cơ sở chăm sóc.',
    options: [
      '{利用者|りようしゃ}が{急変|きゅうへん}して{意識|いしき}がないとき、{救急|きゅうきゅう}{隊|たい}に{既往歴|きおうれき}を{伝|つた}える。',
      '{利用者|りようしゃ}の{写真|しゃしん}を、{本人|ほんにん}の{同意|どうい}を{得|え}ずに{施設|しせつ}の{広報誌|こうほうし}に{掲載|けいさい}する。',
      '{記録|きろく}を{仕上|しあ}げるため、{利用者|りようしゃ}の{記録|きろく}をUSBメモリに{保存|ほぞん}して{自宅|じたく}に{持|も}ち{帰|かえ}る。',
      '{家族|かぞく}を{名乗|なの}る{人|ひと}から{電話|でんわ}で{問|と}い{合|あ}わせがあったので、{確認|かくにん}をせずに{病状|びょうじょう}を{伝|つた}える。',
      'サービス{担当者|たんとうしゃ}{会議|かいぎ}で{利用者|りようしゃ}の{情報|じょうほう}を{用|もち}いる{場合|ばあい}、{事前|じぜん}の{同意|どうい}は{必要|ひつよう}ない。'
    ],
    options_vi: [
      'Khi người sử dụng đột ngột trở nặng và bất tỉnh, cung cấp tiền sử bệnh (既往歴) cho đội cấp cứu.',
      'Đăng ảnh của người sử dụng lên bản tin của cơ sở mà không có sự đồng ý của người đó.',
      'Để hoàn thành hồ sơ, lưu hồ sơ của người sử dụng vào USB và mang về nhà.',
      'Có người tự xưng là người nhà gọi điện hỏi, nên báo tình trạng bệnh mà không xác minh.',
      'Khi sử dụng thông tin của người sử dụng tại cuộc họp những người phụ trách dịch vụ (サービス担当者会議), không cần sự đồng ý trước.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。個人情報保護法では、個人データを第三者に提供する際は原則として本人の同意が必要だが、「人の生命、身体又は財産の保護のために必要がある場合であって、本人の同意を得ることが困難であるとき」は例外とされている。意識がない利用者の救命のために救急隊へ情報を伝えることはこれに当たる。\n2：写真も個人情報であり、掲載には本人の同意が必要である。\n3：記録の無断持ち出しは紛失・漏洩の危険があり、不適切である。\n4：電話では相手が本人の家族かどうか確認できない。身元を確認せずに情報を伝えてはならない。\n5：サービス担当者会議等で利用者の個人情報を用いる場合は、あらかじめ文書により利用者の同意を得ておく必要がある。',
    exp_vi: 'Đáp án đúng là 1. Theo Luật Bảo vệ thông tin cá nhân, khi cung cấp dữ liệu cá nhân cho bên thứ ba về nguyên tắc cần sự đồng ý của người đó, nhưng ngoại lệ là "trường hợp cần thiết để bảo vệ tính mạng, thân thể hoặc tài sản của con người mà khó có được sự đồng ý của người đó". Cung cấp thông tin cho đội cấp cứu để cứu người đang bất tỉnh thuộc trường hợp này.\n2: Ảnh cũng là thông tin cá nhân; đăng ảnh cần có sự đồng ý của người đó.\n3: Tự ý mang hồ sơ ra ngoài có nguy cơ thất lạc, rò rỉ, là không phù hợp.\n4: Qua điện thoại không thể xác nhận người gọi có phải người nhà hay không. Không được cung cấp thông tin khi chưa xác minh danh tính.\n5: Khi sử dụng thông tin cá nhân của người sử dụng tại cuộc họp những người phụ trách dịch vụ v.v., phải có sự đồng ý trước bằng văn bản của người sử dụng.',
    vocab: [
      { w: '個人情報', r: 'こじんじょうほう', vi: 'thông tin cá nhân' },
      { w: '既往歴', r: 'きおうれき', vi: 'tiền sử bệnh' },
      { w: '漏洩', r: 'ろうえい', vi: 'rò rỉ (thông tin)' }
    ]
  },
  {
    id: 'kihon-028',
    subject: 'kihon',
    level: 2,
    tags: ['業務継続計画', '災害対策', '感染対策'],
    q: '{介護|かいご}サービス{事業所|じぎょうしょ}の{業務|ぎょうむ}{継続|けいぞく}{計画|けいかく}（BCP）に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 nhận định ĐÚNG về kế hoạch duy trì hoạt động (業務継続計画, BCP) của cơ sở cung cấp dịch vụ chăm sóc.',
    options: [
      '{策定|さくてい}は{任意|にんい}であり、{努力|どりょく}{義務|ぎむ}にとどまる。',
      '{自然|しぜん}{災害|さいがい}のみを{対象|たいしょう}とし、{感染症|かんせんしょう}は{含|ふく}まない。',
      '{一度|いちど}{策定|さくてい}すれば、{職員|しょくいん}への{研修|けんしゅう}や{訓練|くんれん}は{必要|ひつよう}ない。',
      '{感染症|かんせんしょう}や{災害|さいがい}が{発生|はっせい}しても、サービスを{継続|けいぞく}、または{早期|そうき}に{再開|さいかい}するための{計画|けいかく}である。',
      '{利用者|りようしゃ}の{個人|こじん}{情報|じょうほう}の{漏洩|ろうえい}を{防|ふせ}ぐための{計画|けいかく}である。'
    ],
    options_vi: [
      'Việc xây dựng là tùy ý, chỉ là nghĩa vụ nỗ lực.',
      'Chỉ áp dụng cho thiên tai, không bao gồm dịch bệnh truyền nhiễm.',
      'Chỉ cần xây dựng một lần là không cần tập huấn, diễn tập cho nhân viên.',
      'Là kế hoạch để duy trì dịch vụ hoặc sớm khôi phục dịch vụ ngay cả khi xảy ra dịch bệnh hay thiên tai.',
      'Là kế hoạch để ngăn rò rỉ thông tin cá nhân của người sử dụng.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。業務継続計画（BCP）は、感染症や自然災害が発生した場合でも、利用者に必要なサービスを継続的に提供できるよう、また中断しても早期に再開できるよう定める計画である。\n1：2021年度の介護報酬改定により、すべての介護サービス事業者に策定が義務付けられた（経過措置を経て2024年度から完全義務化）。\n2：感染症に係るものと自然災害に係るものの両方を策定する必要がある。\n3：職員に対して研修や訓練（シミュレーション）を定期的に実施し、計画を定期的に見直す必要がある。\n5：個人情報の保護を目的とした計画ではない。',
    exp_vi: 'Đáp án đúng là 4. Kế hoạch duy trì hoạt động (BCP) là kế hoạch quy định cách tiếp tục cung cấp dịch vụ cần thiết cho người sử dụng ngay cả khi xảy ra dịch bệnh hay thiên tai, và nếu bị gián đoạn thì có thể sớm khôi phục.\n1: Từ lần sửa đổi thù lao chăm sóc năm tài chính 2021, tất cả các đơn vị cung cấp dịch vụ chăm sóc đều bắt buộc phải xây dựng (sau thời gian chuyển tiếp, bắt buộc hoàn toàn từ năm tài chính 2024).\n2: Phải xây dựng cả kế hoạch liên quan đến dịch bệnh truyền nhiễm và kế hoạch liên quan đến thiên tai.\n3: Cần tổ chức tập huấn, diễn tập (mô phỏng) định kỳ cho nhân viên và xem xét lại kế hoạch định kỳ.\n5: Đây không phải kế hoạch nhằm mục đích bảo vệ thông tin cá nhân.',
    vocab: [
      { w: '業務継続計画', r: 'ぎょうむけいぞくけいかく', vi: 'kế hoạch duy trì hoạt động (BCP)' },
      { w: '策定', r: 'さくてい', vi: 'xây dựng, soạn thảo (kế hoạch)' },
      { w: '自然災害', r: 'しぜんさいがい', vi: 'thiên tai' }
    ]
  },
  {
    id: 'kihon-029',
    subject: 'kihon',
    level: 2,
    tags: ['自立支援', '訪問介護', '事例'],
    q: 'Eさん（76{歳|さい}、{男性|だんせい}）は{一人|ひとり}{暮|ぐ}らしで、{訪問|ほうもん}{介護|かいご}を{利用|りよう}している。{軽度|けいど}の{認知症|にんちしょう}があり{調理|ちょうり}の{手順|てじゅん}を{忘|わす}れることがあるが、「{自分|じぶん}で{料理|りょうり}を{作|つく}りたい」と{話|はな}している。{自立|じりつ}{支援|しえん}の{観点|かんてん}から、{訪問|ほうもん}{介護|かいご}{員|いん}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông E (76 tuổi, nam) sống một mình và đang sử dụng dịch vụ chăm sóc tại nhà (訪問介護). Ông bị sa sút trí tuệ nhẹ, đôi khi quên trình tự nấu ăn, nhưng ông nói: "Tôi muốn tự nấu ăn". Từ góc độ hỗ trợ tự lập, hãy chọn 1 cách ứng xử PHÙ HỢP NHẤT của nhân viên chăm sóc tại nhà.',
    options: [
      '{危険|きけん}なので、{調理|ちょうり}はすべて{訪問|ほうもん}{介護|かいご}{員|いん}が{行|おこな}う。',
      '{配食|はいしょく}サービスに{切|き}り{替|か}えるよう{勧|すす}める。',
      '{手順|てじゅん}を{忘|わす}れたときは、そのつど{訪問|ほうもん}{介護|かいご}{員|いん}が{代|か}わりに{行|おこな}う。',
      'Eさんに{一人|ひとり}で{調理|ちょうり}をしてもらい、{訪問|ほうもん}{介護|かいご}{員|いん}は{別|べつ}の{部屋|へや}で{待|ま}つ。',
      '{調理|ちょうり}の{手順|てじゅん}を{一緒|いっしょ}に{確認|かくにん}しながら、Eさんができる{工程|こうてい}はEさんに{行|おこな}ってもらう。'
    ],
    options_vi: [
      'Vì nguy hiểm nên nhân viên chăm sóc làm toàn bộ việc nấu ăn.',
      'Khuyên ông chuyển sang dịch vụ giao cơm tận nhà (配食サービス).',
      'Mỗi khi ông quên trình tự, nhân viên chăm sóc làm thay.',
      'Để ông E tự nấu một mình, nhân viên chăm sóc chờ ở phòng khác.',
      'Cùng ông xác nhận trình tự nấu ăn, và để ông E tự làm những công đoạn ông có thể làm.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。Eさんの「自分で料理を作りたい」という意思を尊重し、手順を一緒に確認するなどの声かけや見守りを行いながら、できる部分は本人に行ってもらうことが、残存能力を生かした自立支援となる。\n1：本人の意欲と能力を生かす機会を奪い、自立支援に反する。\n2：本人の希望を確認しないまま別のサービスを勧めることは、自己決定の尊重に反する。\n3：忘れた部分を確認・声かけで補えば本人が行える可能性があり、すぐに代行することは自立支援にならない。\n4：手順を忘れることがあるため、見守りなしでは火の不始末などの危険がある。',
    exp_vi: 'Đáp án đúng là 5. Tôn trọng ý muốn "tự nấu ăn" của ông E, vừa nhắc nhở và quan sát như cùng xác nhận trình tự, vừa để ông tự làm những phần có thể làm — đó là hỗ trợ tự lập tận dụng năng lực còn lại.\n1: Tước đi cơ hội phát huy ý chí và năng lực của ông, trái với hỗ trợ tự lập.\n2: Khuyên dùng dịch vụ khác mà không xác nhận mong muốn của ông là trái với tôn trọng sự tự quyết.\n3: Nếu bổ sung phần bị quên bằng cách xác nhận, nhắc nhở thì ông có thể tự làm; làm thay ngay không phải là hỗ trợ tự lập.\n4: Vì ông có lúc quên trình tự, nếu không có người quan sát thì có nguy cơ như quên tắt bếp v.v.',
    vocab: [
      { w: '手順', r: 'てじゅん', vi: 'trình tự, các bước' },
      { w: '工程', r: 'こうてい', vi: 'công đoạn' },
      { w: '見守り', r: 'みまもり', vi: 'quan sát, trông chừng' }
    ]
  },
  {
    id: 'kihon-030',
    subject: 'kihon',
    level: 2,
    tags: ['秘密保持', '職業倫理', '事例'],
    q: '{訪問|ほうもん}{介護|かいご}{員|いん}が、{利用者|りようしゃ}のFさん（85{歳|さい}、{女性|じょせい}）の{自宅|じたく}を{出|で}たところ、{近所|きんじょ}の{住民|じゅうみん}から「Fさんは{最近|さいきん}{具合|ぐあい}が{悪|わる}いの？　どんな{病気|びょうき}なの？」と{聞|き}かれた。{訪問|ほうもん}{介護|かいご}{員|いん}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Khi nhân viên chăm sóc tại nhà vừa ra khỏi nhà của người sử dụng là bà F (85 tuổi, nữ), một người hàng xóm hỏi: "Dạo này bà F không khỏe à? Bà ấy bị bệnh gì vậy?". Hãy chọn 1 cách ứng xử PHÙ HỢP NHẤT của nhân viên chăm sóc tại nhà.',
    options: [
      '{近所|きんじょ}の{人|ひと}にも{見守|みまも}ってもらうため、Fさんの{病名|びょうめい}を{伝|つた}える。',
      '{利用者|りようしゃ}の{情報|じょうほう}はお{話|はな}しできないことを、{丁寧|ていねい}に{伝|つた}える。',
      '{心配|しんぱい}してくれているので、{最近|さいきん}の{様子|ようす}だけを{詳|くわ}しく{伝|つた}える。',
      '{住民|じゅうみん}の{連絡先|れんらくさき}を{聞|き}き、{後日|ごじつ}{電話|でんわ}で{病状|びょうじょう}を{伝|つた}える。',
      'Fさんの{家族|かぞく}の{連絡先|れんらくさき}を{教|おし}えて、{家族|かぞく}に{聞|き}くよう{伝|つた}える。'
    ],
    options_vi: [
      'Cho hàng xóm biết tên bệnh của bà F để họ cũng trông chừng bà.',
      'Lịch sự cho biết rằng mình không thể nói về thông tin của người sử dụng dịch vụ.',
      'Vì họ đang lo lắng nên chỉ kể chi tiết về tình trạng gần đây của bà.',
      'Hỏi số liên lạc của người hàng xóm và hôm sau gọi điện báo tình trạng bệnh.',
      'Cho biết số liên lạc của gia đình bà F và bảo họ hỏi gia đình.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。介護福祉士には秘密保持義務（社会福祉士及び介護福祉士法第46条）があり、訪問介護の運営基準でも、従業者は正当な理由なく業務上知り得た利用者の秘密を漏らしてはならないとされている。相手の気持ちに配慮しつつ、情報は伝えられないことを丁寧に説明する。\n1：善意であっても、本人の同意なく病名を伝えることは秘密の漏洩に当たる。\n3：最近の様子も業務上知り得た情報であり、伝えてはならない。\n4：時間や方法を変えても、本人の同意なく情報を伝えることに変わりはない。\n5：家族の連絡先も個人情報であり、無断で教えてはならない。',
    exp_vi: 'Đáp án đúng là 2. 介護福祉士 có nghĩa vụ giữ bí mật (Điều 46 Luật Nhân viên công tác xã hội và Nhân viên điều dưỡng phúc lợi), và tiêu chuẩn vận hành dịch vụ chăm sóc tại nhà cũng quy định nhân viên không được tiết lộ bí mật của người sử dụng biết được trong công việc nếu không có lý do chính đáng. Cần quan tâm đến cảm xúc của người hỏi nhưng vẫn lịch sự giải thích rằng không thể cung cấp thông tin.\n1: Dù có thiện ý, nói tên bệnh khi chưa có sự đồng ý của người đó là tiết lộ bí mật.\n3: Tình trạng gần đây cũng là thông tin biết được trong công việc, không được nói ra.\n4: Dù đổi thời gian hay cách thức, vẫn là cung cấp thông tin mà không có sự đồng ý của người đó.\n5: Số liên lạc của gia đình cũng là thông tin cá nhân, không được tự ý cho biết.',
    vocab: [
      { w: '秘密保持義務', r: 'ひみつほじぎむ', vi: 'nghĩa vụ giữ bí mật' },
      { w: '病名', r: 'びょうめい', vi: 'tên bệnh' },
      { w: '連絡先', r: 'れんらくさき', vi: 'thông tin liên lạc' }
    ]
  }
]);
