KQ.addQuestions([
  {
    id: 'seikatsu-031',
    subject: 'seikatsu',
    level: 1,
    tags: ['入浴', '入浴の留意点'],
    q: '{入浴|にゅうよく}の{介助|かいじょ}における{留意点|りゅういてん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điểm lưu ý THÍCH HỢP NHẤT khi hỗ trợ tắm.',
    options: [
      '42℃{以上|いじょう}の{熱|あつ}めの{湯|ゆ}に、{肩|かた}まで{長時間|ちょうじかん}つかってもらう。',
      '{湯|ゆ}の{温度|おんど}は、{利用者|りようしゃ}の{麻痺|まひ}{側|そく}の{手|て}で{確認|かくにん}してもらう。',
      '{入浴|にゅうよく}{後|ご}は{汗|あせ}をかいているので、{水分|すいぶん}{補給|ほきゅう}を{控|ひか}える。',
      '{食事|しょくじ}の{直後|ちょくご}や{空腹|くうふく}{時|じ}の{入浴|にゅうよく}は{避|さ}ける。',
      '{入浴|にゅうよく}{前|まえ}のバイタルサインの{確認|かくにん}は{必要|ひつよう}ない。'
    ],
    options_vi: [
      'Cho người bệnh ngâm nước nóng từ 42℃ trở lên ngập đến vai trong thời gian dài.',
      'Cho người bệnh tự kiểm tra nhiệt độ nước bằng tay bên bị liệt.',
      'Sau khi tắm vì đã ra mồ hôi nên hạn chế bổ sung nước.',
      'Tránh tắm ngay sau bữa ăn hoặc lúc đói bụng.',
      'Không cần kiểm tra dấu hiệu sinh tồn (バイタルサイン) trước khi tắm.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。食事の直後は、入浴により血液が皮膚に集まって消化器への血流が減り、消化不良の原因となる。空腹時は低血糖や気分不良を起こしやすい。いずれの時間帯も避ける。\n1：熱い湯や長湯は血圧の急な変動や心臓への負担、脱水を招く。湯温は38〜41℃程度とし、長時間つからない。\n2：麻痺側は感覚が鈍く、熱さを感じにくいため、やけどの危険がある。介護者が確認した後、利用者の健側の手で確認してもらう。\n3：入浴で汗をかき水分が失われるため、入浴前後に水分補給をする。\n5：入浴前には体温・血圧・脈拍などを確認し、体調を把握する。',
    exp_vi: 'Đáp án đúng là 4. Ngay sau bữa ăn, tắm làm máu dồn ra da, giảm lượng máu đến cơ quan tiêu hóa, gây khó tiêu. Lúc đói thì dễ hạ đường huyết, khó chịu. Nên tránh cả hai thời điểm này.\n1: Nước nóng và ngâm lâu gây biến động huyết áp đột ngột, gánh nặng cho tim và mất nước. Nhiệt độ nước khoảng 38–41℃, không ngâm lâu.\n2: Bên liệt kém cảm giác, khó cảm nhận độ nóng, có nguy cơ bỏng. Người chăm sóc kiểm tra trước, sau đó cho người bệnh kiểm tra bằng tay bên khỏe.\n3: Tắm làm ra mồ hôi, mất nước nên cần bổ sung nước trước và sau khi tắm.\n5: Trước khi tắm cần kiểm tra nhiệt độ, huyết áp, mạch... để nắm tình trạng sức khỏe.',
    vocab: [
      { w: '空腹時', r: 'くうふくじ', vi: 'lúc đói bụng' },
      { w: '消化不良', r: 'しょうかふりょう', vi: 'khó tiêu' },
      { w: '水分補給', r: 'すいぶんほきゅう', vi: 'bổ sung nước' }
    ]
  },
  {
    id: 'seikatsu-032',
    subject: 'seikatsu',
    level: 2,
    tags: ['入浴', '片麻痺', '浴槽'],
    q: 'Jさん（79{歳|さい}、{女性|じょせい}）は{右|みぎ}{片麻痺|かたまひ}があり、{介助|かいじょ}を{受|う}けながら{一般|いっぱん}{浴槽|よくそう}で{入浴|にゅうよく}している。{浴槽|よくそう}に{入|はい}る{際|さい}の{介助|かいじょ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà J (79 tuổi, nữ) bị liệt nửa người bên phải, đang tắm trong bồn tắm thông thường với sự hỗ trợ. Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT khi bà vào bồn tắm.',
    options: [
      'シャワーチェアを{浴槽|よくそう}の{縁|ふち}と{同|おな}じ{高|たか}さにして{座|すわ}り、{左足|ひだりあし}から{浴槽|よくそう}に{入|い}れる。',
      '{右足|みぎあし}から{先|さき}に{浴槽|よくそう}に{入|い}れる。',
      '{湯|ゆ}の{温度|おんど}は、Jさんの{右手|みぎて}で{確認|かくにん}してもらう。',
      '{立|た}ったまま{浴槽|よくそう}をまたいで{入|はい}ってもらう。',
      '{浴槽|よくそう}の{中|なか}では、{足|あし}が{浴槽|よくそう}の{壁|かべ}に{届|とど}かないように{身体|からだ}を{伸|の}ばしてもらう。'
    ],
    options_vi: [
      'Chỉnh ghế tắm (シャワーチェア) cao bằng thành bồn, cho bà ngồi lên rồi đưa chân trái vào bồn trước.',
      'Đưa chân phải vào bồn trước.',
      'Cho bà J kiểm tra nhiệt độ nước bằng tay phải.',
      'Cho bà đứng bước qua thành bồn để vào.',
      'Trong bồn, cho bà duỗi người ra sao cho chân không chạm thành bồn.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。シャワーチェア（またはバスボード）を浴槽の縁と同じ高さにすると、座ったまま安全に浴槽へ移動できる。浴槽には健側（Jさんは左）の足から入れると、湯温を感覚の保たれた健側で確かめることができ、健側で身体を支えやすい。\n2：麻痺側の足から入ると湯温を感じにくく、支えも不安定になる。麻痺側の足は介助して入れる。\n3：右手は麻痺側で感覚が鈍く、やけどの危険がある。湯温は健側で確認してもらう。\n4：片麻痺のある人が立ったまま浴槽をまたぐのは、バランスを崩しやすく転倒の危険が高い。\n5：浴槽内では浮力で身体が浮きやすい。足底を浴槽の壁につけて姿勢を安定させる。',
    exp_vi: 'Đáp án đúng là 1. Chỉnh ghế tắm (hoặc tấm ván bồn tắm – バスボード) cao bằng thành bồn giúp người bệnh ngồi nguyên mà di chuyển vào bồn an toàn. Đưa chân bên khỏe (với bà J là chân trái) vào trước thì có thể kiểm tra nhiệt độ nước bằng bên còn cảm giác, và dễ dùng bên khỏe chống đỡ cơ thể.\n2: Đưa chân bên liệt vào trước thì khó cảm nhận nhiệt độ nước và chống đỡ không vững. Chân bên liệt sẽ được hỗ trợ đưa vào.\n3: Tay phải là bên liệt, kém cảm giác, có nguy cơ bỏng. Cần kiểm tra nhiệt độ bằng bên khỏe.\n4: Người liệt nửa người đứng bước qua thành bồn rất dễ mất thăng bằng, nguy cơ té ngã cao.\n5: Trong bồn, lực nổi khiến cơ thể dễ bị nổi lên. Cần đặt lòng bàn chân chạm thành bồn để giữ tư thế vững.',
    vocab: [
      { w: '浴槽', r: 'よくそう', vi: 'bồn tắm' },
      { w: '浮力', r: 'ふりょく', vi: 'lực nổi' },
      { w: '縁', r: 'ふち', vi: 'mép, thành (bồn)' }
    ]
  },
  {
    id: 'seikatsu-033',
    subject: 'seikatsu',
    level: 2,
    tags: ['清拭', '清潔'],
    q: '{全身|ぜんしん}{清拭|せいしき}の{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 phương pháp THÍCH HỢP NHẤT khi lau người toàn thân (全身清拭).',
    options: [
      '{室温|しつおん}は18℃{程度|ていど}にして{行|おこな}う。',
      '{準備|じゅんび}する{湯|ゆ}は、40℃{程度|ていど}のぬるめにする。',
      '{上肢|じょうし}や{下肢|かし}は、{末梢|まっしょう}から{中枢|ちゅうすう}に{向|む}かって{拭|ふ}く。',
      '{腹部|ふくぶ}は、{反時計|はんとけい}{回|まわ}りに{拭|ふ}く。',
      '{石|せっ}けんを{使|つか}った{後|あと}は、{拭|ふ}き{取|と}らずにそのまま{乾燥|かんそう}させる。'
    ],
    options_vi: [
      'Thực hiện ở nhiệt độ phòng khoảng 18℃.',
      'Nước chuẩn bị nên ấm vừa, khoảng 40℃.',
      'Tay và chân được lau theo hướng từ ngoại vi (đầu chi) về trung tâm.',
      'Lau vùng bụng theo chiều ngược kim đồng hồ.',
      'Sau khi dùng xà phòng thì không lau lại mà để tự khô.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。四肢は末梢から中枢（心臓）に向かって拭くと、静脈血の還流を促す効果がある。\n1：清拭は肌を露出するため、室温は22〜26℃程度に暖かく保つ。\n2：タオルを絞って身体に当てるまでに湯温が下がるため、50〜55℃程度の湯を準備する。\n4：腹部は腸の走行に沿って「の」の字を書くように時計回りに拭く。\n5：石けん成分が残ると皮膚の刺激となるため、十分に拭き取る。また、濡れたままだと気化熱で体温が奪われるため、すぐに乾いたタオルで水分を拭き取る。',
    exp_vi: 'Đáp án đúng là 3. Lau tứ chi từ ngoại vi về trung tâm (tim) có tác dụng thúc đẩy máu tĩnh mạch trở về tim.\n1: Khi lau người phải để lộ da, nên giữ phòng ấm khoảng 22–26℃.\n2: Từ lúc vắt khăn đến lúc chạm vào người nước sẽ nguội đi, nên chuẩn bị nước khoảng 50–55℃.\n4: Vùng bụng được lau theo chiều kim đồng hồ như viết chữ "の", dọc theo đường đi của ruột.\n5: Xà phòng còn sót lại gây kích ứng da nên phải lau sạch. Để ướt thì cơ thể bị mất nhiệt do bay hơi, nên phải lau khô ngay bằng khăn khô.',
    vocab: [
      { w: '清拭', r: 'せいしき', vi: 'lau người' },
      { w: '末梢', r: 'まっしょう', vi: 'ngoại vi (đầu chi)' },
      { w: '中枢', r: 'ちゅうすう', vi: 'trung tâm (phía tim)' },
      { w: '気化熱', r: 'きかねつ', vi: 'nhiệt bay hơi' }
    ]
  },
  {
    id: 'seikatsu-034',
    subject: 'seikatsu',
    level: 2,
    tags: ['足浴', '清潔'],
    q: '{端座位|たんざい}で{足浴|そくよく}を{行|おこな}う{際|さい}の{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 phương pháp THÍCH HỢP NHẤT khi ngâm rửa chân (足浴) cho người ở tư thế ngồi mép giường.',
    options: [
      '{湯|ゆ}の{温度|おんど}は、{利用者|りようしゃ}に{確認|かくにん}せず{介護|かいご}{福祉士|ふくしし}の{感覚|かんかく}だけで{決|き}める。',
      '{足|あし}を{湯|ゆ}に30{分|ぷん}{以上|いじょう}つけておく。',
      '{足|あし}の{指|ゆび}の{間|あいだ}は{洗|あら}わない。',
      '{糖尿病|とうにょうびょう}のある{利用者|りようしゃ}の{場合|ばあい}でも、{足|あし}の{観察|かんさつ}は{必要|ひつよう}ない。',
      '{足浴|そくよく}の{後|あと}は、{足|あし}の{指|ゆび}の{間|あいだ}の{水分|すいぶん}をしっかり{拭|ふ}き{取|と}る。'
    ],
    options_vi: [
      'Nhiệt độ nước chỉ do 介護福祉士 quyết định theo cảm giác của mình, không hỏi người được chăm sóc.',
      'Ngâm chân trong nước từ 30 phút trở lên.',
      'Không rửa kẽ ngón chân.',
      'Kể cả người bị tiểu đường cũng không cần quan sát bàn chân.',
      'Sau khi ngâm chân, lau thật khô nước ở kẽ ngón chân.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。足の指の間に水分が残ると、皮膚がふやけて傷つきやすく、白癬（水虫）などの原因となる。足浴後は指の間までしっかり拭き取る。\n1：介護福祉士が湯温を確認した後、利用者にも確認してもらう。感じ方には個人差がある。\n2：長時間つけると皮膚がふやけ、湯も冷める。足浴は5〜10分程度が目安である。\n3：足の指の間は汚れがたまりやすいため、丁寧に洗う。\n4：糖尿病のある人は足の感覚が鈍く、小さな傷が重症化しやすいため、足浴の際に傷や皮膚の色などをよく観察する。',
    exp_vi: 'Đáp án đúng là 5. Nước còn đọng ở kẽ ngón chân làm da bị ủng nước, dễ tổn thương và là nguyên nhân gây nấm chân (白癬 – 水虫). Sau khi ngâm chân phải lau khô cả kẽ ngón.\n1: 介護福祉士 kiểm tra nhiệt độ trước, sau đó cũng hỏi người được chăm sóc. Cảm nhận mỗi người mỗi khác.\n2: Ngâm lâu làm da ủng nước và nước bị nguội. Thời gian ngâm chân khoảng 5–10 phút.\n3: Kẽ ngón chân dễ tích bẩn nên phải rửa cẩn thận.\n4: Người bị tiểu đường kém cảm giác ở chân, vết thương nhỏ dễ trở nặng, nên khi ngâm chân cần quan sát kỹ vết thương, màu da...',
    vocab: [
      { w: '足浴', r: 'そくよく', vi: 'ngâm rửa chân' },
      { w: '白癬', r: 'はくせん', vi: 'nấm da (nấm chân)' },
      { w: '観察', r: 'かんさつ', vi: 'quan sát' }
    ]
  },
  {
    id: 'seikatsu-035',
    subject: 'seikatsu',
    level: 1,
    tags: ['陰部洗浄', '清潔'],
    q: '{女性|じょせい}の{陰部|いんぶ}{洗浄|せんじょう}の{方法|ほうほう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 phương pháp THÍCH HỢP NHẤT khi rửa vùng kín (陰部洗浄) cho phụ nữ.',
    options: [
      '{肛門|こうもん}{側|がわ}から{尿道口|にょうどうこう}{側|がわ}に{向|む}かって{洗|あら}う。',
      '{恥骨|ちこつ}{側|がわ}から{肛門|こうもん}{側|がわ}に{向|む}かって{洗|あら}う。',
      '{汚|よご}れが{落|お}ちるように、タオルで{強|つよ}くこする。',
      '{石|せっ}けんの{泡|あわ}は、{洗|あら}い{流|なが}さずに{残|のこ}しておく。',
      '{湯|ゆ}の{温度|おんど}は{確認|かくにん}せずに{陰部|いんぶ}にかける。'
    ],
    options_vi: [
      'Rửa theo hướng từ phía hậu môn về phía lỗ niệu đạo.',
      'Rửa theo hướng từ phía xương mu về phía hậu môn.',
      'Chà mạnh bằng khăn cho sạch bẩn.',
      'Để nguyên bọt xà phòng, không xả sạch.',
      'Dội nước vào vùng kín mà không kiểm tra nhiệt độ.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。女性の陰部は、尿道口や腟への細菌（大腸菌など）の侵入を防ぐため、恥骨側（前）から肛門側（後ろ）に向かって洗う。\n1：肛門側から洗うと、便に含まれる細菌が尿道口に付着し、尿路感染症の原因となる。\n3：陰部の粘膜は傷つきやすいため、強くこすらずやさしく洗う。\n4：石けん成分が残ると皮膚・粘膜の刺激となるため、十分に洗い流す。\n5：湯温は介護者が前腕の内側などで確認し、さらに利用者にも確かめてから陰部にかける。',
    exp_vi: 'Đáp án đúng là 2. Với phụ nữ, để ngăn vi khuẩn (như E. coli) xâm nhập vào lỗ niệu đạo và âm đạo, rửa từ phía xương mu (phía trước) về phía hậu môn (phía sau).\n1: Rửa từ phía hậu môn sẽ làm vi khuẩn trong phân dính vào lỗ niệu đạo, gây nhiễm trùng đường tiết niệu.\n3: Niêm mạc vùng kín dễ tổn thương, nên rửa nhẹ nhàng, không chà mạnh.\n4: Xà phòng còn sót lại gây kích ứng da, niêm mạc nên phải xả sạch.\n5: Người chăm sóc kiểm tra nhiệt độ nước bằng mặt trong cẳng tay, rồi xác nhận với người được chăm sóc trước khi dội.',
    vocab: [
      { w: '陰部洗浄', r: 'いんぶせんじょう', vi: 'rửa vùng kín' },
      { w: '尿道口', r: 'にょうどうこう', vi: 'lỗ niệu đạo' },
      { w: '尿路感染症', r: 'にょうろかんせんしょう', vi: 'nhiễm trùng đường tiết niệu' }
    ]
  },
  {
    id: 'seikatsu-036',
    subject: 'seikatsu',
    level: 2,
    tags: ['排泄', 'ポータブルトイレ', '片麻痺'],
    q: 'Kさん（83{歳|さい}、{男性|だんせい}）は{右|みぎ}{片麻痺|かたまひ}があり、{夜間|やかん}はベッドの{横|よこ}に{置|お}いたポータブルトイレを{使用|しよう}している。ポータブルトイレの{設置|せっち}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông K (83 tuổi, nam) bị liệt nửa người bên phải, ban đêm dùng bô vệ sinh di động (ポータブルトイレ) đặt cạnh giường. Hãy chọn 1 cách đặt bô vệ sinh di động THÍCH HỢP NHẤT.',
    options: [
      'ベッドの{右側|みぎがわ}に{置|お}く。',
      '{便座|べんざ}の{高|たか}さは、ベッドよりも{低|ひく}くする。',
      'においが{気|き}にならないよう、ベッドから{離|はな}れた{部屋|へや}の{隅|すみ}に{置|お}く。',
      'ベッドの{左側|ひだりがわ}の{足元|あしもと}{寄|よ}りに{置|お}く。',
      '{使|つか}った{後|あと}も、{蓋|ふた}を{開|あ}けたままにしておく。'
    ],
    options_vi: [
      'Đặt ở bên phải giường.',
      'Chiều cao bệ ngồi để thấp hơn giường.',
      'Để không ngửi thấy mùi, đặt ở góc phòng cách xa giường.',
      'Đặt ở bên trái giường, lệch về phía chân giường.',
      'Sau khi dùng xong vẫn để mở nắp.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。片麻痺のある人のポータブルトイレは、ベッドの健側（Kさんは左側）の足元寄りに置く。健側の足を軸にして立ち上がり・方向転換ができ、移乗の距離も短くなる。\n1：右側は麻痺側であり、移乗が不安定になり転倒の危険がある。\n2：便座の高さはベッドとほぼ同じ高さにすると移乗しやすい。\n3：ベッドから離れると夜間の移動距離が長くなり、転倒の危険が高まる。\n5：使用後は蓋を閉め、においの拡散を防ぐ。排泄物は速やかに処理する。',
    exp_vi: 'Đáp án đúng là 4. Với người liệt nửa người, bô vệ sinh di động đặt ở bên khỏe của giường (với ông K là bên trái), lệch về phía chân giường. Người bệnh có thể lấy chân khỏe làm trục để đứng dậy và xoay người, quãng chuyển cũng ngắn.\n1: Bên phải là bên liệt, việc chuyển sẽ không vững và có nguy cơ té ngã.\n2: Bệ ngồi cao xấp xỉ bằng giường thì dễ chuyển hơn.\n3: Đặt xa giường làm quãng di chuyển ban đêm dài hơn, tăng nguy cơ té ngã.\n5: Sau khi dùng phải đậy nắp để mùi không lan ra. Chất thải cần xử lý nhanh chóng.',
    vocab: [
      { w: '便座', r: 'べんざ', vi: 'bệ ngồi bồn cầu' },
      { w: '足元', r: 'あしもと', vi: 'phía chân, dưới chân' },
      { w: '排泄', r: 'はいせつ', vi: 'bài tiết' }
    ]
  },
  {
    id: 'seikatsu-037',
    subject: 'seikatsu',
    level: 2,
    tags: ['尿失禁', '排泄'],
    q: '{尿|にょう}{失禁|しっきん}の{種類|しゅるい}と{支援|しえん}の{組合|くみあ}せとして、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 tổ hợp THÍCH HỢP NHẤT giữa loại tiểu không tự chủ (尿失禁) và cách hỗ trợ.',
    options: [
      '{腹圧性|ふくあつせい}{尿|にょう}{失禁|しっきん} ― {骨盤底筋|こつばんていきん}{訓練|くんれん}を{勧|すす}める。',
      '{切迫性|せっぱくせい}{尿|にょう}{失禁|しっきん} ― トイレから{遠|とお}い{部屋|へや}に{居室|きょしつ}を{移|うつ}す。',
      '{溢流性|いつりゅうせい}{尿|にょう}{失禁|しっきん} ― {介護|かいご}{福祉士|ふくしし}が{下腹部|かふくぶ}を{強|つよ}く{押|お}して{排尿|はいにょう}させる。',
      '{機能性|きのうせい}{尿|にょう}{失禁|しっきん} ― トイレの{場所|ばしょ}がわからないので、すぐにおむつを{使用|しよう}する。',
      '{反射性|はんしゃせい}{尿|にょう}{失禁|しっきん} ― {尿意|にょうい}を{感|かん}じたら{知|し}らせてもらうよう{伝|つた}える。'
    ],
    options_vi: [
      'Tiểu không tự chủ do áp lực ổ bụng (腹圧性) — khuyên tập cơ sàn chậu.',
      'Tiểu không tự chủ do cấp bách (切迫性) — chuyển phòng ở sang phòng xa nhà vệ sinh.',
      'Tiểu không tự chủ do tràn (溢流性) — 介護福祉士 ấn mạnh bụng dưới để cho đi tiểu.',
      'Tiểu không tự chủ chức năng (機能性) — vì không biết nhà vệ sinh ở đâu nên dùng tã ngay.',
      'Tiểu không tự chủ phản xạ (反射性) — dặn người bệnh khi buồn tiểu thì báo cho nhân viên.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。腹圧性尿失禁は、咳やくしゃみ、重い物を持つなど腹圧がかかったときに尿が漏れるもので、骨盤底筋の筋力低下が原因である。骨盤底筋訓練が有効である。\n2：切迫性尿失禁は、急に強い尿意が起こりトイレまで間に合わないものである。トイレに近い居室にするなど、移動距離を短くする。\n3：溢流性尿失禁は、前立腺肥大症などで膀胱に尿がたまり、あふれるように少しずつ漏れるものである。医療的な対応が必要であり、介護福祉士が腹部を強く押すのは危険である。\n4：機能性尿失禁は、排尿機能は保たれているが、認知機能や運動機能の低下でトイレ動作が間に合わないものである。トイレの場所をわかりやすく表示するなど、すぐにおむつに頼らない支援をする。\n5：反射性尿失禁は、脊髄損傷などで尿意を感じないまま反射的に尿が出るものである。尿意を知らせてもらう方法は適さず、医療職と連携して排尿管理を行う。',
    exp_vi: 'Đáp án đúng là 1. Tiểu không tự chủ do áp lực ổ bụng là rỉ nước tiểu khi bụng chịu áp lực như ho, hắt hơi, mang vật nặng, nguyên nhân là cơ sàn chậu yếu đi. Tập cơ sàn chậu (骨盤底筋訓練) có hiệu quả.\n2: Tiểu cấp bách là đột nhiên buồn tiểu dữ dội, không kịp đến nhà vệ sinh. Cần rút ngắn quãng di chuyển như cho ở phòng gần nhà vệ sinh.\n3: Tiểu do tràn là khi nước tiểu ứ trong bàng quang do phì đại tuyến tiền liệt v.v. rồi tràn ra từng chút. Cần can thiệp y tế; 介護福祉士 ấn mạnh bụng là nguy hiểm.\n4: Tiểu không tự chủ chức năng là chức năng tiểu tiện vẫn bình thường nhưng do suy giảm nhận thức hoặc vận động nên không kịp thực hiện việc đi vệ sinh. Cần hỗ trợ như ghi rõ vị trí nhà vệ sinh, không vội dùng tã ngay.\n5: Tiểu phản xạ là nước tiểu ra theo phản xạ mà không cảm thấy buồn tiểu, do tổn thương tủy sống v.v. Cách nhờ báo khi buồn tiểu không phù hợp; cần phối hợp với nhân viên y tế để quản lý tiểu tiện.',
    vocab: [
      { w: '腹圧性尿失禁', r: 'ふくあつせいにょうしっきん', vi: 'tiểu không tự chủ do áp lực ổ bụng' },
      { w: '骨盤底筋訓練', r: 'こつばんていきんくんれん', vi: 'tập cơ sàn chậu' },
      { w: '機能性尿失禁', r: 'きのうせいにょうしっきん', vi: 'tiểu không tự chủ chức năng' },
      { w: '尿意', r: 'にょうい', vi: 'cảm giác buồn tiểu' }
    ]
  },
  {
    id: 'seikatsu-038',
    subject: 'seikatsu',
    level: 2,
    tags: ['便秘', '下痢', '排泄'],
    q: '{排便|はいべん}の{支援|しえん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách hỗ trợ đại tiện THÍCH HỢP NHẤT.',
    options: [
      '{便秘|べんぴ}のある{人|ひと}には、{水分|すいぶん}の{摂取|せっしゅ}を{控|ひか}えてもらう。',
      '{便秘|べんぴ}のある{人|ひと}には、{食物|しょくもつ}{繊維|せんい}の{少|すく}ない{食事|しょくじ}を{勧|すす}める。',
      '{朝食|ちょうしょく}{後|ご}にトイレに{座|すわ}る{習慣|しゅうかん}をつけてもらう。',
      '{下痢|げり}のときは、{冷|つめ}たい{飲|の}み{物|もの}をたくさん{飲|の}んでもらう。',
      '{便意|べんい}があっても、{決|き}められた{時間|じかん}まで{我慢|がまん}してもらう。'
    ],
    options_vi: [
      'Với người bị táo bón, cho hạn chế uống nước.',
      'Với người bị táo bón, khuyên ăn ít chất xơ.',
      'Tập thói quen ngồi bồn cầu sau bữa sáng.',
      'Khi bị tiêu chảy, cho uống thật nhiều đồ uống lạnh.',
      'Dù buồn đi đại tiện cũng bắt nhịn đến giờ quy định.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。朝食後は胃・結腸反射によって大腸の蠕動運動が活発になり、便意が起こりやすい。朝食後にトイレに座る習慣は、自然な排便を促す。\n1：水分が不足すると便が硬くなり、便秘が悪化する。十分な水分摂取を勧める。\n2：食物繊維は便の量を増やし、腸の動きを促すため、便秘の予防・改善に役立つ。\n4：冷たい飲み物は腸を刺激して下痢を悪化させることがある。脱水予防のため、常温または温かい飲み物で水分を補給する。\n5：便意を我慢すると便意が起こりにくくなり、便秘の原因となる。便意があったらすぐにトイレへ誘導する。',
    exp_vi: 'Đáp án đúng là 3. Sau bữa sáng, phản xạ dạ dày – đại tràng (胃・結腸反射) làm nhu động ruột già tăng lên, dễ buồn đi đại tiện. Thói quen ngồi bồn cầu sau bữa sáng giúp đại tiện tự nhiên.\n1: Thiếu nước làm phân cứng, táo bón nặng hơn. Cần khuyên uống đủ nước.\n2: Chất xơ làm tăng khối lượng phân, thúc đẩy nhu động ruột, giúp phòng và cải thiện táo bón.\n4: Đồ uống lạnh kích thích ruột, có thể làm tiêu chảy nặng hơn. Để phòng mất nước, bổ sung nước bằng đồ uống ở nhiệt độ thường hoặc ấm.\n5: Nhịn đại tiện làm khó buồn đi hơn, gây táo bón. Khi buồn đi cần dẫn đến nhà vệ sinh ngay.',
    vocab: [
      { w: '胃・結腸反射', r: 'いけっちょうはんしゃ', vi: 'phản xạ dạ dày – đại tràng' },
      { w: '蠕動運動', r: 'ぜんどううんどう', vi: 'nhu động (ruột)' },
      { w: '便意', r: 'べんい', vi: 'cảm giác buồn đại tiện' },
      { w: '食物繊維', r: 'しょくもつせんい', vi: 'chất xơ' }
    ]
  },
  {
    id: 'seikatsu-039',
    subject: 'seikatsu',
    level: 2,
    tags: ['自己導尿', '排泄'],
    q: 'Lさん（68{歳|さい}、{男性|だんせい}）は{神経因性|しんけいいんせい}{膀胱|ぼうこう}のため、{医師|いし}の{指示|しじ}で{自己|じこ}{導尿|どうにょう}を{行|おこな}っている。{介護|かいご}{福祉士|ふくしし}の{支援|しえん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông L (68 tuổi, nam) bị bàng quang thần kinh (神経因性膀胱), đang tự thông tiểu (自己導尿) theo chỉ định của bác sĩ. Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT của 介護福祉士.',
    options: [
      'Lさんに{代|か}わって、{介護|かいご}{福祉士|ふくしし}がカテーテルを{尿道|にょうどう}に{挿入|そうにゅう}する。',
      '{導尿|どうにょう}の{前|まえ}の{手洗|てあら}いは{省略|しょうりゃく}してよい。',
      '{尿|にょう}の{色|いろ}や{量|りょう}に{異常|いじょう}があっても、{医療|いりょう}{職|しょく}に{報告|ほうこく}する{必要|ひつよう}はない。',
      '{導尿|どうにょう}の{回数|かいすう}を{減|へ}らすため、{水分|すいぶん}を{控|ひか}えるよう{勧|すす}める。',
      'Lさんが{自分|じぶん}で{行|おこな}えるように、カテーテルの{準備|じゅんび}や{体位|たいい}の{保持|ほじ}を{手伝|てつだ}う。'
    ],
    options_vi: [
      'Thay cho ông L, 介護福祉士 đưa ống thông (カテーテル) vào niệu đạo.',
      'Có thể bỏ qua việc rửa tay trước khi thông tiểu.',
      'Dù màu sắc hay lượng nước tiểu bất thường cũng không cần báo cho nhân viên y tế.',
      'Để giảm số lần thông tiểu, khuyên ông hạn chế uống nước.',
      'Giúp chuẩn bị ống thông và giữ tư thế để ông L có thể tự thực hiện.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。自己導尿の補助として、カテーテルの準備や体位の保持などを行うことは医行為に当たらず、介護福祉士が行える。本人が自分で行えるよう支援する。\n1：カテーテルを尿道に挿入する導尿は医行為であり、介護福祉士は行えない。\n2：尿路感染を防ぐため、導尿前の手洗いなど清潔操作が重要である。\n3：尿の色・量・においの異常、混濁、血尿などは尿路感染症などのサインであり、医療職に報告する。\n4：水分を控えると尿が濃縮され、尿路感染症の危険が高まる。導尿の回数は医師の指示に従う。',
    exp_vi: 'Đáp án đúng là 5. Hỗ trợ tự thông tiểu như chuẩn bị ống thông, giữ tư thế... không phải là hành vi y tế nên 介護福祉士 được làm. Hỗ trợ để người bệnh tự thực hiện được.\n1: Đưa ống thông vào niệu đạo là hành vi y tế, 介護福祉士 không được làm.\n2: Để phòng nhiễm trùng đường tiết niệu, thao tác vô khuẩn như rửa tay trước khi thông tiểu là rất quan trọng.\n3: Bất thường về màu, lượng, mùi nước tiểu, nước tiểu đục, tiểu ra máu... là dấu hiệu nhiễm trùng đường tiết niệu v.v., cần báo cho nhân viên y tế.\n4: Hạn chế nước làm nước tiểu cô đặc, tăng nguy cơ nhiễm trùng đường tiết niệu. Số lần thông tiểu theo chỉ định của bác sĩ.',
    vocab: [
      { w: '自己導尿', r: 'じこどうにょう', vi: 'tự thông tiểu' },
      { w: '神経因性膀胱', r: 'しんけいいんせいぼうこう', vi: 'bàng quang thần kinh' },
      { w: '挿入', r: 'そうにゅう', vi: 'đưa vào, luồn vào' }
    ]
  },
  {
    id: 'seikatsu-040',
    subject: 'seikatsu',
    level: 2,
    tags: ['ストーマ', '排泄'],
    q: '{人工|じんこう}{肛門|こうもん}（ストーマ）を{造設|ぞうせつ}している{利用者|りようしゃ}への{支援|しえん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT cho người có hậu môn nhân tạo (ストーマ).',
    options: [
      'ストーマを{造設|ぞうせつ}している{人|ひと}は{入浴|にゅうよく}できないので、{清拭|せいしき}にする。',
      'パウチにたまった{排泄物|はいせつぶつ}を{捨|す}てることは、{介護|かいご}{福祉士|ふくしし}が{行|おこな}ってよい。',
      'パウチは、{排泄物|はいせつぶつ}がいっぱいになるまで{処理|しょり}しない。',
      'ストーマの{周囲|しゅうい}の{皮膚|ひふ}の{状態|じょうたい}は{観察|かんさつ}しなくてよい。',
      'ストーマから{出血|しゅっけつ}していても、そのまま{様子|ようす}をみる。'
    ],
    options_vi: [
      'Người có ストーマ không thể tắm, nên chỉ lau người.',
      '介護福祉士 được phép đổ bỏ chất thải tích trong túi (パウチ).',
      'Chưa xử lý túi cho đến khi chất thải đầy túi.',
      'Không cần quan sát tình trạng da xung quanh ストーマ.',
      'Dù ストーマ bị chảy máu vẫn cứ theo dõi.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。ストーマ装具のパウチにたまった排泄物を捨てることは医行為に当たらず、介護福祉士が行うことができる。\n1：ストーマがあっても入浴できる。装具を付けたままでも、外して入浴することもできる。\n3：排泄物がたまると重みで装具がはがれやすくなり、漏れの原因となる。パウチの3分の1〜2分の1程度たまったら処理する。\n4：ストーマ周囲の皮膚は排泄物や装具の接着でただれやすいため、観察し、異常があれば医療職に報告する。\n5：出血などの異常があれば、速やかに医療職に報告する。',
    exp_vi: 'Đáp án đúng là 2. Đổ bỏ chất thải tích trong túi (パウチ) của dụng cụ ストーマ không phải là hành vi y tế, 介護福祉士 được làm.\n1: Người có ストーマ vẫn tắm được, có thể tắm khi đeo dụng cụ hoặc tháo ra.\n3: Chất thải tích nhiều thì sức nặng làm dụng cụ dễ bong, gây rò rỉ. Khi chất thải đầy khoảng 1/3–1/2 túi thì xử lý.\n4: Da quanh ストーマ dễ bị lở loét do chất thải và keo dán dụng cụ, cần quan sát và báo nhân viên y tế nếu bất thường.\n5: Nếu có bất thường như chảy máu, phải báo ngay cho nhân viên y tế.',
    vocab: [
      { w: '人工肛門', r: 'じんこうこうもん', vi: 'hậu môn nhân tạo' },
      { w: '造設', r: 'ぞうせつ', vi: 'tạo (mở) bằng phẫu thuật' },
      { w: '排泄物', r: 'はいせつぶつ', vi: 'chất thải (phân, nước tiểu)' }
    ]
  },
  {
    id: 'seikatsu-041',
    subject: 'seikatsu',
    level: 2,
    tags: ['食中毒予防', '調理', '家事'],
    q: '{家庭|かてい}での{食中毒|しょくちゅうどく}{予防|よぼう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về phòng ngừa ngộ độc thực phẩm tại gia đình.',
    options: [
      'ノロウイルスに{汚染|おせん}されたおそれのある{物|もの}の{消毒|しょうどく}には、{次亜塩素酸|じあえんそさん}ナトリウムを{用|もち}いる。',
      '{冷蔵庫|れいぞうこ}に{入|い}れておけば、{細菌|さいきん}は{死滅|しめつ}する。',
      '{冷凍|れいとう}{食品|しょくひん}は、{室温|しつおん}で{時間|じかん}をかけて{解凍|かいとう}する。',
      '{生|なま}の{肉|にく}を{切|き}ったまな{板|いた}で、そのまま{生|なま}で{食|た}べる{野菜|やさい}を{切|き}る。',
      'カレーなどの{煮込|にこ}み{料理|りょうり}は、{鍋|なべ}のまま{常温|じょうおん}で{一晩|ひとばん}{置|お}いてもよい。'
    ],
    options_vi: [
      'Để khử trùng đồ vật có thể đã nhiễm norovirus, dùng natri hypoclorit (次亜塩素酸ナトリウム).',
      'Chỉ cần cho vào tủ lạnh là vi khuẩn sẽ chết.',
      'Thực phẩm đông lạnh được rã đông từ từ ở nhiệt độ phòng.',
      'Dùng luôn cái thớt vừa thái thịt sống để thái rau ăn sống.',
      'Món hầm như cà ri có thể để nguyên trong nồi ở nhiệt độ thường qua đêm.'
    ],
    answer: 0,
    exp: '{正解|せいかい}は1。ノロウイルスはアルコールが効きにくいため、汚染された物の消毒には次亜塩素酸ナトリウム（塩素系漂白剤を薄めたもの）を用いる。食品は中心部を85〜90℃で90秒以上加熱する。\n2：冷蔵は細菌の増殖を遅らせるが、死滅させることはできない。早めに食べ切る。\n3：室温での解凍は細菌が増殖しやすい。冷蔵庫内や電子レンジで解凍する。\n4：生の肉の細菌が野菜に付着する（二次汚染）。使用後はまな板を洗浄・消毒するか、肉用と野菜用を分ける。\n5：煮込み料理を常温で放置すると、加熱に強いウエルシュ菌が増殖することがある。小分けして素早く冷まし、冷蔵保存する。',
    exp_vi: 'Đáp án đúng là 1. Norovirus ít bị cồn tiêu diệt, nên khử trùng đồ vật bị nhiễm bằng natri hypoclorit (chất tẩy gốc clo pha loãng). Thực phẩm cần đun nóng phần trung tâm ở 85–90℃ trong ít nhất 90 giây.\n2: Làm lạnh chỉ làm chậm sự sinh sôi của vi khuẩn chứ không tiêu diệt được. Cần ăn hết sớm.\n3: Rã đông ở nhiệt độ phòng làm vi khuẩn dễ sinh sôi. Hãy rã đông trong tủ lạnh hoặc bằng lò vi sóng.\n4: Vi khuẩn từ thịt sống sẽ bám vào rau (nhiễm bẩn chéo – 二次汚染). Sau khi dùng phải rửa, khử trùng thớt, hoặc dùng thớt riêng cho thịt và rau.\n5: Để món hầm ở nhiệt độ thường, vi khuẩn Clostridium perfringens (ウエルシュ菌) chịu nhiệt có thể sinh sôi. Chia nhỏ, làm nguội nhanh và bảo quản lạnh.',
    vocab: [
      { w: '食中毒', r: 'しょくちゅうどく', vi: 'ngộ độc thực phẩm' },
      { w: '次亜塩素酸ナトリウム', r: 'じあえんそさんナトリウム', vi: 'natri hypoclorit (chất khử trùng gốc clo)' },
      { w: '二次汚染', r: 'にじおせん', vi: 'nhiễm bẩn chéo' }
    ]
  },
  {
    id: 'seikatsu-042',
    subject: 'seikatsu',
    level: 2,
    tags: ['消費者被害', 'クーリング・オフ', '家事'],
    q: '{一人|ひとり}{暮|ぐ}らしのMさん（85{歳|さい}、{女性|じょせい}）を{訪問|ほうもん}した{訪問|ほうもん}{介護|かいご}{員|いん}（{介護|かいご}{福祉士|ふくしし}）は、{部屋|へや}に{高額|こうがく}な{羽毛|うもう}{布団|ぶとん}があることに{気|き}づいた。Mさんは「{昨日|きのう}、{家|いえ}に{来|き}た{業者|ぎょうしゃ}に{勧|すす}められて{契約|けいやく}したが、{本当|ほんとう}は{必要|ひつよう}なかった」と{話|はな}している。{介護|かいご}{福祉士|ふくしし}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Khi đến thăm bà M (85 tuổi, nữ) sống một mình, nhân viên chăm sóc tại nhà (介護福祉士) nhận thấy trong phòng có một chiếc chăn lông vũ đắt tiền. Bà M kể: "Hôm qua có người bán hàng đến nhà mời mua nên tôi đã ký hợp đồng, nhưng thật ra tôi không cần." Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của 介護福祉士.',
    options: [
      '{契約|けいやく}したのはMさん{本人|ほんにん}なので、{何|なに}もしない。',
      '{介護|かいご}{福祉士|ふくしし}がMさんに{代|か}わって{業者|ぎょうしゃ}に{電話|でんわ}し、{解約|かいやく}を{申|もう}し{出|で}る。',
      '{契約|けいやく}を{取|と}り{消|け}すことはできないので、{支払|しはら}いを{済|す}ませるよう{勧|すす}める。',
      'クーリング・オフ{制度|せいど}を{利用|りよう}できる{可能性|かのうせい}があることを{伝|つた}え、{消費|しょうひ}{生活|せいかつ}センターへの{相談|そうだん}を{勧|すす}める。',
      '{介護|かいご}{福祉士|ふくしし}が{布団|ふとん}を{預|あず}かり、{業者|ぎょうしゃ}に{返品|へんぴん}する。'
    ],
    options_vi: [
      'Người ký hợp đồng là chính bà M nên không làm gì cả.',
      '介護福祉士 thay bà M gọi điện cho người bán và đề nghị hủy hợp đồng.',
      'Vì không thể hủy hợp đồng nên khuyên bà thanh toán cho xong.',
      'Cho bà biết có khả năng dùng được chế độ cooling-off (クーリング・オフ) và khuyên bà liên hệ Trung tâm đời sống người tiêu dùng (消費生活センター).',
      '介護福祉士 giữ chiếc chăn và tự trả lại cho người bán.'
    ],
    answer: 3,
    exp: '{正解|せいかい}は4。訪問販売による契約は、特定商取引法により、法定の書面を受け取った日から8日以内であれば無条件で解除できる（クーリング・オフ）。制度について情報提供し、消費生活センター（消費者ホットライン188）への相談を勧める。事業所（サービス提供責任者）にも報告し、必要に応じて家族などと連携する。\n1：消費者被害の可能性に気づきながら何もしないのは不適切である。\n2：契約の解除はMさん本人の意思で行うものであり、訪問介護員が代わって手続きを行うことは業務の範囲を超える。\n3：訪問販売にはクーリング・オフ制度があり、契約を解除できる可能性がある。\n5：訪問介護員が利用者の物を預かって返品することは業務の範囲外であり、トラブルの原因にもなる。',
    exp_vi: 'Đáp án đúng là 4. Theo Luật giao dịch thương mại đặc định (特定商取引法), hợp đồng mua bán tại nhà có thể hủy vô điều kiện trong vòng 8 ngày kể từ ngày nhận văn bản theo luật định (cooling-off). Cung cấp thông tin về chế độ này và khuyên bà liên hệ Trung tâm đời sống người tiêu dùng (đường dây nóng người tiêu dùng 188). Đồng thời báo cáo cho cơ sở (người phụ trách cung cấp dịch vụ – サービス提供責任者) và phối hợp với gia đình khi cần.\n1: Nhận ra khả năng bị thiệt hại tiêu dùng mà không làm gì là không phù hợp.\n2: Việc hủy hợp đồng do chính bà M quyết định; nhân viên chăm sóc tại nhà làm thủ tục thay là vượt quá phạm vi công việc.\n3: Mua bán tại nhà có chế độ cooling-off nên có khả năng hủy được hợp đồng.\n5: Nhân viên chăm sóc giữ đồ của người dùng dịch vụ rồi đem trả hàng là ngoài phạm vi công việc và còn dễ gây rắc rối.',
    vocab: [
      { w: '訪問販売', r: 'ほうもんはんばい', vi: 'bán hàng tận nhà' },
      { w: '消費生活センター', r: 'しょうひせいかつセンター', vi: 'Trung tâm đời sống người tiêu dùng' },
      { w: '契約', r: 'けいやく', vi: 'hợp đồng' }
    ]
  },
  {
    id: 'seikatsu-043',
    subject: 'seikatsu',
    level: 1,
    tags: ['睡眠', '休息'],
    q: '{高齢者|こうれいしゃ}の{安眠|あんみん}を{促|うなが}す{支援|しえん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT giúp người cao tuổi ngủ ngon.',
    options: [
      '{眠|ねむ}れないときは、{寝酒|ねざけ}を{勧|すす}める。',
      '{就寝|しゅうしん}{直前|ちょくぜん}に、42℃{以上|いじょう}の{熱|あつ}い{湯|ゆ}で{入浴|にゅうよく}してもらう。',
      '{朝|あさ}{起|お}きたら、カーテンを{開|あ}けて{日光|にっこう}を{浴|あ}びてもらう。',
      '{日中|にっちゅう}に{眠|ねむ}くなったら、{何時間|なんじかん}でも{昼寝|ひるね}をしてもらう。',
      '{就寝|しゅうしん}{前|まえ}に{濃|こ}い{緑茶|りょくちゃ}を{飲|の}んでもらう。'
    ],
    options_vi: [
      'Khi không ngủ được, khuyên uống rượu trước khi ngủ.',
      'Cho tắm nước nóng từ 42℃ trở lên ngay trước giờ đi ngủ.',
      'Buổi sáng thức dậy, kéo rèm để người cao tuổi tắm nắng.',
      'Ban ngày buồn ngủ thì cho ngủ trưa bao nhiêu tiếng cũng được.',
      'Cho uống trà xanh đặc trước khi đi ngủ.'
    ],
    answer: 2,
    exp: '{正解|せいかい}は3。朝に日光を浴びると体内時計がリセットされ、夜に自然な眠気が起こりやすくなる（睡眠・覚醒リズムが整う）。\n1：アルコールは寝つきをよくするように感じても、眠りを浅くし、夜中に目が覚める原因となる。\n2：熱い湯は交感神経を刺激して目がさえてしまう。就寝の1〜2時間前に、ぬるめ（38〜40℃程度）の湯で入浴するとよい。\n4：長い昼寝は夜間の睡眠を妨げる。昼寝は午後の早い時間に短時間（30分程度まで）とする。\n5：緑茶やコーヒーなどに含まれるカフェインには覚醒作用があるため、就寝前は避ける。',
    exp_vi: 'Đáp án đúng là 3. Tắm nắng buổi sáng giúp "cài lại" đồng hồ sinh học, ban đêm dễ buồn ngủ tự nhiên (nhịp thức – ngủ được điều chỉnh).\n1: Rượu tưởng như giúp dễ ngủ nhưng làm giấc ngủ nông và khiến thức giấc giữa đêm.\n2: Nước nóng kích thích thần kinh giao cảm khiến tỉnh ngủ. Nên tắm nước ấm (khoảng 38–40℃) trước giờ ngủ 1–2 tiếng.\n4: Ngủ trưa dài làm cản trở giấc ngủ ban đêm. Ngủ trưa nên ngắn (tối đa khoảng 30 phút) vào đầu giờ chiều.\n5: Caffeine trong trà xanh, cà phê có tác dụng gây tỉnh táo, nên tránh trước khi ngủ.',
    vocab: [
      { w: '安眠', r: 'あんみん', vi: 'giấc ngủ ngon' },
      { w: '体内時計', r: 'たいないどけい', vi: 'đồng hồ sinh học' },
      { w: '寝酒', r: 'ねざけ', vi: 'rượu uống trước khi ngủ' }
    ]
  },
  {
    id: 'seikatsu-044',
    subject: 'seikatsu',
    level: 2,
    tags: ['ACP', '人生の最終段階'],
    q: 'アドバンス・ケア・プランニング（ACP）に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về lập kế hoạch chăm sóc trước (アドバンス・ケア・プランニング, ACP).',
    options: [
      '{一度|いちど}{決|き}めた{方針|ほうしん}は、{後|あと}から{変更|へんこう}することはできない。',
      '{医師|いし}が{本人|ほんにん}に{代|か}わって{治療|ちりょう}{方針|ほうしん}を{決定|けってい}するための{手続|てつづ}きである。',
      '{本人|ほんにん}の{意思|いし}が{確認|かくにん}できる{場合|ばあい}でも、{家族|かぞく}の{意向|いこう}を{優先|ゆうせん}する。',
      '{死|し}が{間近|まぢか}に{迫|せま}ってから{初|はじ}めて{話|はな}し{合|あ}いを{始|はじ}める。',
      '{本人|ほんにん}の{意思|いし}は{変化|へんか}しうるため、{繰|く}り{返|かえ}し{話|はな}し{合|あ}いを{行|おこな}う。'
    ],
    options_vi: [
      'Phương hướng đã quyết định một lần thì sau này không thể thay đổi.',
      'Là thủ tục để bác sĩ thay người bệnh quyết định phương hướng điều trị.',
      'Dù có thể xác nhận ý muốn của người bệnh, vẫn ưu tiên ý kiến của gia đình.',
      'Chỉ bắt đầu trao đổi khi cái chết đã cận kề.',
      'Vì ý muốn của người bệnh có thể thay đổi nên trao đổi lặp đi lặp lại nhiều lần.'
    ],
    answer: 4,
    exp: '{正解|せいかい}は5。ACP（愛称「人生会議」）は、人生の最終段階で望む医療やケアについて、本人が家族や医療・ケアチームと前もって繰り返し話し合い、共有する取り組みである。心身の状態の変化などにより本人の意思は変わり得るため、繰り返し話し合うことが重要である。\n1：意思は変わり得るものであり、いつでも見直すことができる。\n2：医師が代わって決めるのではなく、本人の意思決定を基本とし、医療・ケアチームが支援する。\n3：本人の意思が確認できる場合は、本人の意思を尊重することが基本である。\n4：意思表示ができなくなる前の、早い段階から話し合いを始めることが望ましい。',
    exp_vi: 'Đáp án đúng là 5. ACP (tên gọi thân mật tại Nhật là "人生会議" – Hội nghị cuộc đời) là hoạt động trong đó người bệnh cùng gia đình và đội ngũ y tế – chăm sóc trao đổi trước nhiều lần và chia sẻ với nhau về y tế, chăm sóc mình mong muốn ở giai đoạn cuối đời. Do ý muốn của người bệnh có thể thay đổi theo tình trạng thể chất và tinh thần, nên việc trao đổi lặp lại là rất quan trọng.\n1: Ý muốn có thể thay đổi, nên có thể xem xét lại bất cứ lúc nào.\n2: Không phải bác sĩ quyết định thay, mà cơ bản là người bệnh tự quyết định, đội ngũ y tế – chăm sóc hỗ trợ.\n3: Khi có thể xác nhận được ý muốn của người bệnh thì cơ bản là tôn trọng ý muốn đó.\n4: Nên bắt đầu trao đổi từ sớm, trước khi người bệnh không còn bày tỏ được ý muốn.',
    vocab: [
      { w: '人生会議', r: 'じんせいかいぎ', vi: 'Hội nghị cuộc đời (tên gọi của ACP)' },
      { w: '意思決定', r: 'いしけってい', vi: 'ra quyết định' },
      { w: '人生の最終段階', r: 'じんせいのさいしゅうだんかい', vi: 'giai đoạn cuối đời' }
    ]
  },
  {
    id: 'seikatsu-045',
    subject: 'seikatsu',
    level: 2,
    tags: ['看取り', 'グリーフケア', 'デスカンファレンス'],
    q: '{特別|とくべつ}{養護|ようご}{老人|ろうじん}ホームで{看取|みと}り{期|き}にあるNさん（92{歳|さい}、{女性|じょせい}）の{家族|かぞく}への{支援|しえん}、および{看取|みと}り{後|ご}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều THÍCH HỢP NHẤT về hỗ trợ gia đình của bà N (92 tuổi, nữ) đang ở giai đoạn cuối đời (看取り期) tại viện dưỡng lão đặc biệt (特別養護老人ホーム), cũng như cách ứng xử sau khi bà qua đời.',
    options: [
      '{呼吸|こきゅう}のたびにのどがゴロゴロと{鳴|な}る{死前|しぜん}{喘鳴|ぜんめい}が{聞|き}かれたら、「とても{苦|くる}しんでいます」と{家族|かぞく}に{伝|つた}える。',
      '{聴覚|ちょうかく}は{最期|さいご}まで{保|たも}たれるといわれているため、{家族|かぞく}にNさんへの{声|こえ}かけを{勧|すす}める。',
      'Nさんが{亡|な}くなった{後|あと}は、{家族|かぞく}への{関|かか}わりは{一切|いっさい}{行|おこな}わない。',
      'デスカンファレンスは、{看取|みと}りにかかわった{職員|しょくいん}の{責任|せきにん}を{追及|ついきゅう}するために{行|おこな}う。',
      '{食事|しょくじ}の{量|りょう}が{減|へ}ってきたら、{本人|ほんにん}が{拒|こば}んでも{食|た}べてもらう。'
    ],
    options_vi: [
      'Khi nghe thấy tiếng thở khò khè trong họng mỗi lần thở (死前喘鳴 – tiếng thở trước khi chết), nói với gia đình rằng "bà đang rất đau đớn".',
      'Vì người ta cho rằng thính giác được duy trì đến phút cuối, nên khuyến khích gia đình nói chuyện với bà N.',
      'Sau khi bà N qua đời thì hoàn toàn không liên hệ gì với gia đình nữa.',
      'Hội nghị sau khi người bệnh qua đời (デスカンファレンス) được tổ chức để truy cứu trách nhiệm của nhân viên đã tham gia chăm sóc cuối đời.',
      'Khi lượng ăn giảm đi, bắt bà ăn dù bà từ chối.'
    ],
    answer: 1,
    exp: '{正解|せいかい}は2。聴覚は最期まで残るといわれているため、家族に声をかけたり手を握ったりしてもらうよう勧める。家族が「最期に何かしてあげられた」と感じることは、悲嘆の緩和にもつながる。\n1：死前喘鳴は、本人は意識が低下していて苦痛を感じていないことが多いとされる。家族の不安をあおらないよう、状態をわかりやすく説明し、医療職と連携する。\n3：死別後も、家族の悲嘆に寄り添うグリーフケアが大切である。\n4：デスカンファレンスは、看取りのケアを振り返り、今後のケアの質の向上につなげるとともに、職員の悲嘆のケアにもなるものである。責任追及の場ではない。\n5：看取り期には食事量が自然に減っていく。無理に食べさせると誤嚥などの危険があり、本人の苦痛にもなる。本人の意思を尊重し、食べたいものを食べられる分だけ提供する。',
    exp_vi: 'Đáp án đúng là 2. Người ta cho rằng thính giác còn lại đến phút cuối, nên khuyến khích gia đình nói chuyện, nắm tay người bệnh. Việc gia đình cảm thấy "đã làm được điều gì đó vào phút cuối" cũng giúp xoa dịu nỗi đau mất mát.\n1: Với tiếng thở trước khi chết (死前喘鳴), người ta cho rằng người bệnh đã suy giảm ý thức và thường không cảm thấy đau đớn. Để không làm gia đình thêm lo lắng, cần giải thích dễ hiểu về tình trạng và phối hợp với nhân viên y tế.\n3: Sau khi mất, chăm sóc nỗi đau mất mát (グリーフケア) đồng hành cùng gia đình là rất quan trọng.\n4: デスカンファレンス là buổi nhìn lại việc chăm sóc cuối đời để nâng cao chất lượng chăm sóc sau này, đồng thời cũng là chăm sóc nỗi đau của nhân viên. Không phải nơi truy cứu trách nhiệm.\n5: Ở giai đoạn cuối đời, lượng ăn giảm đi một cách tự nhiên. Ép ăn có nguy cơ hít sặc và gây đau khổ cho người bệnh. Cần tôn trọng ý muốn của họ, cho ăn món muốn ăn với lượng ăn được.',
    vocab: [
      { w: '看取り', r: 'みとり', vi: 'chăm sóc lúc lâm chung, tiễn đưa' },
      { w: '死前喘鳴', r: 'しぜんぜんめい', vi: 'tiếng thở khò khè trước khi chết' },
      { w: '悲嘆', r: 'ひたん', vi: 'nỗi đau buồn, đau thương' }
    ]
  }
]);
