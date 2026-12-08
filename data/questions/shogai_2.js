KQ.addQuestions([
  {
    id: 'shogai-016',
    subject: 'shogai',
    level: 1,
    tags: ['内部障害', '身体障害者手帳'],
    q: '{身体|しんたい}{障害者|しょうがいしゃ}{福祉法|ふくしほう}に{基|もと}づく{身体|しんたい}{障害者|しょうがいしゃ}{手帳|てちょう}の{交付|こうふ}{対象|たいしょう}となる{内部|ないぶ}{障害|しょうがい}に{含|ふく}まれるものとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 loại ĐÚNG thuộc khuyết tật nội tạng (内部障害) là đối tượng được cấp sổ khuyết tật thể chất (身体障害者手帳) theo Luật phúc lợi người khuyết tật thể chất.',
    options: [
      '{膵臓|すいぞう}{機能|きのう}{障害|しょうがい}',
      '{胃|い}{機能|きのう}{障害|しょうがい}',
      '{肝臓|かんぞう}{機能|きのう}{障害|しょうがい}',
      '{甲状腺|こうじょうせん}{機能|きのう}{障害|しょうがい}',
      '{高血圧|こうけつあつ}{症|しょう}'
    ],
    options_vi: [
      'Rối loạn chức năng tụy',
      'Rối loạn chức năng dạ dày',
      'Rối loạn chức năng gan',
      'Rối loạn chức năng tuyến giáp',
      'Bệnh tăng huyết áp'
    ],
    answer: 2,
    exp: '正解は3。内部障害は、心臓機能障害、腎臓機能障害、呼吸器機能障害、膀胱又は直腸の機能障害、小腸機能障害、ヒト免疫不全ウイルス（HIV）による免疫機能障害、肝臓機能障害の7種類である。肝臓機能障害は2010年に追加された。\n1：膵臓機能障害は内部障害に含まれない。\n2：胃機能障害は内部障害に含まれない（含まれるのは小腸機能障害である）。\n4：甲状腺機能障害は内部障害に含まれない。\n5：高血圧症は内部障害に含まれない。',
    exp_vi: 'Đáp án đúng là 3. Khuyết tật nội tạng gồm 7 loại: rối loạn chức năng tim, thận, hô hấp, bàng quang hoặc trực tràng, ruột non, rối loạn chức năng miễn dịch do virus HIV, và gan. Rối loạn chức năng gan được bổ sung vào năm 2010.\n1: Rối loạn chức năng tụy không thuộc khuyết tật nội tạng.\n2: Rối loạn chức năng dạ dày không thuộc khuyết tật nội tạng (loại được bao gồm là rối loạn chức năng ruột non).\n4: Rối loạn chức năng tuyến giáp không thuộc khuyết tật nội tạng.\n5: Bệnh tăng huyết áp không thuộc khuyết tật nội tạng.',
    vocab: [
      { w: '内部障害', r: 'ないぶしょうがい', vi: 'khuyết tật nội tạng' },
      { w: '身体障害者手帳', r: 'しんたいしょうがいしゃてちょう', vi: 'sổ khuyết tật thể chất' },
      { w: '免疫機能障害', r: 'めんえききのうしょうがい', vi: 'rối loạn chức năng miễn dịch' }
    ]
  },
  {
    id: 'shogai-017',
    subject: 'shogai',
    level: 2,
    tags: ['内部障害', '在宅酸素療法', '透析'],
    q: '{内部|ないぶ}{障害|しょうがい}のある{人|ひと}の{日常|にちじょう}{生活|せいかつ}の{留意点|りゅういてん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều thích hợp nhất về những điểm cần lưu ý trong sinh hoạt hằng ngày của người có khuyết tật nội tạng.',
    options: [
      '{血液|けつえき}{透析|とうせき}を{受|う}けている{人|ひと}は、シャントのある{側|がわ}の{腕|うで}で{血圧|けつあつ}を{測定|そくてい}する。',
      '{在宅|ざいたく}{酸素|さんそ}{療法|りょうほう}を{受|う}けている{人|ひと}は、ガスコンロなどの{火気|かき}から2m{以上|いじょう}{離|はな}れる。',
      '{心臓|しんぞう}ペースメーカーを{植|う}え{込|こ}んでいる{人|ひと}は、{定期的|ていきてき}な{点検|てんけん}を{受|う}ける{必要|ひつよう}はない。',
      '{在宅|ざいたく}{酸素|さんそ}{療法|りょうほう}を{受|う}けている{人|ひと}が{息苦|いきぐる}しさを{訴|うった}えたら、{介護|かいご}{福祉|ふくし}{職|しょく}が{酸素|さんそ}{流量|りゅうりょう}を{増|ふ}やす。',
      '{血液|けつえき}{透析|とうせき}を{受|う}けている{人|ひと}には、カリウムを{多|おお}く{含|ふく}む{生野菜|なまやさい}や{果物|くだもの}を{積極的|せっきょくてき}に{勧|すす}める。'
    ],
    options_vi: [
      'Người đang chạy thận nhân tạo (血液透析) được đo huyết áp ở cánh tay có cầu nối động-tĩnh mạch (シャント).',
      'Người đang điều trị oxy tại nhà (在宅酸素療法) cần tránh xa nguồn lửa như bếp ga từ 2 m trở lên.',
      'Người được cấy máy tạo nhịp tim (ペースメーカー) không cần kiểm tra định kỳ.',
      'Khi người đang điều trị oxy tại nhà kêu khó thở, nhân viên chăm sóc tự tăng lưu lượng oxy.',
      'Tích cực khuyến khích người đang chạy thận nhân tạo ăn nhiều rau sống và hoa quả giàu kali.'
    ],
    answer: 1,
    exp: '正解は2。在宅酸素療法では、高濃度の酸素により火が燃え広がりやすくなるため、火気から2m以上離れ、酸素吸入中の喫煙は厳禁である。\n1：シャントのある側の腕では、血圧測定、重い物を持つこと、腕時計などで締めつけることを避け、シャントを圧迫しないようにする。\n3：ペースメーカーは電池の消耗や機器の状態を確認するため、定期的な点検（ペースメーカー外来の受診など）が必要である。\n4：酸素流量は医師の指示に従う。自己判断で流量を増やすと、CO2ナルコーシスを起こすおそれがある。介護福祉職が流量を変更してはならない。\n5：血液透析を受けている人はカリウムの排泄が低下しており、高カリウム血症による不整脈などのおそれがあるため、カリウムの摂取は制限される。',
    exp_vi: 'Đáp án đúng là 2. Trong điều trị oxy tại nhà, oxy nồng độ cao khiến lửa dễ bùng cháy lan rộng, nên phải tránh xa nguồn lửa từ 2 m trở lên và tuyệt đối không hút thuốc khi đang thở oxy.\n1: Ở cánh tay có cầu nối (シャント), cần tránh đo huyết áp, xách vật nặng, đeo đồng hồ chật..., không để cầu nối bị chèn ép.\n3: Máy tạo nhịp tim cần được kiểm tra định kỳ (khám tại phòng khám máy tạo nhịp...) để xác nhận mức hao pin và tình trạng thiết bị.\n4: Lưu lượng oxy phải theo chỉ định của bác sĩ. Tự ý tăng lưu lượng có thể gây hôn mê do CO2 (CO2ナルコーシス). Nhân viên chăm sóc không được thay đổi lưu lượng.\n5: Người chạy thận nhân tạo bị giảm đào thải kali, có nguy cơ rối loạn nhịp tim do tăng kali máu..., nên việc ăn kali bị hạn chế.',
    vocab: [
      { w: '在宅酸素療法', r: 'ざいたくさんそりょうほう', vi: 'liệu pháp oxy tại nhà (HOT)' },
      { w: '血液透析', r: 'けつえきとうせき', vi: 'chạy thận nhân tạo (lọc máu)' },
      { w: '火気厳禁', r: 'かきげんきん', vi: 'nghiêm cấm lửa' }
    ]
  },
  {
    id: 'shogai-018',
    subject: 'shogai',
    level: 2,
    tags: ['内部障害', 'ストーマ'],
    q: 'ストーマ（{人工|じんこう}{肛門|こうもん}・{人工|じんこう}{膀胱|ぼうこう}）を{造設|ぞうせつ}している{人|ひと}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều thích hợp nhất về người có lỗ mở thông (ストーマ: hậu môn nhân tạo, bàng quang nhân tạo).',
    options: [
      'ストーマの{粘膜|ねんまく}は{痛|いた}みを{感|かん}じやすいため、{触|ふ}れることは{避|さ}ける。',
      'パウチにたまった{排泄物|はいせつぶつ}は、パウチが{満杯|まんぱい}になってから{捨|す}てる。',
      'ストーマ{周囲|しゅうい}の{皮膚|ひふ}は、アルコールで{強|つよ}くこすって{清潔|せいけつ}にする。',
      '{回腸|かいちょう}ストーマのある{人|ひと}には、{水分|すいぶん}の{摂取|せっしゅ}を{控|ひか}えるよう{勧|すす}める。',
      'ストーマ{装具|そうぐ}を{装着|そうちゃく}したまま{入浴|にゅうよく}することができる。'
    ],
    options_vi: [
      'Niêm mạc của lỗ mở thông rất dễ cảm thấy đau nên tránh chạm vào.',
      'Chất thải trong túi chứa (パウチ) được đổ đi sau khi túi đã đầy.',
      'Vùng da quanh lỗ mở thông được chà mạnh bằng cồn để làm sạch.',
      'Khuyên người có lỗ mở thông hồi tràng (回腸ストーマ) hạn chế uống nước.',
      'Có thể tắm trong khi vẫn đeo dụng cụ lỗ mở thông (ストーマ装具).'
    ],
    answer: 4,
    exp: '正解は5。ストーマ装具を装着したまま入浴することができる。消化管ストーマの場合は、装具を外して入浴することも可能である。\n1：ストーマの粘膜には知覚神経がないため痛みを感じない。そのため傷ついても気づきにくく、こすらないよう注意が必要である。\n2：パウチにたまった排泄物は、3分の1から2分の1程度たまったら捨てる。満杯になると重みで装具がはがれたり、漏れたりする原因になる。\n3：ストーマ周囲の皮膚は、ぬるま湯と石けんでやさしく洗い、こすらない。アルコールは皮膚への刺激となる。\n4：回腸ストーマでは水分を多く含む便が排出され、脱水を起こしやすいため、十分な水分摂取が必要である。',
    exp_vi: 'Đáp án đúng là 5. Có thể tắm trong khi vẫn đeo dụng cụ lỗ mở thông. Với lỗ mở thông đường tiêu hóa, cũng có thể tháo dụng cụ ra để tắm.\n1: Niêm mạc lỗ mở thông không có dây thần kinh cảm giác nên không thấy đau. Vì vậy khi bị tổn thương cũng khó nhận ra, cần chú ý không chà xát.\n2: Chất thải trong túi được đổ khi đầy khoảng 1/3 đến 1/2. Nếu để đầy, sức nặng sẽ làm dụng cụ bị bong ra hoặc rò rỉ.\n3: Vùng da quanh lỗ mở thông được rửa nhẹ nhàng bằng nước ấm và xà phòng, không chà xát. Cồn gây kích ứng da.\n4: Với lỗ mở thông hồi tràng, phân chứa nhiều nước được thải ra nên dễ bị mất nước, cần uống đủ nước.',
    vocab: [
      { w: '人工肛門', r: 'じんこうこうもん', vi: 'hậu môn nhân tạo' },
      { w: '造設', r: 'ぞうせつ', vi: 'tạo (lỗ mở thông bằng phẫu thuật)' },
      { w: '装具', r: 'そうぐ', vi: 'dụng cụ (đeo), thiết bị' }
    ]
  },
  {
    id: 'shogai-019',
    subject: 'shogai',
    level: 2,
    tags: ['難病', 'ALS'],
    q: '{筋萎縮性|きんいしゅくせい}{側索|そくさく}{硬化症|こうかしょう}（ALS）で、{病気|びょうき}が{進行|しんこう}しても{比較的|ひかくてき}{保|たも}たれやすい{機能|きのう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ở bệnh xơ cứng teo cơ một bên (ALS - 筋萎縮性側索硬化症), chức năng nào tương đối dễ được duy trì dù bệnh tiến triển? Hãy chọn 1 đáp án thích hợp nhất.',
    options: [
      '{眼球|がんきゅう}{運動|うんどう}',
      '{嚥下|えんげ}{機能|きのう}',
      '{呼吸|こきゅう}{機能|きのう}',
      '{四肢|しし}の{筋力|きんりょく}',
      '{構音|こうおん}{機能|きのう}'
    ],
    options_vi: [
      'Vận động nhãn cầu',
      'Chức năng nuốt',
      'Chức năng hô hấp',
      'Sức cơ tứ chi',
      'Chức năng cấu âm (phát âm)'
    ],
    answer: 0,
    exp: '正解は1。ALSは運動ニューロンが選択的に障害される進行性の神経難病で、全身の筋力低下と筋萎縮が進むが、眼球運動、感覚、膀胱・直腸機能は比較的保たれやすく、褥瘡もできにくい。眼球運動を利用した透明文字盤や視線入力装置がコミュニケーションに活用される。\n2：球麻痺により嚥下機能は低下し、誤嚥を起こしやすくなる。\n3：呼吸筋の筋力低下により呼吸機能は低下し、人工呼吸器の装着が検討される。\n4：四肢の筋力低下・筋萎縮は主な症状である。\n5：舌や口唇の筋力低下により構音障害が生じ、話しにくくなる。',
    exp_vi: 'Đáp án đúng là 1. ALS là bệnh thần kinh nan y tiến triển, trong đó các nơ-ron vận động bị tổn thương có chọn lọc; sức cơ toàn thân giảm và teo cơ tiến triển, nhưng vận động nhãn cầu, cảm giác, chức năng bàng quang - trực tràng tương đối được giữ, và cũng khó bị loét tì đè. Bảng chữ trong suốt (透明文字盤) hoặc thiết bị nhập liệu bằng ánh mắt tận dụng vận động nhãn cầu được dùng để giao tiếp.\n2: Do liệt hành não (球麻痺), chức năng nuốt giảm, dễ bị hít sặc.\n3: Do cơ hô hấp yếu đi, chức năng hô hấp giảm và việc dùng máy thở được cân nhắc.\n4: Yếu cơ và teo cơ tứ chi là triệu chứng chính.\n5: Do cơ lưỡi, môi yếu đi nên xuất hiện rối loạn cấu âm, khó nói.',
    vocab: [
      { w: '筋萎縮性側索硬化症', r: 'きんいしゅくせいそくさくこうかしょう', vi: 'bệnh xơ cứng teo cơ một bên (ALS)' },
      { w: '眼球運動', r: 'がんきゅううんどう', vi: 'vận động nhãn cầu' },
      { w: '透明文字盤', r: 'とうめいもじばん', vi: 'bảng chữ trong suốt' }
    ]
  },
  {
    id: 'shogai-020',
    subject: 'shogai',
    level: 3,
    tags: ['難病', '神経・筋疾患'],
    q: '{難病|なんびょう}と、その{主|おも}な{症状|しょうじょう}・{特徴|とくちょう}の{組|く}み{合|あ}わせとして、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 tổ hợp ĐÚNG giữa bệnh nan y (難病) và triệu chứng, đặc điểm chính của bệnh đó.',
    options: [
      '{重症|じゅうしょう}{筋無力症|きんむりょくしょう}－{夕方|ゆうがた}よりも{朝|あさ}に{症状|しょうじょう}が{強|つよ}くなる',
      'デュシェンヌ{型|がた}{筋|きん}ジストロフィー－{主|おも}に{女児|じょじ}に{発症|はっしょう}する',
      'パーキンソン{病|びょう}－{弛緩|しかん}{性|せい}{麻痺|まひ}が{急速|きゅうそく}に{進行|しんこう}する',
      '{脊髄|せきずい}{小脳|しょうのう}{変性症|へんせいしょう}－ふらつきなどの{運動|うんどう}{失調|しっちょう}が{現|あらわ}れる',
      '{筋萎縮性|きんいしゅくせい}{側索|そくさく}{硬化症|こうかしょう}（ALS）－{初期|しょき}から{強|つよ}い{感覚|かんかく}{障害|しょうがい}が{現|あらわ}れる'
    ],
    options_vi: [
      'Nhược cơ nặng (重症筋無力症) - triệu chứng nặng vào buổi sáng hơn buổi chiều tối',
      'Loạn dưỡng cơ Duchenne - chủ yếu khởi phát ở bé gái',
      'Bệnh Parkinson - liệt mềm tiến triển nhanh',
      'Thoái hóa tiểu não - tủy sống (脊髄小脳変性症) - xuất hiện mất điều hòa vận động như đi loạng choạng',
      'Xơ cứng teo cơ một bên (ALS) - rối loạn cảm giác nặng xuất hiện ngay từ đầu'
    ],
    answer: 3,
    exp: '正解は4。脊髄小脳変性症は、小脳や脊髄の神経細胞が変性する進行性の疾患で、歩行時のふらつき、手の震え、ろれつが回らないなどの運動失調が主な症状である。\n1：重症筋無力症は、筋肉が疲れやすく（易疲労性）、朝は軽く夕方に症状が強くなる日内変動がみられる。眼瞼下垂や複視が多い。\n2：デュシェンヌ型筋ジストロフィーはX連鎖性の遺伝形式をとり、主に男児に発症する。\n3：パーキンソン病は、安静時振戦、筋固縮、無動、姿勢反射障害を4大症状とし、ゆっくりと進行する。\n5：ALSでは感覚障害は現れにくい。',
    exp_vi: 'Đáp án đúng là 4. Thoái hóa tiểu não - tủy sống là bệnh tiến triển do tế bào thần kinh ở tiểu não, tủy sống bị thoái hóa; triệu chứng chính là mất điều hòa vận động (運動失調) như đi loạng choạng, run tay, nói líu lưỡi.\n1: Nhược cơ nặng có đặc điểm cơ dễ mỏi (易疲労性), và có dao động trong ngày: buổi sáng nhẹ, chiều tối nặng hơn. Thường gặp sụp mi và nhìn đôi.\n2: Loạn dưỡng cơ Duchenne di truyền liên kết nhiễm sắc thể X, chủ yếu khởi phát ở bé trai.\n3: Bệnh Parkinson có 4 triệu chứng chính là run khi nghỉ, cứng cơ, giảm/mất vận động, rối loạn phản xạ tư thế, và tiến triển chậm.\n5: Ở ALS, rối loạn cảm giác khó xuất hiện.',
    vocab: [
      { w: '運動失調', r: 'うんどうしっちょう', vi: 'mất điều hòa vận động' },
      { w: '重症筋無力症', r: 'じゅうしょうきんむりょくしょう', vi: 'bệnh nhược cơ nặng' },
      { w: '日内変動', r: 'にちないへんどう', vi: 'dao động trong ngày' },
      { w: '筋固縮', r: 'きんこしゅく', vi: 'cứng cơ' }
    ]
  },
  {
    id: 'shogai-021',
    subject: 'shogai',
    level: 2,
    tags: ['難病', '関節リウマチ', '関節保護'],
    q: '{関節|かんせつ}リウマチのある{人|ひと}の{生活|せいかつ}{上|じょう}の{工夫|くふう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều thích hợp nhất về cách làm trong sinh hoạt của người bị viêm khớp dạng thấp (関節リウマチ).',
    options: [
      '{低|ひく}くやわらかいソファに{座|すわ}るようにする。',
      '{起床|きしょう}{直後|ちょくご}に、{関節|かんせつ}を{大|おお}きく{動|うご}かす{激|はげ}しい{運動|うんどう}を{行|おこな}う。',
      '{物|もの}を{持|も}つときは、{指先|ゆびさき}でつままずに、{手|て}のひら{全体|ぜんたい}や{両手|りょうて}を{使|つか}って{持|も}つ。',
      '{和式|わしき}トイレを{使用|しよう}する。',
      '{柄|え}の{細|ほそ}いスプーンを{使用|しよう}する。'
    ],
    options_vi: [
      'Ngồi trên ghế sofa thấp và mềm.',
      'Ngay sau khi thức dậy, tập vận động mạnh cử động khớp với biên độ lớn.',
      'Khi cầm đồ vật, không nhón bằng đầu ngón tay mà dùng cả lòng bàn tay hoặc hai tay để cầm.',
      'Sử dụng nhà vệ sinh kiểu ngồi xổm (和式トイレ).',
      'Sử dụng thìa có cán nhỏ.'
    ],
    answer: 2,
    exp: '正解は3。関節リウマチでは、関節の変形や痛みを防ぐため関節保護が大切である。指先など小さな関節に負担をかけず、手のひら全体や両手を使い、より大きな関節で支えるようにする。\n1：低くやわらかいソファは立ち上がる際に膝などの関節に大きな負担がかかるため、座面の高いいすを使用する。\n2：起床時は朝のこわばりがみられるため、激しい運動は避け、こわばりが軽くなってから無理のない範囲で関節を動かす。\n4：和式トイレはしゃがむ動作で膝や股関節に負担がかかるため、洋式トイレ（必要に応じて補高便座）を使用する。\n5：細い柄は握りにくく指の関節に負担がかかるため、柄の太いスプーンなどの自助具を使用する。',
    exp_vi: 'Đáp án đúng là 3. Với viêm khớp dạng thấp, bảo vệ khớp (関節保護) rất quan trọng để phòng biến dạng và đau khớp. Không gây gánh nặng cho các khớp nhỏ như đầu ngón tay, mà dùng cả lòng bàn tay hoặc hai tay, đỡ bằng các khớp lớn hơn.\n1: Ghế sofa thấp và mềm gây gánh nặng lớn cho khớp gối... khi đứng dậy, nên dùng ghế có mặt ngồi cao.\n2: Khi thức dậy thường có hiện tượng cứng khớp buổi sáng (朝のこわばり), nên tránh vận động mạnh, đợi cứng khớp giảm rồi mới cử động khớp trong phạm vi vừa sức.\n4: Nhà vệ sinh kiểu ngồi xổm gây gánh nặng cho khớp gối, khớp háng khi ngồi xuống, nên dùng bồn cầu kiểu ngồi (kèm bệ nâng nếu cần).\n5: Cán nhỏ khó cầm và gây gánh nặng cho khớp ngón tay, nên dùng dụng cụ tự trợ giúp như thìa cán to.',
    vocab: [
      { w: '関節リウマチ', r: 'かんせつリウマチ', vi: 'viêm khớp dạng thấp' },
      { w: '関節保護', r: 'かんせつほご', vi: 'bảo vệ khớp' },
      { w: '朝のこわばり', r: 'あさのこわばり', vi: 'cứng khớp buổi sáng' }
    ]
  },
  {
    id: 'shogai-022',
    subject: 'shogai',
    level: 2,
    tags: ['精神障害', '統合失調症'],
    q: '{統合|とうごう}{失調症|しっちょうしょう}の{陰性|いんせい}{症状|しょうじょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều thích hợp nhất là triệu chứng âm tính (陰性症状) của bệnh tâm thần phân liệt (統合失調症).',
    options: [
      '{幻聴|げんちょう}',
      '{被害|ひがい}{妄想|もうそう}',
      '{観念|かんねん}{奔逸|ほんいつ}',
      '{思考|しこう}{伝播|でんぱ}',
      '{意欲|いよく}の{低下|ていか}'
    ],
    options_vi: [
      'Ảo thanh',
      'Hoang tưởng bị hại',
      'Tư duy phi tán (ý tưởng tuôn trào)',
      'Tư duy bị phát tán (cảm giác suy nghĩ bị truyền ra ngoài)',
      'Giảm ý chí, động lực'
    ],
    answer: 4,
    exp: '正解は5。統合失調症の陰性症状には、意欲の低下、感情の平板化（感情鈍麻）、自閉（社会的引きこもり）、思考の貧困などがある。\n1：幻聴は幻覚の一つで陽性症状である。統合失調症の幻覚では幻聴が最も多い。\n2：被害妄想は陽性症状である。\n3：観念奔逸（考えが次々に浮かび、話題が飛ぶ）は、双極性障害の躁状態でみられる症状である。\n4：思考伝播（自分の考えが他人に伝わっていると感じる）は自我障害の一つで、陽性症状である。',
    exp_vi: 'Đáp án đúng là 5. Triệu chứng âm tính của tâm thần phân liệt gồm giảm ý chí, cảm xúc cùn mòn (感情鈍麻), tự kỷ (thu mình khỏi xã hội), tư duy nghèo nàn...\n1: Ảo thanh là một loại ảo giác, thuộc triệu chứng dương tính (陽性症状). Trong ảo giác của tâm thần phân liệt, ảo thanh là phổ biến nhất.\n2: Hoang tưởng bị hại là triệu chứng dương tính.\n3: Tư duy phi tán (ý nghĩ liên tục nảy ra, chủ đề nhảy cóc) là triệu chứng thấy ở giai đoạn hưng cảm của rối loạn lưỡng cực (双極性障害).\n4: Tư duy bị phát tán (cảm thấy suy nghĩ của mình bị truyền sang người khác) là một dạng rối loạn bản ngã (自我障害), thuộc triệu chứng dương tính.',
    vocab: [
      { w: '陰性症状', r: 'いんせいしょうじょう', vi: 'triệu chứng âm tính' },
      { w: '陽性症状', r: 'ようせいしょうじょう', vi: 'triệu chứng dương tính' },
      { w: '感情鈍麻', r: 'かんじょうどんま', vi: 'cảm xúc cùn mòn' }
    ]
  },
  {
    id: 'shogai-023',
    subject: 'shogai',
    level: 2,
    tags: ['高次脳機能障害', '遂行機能障害', '事例'],
    q: 'Fさん（55{歳|さい}、{男性|だんせい}）は、{交通|こうつう}{事故|じこ}による{頭部|とうぶ}{外傷|がいしょう}の{後|あと}、{高次|こうじ}{脳|のう}{機能|きのう}{障害|しょうがい}と{診断|しんだん}された。{料理|りょうり}をしようとすると、{何|なに}から{始|はじ}めればよいかわからず、{手順|てじゅん}を{考|かんが}えて{効率|こうりつ}よく{進|すす}めることができない。Fさんにみられる{症状|しょうじょう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông F (55 tuổi, nam) được chẩn đoán rối loạn chức năng não bậc cao (高次脳機能障害) sau chấn thương đầu do tai nạn giao thông. Khi định nấu ăn, ông không biết nên bắt đầu từ đâu, không thể suy nghĩ các bước và tiến hành hiệu quả. Triệu chứng thấy ở ông F thích hợp nhất là gì?',
    options: [
      '{遂行|すいこう}{機能|きのう}{障害|しょうがい}',
      '{記憶|きおく}{障害|しょうがい}',
      '{半側|はんそく}{空間|くうかん}{無視|むし}',
      '{社会的|しゃかいてき}{行動|こうどう}{障害|しょうがい}',
      '{注意|ちゅうい}{障害|しょうがい}'
    ],
    options_vi: [
      'Rối loạn chức năng thực hiện (遂行機能障害)',
      'Rối loạn trí nhớ',
      'Chứng bỏ quên nửa không gian (半側空間無視)',
      'Rối loạn hành vi xã hội',
      'Rối loạn chú ý'
    ],
    answer: 0,
    exp: '正解は1。遂行機能障害は、目標を設定し、計画を立て、手順どおりに効率よく実行することが難しくなる障害である。支援では、手順を一つずつ書いたメモやチェックリストを活用する。\n2：記憶障害は、新しいことを覚えられない、少し前の出来事を忘れるなどの障害である。\n3：半側空間無視は、損傷した脳と反対側（多くは左側）の空間にある物や人に気づかない障害である。\n4：社会的行動障害は、感情のコントロールができずに怒りやすい、依存的になる、こだわりが強いなどの障害である。\n5：注意障害は、気が散りやすい、一つのことに集中し続けられない、複数のことに同時に注意を向けられないなどの障害である。',
    exp_vi: 'Đáp án đúng là 1. Rối loạn chức năng thực hiện là tình trạng khó đặt mục tiêu, lập kế hoạch và thực hiện hiệu quả theo đúng trình tự. Khi hỗ trợ, nên dùng giấy ghi từng bước hoặc danh sách kiểm tra (checklist).\n2: Rối loạn trí nhớ là không nhớ được điều mới, quên việc vừa xảy ra...\n3: Chứng bỏ quên nửa không gian là không nhận ra đồ vật, người ở phía không gian đối diện với bên não bị tổn thương (thường là bên trái).\n4: Rối loạn hành vi xã hội là không kiểm soát được cảm xúc nên dễ nổi giận, trở nên phụ thuộc, cố chấp mạnh...\n5: Rối loạn chú ý là dễ bị phân tâm, không tập trung liên tục vào một việc, không chú ý được nhiều việc cùng lúc...',
    vocab: [
      { w: '高次脳機能障害', r: 'こうじのうきのうしょうがい', vi: 'rối loạn chức năng não bậc cao' },
      { w: '遂行機能障害', r: 'すいこうきのうしょうがい', vi: 'rối loạn chức năng thực hiện' },
      { w: '半側空間無視', r: 'はんそくくうかんむし', vi: 'chứng bỏ quên nửa không gian' }
    ]
  },
  {
    id: 'shogai-024',
    subject: 'shogai',
    level: 2,
    tags: ['発達障害', 'ADHD', '自閉スペクトラム症'],
    q: '{発達|はったつ}{障害|しょうがい}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về rối loạn phát triển (発達障害).',
    options: [
      '{学習|がくしゅう}{障害|しょうがい}（LD）は、{全般的|ぜんぱんてき}な{知的|ちてき}{発達|はったつ}の{遅|おく}れを{伴|ともな}う。',
      '{自閉|じへい}スペクトラム{症|しょう}は、{親|おや}の{育|そだ}て{方|かた}が{原因|げんいん}で{起|お}こる。',
      '{発達|はったつ}{障害|しょうがい}{者|しゃ}{支援|しえん}{法|ほう}の{対象|たいしょう}は、18{歳|さい}{未満|みまん}の{者|もの}に{限|かぎ}られる。',
      '{注意|ちゅうい}{欠如|けつじょ}・{多動|たどう}{症|しょう}（ADHD）の{主|おも}な{特性|とくせい}は、{不注意|ふちゅうい}、{多動性|たどうせい}、{衝動性|しょうどうせい}である。',
      '{自閉|じへい}スペクトラム{症|しょう}のある{人|ひと}には、{予定|よてい}の{変更|へんこう}を{直前|ちょくぜん}に{伝|つた}えるとよい。'
    ],
    options_vi: [
      'Rối loạn học tập (LD) đi kèm chậm phát triển trí tuệ toàn diện.',
      'Rối loạn phổ tự kỷ (自閉スペクトラム症) xảy ra do cách nuôi dạy của cha mẹ.',
      'Đối tượng của Luật hỗ trợ người có rối loạn phát triển (発達障害者支援法) chỉ giới hạn ở người dưới 18 tuổi.',
      'Đặc tính chính của rối loạn tăng động giảm chú ý (ADHD) là giảm chú ý, tăng động và bốc đồng.',
      'Với người có rối loạn phổ tự kỷ, nên báo việc thay đổi lịch trình ngay trước lúc diễn ra.'
    ],
    answer: 3,
    exp: '正解は4。ADHDは、不注意（集中が続かない、忘れ物が多いなど）、多動性（じっとしていられない）、衝動性（順番を待てない、思いついたらすぐ行動するなど）を主な特性とする。\n1：学習障害（LD）は、全般的な知的発達に遅れはないが、読む・書く・計算するなどの特定の能力の習得と使用に著しい困難を示す。\n2：自閉スペクトラム症は脳機能の障害によるものであり、親の育て方が原因ではない。\n3：発達障害者支援法の対象は年齢を問わない発達障害者であり、そのうち18歳未満の者を発達障害児という。\n5：自閉スペクトラム症のある人は見通しの立たない変化が苦手なため、予定の変更はできるだけ早めに、絵や写真などを用いて具体的に伝える。',
    exp_vi: 'Đáp án đúng là 4. ADHD có các đặc tính chính là giảm chú ý (không tập trung lâu, hay quên đồ...), tăng động (không ngồi yên được) và bốc đồng (không chờ được đến lượt, nghĩ gì làm nấy...).\n1: Rối loạn học tập (LD) không có chậm phát triển trí tuệ toàn diện, nhưng gặp khó khăn rõ rệt trong việc học và sử dụng một số năng lực nhất định như đọc, viết, tính toán.\n2: Rối loạn phổ tự kỷ là do rối loạn chức năng não, không phải do cách nuôi dạy của cha mẹ.\n3: Đối tượng của Luật hỗ trợ người có rối loạn phát triển là người có rối loạn phát triển không phân biệt tuổi; trong đó người dưới 18 tuổi được gọi là trẻ có rối loạn phát triển (発達障害児).\n5: Người có rối loạn phổ tự kỷ không giỏi đối phó với những thay đổi không lường trước, nên cần báo thay đổi lịch trình càng sớm càng tốt, một cách cụ thể bằng tranh, ảnh...',
    vocab: [
      { w: '自閉スペクトラム症', r: 'じへいスペクトラムしょう', vi: 'rối loạn phổ tự kỷ (ASD)' },
      { w: '注意欠如・多動症', r: 'ちゅういけつじょ・たどうしょう', vi: 'rối loạn tăng động giảm chú ý (ADHD)' },
      { w: '学習障害', r: 'がくしゅうしょうがい', vi: 'rối loạn học tập (LD)' },
      { w: '衝動性', r: 'しょうどうせい', vi: 'tính bốc đồng' }
    ]
  },
  {
    id: 'shogai-025',
    subject: 'shogai',
    level: 3,
    tags: ['連携', '協議会', '相談支援専門員'],
    q: '{障害者|しょうがいしゃ}{総合|そうごう}{支援|しえん}{法|ほう}における{支援|しえん}と{連携|れんけい}に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về hỗ trợ và phối hợp theo Luật hỗ trợ toàn diện người khuyết tật (障害者総合支援法).',
    options: [
      'サービス{等|とう}{利用|りよう}{計画|けいかく}は、サービス{管理|かんり}{責任者|せきにんしゃ}が{作成|さくせい}する。',
      '{協議会|きょうぎかい}は、{地域|ちいき}の{関係|かんけい}{機関|きかん}が{支援|しえん}{体制|たいせい}に{関|かん}する{課題|かだい}を{共有|きょうゆう}し、{連携|れんけい}を{図|はか}る{場|ば}である。',
      '{個別|こべつ}{支援|しえん}{計画|けいかく}は、{介護|かいご}{支援|しえん}{専門員|せんもんいん}が{作成|さくせい}する。',
      '{障害|しょうがい}{福祉|ふくし}サービスの{支給|しきゅう}{決定|けってい}は、{相談|そうだん}{支援|しえん}{事業所|じぎょうしょ}が{行|おこな}う。',
      '{協議会|きょうぎかい}の{構成員|こうせいいん}に、{障害者|しょうがいしゃ}{本人|ほんにん}やその{家族|かぞく}は{含|ふく}まれない。'
    ],
    options_vi: [
      'Kế hoạch sử dụng dịch vụ (サービス等利用計画) do người quản lý chịu trách nhiệm dịch vụ (サービス管理責任者) lập.',
      'Hội đồng (協議会) là nơi các cơ quan liên quan trong địa phương chia sẻ các vấn đề về hệ thống hỗ trợ và tăng cường phối hợp.',
      'Kế hoạch hỗ trợ cá nhân (個別支援計画) do chuyên viên hỗ trợ chăm sóc (介護支援専門員 - care manager) lập.',
      'Việc quyết định cấp dịch vụ phúc lợi người khuyết tật do cơ sở tư vấn hỗ trợ (相談支援事業所) thực hiện.',
      'Thành viên của hội đồng không bao gồm bản thân người khuyết tật và gia đình họ.'
    ],
    answer: 1,
    exp: '正解は2。協議会（自立支援協議会）は、地方公共団体が置くよう努めるもので、関係機関、関係団体、障害者等とその家族、福祉・医療・教育・雇用などの関係者により構成され、地域の支援体制に関する課題について情報を共有し、関係機関の連携の緊密化を図る。\n1：サービス等利用計画は、指定特定相談支援事業所の相談支援専門員が作成する。\n3：個別支援計画は、障害福祉サービス事業所のサービス管理責任者が作成する。介護支援専門員は介護保険の居宅サービス計画（ケアプラン）などを作成する。\n4：支給決定を行うのは市町村である。\n5：協議会の構成員には、障害者等及びその家族も含まれる。',
    exp_vi: 'Đáp án đúng là 2. Hội đồng (còn gọi là hội đồng hỗ trợ tự lập - 自立支援協議会) là tổ chức mà chính quyền địa phương có nghĩa vụ nỗ lực thành lập, gồm các cơ quan, đoàn thể liên quan, người khuyết tật và gia đình, những người làm trong lĩnh vực phúc lợi, y tế, giáo dục, việc làm...; tại đây chia sẻ thông tin về các vấn đề của hệ thống hỗ trợ trong địa phương và tăng cường phối hợp giữa các cơ quan.\n1: Kế hoạch sử dụng dịch vụ do chuyên viên tư vấn hỗ trợ (相談支援専門員) của cơ sở tư vấn hỗ trợ đặc định được chỉ định lập.\n3: Kế hoạch hỗ trợ cá nhân do người quản lý chịu trách nhiệm dịch vụ của cơ sở dịch vụ phúc lợi người khuyết tật lập. Chuyên viên hỗ trợ chăm sóc (care manager) lập kế hoạch dịch vụ tại nhà (care plan) của bảo hiểm chăm sóc dài hạn.\n4: Cơ quan quyết định cấp dịch vụ là chính quyền thành phố, thị trấn, làng (市町村).\n5: Thành viên của hội đồng cũng bao gồm người khuyết tật và gia đình họ.',
    vocab: [
      { w: '相談支援専門員', r: 'そうだんしえんせんもんいん', vi: 'chuyên viên tư vấn hỗ trợ' },
      { w: 'サービス管理責任者', r: 'サービスかんりせきにんしゃ', vi: 'người quản lý chịu trách nhiệm dịch vụ' },
      { w: '協議会', r: 'きょうぎかい', vi: 'hội đồng (phối hợp địa phương)' },
      { w: '支給決定', r: 'しきゅうけってい', vi: 'quyết định cấp (dịch vụ)' }
    ]
  }
]);
