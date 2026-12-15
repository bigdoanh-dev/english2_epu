// DỮ LIỆU ÔN TẬP KỸ NĂNG VIẾT B1 (17 CÔNG THỨC + 50 CÂU PART 1 + 10 ĐỀ EMAIL PART 2 + 10 ĐỀ ĐOẠN VĂN PART 3)

const WRITING_OVERVIEW = {
  title: "CẤU TRÚC & BÍ KÍP CHỐNG LIỆT VIẾT B1 (25 ĐIỂM - 45 PHÚT)",
  structure: [
    {
      part: "Phần 1: Viết lại câu (5 câu - 5 điểm)",
      format: "Điền KHÔNG QUÁ 3 TỪ (No more than three words) vào chỗ trống để câu thứ 2 đồng nghĩa với câu thứ 1.",
      tip: "MẸO MẤT GỐC: Đề thi thật bốc trực tiếp từ 50 câu trong 10 Practice Tests bên dưới! Chỉ cần làm đi làm lại Quiz 50 câu này là bạn thuộc lòng 100% đáp án điền từ!"
    },
    {
      part: "Phần 2: Viết thư Email (1 bài - 5 điểm)",
      format: "Viết một bức thư điện tử từ 80 - 90 từ trở lên (Write 80-90 words or more) trả lời 3-4 ý gợi ý trong đề.",
      tip: "MẸO MẤT GỐC: Học thuộc 2 KHUNG SƯỜN VẠN NĂNG (Thư thân mật gửi bạn & Thư trang trọng gửi sếp/thầy cô). Vào phòng thi chỉ việc chép khung sườn và bê nguyên các cụm từ của đề bài lắp vào là có ngay 4-4.5/5 điểm!"
    },
    {
      part: "Phần 3: Viết đoạn văn Paragraph (1 bài - 15 điểm)",
      format: "Viết một đoạn văn ít nhất 180 từ (riêng Đề 01 yêu cầu 150 - 200 từ, Đề 08 yêu cầu ít nhất 120 từ) về 1 chủ đề cho sẵn (Viết liền 1 đoạn, KHÔNG xuống dòng).",
      tip: "MẸO VÀNG HỌC 1 ĐƯỢC 2: 10 đề Viết đoạn văn (Part 3) TRÙNG KHỚP 100% với 10 đề Nói chủ đề (Speaking Part 2)! Bạn chỉ cần học thuộc bộ 10 đoạn văn câu ngắn siêu dễ bên dưới là vừa viết được 15 điểm Viết, vừa nói trôi chảy bài Nói!"
    }
  ],
  formulas: [
    { id: 1, rule: "It takes/took + O + (thời gian) + to V  <=>  S + spend/spent + (thời gian) + V-ing", mean: "Mất bao lâu để làm gì", ex: "It took us 3 hours to discover Hanoi. = We spent 3 hours discovering Hanoi." },
    { id: 2, rule: "Understand  <=>  To be aware of", mean: "Hiểu / nhận thức về cái gì", ex: "Do you understand the structure? = Are you aware of the structure?" },
    { id: 3, rule: "Like / Enjoy + V-ing  <=>  Be interested in / Be keen on + V-ing", mean: "Thích làm gì", ex: "I enjoy working outside. = I am interested in working outside." },
    { id: 4, rule: "Because + S + V (mệnh đề)  <=>  Because of + Danh từ / V-ing", mean: "Bởi vì...", ex: "He can't move because his leg was broken. = He can't move because of his broken leg." },
    { id: 5, rule: "Although + S + V  <=>  Despite / In spite of + Danh từ / V-ing", mean: "Mặc dù...", ex: "Although she is old... = Despite / In spite of her old age..." },
    { id: 6, rule: "Too + tính từ/trạng từ + (for sb) + to V  <=>  Not + tính từ ngược + enough + to V", mean: "Quá... đến mức không thể làm gì", ex: "People shouldn't drive too fast. (Không nên lái xe quá nhanh)" },
    { id: 7, rule: "So + tính từ + that...  <=>  Such + (a/an) + tính từ + danh từ + that...", mean: "Quá... đến nỗi mà...", ex: "She is so beautiful that... = She is such a beautiful girl that..." },
    { id: 8, rule: "Used to + V (đã từng)  <=>  Didn't use to + V / Did... use to + V?", mean: "Thói quen trong quá khứ nay không còn", ex: "My grandfather used to run a lot. / People didn't use to think..." },
    { id: 9, rule: "Câu chủ động (S + V_quá khứ + O)  <=>  Câu bị động (S + was/were + V3/ed + by...)", mean: "Được/bị làm bởi ai", ex: "JK Rowling wrote 7 books. = The 7 books were written by JK Rowling." },
    { id: 10, rule: "So sánh nhất (the most + adj dài / the adj-est)  <=>  So sánh hơn / bằng (as + adj + as)", mean: "So sánh hơn, nhất, bằng", ex: "eating well is more important than anything else -> The most important thing..." },
    { id: 11, rule: "Thì Hiện tại hoàn thành: S + started/became... in/when...  <=>  S + has/have + V3/ed + since/for...", mean: "Đã làm gì từ khi nào / được bao lâu", ex: "Peter became a musician in 2018. = Peter's been a musician since 2018." },
    { id: 12, rule: "Câu điều kiện loại 1 (If + hiện tại đơn, will + V) & Loại 2 (If + quá khứ đơn, would/could + V)", mean: "Nếu... thì...", ex: "The house is very expensive, so I can't buy it. = If the house wasn't/weren't so expensive, I could buy it." },
    { id: 13, rule: "Câu trực tiếp  <=>  Câu gián tiếp (Lùi 1 thì: hiện tại -> quá khứ; quá khứ / HTHT -> quá khứ hoàn thành had + V3)", mean: "Tường thuật lời nói", ex: "'I watched the match' -> He told me that he had watched the match." }
  ],
  emailTemplates: {
    informal: {
      title: "KHUNG VẠN NĂNG 1: THƯ THÂN MẬT GỬI BẠN BÈ (George, Sarah, John, Emma)",
      template: "Dear [Tên bạn],\nI hope you are doing well. I am writing this email to [Mục đích đề bài].\n[Câu trả lời cho gạch đầu dòng 1].\n[Câu trả lời cho gạch đầu dòng 2].\n[Câu trả lời cho gạch đầu dòng 3].\nLooking forward to hearing from you soon.\nBest wishes,\nAlex",
      templateVi: "Chào [Tên bạn],\nMình hy vọng bạn vẫn khỏe. Mình viết email này để [Mục đích đề bài].\n[Trả lời ý 1]. [Trả lời ý 2]. [Trả lời ý 3].\nMong sớm nhận được hồi âm của bạn.\nThân mến, Alex (Lưu ý: Luôn ký tên giả như Alex, Tom, Linda - TUYỆT ĐỐI KHÔNG ký tên thật của mình!)"
    },
    formal: {
      title: "KHUNG VẠN NĂNG 2: THƯ TRANG TRỌNG (Gửi Mr. Smith, HR Manager, Teacher, Mr. Johnson, Mr. Anderson)",
      template: "Dear [Tên người nhận],\nI am writing this email to [Mục đích đề bài].\n[Câu trả lời cho gạch đầu dòng 1].\n[Câu trả lời cho gạch đầu dòng 2].\n[Câu trả lời cho gạch đầu dòng 3].\nThank you very much for your time and consideration. I look forward to your reply.\nYours sincerely,\nDavid Lee",
      templateVi: "Kính gửi [Tên người nhận],\nTôi viết email này để [Mục đích đề bài].\n[Trả lời ý 1]. [Trả lời ý 2]. [Trả lời ý 3].\nCảm ơn rất nhiều vì thời gian và sự xem xét của Ngài/Thầy/Cô. Tôi rất mong nhận được phản hồi.\nTrân trọng, David Lee (Ký tên giả)"
    }
  }
};

// ==================== PART 1: 10 ĐỀ VIẾT LẠI CÂU (50 CÂU ĐẦY ĐỦ) ====================
const WRITING_PART1_TESTS = [
  {
    id: "w_p1_t1",
    title: "Practice Test 01 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. For a healthier life, eating well is more important than anything else.",
        originalVi: "Để có cuộc sống khỏe mạnh hơn, ăn uống tốt quan trọng hơn bất cứ thứ gì khác.",
        rewritePrefix: "The",
        rewriteSuffix: "thing for a healthy life is eating well.",
        rewriteVi: "Điều [quan trọng nhất] cho một cuộc sống khỏe mạnh là ăn uống tốt.",
        answer: "most important",
        altAnswers: ["most important"],
        options: ["most important", "more important", "importantest", "as important"],
        explanation: "So sánh hơn 'more important than anything else' (quan trọng hơn mọi thứ khác) đổi sang so sánh nhất (đứng sau 'The'): 'The most important thing'."
      },
      {
        qNum: 2,
        original: "2. My grandfather was a keen runner, but he stopped when he hurt his back.",
        originalVi: "Ông tôi từng rất mê chạy bộ, nhưng ông đã dừng lại khi bị đau lưng.",
        rewritePrefix: "My grandfather",
        rewriteSuffix: "run a lot, but he stopped when he hurt his back.",
        rewriteVi: "Ông tôi [đã từng] chạy rất nhiều, nhưng ông đã dừng lại khi bị đau lưng.",
        answer: "used to",
        altAnswers: ["used to"],
        options: ["used to", "use to", "was used to", "uses to"],
        explanation: "Thói quen trong quá khứ nay đã dừng lại -> Dùng 'used to + V nguyên thể' (used to run)."
      },
      {
        qNum: 3,
        original: "3. Terry's diet was worse ten years ago.",
        originalVi: "Chế độ ăn của Terry cách đây 10 năm tệ hơn bây giờ.",
        rewritePrefix: "Terry's diet",
        rewriteSuffix: "now than it was ten years ago.",
        rewriteVi: "Chế độ ăn của Terry bây giờ [tốt hơn] so với 10 năm trước.",
        answer: "is better",
        altAnswers: ["is better"],
        options: ["is better", "was better", "is worse", "more good"],
        explanation: "10 năm trước tệ hơn ('was worse') -> Bây giờ ('now' -> thì hiện tại 'is') tốt hơn ('better') -> 'is better'."
      },
      {
        qNum: 4,
        original: "4. In the 1970s, people thought less about what they ate.",
        originalVi: "Vào thập niên 1970, người ta ít suy nghĩ về những gì họ ăn hơn.",
        rewritePrefix: "In the 1970s, people",
        rewriteSuffix: "to think so much about what they ate.",
        rewriteVi: "Vào thập niên 1970, người ta [đã không thường] nghĩ nhiều về những gì họ ăn.",
        answer: "didn't use",
        altAnswers: ["didn't use", "didn’t use", "did not use"],
        options: ["didn't use", "didn't used", "not used", "don't use"],
        explanation: "Câu phủ định thói quen quá khứ: 'didn't use to + V' (hoặc 'did not use' - đều không quá 3 từ!). Lưu ý 'use' không thêm -d khi đã có 'didn't'."
      },
      {
        qNum: 5,
        original: "5. I've never had such an easy job.",
        originalVi: "Tôi chưa bao giờ có một công việc dễ dàng như thế này.",
        rewritePrefix: "This is",
        rewriteSuffix: "job I've ever had.",
        rewriteVi: "Đây là công việc [dễ nhất] mà tôi từng có.",
        answer: "the easiest",
        altAnswers: ["the easiest"],
        options: ["the easiest", "easiest", "the most easy", "an easier"],
        explanation: "Chưa từng có việc nào dễ như vậy = Đây là việc dễ nhất ('easy' là tính từ ngắn đuôi -y -> đổi thành 'the easiest')."
      }
    ]
  },
  {
    id: "w_p1_t2",
    title: "Practice Test 02 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Were gyms popular in the 1980s?",
        originalVi: "Các phòng tập gym có phổ biến vào thập niên 1980 không?",
        rewritePrefix: "Did many people",
        rewriteSuffix: "to the gym in the 1980s?",
        rewriteVi: "Có nhiều người [từng đi] tới phòng gym vào thập niên 1980 không?",
        answer: "use to go",
        altAnswers: ["use to go"],
        options: ["use to go", "used to go", "use going", "go"],
        explanation: "Câu hỏi quá khứ với 'Did': 'Did + S + use to + V?' -> Đi tập gym là 'go to the gym' -> Điền 'use to go'."
      },
      {
        qNum: 2,
        original: "2. I'm 1.80 metres tall now, and my older brother is 1.81 metres.",
        originalVi: "Bây giờ tôi cao 1m80, còn anh trai tôi cao 1m81.",
        rewritePrefix: "I'm almost",
        rewriteSuffix: "my older brother now.",
        rewriteVi: "Bây giờ tôi gần như [cao bằng] anh trai tôi.",
        answer: "as tall as",
        altAnswers: ["as tall as"],
        options: ["as tall as", "taller than", "so tall than", "more tall as"],
        explanation: "1m80 với 1m81 là gần cao bằng nhau ('almost' = gần như) -> So sánh bằng: 'as tall as'."
      },
      {
        qNum: 3,
        original: "3. Aunt Sarah didn't live in New York before but she does now.",
        originalVi: "Dì Sarah trước đây không sống ở New York nhưng bây giờ thì có.",
        rewritePrefix: "Aunt Sarah",
        rewriteSuffix: "to live in New York.",
        rewriteVi: "Dì Sarah [trước đây không từng] sống ở New York.",
        answer: "didn't use",
        altAnswers: ["didn’t use", "did not use", "didn't use"],
        options: ["didn't use", "didn't used", "not used", "doesn't use"],
        explanation: "Trước đây không làm gì (phía sau đã có sẵn chữ 'to live') -> Điền 'didn't use'."
      },
      {
        qNum: 4,
        original: "4. JK Rowling wrote seven books about Harry Potter.",
        originalVi: "JK Rowling đã viết 7 cuốn sách về Harry Potter.",
        rewritePrefix: "The seven Harry Potter books",
        rewriteSuffix: "JK Rowling.",
        rewriteVi: "Bảy cuốn sách Harry Potter [đã được viết bởi] JK Rowling.",
        answer: "were written by",
        altAnswers: ["were written by"],
        options: ["were written by", "was written by", "wrote by", "are written by"],
        explanation: "Chuyển sang bị động thì quá khứ đơn ('wrote' -> quá khứ), chủ ngữ số nhiều 'books' -> 'were written by'."
      },
      {
        qNum: 5,
        original: "5. Someone stole the museum's most famous painting in 1981.",
        originalVi: "Ai đó đã đánh cắp bức tranh nổi tiếng nhất của bảo tàng vào năm 1981.",
        rewritePrefix: "The museum's most famous painting",
        rewriteSuffix: "in 1981.",
        rewriteVi: "Bức tranh nổi tiếng nhất của bảo tàng [đã bị đánh cắp] vào năm 1981.",
        answer: "was stolen",
        altAnswers: ["was stolen"],
        options: ["was stolen", "were stolen", "is stolen", "stole"],
        explanation: "Bị động quá khứ đơn ('stole' -> V3 là 'stolen'), chủ ngữ số ít 'painting' -> 'was stolen'."
      }
    ]
  },
  {
    id: "w_p1_t3",
    title: "Practice Test 03 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Michelangelo didn't paint the Mona Lisa.",
        originalVi: "Michelangelo đã không vẽ bức tranh nàng Mona Lisa.",
        rewritePrefix: "The Mona Lisa",
        rewriteSuffix: "by Michelangelo.",
        rewriteVi: "Bức tranh Mona Lisa [đã không được vẽ] bởi Michelangelo.",
        answer: "wasn't painted",
        altAnswers: ["wasn’t painted", "was not painted", "wasn't painted"],
        options: ["wasn't painted", "weren't painted", "didn't painted", "isn't painted"],
        explanation: "Bị động quá khứ phủ định ('didn't paint'), chủ ngữ số ít 'The Mona Lisa' -> 'wasn't painted' (hoặc 'was not painted')."
      },
      {
        qNum: 2,
        original: "2. Someone broke a window during the night.",
        originalVi: "Ai đó đã làm vỡ một cửa sổ trong đêm.",
        rewritePrefix: "A window",
        rewriteSuffix: "during the night.",
        rewriteVi: "Một cửa sổ [đã bị làm vỡ] trong đêm.",
        answer: "was broken",
        altAnswers: ["was broken"],
        options: ["was broken", "were broken", "is broken", "broke"],
        explanation: "Bị động quá khứ đơn ('broke' -> V3 là 'broken'), chủ ngữ số ít 'A window' -> 'was broken'."
      },
      {
        qNum: 3,
        original: "3. When did James become a professional writer?",
        originalVi: "James đã trở thành nhà văn chuyên nghiệp từ khi nào?",
        rewritePrefix: "How",
        rewriteSuffix: "James been a professional writer?",
        rewriteVi: "James đã là nhà văn chuyên nghiệp [được bao lâu] rồi?",
        answer: "long has",
        altAnswers: ["long has"],
        options: ["long has", "long did", "long have", "time has"],
        explanation: "Hỏi 'When did...' đổi sang Hiện tại hoàn thành ('...James been') với 'How long': 'How long has James been...?' -> Điền 'long has'."
      },
      {
        qNum: 4,
        original: "4. Nigel's love of music started when he was a young child.",
        originalVi: "Tình yêu âm nhạc của Nigel bắt đầu từ khi cậu còn nhỏ.",
        rewritePrefix: "Nigel",
        rewriteSuffix: "since he was a young child.",
        rewriteVi: "Nigel [đã yêu âm nhạc] kể từ khi cậu còn nhỏ.",
        answer: "has loved music",
        altAnswers: ["has loved music", "has liked music", "has enjoyed music"],
        options: ["has loved music", "loved music", "is loving music", "have loved music"],
        explanation: "Phía sau có 'since he was a young child' -> Dùng Hiện tại hoàn thành: 'has loved music' (hoặc 'has liked music' / 'has enjoyed music')."
      },
      {
        qNum: 5,
        original: "5. They released their first album in 1995.",
        originalVi: "Họ đã phát hành album đầu tiên vào năm 1995.",
        rewritePrefix: "Their first album",
        rewriteSuffix: "in 1995.",
        rewriteVi: "Album đầu tiên của họ [đã được phát hành] vào năm 1995.",
        answer: "was released",
        altAnswers: ["was released"],
        options: ["was released", "were released", "is released", "has released"],
        explanation: "Bị động quá khứ đơn ('in 1995'), chủ ngữ số ít 'Their first album' -> 'was released'."
      }
    ]
  },
  {
    id: "w_p1_t4",
    title: "Practice Test 04 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Peter became a professional musician in 2018.",
        originalVi: "Peter trở thành nhạc công chuyên nghiệp vào năm 2018.",
        rewritePrefix: "Peter's been a professional musician",
        rewriteSuffix: "2018.",
        rewriteVi: "Peter đã là nhạc công chuyên nghiệp [kể từ] năm 2018.",
        answer: "since",
        altAnswers: ["since"],
        options: ["since", "for", "in", "from"],
        explanation: "Thì Hiện tại hoàn thành ('Peter's been = Peter has been') + mốc năm 2018 -> Dùng 'since'."
      },
      {
        qNum: 2,
        original: "2. I'm meeting my teacher in the library at ten o'clock.",
        originalVi: "Tôi sẽ gặp giáo viên của mình ở thư viện lúc 10 giờ.",
        rewritePrefix: "I've arranged",
        rewriteSuffix: "my teacher in the library at ten o'clock.",
        rewriteVi: "Tôi đã sắp xếp [để gặp / một cuộc hẹn với] giáo viên ở thư viện lúc 10 giờ.",
        answer: "to meet",
        altAnswers: ["to meet", "a meeting with", "an appointment with"],
        options: ["to meet", "meeting", "for meet", "meet"],
        explanation: "Cấu trúc 'arrange to V' (arrange to meet) hoặc 'arrange a meeting with / an appointment with' -> Ngắn gọn dễ nhớ nhất là 'to meet'."
      },
      {
        qNum: 3,
        original: "3. Louise doesn't want to live at home when she's at university.",
        originalVi: "Louise không muốn sống ở nhà khi học đại học.",
        rewritePrefix: "Louise wants to avoid",
        rewriteSuffix: "when she's at university.",
        rewriteVi: "Louise muốn tránh [việc sống ở nhà] khi học đại học.",
        answer: "living at home",
        altAnswers: ["living at home"],
        options: ["living at home", "to live at home", "live at home", "lived at home"],
        explanation: "Sau động từ 'avoid' (tránh) bắt buộc dùng V-ing -> 'avoid living at home'."
      },
      {
        qNum: 4,
        original: "4. I must revise for my exams, or I might fail them.",
        originalVi: "Tôi phải ôn tập cho kỳ thi, nếu không tôi có thể bị trượt.",
        rewritePrefix: "If I",
        rewriteSuffix: "for my exams, I might fail them.",
        rewriteVi: "Nếu tôi [không ôn tập] cho kỳ thi, tôi có thể bị trượt.",
        answer: "don't revise",
        altAnswers: ["don’t revise", "do not revise", "don't revise"],
        options: ["don't revise", "didn't revise", "won't revise", "not revise"],
        explanation: "Câu điều kiện loại 1: 'or' (nếu không thì) đổi sang 'If I don't revise' (Nếu tôi không ôn tập)."
      },
      {
        qNum: 5,
        original: "5. Sarah's trying to save enough money to go travelling before she starts university.",
        originalVi: "Sarah đang cố tiết kiệm đủ tiền để đi du lịch trước khi vào đại học.",
        rewritePrefix: "If Sarah has enough money, she",
        rewriteSuffix: "travelling before she starts university.",
        rewriteVi: "Nếu Sarah có đủ tiền, cô ấy [sẽ đi / có thể đi] du lịch trước khi vào đại học.",
        answer: "will go",
        altAnswers: ["will go", "can go"],
        options: ["will go", "would go", "went", "goes"],
        explanation: "Câu điều kiện loại 1 ('If Sarah has...'): mệnh đề chính dùng 'will go' hoặc 'can go'."
      }
    ]
  },
  {
    id: "w_p1_t5",
    title: "Practice Test 05 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Darren wants to get good marks, or he'll be unhappy.",
        originalVi: "Darren muốn đạt điểm cao, nếu không cậu ấy sẽ không vui.",
        rewritePrefix: "Darren",
        rewriteSuffix: "be happy if he gets bad marks.",
        rewriteVi: "Darren [sẽ không] vui nếu cậu ấy bị điểm kém.",
        answer: "won't",
        altAnswers: ["won’t", "will not", "won't be", "won’t be", "won't"],
        options: ["won't", "wouldn't", "isn't", "doesn't"],
        explanation: "Lưu ý: Trong đề cương trang 20 đã in sẵn chữ 'be happy' nên điền 'won't' (hoặc nếu đề thiếu chữ be thì điền 'won't be'). Máy chấm chấp nhận cả hai!"
      },
      {
        qNum: 2,
        original: "2. Jill says the library is the best place to study.",
        originalVi: "Jill nói thư viện là nơi tốt nhất để học tập.",
        rewritePrefix: "Jill recommends",
        rewriteSuffix: "in the library.",
        rewriteVi: "Jill khuyên nên [học tập] ở trong thư viện.",
        answer: "studying",
        altAnswers: ["studying"],
        options: ["studying", "to study", "study", "studied"],
        explanation: "Sau động từ 'recommend' (khuyên/gợi ý) dùng V-ing -> 'recommends studying'."
      },
      {
        qNum: 3,
        original: "3. Greta's mother said to her: 'If you study law, you'll enjoy it!'",
        originalVi: "Mẹ của Greta nói với cô: 'Nếu con học ngành luật, con sẽ thích nó!'",
        rewritePrefix: "Greta's mother says that if",
        rewriteSuffix: "law, she'll enjoy it.",
        rewriteVi: "Mẹ của Greta nói rằng nếu [cô ấy học] ngành luật, cô ấy sẽ thích nó.",
        answer: "she studies",
        altAnswers: ["she studies"],
        options: ["she studies", "she studied", "you study", "she will study"],
        explanation: "Động từ tường thuật ở hiện tại ('says that') nên không lùi thì, chỉ đổi ngôi 'you' -> 'she' (chia số ít 'she studies')."
      },
      {
        qNum: 4,
        original: "4. Clara didn't work hard last year and now she's sorry.",
        originalVi: "Năm ngoái Clara đã không học/làm việc chăm chỉ và giờ cô ấy thấy hối tiếc.",
        rewritePrefix: "Clara regrets",
        rewriteSuffix: "hard last year.",
        rewriteVi: "Clara hối hận vì đã [không làm việc / không học] chăm chỉ năm ngoái.",
        answer: "not working",
        altAnswers: ["not working", "not studying"],
        options: ["not working", "not to work", "didn't work", "no working"],
        explanation: "Hối tiếc vì đã không làm gì trong quá khứ: 'regret + not + V-ing' -> 'not working' (hoặc 'not studying')."
      },
      {
        qNum: 5,
        original: "5. There was no fresh fruit for breakfast at the hotel.",
        originalVi: "Không có trái cây tươi cho bữa sáng ở khách sạn.",
        rewritePrefix: "The hotel didn't offer",
        rewriteSuffix: "fresh fruit for breakfast.",
        rewriteVi: "Khách sạn đã không phục vụ [bất kỳ] trái cây tươi nào cho bữa sáng.",
        answer: "any",
        altAnswers: ["any"],
        options: ["any", "some", "no", "many"],
        explanation: "'no' trong câu khẳng định đổi sang câu phủ định ('didn't offer') thành 'any'."
      }
    ]
  },
  {
    id: "w_p1_t6",
    title: "Practice Test 06 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. I only go to the cinema to see good films.",
        originalVi: "Tôi chỉ đi rạp chiếu phim để xem những bộ phim hay.",
        rewritePrefix: "I wouldn't go to the cinema if there",
        rewriteSuffix: "a good film on.",
        rewriteVi: "Tôi sẽ không đi rạp chiếu phim nếu [không có] một bộ phim hay đang chiếu.",
        answer: "wasn't",
        altAnswers: ["wasn’t", "weren't", "weren’t", "was not", "were not", "wasn't"],
        options: ["wasn't", "isn't", "won't be", "didn't"],
        explanation: "Câu điều kiện loại 2 ('I wouldn't go... if there + quá khứ'): 'wasn't' (hoặc 'weren't')."
      },
      {
        qNum: 2,
        original: "2. I don't think I would steal paper from work because I would feel bad.",
        originalVi: "Tôi không nghĩ mình sẽ lấy giấy ở chỗ làm vì tôi sẽ cảm thấy tội lỗi.",
        rewritePrefix: "If",
        rewriteSuffix: "paper from work, I would feel bad.",
        rewriteVi: "Nếu [tôi lấy trộm] giấy từ chỗ làm, tôi sẽ cảm thấy tội lỗi.",
        answer: "I stole",
        altAnswers: ["I stole"],
        options: ["I stole", "I steal", "I'd steal", "stole"],
        explanation: "Câu điều kiện loại 2 ('...I would feel bad'): mệnh đề If chia quá khứ đơn ('steal' -> 'stole') -> 'If I stole'."
      },
      {
        qNum: 3,
        original: "3. When there aren't many shop assistants, managers should serve customers.",
        originalVi: "Khi không có nhiều nhân viên bán hàng, quản lý nên phục vụ khách.",
        rewritePrefix: "When there are only",
        rewriteSuffix: "shop assistants, managers should serve customers.",
        rewriteVi: "Khi chỉ có [một vài] nhân viên bán hàng, quản lý nên phục vụ khách.",
        answer: "a few",
        altAnswers: ["a few"],
        options: ["a few", "a little", "much", "any"],
        explanation: "'aren't many' (không có nhiều) = 'only a few' (chỉ có một vài - đi với danh từ đếm được số nhiều 'shop assistants')."
      },
      {
        qNum: 4,
        original: "4. This dessert is really sugary and I don't like it.",
        originalVi: "Món tráng miệng này thực sự quá ngọt (nhiều đường) và tôi không thích nó.",
        rewritePrefix: "There is",
        rewriteSuffix: "sugar in this dessert.",
        rewriteVi: "Có [quá nhiều] đường trong món tráng miệng này.",
        answer: "too much",
        altAnswers: ["too much"],
        options: ["too much", "too many", "so many", "a few"],
        explanation: "'sugar' (đường) là danh từ không đếm được -> Quá nhiều đường là 'too much sugar'."
      },
      {
        qNum: 5,
        original: "5. It wouldn't be right to complain in a restaurant unless the service was bad.",
        originalVi: "Sẽ không đúng nếu phàn nàn trong nhà hàng trừ khi dịch vụ tệ.",
        rewritePrefix: "I",
        rewriteSuffix: "in a restaurant if the service was good.",
        rewriteVi: "Tôi [sẽ không phàn nàn] trong nhà hàng nếu dịch vụ tốt.",
        answer: "wouldn't complain",
        altAnswers: ["wouldn’t complain", "would not complain", "wouldn't complain"],
        options: ["wouldn't complain", "won't complain", "didn't complain", "don't complain"],
        explanation: "Câu điều kiện loại 2 ('...if the service was good'): 'I wouldn't complain' (Tôi sẽ không phàn nàn)."
      }
    ]
  },
  {
    id: "w_p1_t7",
    title: "Practice Test 07 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. The house is very expensive, so I can’t buy it.",
        originalVi: "Ngôi nhà rất đắt, vì vậy tôi không thể mua nó.",
        rewritePrefix: "If the house",
        rewriteSuffix: "so expensive, I could buy it.",
        rewriteVi: "Nếu ngôi nhà [không] quá đắt, tôi đã có thể mua nó.",
        answer: "wasn't",
        altAnswers: ["weren't", "weren’t", "wasn’t", "were not", "was not", "wasn't"],
        options: ["wasn't", "isn't", "was", "won't be"],
        explanation: "Câu điều kiện loại 2 trái với hiện tại ('is very expensive' -> 'If the house wasn't / weren't so expensive')."
      },
      {
        qNum: 2,
        original: "2. People sometimes drive faster than they should and it is a dangerous thing to do.",
        originalVi: "Mọi người đôi khi lái xe nhanh hơn mức cho phép và đó là điều nguy hiểm.",
        rewritePrefix: "People shouldn’t drive",
        rewriteSuffix: "fast because it is a dangerous thing to do.",
        rewriteVi: "Mọi người không nên lái xe [quá] nhanh vì đó là điều nguy hiểm.",
        answer: "too",
        altAnswers: ["too", "so"],
        options: ["too", "enough", "more", "many"],
        explanation: "'faster than they should' (nhanh quá mức nên làm) = 'too fast' (quá nhanh)."
      },
      {
        qNum: 3,
        original: "3. No other job in the world is as exciting as being a scientist.",
        originalVi: "Không công việc nào khác trên thế giới thú vị bằng làm nhà khoa học.",
        rewritePrefix: "Being a scientist is",
        rewriteSuffix: "exciting job in the world.",
        rewriteVi: "Làm nhà khoa học là công việc thú vị [nhất] trên thế giới.",
        answer: "the most",
        altAnswers: ["the most"],
        options: ["the most", "more", "most", "as"],
        explanation: "Không việc gì thú vị bằng = Thú vị nhất thế giới -> So sánh nhất của tính từ dài 'exciting': 'the most exciting job'."
      },
      {
        qNum: 4,
        original: "4. I enjoy working outside on my laptop when it’s sunny.",
        originalVi: "Tôi thích làm việc ngoài trời trên laptop khi trời nắng.",
        rewritePrefix: "I am",
        rewriteSuffix: "in working outside on my laptop when it’s sunny.",
        rewriteVi: "Tôi [hứng thú/thích] làm việc ngoài trời trên laptop khi trời nắng.",
        answer: "interested",
        altAnswers: ["interested"],
        options: ["interested", "keen", "fond", "enjoyed"],
        explanation: "Công thức số 3 trong đề cương: 'enjoy + V-ing' = 'be interested in + V-ing' (phía sau đã có sẵn giới từ 'in'!)."
      },
      {
        qNum: 5,
        original: "5. By 2008, all the classrooms at my school had computers.",
        originalVi: "Tính đến năm 2008, tất cả các phòng học ở trường tôi đều có máy tính.",
        rewritePrefix: "By 2008, there",
        rewriteSuffix: "a computer in each classroom at my school.",
        rewriteVi: "Tính đến năm 2008, [đã có] một chiếc máy tính trong mỗi phòng học ở trường tôi.",
        answer: "was",
        altAnswers: ["was"],
        options: ["was", "were", "is", "had"],
        explanation: "Quá khứ ('By 2008') + danh từ số ít 'a computer' -> Cấu trúc 'there was a computer'."
      }
    ]
  },
  {
    id: "w_p1_t8",
    title: "Practice Test 08 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. He invited some people to his party, but they couldn’t come.",
        originalVi: "Anh ấy đã mời một số người tới bữa tiệc, nhưng họ không thể đến.",
        rewritePrefix: "Some of the people",
        rewriteSuffix: "invited to his party couldn’t come.",
        rewriteVi: "Một số người [mà đã được] mời tới bữa tiệc của anh ấy không thể đến.",
        answer: "who were",
        altAnswers: ["who were", "that were", "he"],
        options: ["who were", "which were", "who is", "whom"],
        explanation: "Mệnh đề quan hệ bị động chỉ người ('people'): 'who were invited' hoặc 'that were invited'."
      },
      {
        qNum: 2,
        original: "2. Yesterday we had dinner in a restaurant. It is near the city centre.",
        originalVi: "Hôm qua chúng tôi ăn tối ở một nhà hàng. Nó nằm gần trung tâm thành phố.",
        rewritePrefix: "The restaurant",
        rewriteSuffix: "we had dinner yesterday is near the city centre.",
        rewriteVi: "Nhà hàng [nơi mà] chúng tôi ăn tối hôm qua nằm gần trung tâm thành phố.",
        answer: "where",
        altAnswers: ["where", "in which"],
        options: ["where", "which", "who", "when"],
        explanation: "Trạng từ quan hệ chỉ nơi chốn thay cho 'in a restaurant' -> Dùng 'where'."
      },
      {
        qNum: 3,
        original: "3. ‘I watched the football match two days ago.’, said my brother",
        originalVi: "'Anh đã xem trận bóng đá cách đây 2 ngày', anh trai tôi nói.",
        rewritePrefix: "My brother told me that",
        rewriteSuffix: "the football match two days before.",
        rewriteVi: "Anh trai tôi bảo tôi rằng [anh ấy đã xem] trận bóng đá 2 ngày trước đó.",
        answer: "he had watched",
        altAnswers: ["he had watched", "he'd watched", "he’d watched"],
        options: ["he had watched", "he watched", "I had watched", "he has watched"],
        explanation: "Câu gián tiếp: Đổi 'I' -> 'he', lùi thì Quá khứ đơn ('watched') -> Quá khứ hoàn thành ('had watched') -> 'he had watched'."
      },
      {
        qNum: 4,
        original: "4. My husband went to work before I got home.",
        originalVi: "Chồng tôi đã đi làm trước khi tôi về đến nhà.",
        rewritePrefix: "When I got home, my husband had already",
        rewriteSuffix: "work.",
        rewriteVi: "Khi tôi về đến nhà, chồng tôi đã [đi] làm rồi.",
        answer: "gone to",
        altAnswers: ["gone to"],
        options: ["gone to", "went to", "go to", "been"],
        explanation: "Sau 'had already' cần V3 của 'went to' là 'gone to' -> 'had already gone to work'."
      },
      {
        qNum: 5,
        original: "5. My brother hadn’t remembered to invite his friends, so none of them came to the party.",
        originalVi: "Anh trai tôi đã không nhớ mời bạn bè, nên không ai đến dự tiệc.",
        rewritePrefix: "None of my brother’s friends came to his party because he",
        rewriteSuffix: "to send invitations to them.",
        rewriteVi: "Không ai trong số bạn của anh trai tôi đến tiệc vì anh ấy [đã quên] gửi thiệp mời cho họ.",
        answer: "had forgotten",
        altAnswers: ["had forgotten", "forgot"],
        options: ["had forgotten", "has forgotten", "was forgetting", "forgets"],
        explanation: "'hadn't remembered' (đã không nhớ - thì quá khứ hoàn thành) = 'had forgotten' (đã quên)."
      }
    ]
  },
  {
    id: "w_p1_t9",
    title: "Practice Test 09 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Mum said she could help me with the shopping.",
        originalVi: "Mẹ nói mẹ có thể giúp tôi đi mua sắm.",
        rewritePrefix: "‘I",
        rewriteSuffix: "with the shopping,’ said my mum.",
        rewriteVi: "'Mẹ [có thể giúp con] đi mua sắm', mẹ tôi nói.",
        answer: "can help you",
        altAnswers: ["can help you"],
        options: ["can help you", "could help me", "can help me", "will help me"],
        explanation: "Chuyển từ câu gián tiếp ngược về câu trực tiếp trong ngoặc kép: 'could' -> 'can', 'me' -> 'you' -> 'I can help you'."
      },
      {
        qNum: 2,
        original: "2. My grandparents said they weren’t going because it was raining.",
        originalVi: "Ông bà tôi nói rằng ông bà sẽ không đi vì trời đang mưa.",
        rewritePrefix: "‘We",
        rewriteSuffix: "going because it is raining,’ said my grandparents.",
        rewriteVi: "'Ông bà [không] đi đâu vì trời đang mưa', ông bà tôi nói.",
        answer: "aren't",
        altAnswers: ["are not", "aren't", "aren’t"],
        options: ["aren't", "weren't", "don't", "won't"],
        explanation: "Chuyển câu gián tiếp ('they weren't going') về trực tiếp ('We ... going'): 'weren't' -> 'aren't' (hoặc 'are not')."
      },
      {
        qNum: 3,
        original: "3. I asked my cousin Poppy if she’d look after my dog.",
        originalVi: "Tôi đã hỏi chị họ Poppy liệu chị ấy có thể trông giúp con chó của tôi không.",
        rewritePrefix: "‘Poppy,",
        rewriteSuffix: "look after my dog?’ I asked.",
        rewriteVi: "'Poppy ơi, [bạn có thể / bạn sẽ] trông giúp con chó của mình nhé?' tôi hỏi.",
        answer: "will you",
        altAnswers: ["can you", "will you", "would you", "could you"],
        options: ["will you", "do you", "are you", "did you"],
        explanation: "'if she'd look after' (she would) chuyển về câu hỏi trực tiếp nhờ vả: 'will you' hoặc 'can you'."
      },
      {
        qNum: 4,
        original: "4. Noah was pleased to hear he was the winner of the animal photography competition.",
        originalVi: "Noah rất vui khi nghe tin cậu là người chiến thắng cuộc thi nhiếp ảnh động vật.",
        rewritePrefix: "Noah was pleased to hear that",
        rewriteSuffix: "won the animal photography competition.",
        rewriteVi: "Noah rất vui khi nghe tin rằng [cậu ấy đã] thắng cuộc thi nhiếp ảnh động vật.",
        answer: "he had",
        altAnswers: ["he had", "he'd", "he’d", "he had won"],
        options: ["he had", "he has", "he was", "he"],
        explanation: "Lưu ý: Phía sau chỗ trống đã có sẵn chữ 'won', nên điền 'he had' (hoặc trong Key đề cương ghi cả cụm 'he had won' - máy chấm web chấp nhận cả 'he had' và 'he had won'!)."
      },
      {
        qNum: 5,
        original: "5. It was Rosie’s first visit to a zoo, so she was very excited.",
        originalVi: "Đó là lần đầu tiên Rosie đi thăm sở thú, nên cô bé rất hào hứng.",
        rewritePrefix: "Rosie",
        rewriteSuffix: "a zoo before, so she was very excited.",
        rewriteVi: "Rosie [chưa từng đến thăm] sở thú trước đây, nên cô bé rất hào hứng.",
        answer: "hadn't been to",
        altAnswers: ["hadn't been to", "hadn’t been to", "hadn't visited", "hadn’t visited", "had not visited", "hadn't gone to", "hadn’t gone to"],
        options: ["hadn't been to", "hasn't been to", "didn't go to", "wasn't in"],
        explanation: "Lần đầu tiên trong quá khứ ('It was... first visit') = Trước đó chưa từng đến ('hadn't been to' / 'hadn't visited' / 'hadn't gone to')."
      }
    ]
  },
  {
    id: "w_p1_t10",
    title: "Practice Test 10 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        original: "1. Harper Lee wrote To Kill a Mockingbird in 1957.",
        originalVi: "Harper Lee đã viết cuốn Giết con chim nhại vào năm 1957.",
        rewritePrefix: "To Kill a Mockingbird",
        rewriteSuffix: "Harper Lee in 1957.",
        rewriteVi: "Cuốn Giết con chim nhại [đã được viết bởi] Harper Lee vào năm 1957.",
        answer: "was written by",
        altAnswers: ["was written by"],
        options: ["was written by", "were written by", "is written by", "wrote by"],
        explanation: "Bị động quá khứ đơn ('wrote in 1957'), chủ ngữ là 1 tác phẩm số ít -> 'was written by'."
      },
      {
        qNum: 2,
        original: "2. It took us more than 3 hours to discover the inner Hanoi.",
        originalVi: "Chúng tôi mất hơn 3 tiếng để khám phá nội thành Hà Nội.",
        rewritePrefix: "We spent more than 3 hours",
        rewriteSuffix: "the inner Hanoi.",
        rewriteVi: "Chúng tôi đã dành hơn 3 tiếng [để khám phá] nội thành Hà Nội.",
        answer: "discovering",
        altAnswers: ["discovering"],
        options: ["discovering", "to discover", "discover", "discovered"],
        explanation: "Công thức số 1 trong đề cương: 'It took sb (time) to V' = 'S + spent (time) + V-ing' -> 'discovering'."
      },
      {
        qNum: 3,
        original: "3. The pupils said to their teacher “Please give us better marks”.",
        originalVi: "Học sinh nói với giáo viên: 'Làm ơn cho chúng em điểm cao hơn ạ'.",
        rewritePrefix: "The pupils asked their teacher",
        rewriteSuffix: "better marks.",
        rewriteVi: "Học sinh xin giáo viên [cho họ] điểm cao hơn.",
        answer: "to give them",
        altAnswers: ["to give them"],
        options: ["to give them", "giving them", "to give us", "give them"],
        explanation: "Câu cầu khiến gián tiếp: 'asked sb + to V', đổi 'us' -> 'them' -> 'to give them'."
      },
      {
        qNum: 4,
        original: "4. “You can’t go out until you finish your homework.”",
        originalVi: "'Các con không được ra ngoài cho đến khi làm xong bài tập về nhà.'",
        rewritePrefix: "He told us that we couldn’t go out until",
        rewriteSuffix: "our homework.",
        rewriteVi: "Ông ấy bảo chúng tôi rằng chúng tôi không được ra ngoài cho đến khi [chúng tôi làm xong] bài tập.",
        answer: "we finished",
        altAnswers: ["we finished", "we had finished"],
        options: ["we finished", "you finished", "we finish", "finished"],
        explanation: "Câu gián tiếp: đổi 'you' -> 'we', lùi thì 'finish' -> 'finished' (hoặc 'had finished') -> 'we finished'."
      },
      {
        qNum: 5,
        original: "5. Mary said “I cannot go to the cinema with you, John”.",
        originalVi: "Mary nói: 'Mình không thể đi xem phim với bạn được, John à'.",
        rewritePrefix: "Mary said to John that she",
        rewriteSuffix: "to the cinema with him.",
        rewriteVi: "Mary nói với John rằng cô ấy [không thể đi] xem phim với anh ấy.",
        answer: "couldn't go",
        altAnswers: ["couldn't go", "couldn’t go", "could not go"],
        options: ["couldn't go", "can't go", "not go", "didn't go"],
        explanation: "Câu gián tiếp: lùi thì 'cannot go' -> 'couldn't go'."
      }
    ]
  }
];

// ==================== PART 2: 10 ĐỀ VIẾT EMAIL (80 - 90 TỪ TRỞ LÊN) ====================
const WRITING_PART2_TESTS = [
  {
    id: "w_p2_t1",
    title: "Đề Email 01: Hỏi bạn George chỗ mua quần áo rẻ (Informal Email)",
    type: "Thư thân mật (Informal)",
    minWords: 80,
    prompt: "You want to buy some clothes in an English city. Write an email to your English friend, George. In your email, you should:\n• Ask George where to buy cheap clothes\n• Ask George how to get there\n• Ask what time the store opens and closes.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn mua quần áo ở một thành phố nước Anh. Hãy viết email cho người bạn Anh tên là George:\n• Hỏi George nơi mua quần áo giá rẻ\n• Hỏi George cách đi đến đó bằng phương tiện gì\n• Hỏi mấy giờ cửa hàng mở cửa và đóng cửa.",
    sampleEasy: "Dear George,\nHow are you doing? I hope everything is going well with you. Next weekend, I am going to visit your city and I really want to buy some new clothes for the winter, such as warm jackets and nice jeans. However, I am a student, so I want to save money. Could you tell me where I can buy cheap clothes in the city centre? Also, how can I get there from the train station by bus? Finally, what time does the store open in the morning and close in the evening?\nLooking forward to your reply.\nBest wishes,\nAlex",
    sampleEasyVi: "Chào George,\nDạo này bạn khỏe không? Mình hy vọng mọi việc với bạn vẫn tốt đẹp. Cuối tuần tới mình sẽ tới thăm thành phố của bạn và mình rất muốn mua thêm ít quần áo mới cho mùa đông, như áo khoác ấm và quần bò. Tuy nhiên mình vẫn là sinh viên nên muốn tiết kiệm tiền. Bạn có thể chỉ cho mình nơi mua quần áo giá rẻ ở trung tâm thành phố được không? Ngoài ra, mình có thể đi xe buýt từ ga tàu đến đó bằng cách nào? Cuối cùng, cửa hàng mở cửa lúc mấy giờ sáng và đóng cửa lúc mấy giờ tối?\nMong sớm nhận được hồi âm của bạn.\nThân mến, Alex (102 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear George", "cheap clothes", "get there", "open", "close"]
  },
  {
    id: "w_p2_t2",
    title: "Đề Email 02: Rủ Sarah tổ chức tiệc sinh nhật bất ngờ (Informal Email)",
    type: "Thư thân mật (Informal)",
    minWords: 80,
    prompt: "You want to plan a surprise birthday party for your friend. Write an email to another friend, Sarah, to invite her and ask for her help with the surprise party. In your email, you should:\n• Explain your plan to organize a surprise birthday party.\n• Invite Sarah to the party.\n• Ask if she can help with decorations or food.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn lập kế hoạch tổ chức bữa tiệc sinh nhật bất ngờ cho một người bạn. Hãy viết email cho Sarah để mời cô ấy và nhờ giúp đỡ:\n• Giải thích kế hoạch tổ chức tiệc sinh nhật bất ngờ.\n• Mời Sarah đến dự tiệc.\n• Hỏi xem cô ấy có thể giúp trang trí hoặc chuẩn bị đồ ăn không.",
    sampleEasy: "Dear Sarah,\nHow are you? I am writing a quick message to tell you about my plan for a surprise birthday party for David next Saturday evening at my house. All of our close friends will be there, and we want to make him really happy. Would you like to come to the party at 6 p.m.? Also, I have a lot of things to prepare, so could you arrive an hour early to help me with the balloons, decorations, or delicious food and drinks? Please keep this a secret!\nSee you soon.\nBest wishes,\nJoshua",
    sampleEasyVi: "Chào Sarah,\nBạn khỏe không? Mình viết tin nhắn nhanh để kể cho bạn về kế hoạch tổ chức tiệc sinh nhật bất ngờ cho David vào tối thứ Bảy tới tại nhà mình. Tất cả bạn thân của chúng ta sẽ có mặt và bọn mình muốn làm cậu ấy thật vui. Bạn có muốn đến dự tiệc lúc 6 giờ tối không? Ngoài ra, mình có nhiều thứ phải chuẩn bị, nên bạn có thể đến sớm một tiếng để giúp mình trang trí bóng bay hoặc chuẩn bị đồ ăn ngon và đồ uống không? Nhớ giữ bí mật nhé!\nHẹn sớm gặp bạn.\nThân mến, Joshua (96 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Sarah", "birthday party", "come", "help", "food"]
  },
  {
    id: "w_p2_t3",
    title: "Đề Email 03: Rủ Sarah đi du lịch thành phố cuối tuần (Weekend city break)",
    type: "Thư thân mật (Informal)",
    minWords: 80,
    prompt: "You want to plan a weekend city break with your friends. Write an email to your friend, Sarah, to invite her and discuss the details of the trip. In your email, you should:\n• Explain your plan for the weekend city break.\n• Invite Sarah to join you and your friends.\n• Discuss possible dates and destination ideas.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn lên kế hoạch đi chơi ngắn ngày cuối tuần ở một thành phố cùng nhóm bạn. Viết email cho Sarah:\n• Nêu kế hoạch đi chơi cuối tuần.\n• Mời Sarah tham gia cùng bạn và nhóm bạn.\n• Thảo luận về ngày đi và ý tưởng địa điểm đến.",
    sampleEasy: "Dear Sarah,\nHow are things going? After finishing our exams, my friends and I are planning a relaxing weekend city break together. We want to visit famous places, take nice photos, and try some delicious local street food. Would you like to join us for this exciting trip? We are thinking about leaving on Friday evening and returning on Sunday night. As for the destination, we could go to Da Nang next Saturday or choose Hue instead. What do you think about these dates and destination ideas?\nWrite back soon.\nBest wishes,\nAlex",
    sampleEasyVi: "Chào Sarah,\nMọi việc thế nào rồi? Sau khi thi xong, mình và nhóm bạn đang lên kế hoạch đi chơi thành phố cuối tuần để thư giãn cùng nhau. Bọn mình muốn tham quan các địa điểm nổi tiếng, chụp ảnh đẹp và thưởng thức đồ ăn đường phố ngon. Bạn có muốn tham gia chuyến đi thú vị này cùng bọn mình không? Bọn mình định đi từ tối thứ Sáu và về tối Chủ nhật. Về điểm đến, chúng ta có thể đi Đà Nẵng vào thứ Bảy tới hoặc chọn Huế. Bạn nghĩ sao về ngày đi và các ý tưởng điểm đến này?\nHồi âm sớm nhé.\nThân mến, Alex (93 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Sarah", "weekend", "join", "Saturday"]
  },
  {
    id: "w_p2_t4",
    title: "Đề Email 04: Giới thiệu cuốn sách mới đọc cho bạn John (Informal Email)",
    type: "Thư thân mật (Informal)",
    minWords: 80,
    prompt: "You want to recommend a new book you've recently read to your friend. Write an email to your friend, John, to share your thoughts about the book. In your email, you should:\n• Introduce the book and its author\n• Explain why you enjoyed the book\n• Recommend that John read it and ask if he'd like to borrow your copy.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn giới thiệu một cuốn sách mới đọc gần đây cho bạn của mình. Viết email cho John:\n• Giới thiệu tên cuốn sách và tác giả.\n• Giải thích tại sao bạn thích cuốn sách đó.\n• Khuyên John nên đọc và hỏi xem cậu ấy có muốn mượn cuốn sách của bạn không.",
    sampleEasy: "Dear John,\nHow have you been? I know you love adventure stories, so I am writing to tell you about a wonderful book I have just read called Harry Potter by the famous author J.K. Rowling. It is about a young boy who learns magic at a special school. I really enjoyed the book because the story is very exciting, funny, and teaches great lessons about true friendship. I strongly think you should read it when you have free time. Would you like to borrow my copy this weekend?\nSee you soon.\nBest wishes,\nAlex",
    sampleEasyVi: "Chào John,\nDạo này bạn thế nào? Mình biết bạn thích truyện phiêu lưu nên mình viết thư kể cho bạn về một cuốn sách tuyệt vời mình vừa đọc tên là Harry Potter của nữ tác giả nổi tiếng J.K. Rowling. Sách kể về một cậu bé học phép thuật tại ngôi trường đặc biệt. Mình rất thích cuốn sách vì câu chuyện vô cùng hấp dẫn, vui nhộn và dạy những bài học hay về tình bạn chân thành. Mình rất khuyên bạn nên đọc nó khi rảnh. Cuối tuần này bạn có muốn mượn cuốn sách của mình không?\nHẹn sớm gặp bạn.\nThân mến, Alex (95 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear John", "book", "enjoyed", "read", "borrow"]
  },
  {
    id: "w_p2_t5",
    title: "Đề Email 05: Xin lời khuyên làm vườn từ hàng xóm Mr. Smith (Semi-formal Email)",
    type: "Thư lịch sự gửi hàng xóm (Formal / Semi-formal)",
    minWords: 80,
    prompt: "You want to ask your neighbor, Mr. Smith, for some gardening tips. Write an email to Mr. Smith to request his advice on gardening. In your email, you should:\n• Mention your interest in gardening.\n• Explain that you've heard he's an experienced gardener.\n• Ask if he could share some tips or advice to help you with your garden.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn xin bác hàng xóm Mr. Smith một vài mẹo làm vườn. Trong email, bạn cần:\n• Nêu sự yêu thích của bạn với việc làm vườn.\n• Nói rằng bạn nghe nói bác ấy là người làm vườn rất có kinh nghiệm.\n• Hỏi xem bác ấy có thể chia sẻ vài mẹo hoặc lời khuyên giúp khu vườn của bạn không.",
    sampleEasy: "Dear Mr. Smith,\nI hope you and your family are doing well. Recently, I have become very interested in gardening because I want to grow fresh vegetables and colorful flowers behind my house. However, I am still a beginner and my plants do not look very healthy. I heard from our neighbors that you are an experienced gardener with the most beautiful garden on our street. Could you please share some simple tips and helpful advice on watering and soil care to help me improve my small garden?\nThank you very much for your kindness.\nYours sincerely,\nDavid Lee",
    sampleEasyVi: "Kính gửi bác Smith,\nCháu hy vọng bác và gia đình vẫn khỏe mạnh. Gần đây cháu rất thích việc làm vườn vì muốn tự trồng rau sạch và hoa tươi sau nhà. Tuy nhiên cháu vẫn là người mới nên cây cối trông chưa được khỏe lắm. Cháu nghe hàng xóm nói bác là người làm vườn rất giàu kinh nghiệm với khu vườn đẹp nhất khu phố mình. Bác có thể vui lòng chia sẻ vài mẹo đơn giản và lời khuyên hữu ích về cách tưới nước và chăm đất để giúp khu vườn nhỏ của cháu tốt hơn không ạ?\nCháu cảm ơn sự tốt bụng của bác rất nhiều.\nTrân trọng, David Lee (99 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Mr. Smith", "gardening", "experienced", "tips", "advice"]
  },
  {
    id: "w_p2_t6",
    title: "Đề Email 06: Hỏi thông tin tuyển dụng việc làm gửi HR Manager (Formal Email)",
    type: "Thư trang trọng (Formal)",
    minWords: 80,
    prompt: "You want to inquire about a job opening at a local company. Write an email to the HR manager of the company expressing your interest and asking for more information about the position. In your email, you should:\n• Introduce yourself briefly and mention your interest in the company.\n• State that you heard about the job opening and would like more details.\n• Ask for information regarding job responsibilities, qualifications, and the application process.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn hỏi thông tin về vị trí tuyển dụng tại một công ty địa phương. Viết email cho Trưởng phòng Nhân sự (HR Manager):\n• Giới thiệu ngắn gọn bản thân và sự quan tâm tới công ty.\n• Nêu rằng bạn biết tin tuyển dụng và muốn hỏi thêm chi tiết.\n• Hỏi thông tin về mô tả công việc, bằng cấp yêu cầu và quy trình nộp đơn.",
    sampleEasy: "Dear HR Manager,\nMy name is David Lee, and I am a final-year university student. I am writing to express my strong interest in working at your company because it has a great reputation in our city. Yesterday, I heard about the part-time office assistant job opening on your website and would like to ask for more details. Could you please send me clear information regarding the daily job responsibilities, required qualifications, and the application process, including the deadline?\nThank you for your time, and I look forward to hearing from you.\nYours faithfully,\nDavid Lee",
    sampleEasyVi: "Kính gửi Trưởng phòng Nhân sự,\nTôi tên là David Lee, hiện là sinh viên năm cuối đại học. Tôi viết email này để bày tỏ sự quan tâm sâu sắc tới việc làm việc tại quý công ty vì công ty có uy tín rất tốt tại thành phố. Hôm qua, tôi biết tin tuyển dụng vị trí trợ lý văn phòng bán thời gian trên trang web và muốn hỏi thêm chi tiết. Xin vui lòng gửi cho tôi thông tin rõ ràng về trách nhiệm công việc hàng ngày, bằng cấp yêu cầu và quy trình ứng tuyển, bao gồm cả hạn chót nộp hồ sơ.\nCảm ơn thời gian của Ngài và rất mong sớm nhận được phản hồi.\nTrân trọng, David Lee (96 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear HR Manager", "interested", "job", "qualifications", "application"]
  },
  {
    id: "w_p2_t7",
    title: "Đề Email 07: Thư cảm ơn giáo viên Tiếng Anh (Formal Email)",
    type: "Thư trang trọng gửi thầy/cô giáo (Formal)",
    minWords: 80,
    prompt: "You want to thank your English teacher for helping you improve your language skills. Write an email to your English teacher expressing your gratitude. In your email, you should:\n• Begin by addressing your teacher and mentioning the class you're in.\n• Express your appreciation for their teaching and support.\n• Share some specific ways in which your English has improved.\n• Conclude by thanking them again for their help.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn cảm ơn giáo viên tiếng Anh vì đã giúp bạn cải thiện kỹ năng ngôn ngữ. Trong email cần:\n• Chào thầy/cô và nêu tên lớp bạn đang học.\n• Bày tỏ sự biết ơn đối với sự giảng dạy và hỗ trợ của thầy/cô.\n• Nêu cụ thể tiếng Anh của bạn đã tiến bộ thế nào (ví dụ: kỹ năng nói và viết).\n• Kết thư bằng lời cảm ơn một lần nữa.",
    sampleEasy: "Dear Mrs. Smith,\nI hope you are having a wonderful week. I am David Lee, a student in your B1 English class every Tuesday and Thursday morning. I am writing this email to express my sincere appreciation for your great teaching and patient support throughout this semester. Thanks to your interesting lessons and helpful feedback, my English skills have improved a lot. Now I can speak more confidently in class, remember more new vocabulary, and write emails with fewer grammar mistakes. Thank you again for all your kind help and hard work!\nYours sincerely,\nDavid Lee",
    sampleEasyVi: "Kính gửi cô Smith,\nEm hy vọng cô đang có một tuần thật vui vẻ. Em là David Lee, học viên lớp tiếng Anh B1 sáng thứ Ba và thứ Năm của cô. Em viết email này để bày tỏ lòng biết ơn chân thành đối với sự giảng dạy tuyệt vời và sự hỗ trợ kiên nhẫn của cô suốt học kỳ vừa qua. Nhờ những bài giảng thú vị và nhận xét tận tâm của cô, kỹ năng tiếng Anh của em đã tiến bộ rất nhiều. Giờ đây em có thể nói tự tin hơn trên lớp, nhớ nhiều từ vựng mới và viết email ít lỗi ngữ pháp hơn. Một lần nữa em xin cảm ơn sự giúp đỡ và công sức của cô!\nTrân trọng, David Lee (96 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear", "class", "thank", "teaching", "improved"]
  },
  {
    id: "w_p2_t8",
    title: "Đề Email 08: Mời bạn Emma tham gia sự kiện từ thiện (Informal Email)",
    type: "Thư thân mật (Informal)",
    minWords: 80,
    prompt: "You want to invite your friend to a local charity event. Write an email to your friend, Emma, inviting her to join you at the event. In your email, you should:\n• Start by addressing Emma and mentioning your upcoming charity event.\n• Explain the purpose of the event and why it's important to you.\n• Provide details such as the date, time, and location of the event.\n• Express your hope that she can attend and join you in supporting the cause.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn mời người bạn tên Emma tham gia một sự kiện từ thiện ở địa phương:\n• Chào Emma và nhắc tới sự kiện từ thiện sắp diễn ra.\n• Giải thích mục đích sự kiện (quyên góp giúp trẻ em nghèo) và vì sao nó quan trọng.\n• Nêu rõ ngày, giờ và địa điểm tổ chức.\n• Hy vọng cô ấy có thể tham dự cùng bạn.",
    sampleEasy: "Dear Emma,\nHow are you? I am writing to invite you to an upcoming local charity event that our school club is organizing. The purpose of the event is to sell handmade cakes and raise money to buy books and warm clothes for poor children. This project is very important to me because I want to help young students have a better life. The event will take place this Sunday from 9 a.m. to 4 p.m. in the City Park. I really hope you can attend and join me in supporting this meaningful cause!\nBest wishes,\nAlex",
    sampleEasyVi: "Chào Emma,\nBạn khỏe không? Mình viết thư này để mời bạn tham gia sự kiện từ thiện địa phương sắp diễn ra do câu lạc bộ trường mình tổ chức. Mục đích của sự kiện là bán bánh tự làm và quyên góp tiền mua sách vở cùng quần áo ấm cho trẻ em nghèo. Dự án này rất quan trọng với mình vì mình muốn giúp các em nhỏ có cuộc sống tốt đẹp hơn. Sự kiện sẽ diễn ra vào Chủ nhật này từ 9 giờ sáng đến 4 giờ chiều tại Công viên Thành phố. Mình rất hy vọng bạn có thể tham dự và cùng mình ủng hộ hoạt động ý nghĩa này!\nThân mến, Alex (97 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Emma", "charity event", "Sunday", "Park", "hope"]
  },
  {
    id: "w_p2_t9",
    title: "Đề Email 09: Xin sếp Mr. Johnson nghỉ phép vì việc gia đình (Formal Email)",
    type: "Thư trang trọng gửi cấp trên (Formal)",
    minWords: 80,
    prompt: "You want to request time off from your supervisor for a family event. Write an email to your supervisor, Mr. Johnson, to ask for a few days off. In your email, you should:\n• Begin by addressing Mr. Johnson and briefly explaining the family event.\n• State the dates you need time off and the reason for your request.\n• Mention any steps you will take to ensure work continuity during your absence.\n• Conclude by expressing your gratitude for considering your request.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn xin sếp (Mr. Johnson) nghỉ phép vài ngày để dự sự kiện gia đình:\n• Chào ông Johnson và giải thích ngắn gọn sự kiện gia đình (đám cưới chị gái).\n• Nêu rõ ngày xin nghỉ và lý do.\n• Nêu cách đảm bảo công việc không bị gián đoạn khi bạn vắng mặt (bàn giao cho đồng nghiệp).\n• Cảm ơn sếp đã xem xét yêu cầu.",
    sampleEasy: "Dear Mr. Johnson,\nI am writing to request two days off for an important family event. My older sister is getting married next week, and the wedding will take place in my hometown. Therefore, I would like to take leave on Monday and Tuesday, May 12 and 13, so that I can travel back home and help my family prepare. To ensure work continuity during my absence, I have already finished my weekly report and my colleague Tom has agreed to cover my urgent tasks. I will also check my emails daily. Thank you very much for considering my request.\nYours sincerely,\nDavid Lee",
    sampleEasyVi: "Kính gửi ông Johnson,\nTôi viết thư này để xin nghỉ phép hai ngày cho một sự kiện gia đình quan trọng. Chị gái tôi sẽ kết hôn vào tuần tới và đám cưới diễn ra tại quê nhà tôi. Vì vậy, tôi muốn xin nghỉ phép vào thứ Hai và thứ Ba ngày 12 và 13 tháng 5 để về quê giúp gia đình chuẩn bị. Để đảm bảo công việc liên tục trong thời gian tôi vắng mặt, tôi đã hoàn thành báo cáo tuần và đồng nghiệp Tom đã đồng ý hỗ trợ các việc gấp. Tôi cũng sẽ kiểm tra email hàng ngày. Xin chân thành cảm ơn ông đã xem xét yêu cầu của tôi.\nTrân trọng, David Lee (104 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Mr. Johnson", "days off", "family", "work", "Thank you"]
  },
  {
    id: "w_p2_t10",
    title: "Đề Email 10: Xin phép chủ nhà Mr. Anderson nuôi thú cưng nhỏ (Formal Email)",
    type: "Thư trang trọng gửi chủ nhà (Formal)",
    minWords: 80,
    prompt: "You want to ask your landlord for permission to have a small pet in your apartment. Write an email to your landlord, Mr. Anderson, to request permission. In your email, you should:\n• Begin by addressing Mr. Anderson and mentioning your current living situation.\n• Explain your desire to have a small pet and the type of pet you're considering.\n• Assure your landlord that you will take full responsibility for the pet and address any concerns he may have.\n• Conclude by asking for his approval and expressing your appreciation for his consideration.\nWrite 80-90 words or more on your answer sheet.",
    promptVi: "Bạn muốn xin chủ nhà (Mr. Anderson) cho phép nuôi một con thú cưng nhỏ trong căn hộ:\n• Chào ông Anderson và nêu số phòng căn hộ bạn đang thuê.\n• Bày tỏ mong muốn nuôi thú cưng nhỏ và nói rõ đó là con gì (một chú mèo nhỏ).\n• Cam đoan sẽ chịu hoàn toàn trách nhiệm giữ vệ sinh và trật tự.\n• Mong ông chấp thuận và cảm ơn sự xem xét của ông.",
    sampleEasy: "Dear Mr. Anderson,\nI hope you are doing well. I am David Lee, and I have been living happily in apartment 302 for over a year. I am writing to ask for your permission to keep a small pet in my flat. I am considering adopting a quiet, friendly cat because I live alone and would love some company. I assure you that I will take full responsibility for the pet. I will keep the apartment clean, prevent any damage to the furniture, and ensure there is no noise for neighbors. Thank you very much for your consideration, and I hope for your approval.\nYours sincerely,\nDavid Lee",
    sampleEasyVi: "Kính gửi ông Anderson,\nTôi hy vọng ông vẫn khỏe. Tôi là David Lee, người đã sống vui vẻ tại căn hộ 302 hơn một năm nay. Tôi viết thư này để xin phép ông cho tôi nuôi một thú cưng nhỏ trong căn hộ. Tôi đang cân nhắc nhận nuôi một chú mèo nhỏ hiền lành, ít kêu vì tôi sống một mình và rất muốn có bạn đồng hành. Tôi cam đoan sẽ chịu hoàn toàn trách nhiệm về thú cưng. Tôi sẽ giữ căn hộ sạch sẽ, không làm hư hại đồ đạc và đảm bảo không gây ồn ào cho hàng xóm. Xin cảm ơn ông rất nhiều vì đã xem xét và tôi rất mong nhận được sự đồng ý.\nTrân trọng, David Lee (108 từ - đạt chuẩn 80-90+ từ!)",
    keywords: ["Dear Mr. Anderson", "apartment", "pet", "responsibility", "Thank you"]
  }
];

// ==================== PART 3: 10 ĐỀ VIẾT ĐOẠN VĂN (120 - 200 TỪ THEO TỪNG ĐỀ) - HỌC 1 ĐƯỢC 2 (VIẾT PART 3 = NÓI PART 2) ====================
const WRITING_PART3_TESTS = [
  {
    id: "w_p3_t1",
    title: "Đề Đoạn Văn 01 (Trùng Đề Nói 01): Cách giữ gìn sức khỏe và vóc dáng (How to stay healthy and keep fit)",
    minWords: 150,
    prompt: "Write a paragraph about how to stay healthy and keep fit. Write in at least 150 - 200 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 150 - 200 từ về cách giữ gìn sức khỏe và giữ dáng (How to stay healthy and keep fit).",
    sampleEasy: "Staying healthy and keeping fit are very important in our daily life because good health helps us study and work better every day. There are three simple ways to have good health: a balanced diet, regular exercise, and good sleeping habits. Firstly, we should eat healthy food every day. We need to eat a lot of fresh vegetables, fruits, fish, and drink two liters of water a day. We should also avoid fast food, fried chicken, and sweet soft drinks because they contain too much fat and sugar, which are bad for our health. Secondly, doing exercise regularly helps us stay strong, feel energetic, and control our weight. For example, we can go jogging, go swimming, ride a bicycle, or play badminton with friends for thirty minutes every morning. Thirdly, mental health and good sleep are also essential for our body. We should sleep about eight hours a night and go to bed early before eleven o'clock. Listening to music, reading books, or talking with family and friends also helps us reduce stress after a hard day. In conclusion, having a healthy lifestyle makes us happier and helps us enjoy our life better.",
    sampleEasyVi: "Giữ gìn sức khỏe và vóc dáng là vô cùng quan trọng trong cuộc sống hàng ngày vì sức khỏe tốt giúp chúng ta học tập và làm việc hiệu quả hơn mỗi ngày. Có ba cách đơn giản để có sức khỏe tốt: chế độ ăn cân bằng, tập thể dục đều đặn và thói quen ngủ tốt. Thứ nhất (Firstly), chúng ta nên ăn thực phẩm lành mạnh mỗi ngày. Chúng ta cần ăn nhiều rau xanh, trái cây, cá và uống 2 lít nước mỗi ngày. Chúng ta cũng nên tránh đồ ăn nhanh, gà rán và nước ngọt có ga vì chúng chứa quá nhiều dầu mỡ và đường, không tốt cho sức khỏe. Thứ hai (Secondly), tập thể dục thường xuyên giúp chúng ta khỏe mạnh, tràn đầy năng lượng và kiểm soát cân nặng. Ví dụ, chúng ta có thể chạy bộ, đi bơi, đạp xe hoặc chơi cầu lông với bạn bè 30 phút mỗi sáng. Thứ ba (Thirdly), sức khỏe tinh thần và giấc ngủ tốt cũng rất cần thiết cho cơ thể. Chúng ta nên ngủ khoảng 8 tiếng mỗi đêm và đi ngủ sớm trước 11 giờ. Nghe nhạc, đọc sách hoặc trò chuyện với gia đình bạn bè cũng giúp giảm căng thẳng sau một ngày vất vả. Tóm lại (In conclusion), có một lối sống lành mạnh giúp chúng ta hạnh phúc hơn và tận hưởng cuộc sống tốt hơn. (193 từ - Chuẩn 150-200 từ và dùng cho cả Đề Nói số 01!)",
    vocab: [
      "stay healthy and keep fit: giữ sức khỏe và giữ dáng",
      "a balanced diet: chế độ ăn cân bằng",
      "regular exercise: tập thể dục đều đặn",
      "fresh vegetables and fruits: rau củ và trái cây tươi",
      "avoid fast food: tránh đồ ăn nhanh",
      "reduce stress: giảm căng thẳng"
    ]
  },
  {
    id: "w_p3_t2",
    title: "Đề Đoạn Văn 02 (Trùng Đề Nói 02): Một thành tựu trong cuộc sống của bạn (An achievement in your life)",
    minWords: 180,
    prompt: "Write a paragraph about an achievement in your life. It could be in sport, education, work or your personal life. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về một thành tựu trong cuộc sống mà bạn tự hào (trong thể thao, học tập, công việc hoặc cuộc sống cá nhân).",
    sampleEasy: "Passing the university entrance exam is the greatest achievement in my life, and I am very proud of it. It happened three years ago when I finished high school in my hometown. At that time, getting into my dream university was very difficult because thousands of students took the exam and the questions were quite hard. To achieve this goal, I had to work very hard every day for many months. Firstly, I made a clear study plan for each subject and attended all my classes at school on time. Secondly, I did a lot of practice tests and learned new knowledge every evening instead of playing video games or using social media too much. Sometimes I felt tired and stressed, but I never stopped trying. When I had difficult questions, I always asked my teachers and classmates for help. Finally, my hard work paid off when I received high marks and got a place at my favorite university. My parents were very happy, surprised, and proud of me. In conclusion, this achievement changed my life and taught me that if we try our best and never give up, we can achieve our biggest dreams.",
    sampleEasyVi: "Thi đỗ kỳ thi đại học là thành tựu lớn nhất trong cuộc đời tôi, và tôi rất tự hào về điều đó. Việc này diễn ra cách đây 3 năm khi tôi học xong cấp 3 ở quê nhà. Lúc đó, việc vào được trường đại học mơ ước rất khó vì hàng ngàn thí sinh cùng dự thi và đề thi khá hóc búa. Để đạt được mục tiêu này, tôi đã phải học tập rất chăm chỉ mỗi ngày suốt nhiều tháng. Thứ nhất, tôi lập kế hoạch học tập rõ ràng cho từng môn và đi học đầy đủ đúng giờ ở trường. Thứ hai, tôi làm rất nhiều đề luyện tập và học kiến thức mới mỗi buổi tối thay vì chơi game hay dùng mạng xã hội quá nhiều. Đôi lúc tôi thấy mệt mỏi và căng thẳng, nhưng tôi không bao giờ ngừng cố gắng. Khi gặp câu hỏi khó, tôi luôn nhờ thầy cô và bạn cùng lớp giảng giúp. Cuối cùng, sự nỗ lực của tôi đã được đền đáp khi tôi đạt điểm cao và đỗ vào trường đại học yêu thích. Bố mẹ tôi đã rất hạnh phúc, bất ngờ và tự hào về tôi. Tóm lại, thành tựu này đã thay đổi cuộc sống của tôi và dạy tôi rằng nếu cố gắng hết sức và không bỏ cuộc, chúng ta có thể đạt được ước mơ lớn nhất. (195 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 02!)",
    vocab: [
      "the greatest achievement: thành tựu lớn nhất",
      "be proud of: tự hào về",
      "university entrance exam: kỳ thi tuyển sinh đại học",
      "work very hard: học tập/làm việc rất chăm chỉ",
      "get a place at university: đỗ đại học",
      "never give up: không bao giờ bỏ cuộc"
    ]
  },
  {
    id: "w_p3_t3",
    title: "Đề Đoạn Văn 03 (Trùng Đề Nói 03): Cuốn sách bạn mới đọc và yêu thích (A book you've recently read)",
    minWords: 180,
    prompt: "Write a paragraph about a book you've recently read and enjoyed. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về một cuốn sách bạn mới đọc gần đây và rất thích.",
    sampleEasy: "Reading books is my favorite hobby in my free time, and a book I have recently read and really enjoyed is Harry Potter by the famous British author J.K. Rowling. I borrowed this book from my school library last month and finished it in one week. It is an exciting adventure and magic novel for both teenagers and adults. The book tells the story of a young boy named Harry Potter. After his parents died, he lived with his unkind aunt and uncle. Later, he discovered that he was a wizard and went to a famous magic school called Hogwarts. There, he made two best friends, Ron and Hermione. Together, they learned magic, helped each other, and fought bravely against bad people to protect their school. I really enjoy reading this book for several reasons. Firstly, the story is full of surprises, so I never feel bored when reading it. Secondly, it teaches me valuable lessons about friendship, love, and courage in difficult situations. Moreover, reading this book in English helps me learn many new words. In conclusion, Harry Potter is a wonderful book, and I strongly recommend it to everyone.",
    sampleEasyVi: "Đọc sách là sở thích yêu thích vào thời gian rảnh của tôi, và cuốn sách tôi mới đọc gần đây và rất thích là Harry Potter của nữ tác giả nổi tiếng người Anh J.K. Rowling. Tôi mượn cuốn sách này từ thư viện trường tháng trước và đọc xong trong một tuần. Đó là một cuốn tiểu thuyết phiêu lưu và phép thuật đầy hấp dẫn cho cả thanh thiếu niên lẫn người lớn. Cuốn sách kể câu chuyện về cậu bé tên là Harry Potter. Sau khi bố mẹ mất, cậu sống cùng gia đình dì dượng không tốt bụng. Sau đó, cậu phát hiện mình là phù thủy và đến học tại ngôi trường phép thuật nổi tiếng tên Hogwarts. Ở đó, cậu kết thân với hai người bạn tốt nhất là Ron và Hermione. Cùng nhau, họ học phép thuật, giúp đỡ lẫn nhau và dũng cảm chiến đấu chống lại kẻ xấu để bảo vệ trường học. Tôi rất thích đọc cuốn sách này vì nhiều lý do. Thứ nhất, câu chuyện đầy những điều bất ngờ nên tôi không bao giờ thấy chán. Thứ hai, sách dạy cho tôi bài học quý giá về tình bạn, tình yêu thương và lòng dũng cảm trong hoàn cảnh khó khăn. Hơn nữa, đọc sách này bằng tiếng Anh giúp tôi học thêm nhiều từ mới. Tóm lại, Harry Potter là một cuốn sách tuyệt vời và tôi rất khuyên mọi người nên đọc. (191 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 03!)",
    vocab: [
      "adventure novel: tiểu thuyết phiêu lưu",
      "tells the story of: kể câu chuyện về",
      "full of surprises: đầy bất ngờ",
      "valuable lessons: những bài học quý giá",
      "friendship and courage: tình bạn và lòng dũng cảm",
      "recommend it to everyone: giới thiệu nó cho mọi người"
    ]
  },
  {
    id: "w_p3_t4",
    title: "Đề Đoạn Văn 04 (Trùng Đề Nói 04): Môn thể thao hoặc hoạt động giải trí yêu thích (A sport or leisure activity)",
    minWords: 180,
    prompt: "Write a paragraph about a sport or leisure activity you enjoy. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về một môn thể thao hoặc hoạt động giải trí mà bạn yêu thích.",
    sampleEasy: "Playing badminton is my favorite sport and leisure activity whenever I have free time. I started playing badminton when I was ten years old with my father, and now I still play it three times a week. I usually play badminton with my close friends or my younger brother at the park near my house every afternoon after school. Sometimes, when the weather is rainy or windy, we go to an indoor sports center instead. This sport is very easy and cheap to play because we only need two rackets, a shuttlecock, and comfortable sport shoes. There are many reasons why I enjoy playing badminton so much. Firstly, it is a great way to keep fit and stay healthy. Running and hitting the shuttlecock help me burn calories, sleep better at night, and make my body stronger. Secondly, playing badminton helps me relax and reduce stress after a busy day of studying and doing homework. Finally, it gives me a good chance to spend fun time with my friends and make new friends at the park. In conclusion, badminton is a wonderful sport that brings me both good health and great happiness.",
    sampleEasyVi: "Chơi cầu lông là môn thể thao và hoạt động giải trí yêu thích nhất của tôi mỗi khi rảnh rỗi. Tôi bắt đầu chơi cầu lông từ năm 10 tuổi cùng bố, và đến nay tôi vẫn chơi 3 lần một tuần. Tôi thường đánh cầu lông với bạn thân hoặc em trai ở công viên gần nhà vào mỗi buổi chiều sau giờ học. Đôi khi trời mưa hoặc gió lớn, chúng tôi chuyển sang trung tâm thể thao trong nhà. Môn thể thao này rất dễ chơi và rẻ vì chúng tôi chỉ cần hai cây vợt, một quả cầu và đôi giày thể thao thoải mái. Có nhiều lý do khiến tôi thích chơi cầu lông đến vậy. Thứ nhất, đó là cách tuyệt vời để giữ dáng và khỏe mạnh. Việc chạy và đánh cầu giúp tôi đốt cháy calo, ngủ ngon hơn vào ban đêm và làm cơ thể dẻo dai hơn. Thứ hai, chơi cầu lông giúp tôi thư giãn và giảm căng thẳng sau một ngày học tập và làm bài tập bận rộn. Cuối cùng, nó cho tôi cơ hội vui vẻ bên bạn bè và kết thêm bạn mới ở công viên. Tóm lại, cầu lông là môn thể thao tuyệt vời mang lại cho tôi cả sức khỏe tốt lẫn niềm vui lớn. (192 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 04!)",
    vocab: [
      "playing badminton: chơi cầu lông",
      "in my free time: vào thời gian rảnh",
      "three times a week: 3 lần một tuần",
      "at the park near my house: ở công viên gần nhà",
      "keep fit and stay healthy: giữ dáng và khỏe mạnh",
      "relax and reduce stress: thư giãn và giảm căng thẳng"
    ]
  },
  {
    id: "w_p3_t5",
    title: "Đề Đoạn Văn 05 (Trùng Đề Nói 05): Bộ phim yêu thích của bạn (Your favourite film)",
    minWords: 180,
    prompt: "Write a paragraph about your favourite film. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về bộ phim yêu thích của bạn.",
    sampleEasy: "Watching movies is my favorite hobby, and my favorite film of all time is Titanic. I first watched this famous film at home on TV with my family two years ago, and I have watched it many times since then. Titanic is a romantic love story and disaster movie directed by James Cameron. The story is about two main characters, Jack and Rose. They came from very different social classes and met on a huge, beautiful ship called Titanic. Even though Rose was rich and Jack was poor, they fell deeply in love with each other. Unfortunately, the ship hit a big iceberg in the dark night and sank into the cold ocean. Jack tried his best to save Rose's life, and his true love moved millions of viewers around the world. When I watched the film, I felt very touched and even cried at the sad ending. It is my favorite film for several reasons. Firstly, the acting of the main actors is wonderful and realistic. Secondly, the music in the film, especially the song My Heart Will Go On, is very beautiful. In conclusion, Titanic is a great movie that I will never forget.",
    sampleEasyVi: "Xem phim là sở thích của tôi, và bộ phim yêu thích nhất mọi thời đại của tôi là Titanic. Lần đầu tôi xem bộ phim nổi tiếng này ở nhà trên TV cùng gia đình cách đây 2 năm, và từ đó đến nay tôi đã xem lại rất nhiều lần. Titanic là một bộ phim tình cảm lãng mạn và thảm họa do James Cameron đạo diễn. Câu chuyện kể về hai nhân vật chính là Jack và Rose. Họ đến từ hai tầng lớp xã hội rất khác nhau và gặp nhau trên con tàu khổng lồ xinh đẹp tên là Titanic. Dù Rose giàu có còn Jack nghèo khó, họ vẫn đem lòng yêu nhau say đắm. Thật không may, con tàu đâm vào tảng băng trôi trong đêm tối và chìm xuống đại dương lạnh giá. Jack đã cố hết sức để cứu mạng Rose, và tình yêu đích thực của anh làm xúc động hàng triệu khán giả khắp thế giới. Khi xem phim, tôi cảm thấy rất xúc động và thậm chí đã khóc ở đoạn kết buồn. Đây là bộ phim yêu thích của tôi vì nhiều lý do. Thứ nhất, diễn xuất của hai diễn viên chính vô cùng tuyệt vời và chân thực. Thứ hai, âm nhạc trong phim, đặc biệt là bài hát My Heart Will Go On, rất hay. Tóm lại, Titanic là một bộ phim tuyệt vời mà tôi không bao giờ quên. (196 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 05!)",
    vocab: [
      "my favorite film: bộ phim yêu thích của tôi",
      "a romantic love story: câu chuyện tình lãng mạn",
      "main characters: các nhân vật chính",
      "save her life: cứu mạng cô ấy",
      "felt very touched: cảm thấy rất xúc động",
      "wonderful acting and music: diễn xuất và âm nhạc tuyệt vời"
    ]
  },
  {
    id: "w_p3_t6",
    title: "Đề Đoạn Văn 06 (Trùng Đề Nói 06): Điều thú vị bạn thấy trên Internet / Mạng xã hội (Something interesting on the Internet)",
    minWords: 180,
    prompt: "Write a paragraph about something you found very interesting on the Internet. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về một điều rất thú vị mà bạn tìm thấy trên Internet (hoặc mạng xã hội).",
    sampleEasy: "The Internet is a great place to learn new things, and last week I found a very interesting cooking video on Facebook and YouTube. At that time, I was staying at home at the weekend and wanted to make a special birthday cake for my mother, so I searched on the Internet for help. Soon, I found a short video made by a famous young chef. In the video, he showed step by step how to make a delicious chocolate cake at home in a very simple way without an oven. I watched it twice and wrote down all the steps carefully in my notebook. I thought this video was very interesting and useful for three main reasons. Firstly, the instructions were very clear, easy to follow, and funny, so even a beginner like me could understand everything. Secondly, the ingredients like flour, eggs, milk, and sugar were cheap and easy to buy at any local market. Thirdly, thanks to this video, I made a wonderful cake for my mother by myself, and she was very happy and surprised. In conclusion, the Internet and social media help us learn many useful life skills quickly and easily.",
    sampleEasyVi: "Internet là nơi tuyệt vời để học hỏi những điều mới, và tuần trước tôi đã tìm thấy một video dạy nấu ăn rất thú vị trên Facebook và YouTube. Lúc đó, tôi đang ở nhà dịp cuối tuần và muốn tự làm một chiếc bánh sinh nhật đặc biệt tặng mẹ, nên tôi đã lên mạng tìm kiếm. Chẳng bao lâu, tôi thấy một video ngắn do một đầu bếp trẻ nổi tiếng thực hiện. Trong video, anh ấy hướng dẫn từng bước cách làm bánh kem sô-cô-la thơm ngon tại nhà cực kỳ đơn giản mà không cần lò nướng. Tôi xem đi xem lại hai lần và ghi chép cẩn thận mọi bước vào sổ tay. Tôi thấy video này rất thú vị và bổ ích vì ba lý do chính. Thứ nhất, hướng dẫn rất rõ ràng, dễ làm theo và hài hước nên ngay cả người mới như tôi cũng hiểu hết. Thứ hai, nguyên liệu như bột mì, trứng, sữa và đường rất rẻ và dễ mua ở bất kỳ khu chợ nào. Thứ ba, nhờ video này mà tôi đã tự tay làm được một chiếc bánh tuyệt vời tặng mẹ, và mẹ đã rất vui và bất ngờ. Tóm lại, Internet và mạng xã hội giúp chúng ta học được nhiều kỹ năng sống hữu ích một cách nhanh chóng và dễ dàng. (196 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 06!)",
    vocab: [
      "a cooking video: một video dạy nấu ăn",
      "on the Internet / social media: trên Internet / mạng xã hội",
      "make a birthday cake: làm bánh sinh nhật",
      "clear and easy to follow: rõ ràng và dễ làm theo",
      "useful life skills: các kỹ năng sống bổ ích"
    ]
  },
  {
    id: "w_p3_t7",
    title: "Đề Đoạn Văn 07 (Trùng Đề Nói 07): Môn học yêu thích của bạn (Your favourite subject)",
    minWords: 180,
    prompt: "Write a paragraph about your favourite subject. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về môn học yêu thích của bạn.",
    sampleEasy: "Among all the subjects at school, English is my favorite subject. I started studying English when I was in primary school, about ten years ago. At first, I found it quite difficult to remember new words, pronunciation, and grammar rules, so I sometimes got low marks. However, my English teachers were very kind, patient, and always encouraged me to practice every day. Now, I really love learning English for several important reasons. Firstly, English is an international language spoken in many countries, so it helps me communicate easily with foreign people when I travel abroad. Secondly, learning English is very enjoyable and relaxing because I can watch English movies, listen to famous pop songs, and read interesting books or news on the Internet without translation. Thirdly, English is extremely important for my future life and career. Having good English skills will help me pass my B1 exam at university, read useful study materials, and get a good job with a high salary after graduation. In conclusion, English is not only an interesting subject at school but also a very useful tool for my future success.",
    sampleEasyVi: "Trong tất cả các môn học ở trường, Tiếng Anh là môn học yêu thích nhất của tôi. Tôi bắt đầu học tiếng Anh từ khi học tiểu học, cách đây khoảng 10 năm. Ban đầu, tôi thấy khá khó nhớ từ mới, phát âm và quy tắc ngữ pháp nên đôi khi bị điểm thấp. Tuy nhiên, các thầy cô dạy tiếng Anh rất tận tâm, kiên nhẫn và luôn khuyến khích tôi luyện tập mỗi ngày. Bây giờ, tôi thực sự yêu thích việc học tiếng Anh vì nhiều lý do quan trọng. Thứ nhất, tiếng Anh là ngôn ngữ quốc tế được nói ở nhiều quốc gia nên giúp tôi giao tiếp dễ dàng với người nước ngoài khi đi du lịch. Thứ hai, học tiếng Anh rất thú vị và thư giãn vì tôi có thể xem phim tiếng Anh, nghe nhạc pop nổi tiếng và đọc sách báo hay trên mạng mà không cần dịch. Thứ ba, tiếng Anh vô cùng quan trọng cho cuộc sống và sự nghiệp tương lai của tôi. Có kỹ năng tiếng Anh tốt sẽ giúp tôi vượt qua kỳ thi B1 ở đại học, đọc tài liệu hay và tìm được công việc tốt lương cao sau khi tốt nghiệp. Tóm lại, tiếng Anh không chỉ là môn học thú vị ở trường mà còn là công cụ rất hữu ích cho thành công tương lai của tôi. (185 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 07!)",
    vocab: [
      "my favorite subject: môn học yêu thích của tôi",
      "in primary school: ở trường tiểu học",
      "an international language: ngôn ngữ quốc tế",
      "communicate with people: giao tiếp với mọi người",
      "get a good job with a high salary: có công việc tốt lương cao"
    ]
  },
  {
    id: "w_p3_t8",
    title: "Đề Đoạn Văn 08 (Trùng Đề Nói 08 & 09): Tầm quan trọng của Điện thoại thông minh / Thiết bị điện tử / Phát minh (Smartphones)",
    minWords: 120,
    prompt: "Write a paragraph about the importance of smartphones in your life. Write in at least 120 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 120 từ về tầm quan trọng của điện thoại thông minh (smartphones) trong cuộc sống của bạn.",
    sampleEasy: "In modern life, the smartphone is the most important electronic device and invention to my life. I bought my smartphone two years ago, and I use it every day for many different purposes. Firstly, my smartphone is a great tool for communication. It helps me keep in touch with my family and friends easily through phone calls, text messages, and social media apps like Zalo or Facebook, even when we live far away. Secondly, it is very useful for my studying and work. With an Internet connection, I can search for information, use dictionary apps to learn English, and attend online classes anywhere. Thirdly, the smartphone is wonderful for entertainment in my free time. I can listen to music, watch funny videos, play games to relax, and take beautiful photos with my family. In conclusion, the smartphone makes my life much easier and more convenient, though we should use it wisely.",
    sampleEasyVi: "Trong cuộc sống hiện đại, điện thoại thông minh là thiết bị điện tử và phát minh quan trọng nhất đối với cuộc sống của tôi. Tôi mua chiếc điện thoại này cách đây 2 năm, và tôi sử dụng nó hàng ngày cho nhiều mục đích khác nhau. Thứ nhất, điện thoại thông minh là công cụ tuyệt vời để giao tiếp liên lạc. Nó giúp tôi giữ liên lạc với gia đình và bạn bè dễ dàng qua các cuộc gọi, tin nhắn và ứng dụng mạng xã hội như Zalo hay Facebook, ngay cả khi ở xa nhau. Thứ hai, nó vô cùng hữu ích cho việc học tập và công việc của tôi. Với kết nối Internet, tôi có thể tìm kiếm thông tin, dùng từ điển để học tiếng Anh và tham gia lớp học trực tuyến ở bất cứ đâu. Thứ ba, điện thoại thông minh rất tuyệt vời để giải trí lúc rảnh rỗi. Tôi có thể nghe nhạc, xem video hài, chơi game thư giãn và chụp ảnh đẹp cùng gia đình. Tóm lại, điện thoại thông minh làm cho cuộc sống của tôi dễ dàng và tiện lợi hơn nhiều, dù chúng ta nên sử dụng nó một cách hợp lý. (151 từ - Đạt chuẩn ≥ 120 từ & dùng chung cho Đề Viết 08, 09 và Đề Nói 08, 09!)",
    vocab: [
      "the most important electronic device / invention: thiết bị điện tử / phát minh quan trọng nhất",
      "keep in touch with family and friends: giữ liên lạc với gia đình và bạn bè",
      "search for information: tìm kiếm thông tin",
      "learn English online: học tiếng Anh trực tuyến",
      "convenient and useful: tiện lợi và hữu ích"
    ]
  },
  {
    id: "w_p3_t9",
    title: "Đề Đoạn Văn 09 (Trùng Đề Nói 09): Phát minh quan trọng nhất đối với cuộc sống của bạn (The most important invention)",
    minWords: 180,
    prompt: "Write a paragraph about the most important invention or discovery to your life. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về phát minh hoặc khám phá quan trọng nhất đối với cuộc sống của bạn.",
    sampleEasy: "Among many great inventions in human history, I think the Internet, along with the smartphone, is the most important invention to my life. It was developed by computer scientists in the twentieth century and has completely changed the way we live, study, and work every day. Firstly, the Internet helps people connect with each other all over the world in just a few seconds. We can make video calls, send emails, and chat with our family and friends anytime for free, no matter how far away they live. Secondly, it is a huge library of knowledge for students and teachers. Whenever I need to study English or do my homework, I can easily find free lessons, e-books, online dictionaries, and helpful websites on my laptop or phone. Thirdly, the Internet makes our daily life much more convenient and enjoyable. We can shop online, pay bills from home, book train tickets, read daily news, and watch movies or listen to music to relax after work. In conclusion, the Internet is a wonderful invention that brings people closer together and makes our modern world much better.",
    sampleEasyVi: "Trong số rất nhiều phát minh vĩ đại trong lịch sử loài người, tôi nghĩ Internet, cùng với điện thoại thông minh, là phát minh quan trọng nhất đối với cuộc sống của tôi. Nó được phát triển bởi các nhà khoa học máy tính vào thế kỷ 20 và đã thay đổi hoàn toàn cách chúng ta sống, học tập và làm việc mỗi ngày. Thứ nhất, Internet giúp con người kết nối với nhau trên toàn thế giới chỉ trong vài giây. Chúng ta có thể gọi video, gửi email và trò chuyện với gia đình, bạn bè bất cứ lúc nào hoàn toàn miễn phí dù họ ở xa đến đâu. Thứ hai, nó là một thư viện kiến thức khổng lồ cho học sinh và giáo viên. Bất cứ khi nào cần học tiếng Anh hay làm bài tập, tôi có thể dễ dàng tìm thấy bài giảng miễn phí, sách điện tử, từ điển trực tuyến và trang web hữu ích trên máy tính hoặc điện thoại. Thứ ba, Internet giúp cuộc sống hàng ngày tiện lợi và thú vị hơn rất nhiều. Chúng ta có thể mua sắm trực tuyến, thanh toán hóa đơn tại nhà, đặt vé tàu, đọc tin tức và xem phim nghe nhạc thư giãn sau giờ làm. Tóm lại, Internet là một phát minh tuyệt vời giúp gắn kết con người và làm thế giới hiện đại tốt đẹp hơn. (184 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 09!)",
    vocab: [
      "the most important invention: phát minh quan trọng nhất",
      "changed the way we live: thay đổi cách chúng ta sống",
      "connect with each other: kết nối với nhau",
      "a huge library of knowledge: thư viện kiến thức khổng lồ",
      "shop online: mua sắm trực tuyến"
    ]
  },
  {
    id: "w_p3_t10",
    title: "Đề Đoạn Văn 10 (Trùng Đề Nói 10): Một trải nghiệm gia đình đáng nhớ (A memorable family experience)",
    minWords: 180,
    prompt: "Write a paragraph about a memorable family experience. Write in at least 180 words on your answer sheet.",
    promptVi: "Viết một đoạn văn ít nhất 180 từ về một kỷ niệm / trải nghiệm đáng nhớ cùng gia đình của bạn.",
    sampleEasy: "My family is very important to me, and my most memorable family experience was our summer holiday trip to Da Nang beach last year. I went there with my parents and my younger sister for three days by train. The weather was sunny, warm, and beautiful during our whole trip, and our hotel was very close to the sea. We did many fun activities together every day. In the morning, we walked along the coast, went swimming in the blue sea, and built big sandcastles on the beach. In the afternoon, we visited famous places in the city, bought some nice souvenirs, and took a lot of family photos. In the evening, we ate delicious fresh seafood at a local restaurant and talked happily together until late. I felt extremely happy, warm, and relaxed during the holiday. This experience was very memorable to me because my parents are usually busy with their work, so this trip gave us a wonderful chance to spend quality time together and understand each other better. In conclusion, I will always remember this trip and I hope my family will travel together again next summer.",
    sampleEasyVi: "Gia đình vô cùng quan trọng với tôi, và trải nghiệm gia đình đáng nhớ nhất của tôi là chuyến đi nghỉ hè tới bãi biển Đà Nẵng vào năm ngoái. Tôi đã đi tới đó cùng bố mẹ và em gái trong 3 ngày bằng tàu hỏa. Thời tiết suốt chuyến đi rất nắng ấm và đẹp, khách sạn của chúng tôi lại rất gần biển. Mỗi ngày chúng tôi cùng làm rất nhiều hoạt động vui vẻ. Buổi sáng, cả nhà đi dạo dọc bờ biển, tắm biển xanh và xây những lâu đài cát lớn trên bãi biển. Buổi chiều, chúng tôi thăm các địa điểm nổi tiếng trong thành phố, mua quà lưu niệm và chụp rất nhiều ảnh gia đình. Buổi tối, chúng tôi ăn hải sản tươi ngon tại một nhà hàng địa phương và trò chuyện vui vẻ bên nhau đến tận khuya. Tôi cảm thấy vô cùng hạnh phúc, ấm áp và thư giãn suốt kỳ nghỉ. Kỷ niệm này rất đáng nhớ với tôi vì thường ngày bố mẹ rất bận rộn với công việc, nên chuyến đi đã cho gia đình cơ hội tuyệt vời để dành thời gian chất lượng bên nhau và thấu hiểu nhau hơn. Tóm lại, tôi sẽ luôn nhớ mãi chuyến đi này và hy vọng cả nhà sẽ cùng đi du lịch vào mùa hè tới. (190 từ - Đạt chuẩn ≥ 180 từ & dùng chung Đề Nói 10!)",
    vocab: [
      "a memorable family experience: trải nghiệm gia đình đáng nhớ",
      "summer holiday trip: chuyến đi nghỉ hè",
      "went swimming in the sea: đi tắm biển",
      "ate delicious fresh seafood: ăn hải sản tươi ngon",
      "took a lot of family photos: chụp nhiều ảnh gia đình",
      "spend time together: dành thời gian bên nhau"
    ]
  }
];
