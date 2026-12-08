KQ.addQuestions([
  {
    id: 'ninchi-041',
    subject: 'ninchi',
    level: 3,
    tags: ['薬の副作用', '服薬の観察'],
    q: '{認知症|にんちしょう}の{人|ひと}の{服薬|ふくやく}と{副作用|ふくさよう}の{観察|かんさつ}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về việc dùng thuốc và quan sát tác dụng phụ ở người sa sút trí tuệ.',
    options: [
      'ドネペジル{塩酸塩|えんさんえん}の{服用|ふくよう}{開始|かいし}{時|じ}には、{吐|は}き{気|け}や{下痢|げり}などの{消化器|しょうかき}{症状|しょうじょう}に{注意|ちゅうい}する。',
      'リバスチグミンの{貼付|ちょうふ}{剤|ざい}では、{貼|は}った{部位|ぶい}の{皮膚|ひふ}にかゆみや{赤|あか}みが{生|しょう}じることはない。',
      '{抗精神病薬|こうせいしんびょうやく}は、{高齢者|こうれいしゃ}の{転倒|てんとう}の{原因|げんいん}にはならない。',
      '{睡眠|すいみん}{薬|やく}は、{翌朝|よくあさ}には{必|かなら}ず{作用|さよう}がなくなる。',
      '{抗|こう}コリン{作用|さよう}のある{薬|くすり}は、せん{妄|もう}の{原因|げんいん}にはならない。'
    ],
    options_vi: [
      'Khi bắt đầu dùng donepezil hydrochloride, cần chú ý các triệu chứng tiêu hóa như buồn nôn, tiêu chảy.',
      'Với miếng dán rivastigmine, da ở vị trí dán không bị ngứa hay đỏ.',
      'Thuốc chống loạn thần không phải là nguyên nhân gây té ngã ở người cao tuổi.',
      'Thuốc ngủ chắc chắn sẽ hết tác dụng vào sáng hôm sau.',
      'Thuốc có tác dụng kháng cholinergic (抗コリン作用) không phải là nguyên nhân gây mê sảng.'
    ],
    answer: 0,
    exp: '正解は1。ドネペジル塩酸塩などのコリンエステラーゼ阻害薬では、服用開始時や増量時に、吐き気、食欲不振、下痢などの消化器症状が現れやすい。また、脈が遅くなる（徐脈）などの副作用にも注意する。\n2：リバスチグミンの貼付剤では、貼った部位のかゆみや赤み、かぶれなどの皮膚症状が起こりやすい。毎日貼る場所を変えるなどの工夫が行われる。\n3：抗精神病薬では、ふらつきやパーキンソン症状、過度の眠気などが起こり、転倒の原因となることがある。\n4：高齢者は薬の代謝や排泄が遅れるため、睡眠薬の作用が翌朝まで残り（持ち越し効果）、ふらつきや転倒につながることがある。\n5：抗コリン作用のある薬は、せん妄の原因となることがある。',
    exp_vi: 'Đáp án đúng là 1. Với các thuốc ức chế cholinesterase như donepezil hydrochloride, khi bắt đầu dùng hoặc khi tăng liều dễ xuất hiện các triệu chứng tiêu hóa như buồn nôn, chán ăn, tiêu chảy. Ngoài ra cũng cần chú ý các tác dụng phụ như mạch chậm (徐脈).\n2: Với miếng dán rivastigmine, dễ xảy ra các triệu chứng ở da như ngứa, đỏ, viêm da tại vị trí dán. Người ta thường thay đổi vị trí dán mỗi ngày.\n3: Thuốc chống loạn thần có thể gây loạng choạng, triệu chứng Parkinson, buồn ngủ quá mức... và trở thành nguyên nhân gây té ngã.\n4: Người cao tuổi chuyển hóa và đào thải thuốc chậm nên tác dụng của thuốc ngủ có thể còn đến sáng hôm sau (hiệu ứng kéo dài), dẫn đến loạng choạng và té ngã.\n5: Thuốc có tác dụng kháng cholinergic có thể là nguyên nhân gây mê sảng.',
    vocab: [
      { w: '消化器症状', r: 'しょうかきしょうじょう', vi: 'triệu chứng tiêu hóa' },
      { w: '貼付剤', r: 'ちょうふざい', vi: 'thuốc dạng miếng dán' },
      { w: '徐脈', r: 'じょみゃく', vi: 'mạch chậm' },
      { w: '抗コリン作用', r: 'こうコリンさよう', vi: 'tác dụng kháng cholinergic' }
    ]
  },
  {
    id: 'ninchi-042',
    subject: 'ninchi',
    level: 1,
    tags: ['認知機能検査', 'MMSE'],
    q: 'MMSE（Mini-Mental State Examination）に{関|かん}する{記述|きじゅつ}として、{正|ただ}しいものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 điều ĐÚNG về MMSE (Mini-Mental State Examination).',
    options: [
      '{満点|まんてん}は20{点|てん}である。',
      '{本人|ほんにん}には{質問|しつもん}せず、{家族|かぞく}から{日常|にちじょう}{生活|せいかつ}の{様子|ようす}を{聞|き}き{取|と}って{評価|ひょうか}する。',
      '{点数|てんすう}が{高|たか}いほど、{認知|にんち}{機能|きのう}の{低下|ていか}が{重|おも}いことを{示|しめ}す。',
      '{図形|ずけい}の{模写|もしゃ}や、{文章|ぶんしょう}を{書|か}く{課題|かだい}が{含|ふく}まれている。',
      '{検査|けんさ}の{結果|けっか}だけで、{認知症|にんちしょう}の{原因|げんいん}{疾患|しっかん}を{特定|とくてい}できる。'
    ],
    options_vi: [
      'Điểm tối đa là 20 điểm.',
      'Không hỏi bản thân người bệnh mà đánh giá bằng cách hỏi gia đình về sinh hoạt hằng ngày.',
      'Điểm càng cao thì mức độ suy giảm chức năng nhận thức càng nặng.',
      'Có bài tập sao chép hình và bài tập viết một câu văn.',
      'Chỉ dựa vào kết quả xét nghiệm là có thể xác định được bệnh nguyên nhân gây sa sút trí tuệ.'
    ],
    answer: 3,
    exp: '正解は4。MMSEは国際的に広く用いられている認知機能検査で、見当識、記銘、注意と計算、再生、物品の呼称、文の復唱、口頭での指示に従う動作、書かれた指示を読んで従う課題、文章を書く課題、図形の模写などの項目からなる。\n1：満点は30点であり、23点以下で認知症の疑いがあるとされる。\n2：MMSEは本人に直接質問や課題を行って評価する検査である。\n3：点数が低いほど、認知機能の低下が疑われる。\n5：MMSEはスクリーニング検査であり、結果だけで認知症の診断や原因疾患の特定はできない。',
    exp_vi: 'Đáp án đúng là 4. MMSE là xét nghiệm chức năng nhận thức được sử dụng rộng rãi trên thế giới, gồm các mục: định hướng, ghi nhớ, chú ý và tính toán, nhớ lại, gọi tên đồ vật, nhắc lại câu, làm động tác theo chỉ dẫn bằng lời, đọc và làm theo chỉ dẫn viết, viết một câu văn, sao chép hình...\n1: Điểm tối đa là 30 điểm, từ 23 điểm trở xuống được cho là nghi ngờ sa sút trí tuệ.\n2: MMSE là xét nghiệm đánh giá bằng cách trực tiếp hỏi và cho người bệnh làm bài tập.\n3: Điểm càng thấp thì càng nghi ngờ suy giảm chức năng nhận thức.\n5: MMSE là xét nghiệm sàng lọc, chỉ dựa vào kết quả thì không thể chẩn đoán sa sút trí tuệ hay xác định bệnh nguyên nhân.',
    vocab: [
      { w: '認知機能検査', r: 'にんちきのうけんさ', vi: 'xét nghiệm chức năng nhận thức' },
      { w: '模写', r: 'もしゃ', vi: 'sao chép, vẽ lại' },
      { w: '原因疾患', r: 'げんいんしっかん', vi: 'bệnh nguyên nhân' }
    ]
  },
  {
    id: 'ninchi-043',
    subject: 'ninchi',
    level: 3,
    tags: ['認知症の評価', 'FAST', 'CDR'],
    q: '{認知症|にんちしょう}の{評価|ひょうか}に{用|もち}いられる{尺度|しゃくど}や{検査|けんさ}に{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về các thang đo và xét nghiệm được dùng để đánh giá sa sút trí tuệ.',
    options: [
      '{改訂|かいてい}{長谷川式|はせがわしき}{簡易|かんい}{知能|ちのう}{評価|ひょうか}スケール（HDS-R）は、{日常|にちじょう}{生活|せいかつ}の{観察|かんさつ}による{評価|ひょうか}{尺度|しゃくど}である。',
      'CDR（Clinical Dementia Rating）は、{本人|ほんにん}に{図形|ずけい}を{描|えが}いてもらうことだけで{重症度|じゅうしょうど}を{判定|はんてい}する。',
      '{時計|とけい}{描画|びょうが}テストは、{聴力|ちょうりょく}を{評価|ひょうか}する{検査|けんさ}である。',
      '{認知症|にんちしょう}{高齢者|こうれいしゃ}の{日常|にちじょう}{生活|せいかつ}{自立|じりつ}{度|ど}は、{医師|いし}による{画像|がぞう}{診断|しんだん}の{結果|けっか}で{判定|はんてい}する。',
      'FAST（Functional Assessment Staging）は、アルツハイマー{型|がた}{認知症|にんちしょう}の{重症度|じゅうしょうど}を、{生活|せいかつ}{機能|きのう}の{観察|かんさつ}から7{段階|だんかい}に{分類|ぶんるい}する。'
    ],
    options_vi: [
      'Thang đánh giá trí tuệ giản lược Hasegawa sửa đổi (HDS-R) là thang đo đánh giá bằng cách quan sát sinh hoạt hằng ngày.',
      'CDR (Clinical Dementia Rating) đánh giá mức độ nặng chỉ bằng cách cho người bệnh vẽ hình.',
      'Test vẽ đồng hồ (時計描画テスト) là xét nghiệm đánh giá thính lực.',
      'Mức độ tự lập trong sinh hoạt hằng ngày của người cao tuổi sa sút trí tuệ (認知症高齢者の日常生活自立度) được đánh giá dựa vào kết quả chẩn đoán hình ảnh của bác sĩ.',
      'FAST (Functional Assessment Staging) phân loại mức độ nặng của sa sút trí tuệ thể Alzheimer thành 7 giai đoạn dựa trên quan sát chức năng sinh hoạt.'
    ],
    answer: 4,
    exp: '正解は5。FASTは、アルツハイマー型認知症の重症度を、日常生活の機能の観察から、1（正常）〜7（高度）の7段階に分類する観察式の尺度である。\n1：HDS-Rは、本人に質問して答えてもらう質問式の検査である。\n2：CDRは、本人や家族への面接などをもとに、記憶、見当識、判断力と問題解決、地域社会活動、家庭生活および趣味・関心、身の回りの世話の6項目を評価し、重症度を判定する尺度である。図形を描くことだけで判定するものではない。\n3：時計描画テストは、時計の文字盤と指定された時刻の針を描いてもらい、視空間認知や実行機能などを評価する検査である。\n4：認知症高齢者の日常生活自立度は、日常生活の様子や意思疎通の程度などから判定するもので、要介護認定などで用いられる。画像診断で判定するものではない。',
    exp_vi: 'Đáp án đúng là 5. FAST là thang đo dạng quan sát, phân loại mức độ nặng của sa sút trí tuệ thể Alzheimer thành 7 giai đoạn từ 1 (bình thường) đến 7 (nặng) dựa trên quan sát chức năng sinh hoạt hằng ngày.\n1: HDS-R là xét nghiệm dạng hỏi – đáp, hỏi trực tiếp người bệnh.\n2: CDR là thang đo dựa trên phỏng vấn người bệnh và gia đình..., đánh giá 6 mục: trí nhớ, định hướng, phán đoán và giải quyết vấn đề, hoạt động cộng đồng, sinh hoạt gia đình và sở thích, tự chăm sóc bản thân, để xác định mức độ nặng. Không phải chỉ dựa vào việc vẽ hình.\n3: Test vẽ đồng hồ là xét nghiệm cho người bệnh vẽ mặt đồng hồ và kim chỉ giờ theo yêu cầu, để đánh giá nhận thức không gian thị giác, chức năng điều hành...\n4: Mức độ tự lập trong sinh hoạt hằng ngày của người cao tuổi sa sút trí tuệ được đánh giá dựa trên tình trạng sinh hoạt hằng ngày và mức độ giao tiếp, được dùng trong công nhận cần chăm sóc... Không dựa vào chẩn đoán hình ảnh.',
    vocab: [
      { w: '尺度', r: 'しゃくど', vi: 'thang đo' },
      { w: '重症度', r: 'じゅうしょうど', vi: 'mức độ nặng' },
      { w: '観察式', r: 'かんさつしき', vi: 'dạng quan sát' },
      { w: '時計描画テスト', r: 'とけいびょうがテスト', vi: 'test vẽ đồng hồ' }
    ]
  },
  {
    id: 'ninchi-044',
    subject: 'ninchi',
    level: 1,
    tags: ['認知症の人への接し方', '記憶障害', '事例'],
    q: 'Nさん（85{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、グループホームで{生活|せいかつ}している。{午前中|ごぜんちゅう}だけで、「{今日|きょう}は{何曜日|なんようび}？」と{何度|なんど}も{同|おな}じことを{介護|かいご}{福祉|ふくし}{職|しょく}に{尋|たず}ねている。{介護|かいご}{福祉|ふくし}{職|しょく}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà N (85 tuổi, nữ, sa sút trí tuệ thể Alzheimer) đang sống tại nhà nhóm. Chỉ trong buổi sáng, bà đã hỏi nhân viên chăm sóc nhiều lần cùng một câu "Hôm nay là thứ mấy?". Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc.',
    options: [
      '「さっきも{言|い}いましたよ」と{伝|つた}える。',
      '{記憶|きおく}の{訓練|くんれん}のため、{自分|じぶん}で{思|おも}い{出|だ}すまで{答|こた}えない。',
      '{尋|たず}ねられるたびに、{初|はじ}めて{聞|き}かれたように{穏|おだ}やかに{答|こた}える。',
      '{何回目|なんかいめ}の{質問|しつもん}かを{伝|つた}えて、{気|き}づいてもらう。',
      '{同|おな}じ{質問|しつもん}には{返事|へんじ}をしないようにする。'
    ],
    options_vi: [
      'Nói với bà: "Lúc nãy tôi nói rồi mà".',
      'Để luyện trí nhớ, không trả lời cho đến khi bà tự nhớ ra.',
      'Mỗi lần được hỏi, trả lời một cách nhẹ nhàng như thể lần đầu được hỏi.',
      'Cho bà biết đây là câu hỏi lần thứ mấy để bà nhận ra.',
      'Không trả lời những câu hỏi giống nhau.'
    ],
    answer: 2,
    exp: '正解は3。記憶障害のため、本人は尋ねたこと自体を覚えていない。毎回初めて聞かれたように穏やかに答えると、本人は安心できる。あわせて、曜日がわかるカレンダーを見やすい所に置くなどの工夫も有効である。\n1：本人には尋ねた記憶がないため、「さっきも言った」と言われると、否定されたように感じて不安や混乱が強まる。\n2：思い出せないことを強いると、本人に失敗体験を重ねさせ、自尊心を傷つける。\n4：何回目かを伝えても記憶障害は改善せず、本人を責めることになる。\n5：返事をしないと本人の不安が強まり、信頼関係を損なう。',
    exp_vi: 'Đáp án đúng là 3. Do rối loạn trí nhớ, bản thân người bệnh không nhớ việc mình đã hỏi. Mỗi lần trả lời nhẹ nhàng như thể lần đầu được hỏi sẽ giúp người bệnh an tâm. Đồng thời, các cách như đặt lịch có ghi thứ ở chỗ dễ nhìn cũng có hiệu quả.\n1: Người bệnh không có ký ức về việc đã hỏi, nên khi bị nói "lúc nãy nói rồi" sẽ cảm thấy bị phủ nhận, lo lắng và bối rối tăng lên.\n2: Ép người bệnh nhớ lại điều không nhớ được sẽ khiến họ chồng chất trải nghiệm thất bại, làm tổn thương lòng tự trọng.\n4: Cho biết là lần thứ mấy cũng không cải thiện được rối loạn trí nhớ, mà chỉ là trách móc người bệnh.\n5: Không trả lời sẽ làm người bệnh lo lắng hơn và tổn hại mối quan hệ tin cậy.',
    vocab: [
      { w: '記憶障害', r: 'きおくしょうがい', vi: 'rối loạn trí nhớ' },
      { w: '穏やか', r: 'おだやか', vi: 'nhẹ nhàng, ôn hòa' },
      { w: '自尊心', r: 'じそんしん', vi: 'lòng tự trọng' }
    ]
  },
  {
    id: 'ninchi-045',
    subject: 'ninchi',
    level: 1,
    tags: ['認知症の人への接し方', 'コミュニケーション'],
    q: '{認知症|にんちしょう}の{人|ひと}とのコミュニケーションに{関|かん}する{記述|きじゅつ}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Hãy chọn 1 mô tả THÍCH HỢP NHẤT về giao tiếp với người sa sút trí tuệ.',
    options: [
      '{一度|いちど}に{多|おお}くの{情報|じょうほう}を{伝|つた}える。',
      '{正面|しょうめん}から{目線|めせん}の{高|たか}さを{合|あ}わせ、{短|みじか}い{言葉|ことば}でゆっくり{話|はな}す。',
      '{驚|おどろ}かせないよう、{後|うし}ろから{声|こえ}をかける。',
      '{理解|りかい}しやすいよう、{幼|おさな}い{子|こ}どもに{話|はな}すような{言葉遣|ことばづか}いで{話|はな}す。',
      '{話|はなし}の{内容|ないよう}に{間違|まちが}いがあれば、その{都度|つど}{訂正|ていせい}する。'
    ],
    options_vi: [
      'Truyền đạt nhiều thông tin cùng một lúc.',
      'Đối diện chính diện, ngang tầm mắt, nói chậm rãi bằng những câu ngắn.',
      'Bắt chuyện từ phía sau để không làm người bệnh giật mình.',
      'Để dễ hiểu, nói bằng cách dùng từ như nói với trẻ nhỏ.',
      'Nếu nội dung câu chuyện có sai sót thì đính chính mỗi lần.'
    ],
    answer: 1,
    exp: '正解は2。認知症の人とは、正面から目線の高さを合わせ、本人の視界に入ってから声をかけ、短くわかりやすい言葉でゆっくり話すことが基本である。\n1：一度に多くの情報を伝えると理解や記憶が追いつかず、混乱を招く。伝えることは1つずつにする。\n3：後ろから声をかけると、誰から声をかけられたかわからず、驚かせたり不安にさせたりする。\n4：子ども扱いする言葉遣いは、本人の尊厳を傷つける。人生の先輩として敬意をもって接する。\n5：間違いをその都度訂正すると、本人は否定されたと感じ、自信を失ったり不安になったりする。',
    exp_vi: 'Đáp án đúng là 2. Với người sa sút trí tuệ, nguyên tắc cơ bản là đối diện chính diện, ngang tầm mắt, bắt chuyện sau khi đã vào tầm nhìn của người bệnh, nói chậm rãi bằng những câu ngắn, dễ hiểu.\n1: Truyền đạt nhiều thông tin cùng lúc khiến người bệnh không kịp hiểu và nhớ, gây bối rối. Mỗi lần chỉ nên truyền đạt một việc.\n3: Bắt chuyện từ phía sau khiến người bệnh không biết ai đang gọi mình, làm họ giật mình hoặc lo lắng.\n4: Cách nói đối xử như trẻ con làm tổn thương phẩm giá của người bệnh. Hãy đối xử với sự tôn trọng như với bậc đàn anh, đàn chị trong cuộc đời.\n5: Đính chính sai sót mỗi lần khiến người bệnh cảm thấy bị phủ nhận, mất tự tin hoặc trở nên lo lắng.',
    vocab: [
      { w: '目線', r: 'めせん', vi: 'tầm mắt, ánh nhìn' },
      { w: '尊厳', r: 'そんげん', vi: 'phẩm giá, tôn nghiêm' },
      { w: '訂正', r: 'ていせい', vi: 'đính chính, sửa lại' }
    ]
  },
  {
    id: 'ninchi-046',
    subject: 'ninchi',
    level: 2,
    tags: ['中核症状', '実行機能障害', '事例'],
    q: 'Oさん（76{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{長年|ながねん}{家族|かぞく}の{食事|しょくじ}を{作|つく}ってきた。{最近|さいきん}は、カレーを{作|つく}ろうとしても{何|なに}から{始|はじ}めればよいかわからず、{途中|とちゅう}で{手|て}が{止|と}まってしまう。{包丁|ほうちょう}で{野菜|やさい}を{切|き}ることは、{声|こえ}をかけると{上手|じょうず}にできる。Oさんへの{支援|しえん}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà O (76 tuổi, nữ, sa sút trí tuệ thể Alzheimer) nhiều năm nay vẫn nấu ăn cho gia đình. Gần đây, dù định nấu cà ri nhưng bà không biết nên bắt đầu từ đâu, giữa chừng thì dừng tay. Việc dùng dao cắt rau thì khi được nhắc, bà vẫn làm rất khéo. Hãy chọn 1 cách hỗ trợ THÍCH HỢP NHẤT đối với bà O.',
    options: [
      '{包丁|ほうちょう}は{危険|きけん}なので、{台所|だいどころ}には{入|はい}らないようにしてもらう。',
      'すべての{手順|てじゅん}を{紙|かみ}に{細|こま}かく{書|か}いて{渡|わた}し、{一人|ひとり}で{最後|さいご}まで{作|つく}ってもらう。',
      '{料理|りょうり}は{介護|かいご}{者|しゃ}がすべて{行|おこな}い、Oさんには{座|すわ}って{待|ま}っていてもらう。',
      '{手|て}が{止|と}まるたびに、{手順|てじゅん}を{間違|まちが}えていることを{指摘|してき}する。',
      '{手順|てじゅん}を1つずつ{区切|くぎ}って{伝|つた}え、{野菜|やさい}を{切|き}るなどOさんができる{工程|こうてい}を{担|にな}ってもらう。'
    ],
    options_vi: [
      'Vì dao nguy hiểm nên không cho bà vào bếp.',
      'Viết chi tiết toàn bộ các bước ra giấy đưa cho bà, để bà tự nấu một mình đến cuối.',
      'Người chăm sóc làm toàn bộ việc nấu ăn, bà O chỉ ngồi chờ.',
      'Mỗi lần bà dừng tay thì chỉ ra rằng bà đang làm sai các bước.',
      'Chia nhỏ từng bước để truyền đạt, nhờ bà O đảm nhận những công đoạn bà làm được như cắt rau.'
    ],
    answer: 4,
    exp: '正解は5。Oさんには、計画を立てて順序よく物事を進めることが難しくなる実行機能障害がみられる。手順を1つずつ区切って伝え、野菜を切るなど本人ができる工程を担ってもらうことで、残された能力を生かし、役割や自信を保つことができる。\n1：声をかければ包丁を上手に使えており、台所に入らないようにすることは、本人の能力や役割を奪うことになる。\n2：多くの手順を一度に示されると、実行機能障害のある人は混乱しやすい。見守りや声かけのない状態で最後まで一人で行うことも難しい。\n3：すべてを介護者が行うと、本人の残された能力を生かす機会や役割を奪うことになる。\n4：失敗を指摘されると自信を失い、意欲の低下や混乱を招く。',
    exp_vi: 'Đáp án đúng là 5. Bà O có rối loạn chức năng điều hành (実行機能障害) – khó lập kế hoạch và tiến hành công việc theo trình tự. Chia nhỏ từng bước để truyền đạt và nhờ bà đảm nhận các công đoạn bà làm được như cắt rau sẽ giúp phát huy năng lực còn lại, duy trì vai trò và sự tự tin của bà.\n1: Khi được nhắc, bà vẫn dùng dao khéo léo; không cho vào bếp là tước đi năng lực và vai trò của bà.\n2: Khi được chỉ nhiều bước cùng lúc, người có rối loạn chức năng điều hành dễ bối rối. Việc làm một mình đến cuối mà không có trông nom, nhắc nhở cũng khó.\n3: Người chăm sóc làm tất cả là tước đi cơ hội phát huy năng lực còn lại và vai trò của người bệnh.\n4: Bị chỉ ra lỗi sai khiến người bệnh mất tự tin, dẫn đến giảm động lực và bối rối.',
    vocab: [
      { w: '実行機能障害', r: 'じっこうきのうしょうがい', vi: 'rối loạn chức năng điều hành' },
      { w: '手順', r: 'てじゅん', vi: 'trình tự, các bước' },
      { w: '工程', r: 'こうてい', vi: 'công đoạn' }
    ]
  },
  {
    id: 'ninchi-047',
    subject: 'ninchi',
    level: 2,
    tags: ['せん妄', '鑑別', '事例'],
    q: 'Pさん（87{歳|さい}、{男性|だんせい}）は、{介護|かいご}{老人|ろうじん}{保健|ほけん}{施設|しせつ}に{入所|にゅうしょ}している。{前日|ぜんじつ}まではいつもどおりに{会話|かいわ}ができていたが、{発熱|はつねつ}した{日|ひ}の{夜|よる}から{急|きゅう}に{話|はなし}のつじつまが{合|あ}わなくなり、「{虫|むし}が{壁|かべ}をはっている」と{言|い}って{興奮|こうふん}するようになった。{日中|にっちゅう}はぼんやりとしていて、{呼|よ}びかけへの{反応|はんのう}が{鈍|にぶ}い{時間|じかん}がある。Pさんの{状態|じょうたい}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông P (87 tuổi, nam) đang sống tại cơ sở chăm sóc phục hồi cho người cao tuổi (介護老人保健施設). Đến hôm trước ông vẫn trò chuyện bình thường, nhưng từ tối hôm bị sốt, ông đột nhiên nói chuyện không mạch lạc, kích động nói "có con sâu đang bò trên tường". Ban ngày ông lơ mơ, có lúc phản ứng chậm khi được gọi. Hãy chọn 1 tình trạng THÍCH HỢP NHẤT của ông P.',
    options: [
      'アルツハイマー{型|がた}{認知症|にんちしょう}の{発症|はっしょう}',
      'せん{妄|もう}',
      '{前頭|ぜんとう}{側頭|そくとう}{型|がた}{認知症|にんちしょう}の{発症|はっしょう}',
      '{老年|ろうねん}{期|き}うつ{病|びょう}',
      '{正常|せいじょう}{圧|あつ}{水頭症|すいとうしょう}'
    ],
    options_vi: [
      'Khởi phát sa sút trí tuệ thể Alzheimer',
      'Mê sảng (せん妄)',
      'Khởi phát sa sút trí tuệ thể trán – thái dương',
      'Trầm cảm tuổi già',
      'Não úng thủy áp lực bình thường (正常圧水頭症)'
    ],
    answer: 1,
    exp: '正解は2。せん妄は、発熱、脱水、薬剤、環境の変化などをきっかけに、数時間から数日のうちに急激に発症する意識障害である。注意力の低下、つじつまの合わない言動、幻覚（特に幻視）、興奮などがみられ、症状は1日の中で変動し、夜間に悪化しやすい。前日まで普段どおりだったPさんが発熱をきっかけに急に変化しており、せん妄が考えられる。原因となる身体の状態の治療によって改善が期待できるため、速やかに医療職に報告する。\n1：アルツハイマー型認知症は、記憶障害などが年単位でゆっくりと進行するもので、1日で急に発症するものではない。\n3：前頭側頭型認知症は、人格の変化や脱抑制などが徐々に進行する疾患であり、発熱をきっかけに急に発症するものではない。\n4：老年期うつ病では、抑うつ気分や意欲の低下、身体症状の訴えなどがみられるが、急激な意識の変化や幻視が中心となるものではない。\n5：正常圧水頭症は、歩行障害、認知機能の低下、尿失禁を三大症状とし、徐々に進行する。',
    exp_vi: 'Đáp án đúng là 2. Mê sảng là rối loạn ý thức khởi phát đột ngột trong vòng vài giờ đến vài ngày do các yếu tố như sốt, mất nước, thuốc, thay đổi môi trường. Có thể thấy giảm chú ý, lời nói và hành vi không mạch lạc, ảo giác (đặc biệt là ảo thị), kích động..., triệu chứng dao động trong ngày và dễ nặng lên về đêm. Ông P đến hôm trước vẫn bình thường nhưng thay đổi đột ngột sau khi sốt, nên nghĩ đến mê sảng. Có thể cải thiện khi điều trị tình trạng cơ thể là nguyên nhân, nên cần nhanh chóng báo cho nhân viên y tế.\n1: Sa sút trí tuệ thể Alzheimer là bệnh mà rối loạn trí nhớ... tiến triển chậm theo năm tháng, không khởi phát đột ngột trong 1 ngày.\n3: Sa sút trí tuệ thể trán – thái dương là bệnh mà thay đổi nhân cách, mất ức chế... tiến triển dần dần, không khởi phát đột ngột do sốt.\n4: Trầm cảm tuổi già có tâm trạng chán nản, giảm động lực, than phiền về triệu chứng cơ thể..., nhưng không lấy thay đổi ý thức đột ngột hay ảo thị làm trọng tâm.\n5: Não úng thủy áp lực bình thường có 3 triệu chứng chính là rối loạn dáng đi, suy giảm nhận thức và tiểu không tự chủ, tiến triển dần dần.',
    vocab: [
      { w: '意識障害', r: 'いしきしょうがい', vi: 'rối loạn ý thức' },
      { w: '急激', r: 'きゅうげき', vi: 'đột ngột, dữ dội' },
      { w: '鑑別', r: 'かんべつ', vi: 'phân biệt (chẩn đoán)' }
    ]
  },
  {
    id: 'ninchi-048',
    subject: 'ninchi',
    level: 2,
    tags: ['BPSD', '異食', '事例'],
    q: 'Qさん（82{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{介護|かいご}{老人|ろうじん}{福祉|ふくし}{施設|しせつ}に{入所|にゅうしょ}している。{最近|さいきん}、ティッシュペーパーや{観葉|かんよう}{植物|しょくぶつ}の{葉|は}を{口|くち}に{入|い}れているところを{何度|なんど}か{見|み}かけるようになった。{介護|かいご}{福祉|ふくし}{職|しょく}の{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà Q (82 tuổi, nữ, sa sút trí tuệ thể Alzheimer) đang sống tại viện dưỡng lão đặc biệt. Gần đây, nhân viên nhiều lần thấy bà cho khăn giấy hoặc lá cây cảnh vào miệng. Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT của nhân viên chăm sóc.',
    options: [
      '{口|くち}に{入|い}れているのを{見|み}つけたら、{大|おお}きな{声|こえ}で{叱|しか}る。',
      '{口|くち}に{物|もの}を{入|い}れないよう、{手|て}にミトン{型|がた}の{手袋|てぶくろ}をつける。',
      '{異食|いしょく}は{一時的|いちじてき}なものなので、{特|とく}に{対応|たいおう}はしない。',
      '{口|くち}に{入|い}れると{危険|きけん}な{物|もの}を、Qさんの{手|て}の{届|とど}く{所|ところ}に{置|お}かないようにする。',
      '{口|くち}の{中|なか}の{物|もの}を、{無理|むり}やり{指|ゆび}でかき{出|だ}す。'
    ],
    options_vi: [
      'Khi phát hiện bà cho vật vào miệng thì mắng lớn tiếng.',
      'Để bà không cho đồ vào miệng, đeo găng tay dạng bao tay (ミトン型) cho bà.',
      'Vì ăn vật lạ (異食) chỉ là tạm thời nên không cần xử lý gì đặc biệt.',
      'Không để những vật nguy hiểm nếu cho vào miệng ở chỗ bà Q với tới được.',
      'Dùng ngón tay móc mạnh vật trong miệng bà ra.'
    ],
    answer: 3,
    exp: '正解は4。異食は、食べ物とそれ以外の物の区別がつかなくなることなどを背景に起こるBPSDである。誤って飲み込むと窒息や中毒の危険があるため、洗剤、薬、電池、ティッシュペーパーなど、口に入れると危険な物を本人の手の届く所に置かないよう環境を整える。\n1：叱っても、本人には叱られた理由が理解しにくく、不安や混乱を強めるだけで、異食の予防にはつながらない。\n2：ミトン型の手袋をつけて手指の動きを制限することは身体拘束にあたり、不適切である。\n3：異食は窒息や中毒など命に関わる事故につながるおそれがあり、対応せずに放置することは不適切である。\n5：無理やり指でかき出そうとすると、口の中を傷つけたり、物をさらに奥へ押し込んだりする危険がある。口に入れているのを見つけたら、穏やかに声をかけ、食べ物などと交換して出してもらう。',
    exp_vi: 'Đáp án đúng là 4. Ăn vật lạ là BPSD xảy ra trên nền không còn phân biệt được thức ăn với các vật khác... Nếu lỡ nuốt vào có nguy cơ ngạt thở hoặc ngộ độc, nên cần sắp xếp môi trường để không đặt những vật nguy hiểm khi cho vào miệng như chất tẩy rửa, thuốc, pin, khăn giấy... ở chỗ người bệnh với tới được.\n1: Dù bị mắng, người bệnh cũng khó hiểu lý do vì sao bị mắng, chỉ làm tăng lo lắng và bối rối, không giúp phòng ngừa ăn vật lạ.\n2: Đeo găng tay dạng bao tay để hạn chế cử động ngón tay là trói buộc thân thể, không thích hợp.\n3: Ăn vật lạ có thể dẫn đến tai nạn nguy hiểm đến tính mạng như ngạt thở, ngộ độc, nên bỏ mặc không xử lý là không thích hợp.\n5: Cố dùng ngón tay móc mạnh ra có nguy cơ làm tổn thương trong miệng hoặc đẩy vật vào sâu hơn. Khi phát hiện người bệnh cho vật vào miệng, hãy nhẹ nhàng bắt chuyện và đổi lấy thức ăn... để họ nhả ra.',
    vocab: [
      { w: '異食', r: 'いしょく', vi: 'ăn vật lạ (không phải thức ăn)' },
      { w: '窒息', r: 'ちっそく', vi: 'ngạt thở' },
      { w: '中毒', r: 'ちゅうどく', vi: 'ngộ độc' }
    ]
  },
  {
    id: 'ninchi-049',
    subject: 'ninchi',
    level: 3,
    tags: ['レビー小体型認知症', '起立性低血圧', '事例'],
    q: 'Rさん（77{歳|さい}、{男性|だんせい}、レビー{小体|しょうたい}{型|がた}{認知症|にんちしょう}）は、{朝|あさ}、ベッドから{起|お}き{上|あ}がってすぐに{立|た}ち{上|あ}がると、ふらついて{倒|たお}れそうになることがある。{立|た}ち{上|あ}がった{直後|ちょくご}に「{目|め}の{前|まえ}が{暗|くら}くなる」と{話|はな}すこともある。Rさんへの{介護|かいご}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Ông R (77 tuổi, nam, sa sút trí tuệ thể Lewy) buổi sáng khi vừa ngồi dậy khỏi giường rồi đứng lên ngay thì có lúc loạng choạng suýt ngã. Ông cũng có khi nói "trước mắt tối sầm lại" ngay sau khi đứng lên. Hãy chọn 1 cách chăm sóc THÍCH HỢP NHẤT đối với ông R.',
    options: [
      'ふらつきは{幻視|げんし}によるものなので、{見間違|みまちが}えやすい{物|もの}を{片付|かたづ}ける。',
      '{足|あし}の{筋力|きんりょく}を{高|たか}めるため、{起床|きしょう}{後|ご}すぐに{早足|はやあし}で{歩|ある}いてもらう。',
      'ベッドの{端|はし}に{座|すわ}った{姿勢|しせい}でしばらく{休|やす}み、{様子|ようす}を{確認|かくにん}してから、ゆっくり{立|た}ち{上|あ}がってもらう。',
      '{転倒|てんとう}を{防|ふせ}ぐため、{日中|にっちゅう}もベッドで{横|よこ}になって{過|す}ごしてもらう。',
      '{立|た}ち{上|あ}がる{前|まえ}に、{熱|あつ}いお{湯|ゆ}で{足浴|そくよく}をして{血行|けっこう}をよくする。'
    ],
    options_vi: [
      'Vì loạng choạng là do ảo thị, nên dọn dẹp những vật dễ nhìn nhầm.',
      'Để tăng sức cơ chân, cho ông đi bộ nhanh ngay sau khi thức dậy.',
      'Cho ông ngồi ở mép giường nghỉ một lúc, kiểm tra tình trạng rồi mới đứng dậy từ từ.',
      'Để phòng ngã, cho ông nằm trên giường cả ban ngày.',
      'Trước khi đứng dậy, ngâm chân bằng nước nóng để máu lưu thông tốt hơn.'
    ],
    answer: 2,
    exp: '正解は3。レビー小体型認知症では、自律神経の障害による起立性低血圧がみられやすい。急に立ち上がると血圧が下がり、目の前が暗くなる、ふらつく、意識を失うなどの症状が起こり、転倒の原因となる。起き上がったらベッドの端に座った姿勢（端座位）でしばらく休み、様子を確認してからゆっくり立ち上がってもらう。\n1：立ち上がった直後に「目の前が暗くなる」という症状は、幻視ではなく起立性低血圧によるものと考えられる。\n2：起床後すぐに早足で歩くと、血圧の低下によって転倒する危険が高い。\n4：日中も臥床して過ごすと筋力が低下し、起立性低血圧もかえって起こりやすくなる。\n5：熱いお湯での足浴は血管を広げ、立ち上がったときの血圧低下を強めるおそれがある。',
    exp_vi: 'Đáp án đúng là 3. Trong sa sút trí tuệ thể Lewy dễ xuất hiện hạ huyết áp tư thế đứng do rối loạn thần kinh tự chủ. Khi đứng dậy đột ngột, huyết áp tụt xuống gây các triệu chứng như tối sầm mắt, loạng choạng, mất ý thức..., là nguyên nhân gây té ngã. Sau khi ngồi dậy, cho người bệnh ngồi ở mép giường (端座位) nghỉ một lúc, kiểm tra tình trạng rồi mới cho đứng dậy từ từ.\n1: Triệu chứng "tối sầm trước mắt" ngay sau khi đứng lên được cho là do hạ huyết áp tư thế đứng, không phải ảo thị.\n2: Đi bộ nhanh ngay sau khi thức dậy có nguy cơ cao bị ngã do tụt huyết áp.\n4: Nằm trên giường cả ban ngày làm sức cơ giảm, ngược lại càng dễ bị hạ huyết áp tư thế đứng hơn.\n5: Ngâm chân bằng nước nóng làm giãn mạch máu, có thể làm huyết áp tụt mạnh hơn khi đứng dậy.',
    vocab: [
      { w: '起立性低血圧', r: 'きりつせいていけつあつ', vi: 'hạ huyết áp tư thế đứng' },
      { w: '自律神経', r: 'じりつしんけい', vi: 'thần kinh tự chủ' },
      { w: '端座位', r: 'たんざい', vi: 'tư thế ngồi ở mép giường' }
    ]
  },
  {
    id: 'ninchi-050',
    subject: 'ninchi',
    level: 3,
    tags: ['環境づくり', '視空間認知障害', '事例'],
    q: 'Sさん（84{歳|さい}、{女性|じょせい}、アルツハイマー{型|がた}{認知症|にんちしょう}）は、{白|しろ}いテーブルの{上|うえ}に{置|お}かれた{白|しろ}い{茶|ちゃ}わんのご{飯|はん}を{残|のこ}すことが{多|おお}くなった。{介護|かいご}{福祉|ふくし}{職|しょく}が{茶|ちゃ}わんを{指|ゆび}さして{声|こえ}をかけると、ご{飯|はん}を{食|た}べ{始|はじ}める。{食欲|しょくよく}はあり、{歯|は}や{飲|の}み{込|こ}みにも{問題|もんだい}はない。Sさんへの{対応|たいおう}として、{最|もっと}も{適切|てきせつ}なものを1つ{選|えら}びなさい。',
    q_vi: 'Bà S (84 tuổi, nữ, sa sút trí tuệ thể Alzheimer) thường để thừa cơm trong chiếc bát trắng đặt trên bàn trắng. Khi nhân viên chăm sóc chỉ tay vào bát và gọi bà, bà bắt đầu ăn cơm. Bà vẫn thèm ăn, răng và việc nuốt cũng không có vấn đề. Hãy chọn 1 cách ứng xử THÍCH HỢP NHẤT đối với bà S.',
    options: [
      '{茶|ちゃ}わんを{色|いろ}の{濃|こ}いものに{変|か}えて、ご{飯|はん}と{食器|しょっき}、テーブルの{色|いろ}の{違|ちが}いをはっきりさせる。',
      '{食欲|しょくよく}が{落|お}ちていると{判断|はんだん}して、ご{飯|はん}の{量|りょう}を{減|へ}らす。',
      '{自分|じぶん}で{食|た}べる{力|ちから}が{低下|ていか}しているので、{食事|しょくじ}を{全介助|ぜんかいじょ}にする。',
      '{食|た}べ{残|のこ}しても{問題|もんだい}はないので、{声|こえ}をかけずに{見守|みまも}る。',
      'ご{飯|はん}とおかずを1つの{器|うつわ}に{混|ま}ぜて{盛|も}り{付|つ}ける。'
    ],
    options_vi: [
      'Đổi sang bát có màu đậm để làm rõ sự khác biệt màu sắc giữa cơm, bát đĩa và bàn.',
      'Đánh giá là bà kém ăn và giảm lượng cơm.',
      'Vì khả năng tự ăn đã giảm nên chuyển sang hỗ trợ ăn hoàn toàn (全介助).',
      'Ăn thừa cũng không sao nên không gọi bà mà chỉ trông chừng.',
      'Trộn cơm và thức ăn vào chung 1 bát để dọn ra.'
    ],
    answer: 0,
    exp: '正解は1。Sさんは声をかけられると食べ始めることから、食欲や食べる力は保たれており、白いテーブルの上の白い茶わんと白いご飯の区別がつきにくい視空間認知の障害が考えられる。濃い色の食器を使うなど、料理と食器、テーブルの色の対比（コントラスト）をはっきりさせると、本人が自分で食べやすくなる。\n2：食欲はあり、声をかけると食べ始めているため、食欲の低下ではない。量を減らすと低栄養につながる。\n3：声をかければ自分で食べられており、全介助にすると残された能力を奪うことになる。\n4：食べ残しが続くと低栄養につながるおそれがある。本人が気づきやすい工夫が必要である。\n5：ご飯とおかずを混ぜると、食事の楽しみや見た目のよさが損なわれ、本人の尊厳への配慮に欠ける対応である。',
    exp_vi: 'Đáp án đúng là 1. Bà S bắt đầu ăn khi được gọi, cho thấy sự thèm ăn và khả năng ăn vẫn còn; có thể nghĩ đến rối loạn nhận thức không gian thị giác (視空間認知障害) khiến bà khó phân biệt bát trắng, cơm trắng trên bàn trắng. Dùng bát đĩa màu đậm... để làm rõ độ tương phản màu sắc giữa món ăn, bát đĩa và bàn sẽ giúp bà dễ tự ăn hơn.\n2: Bà vẫn thèm ăn và bắt đầu ăn khi được gọi, nên không phải kém ăn. Giảm lượng cơm sẽ dẫn đến suy dinh dưỡng.\n3: Khi được gọi bà vẫn tự ăn được; chuyển sang hỗ trợ hoàn toàn là tước đi năng lực còn lại của bà.\n4: Ăn thừa kéo dài có thể dẫn đến suy dinh dưỡng. Cần có cách giúp bà dễ nhận ra.\n5: Trộn cơm với thức ăn làm mất niềm vui ăn uống và vẻ ngon miệng, là cách ứng xử thiếu quan tâm đến phẩm giá của người bệnh.',
    vocab: [
      { w: '視空間認知', r: 'しくうかんにんち', vi: 'nhận thức không gian thị giác' },
      { w: '食器', r: 'しょっき', vi: 'bát đĩa' },
      { w: '全介助', r: 'ぜんかいじょ', vi: 'hỗ trợ hoàn toàn' }
    ]
  }
]);
