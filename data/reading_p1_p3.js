// DỮ LIỆU ÔN TẬP KỸ NĂNG ĐỌC B1 - PHẦN 1, PHẦN 2, PHẦN 3 (ĐẦY ĐỦ 100% ĐỀ CƯƠNG + DỊCH TIẾNG VIỆT)

const READING_OVERVIEW = {
  title: "CẨM NANG & CHIẾN THUẬT LÀM BÀI ĐỌC B1 (30 ĐIỂM · 35 CÂU · 45 PHÚT)",
  subtitle: "Không cần dịch hết từng chữ vẫn lấy 24–30/30 điểm nếu đi đúng thứ tự làm bài, biết bắt từ khóa đồng nghĩa và né các bẫy quen thuộc trong đề cương.",
  timePlan: [
    {
      order: 1,
      partId: "p5",
      label: "Phần 5 · Điền từ (Câu 26–35)",
      points: "10 câu · 10 điểm",
      time: "~10 phút",
      reason: "Chiếm 1/3 tổng điểm bài Đọc! Chỉ cần nhìn 2–3 chữ sát trước/sau chỗ trống là chốt đáp án, ăn điểm nhanh nhất."
    },
    {
      order: 2,
      partId: "p1",
      label: "Phần 1 · Biển báo / Tin nhắn (Câu 1–5)",
      points: "5 câu · 5 điểm",
      time: "~5 phút",
      reason: "Mỗi câu chỉ 2–3 dòng cực ngắn, dễ đọc hiểu toàn ý và dùng quy tắc từ đồng nghĩa để chọn ngay."
    },
    {
      order: 3,
      partId: "p2",
      label: "Phần 2 · Ghép người A–E (Câu 6–10)",
      points: "5 câu · 5 điểm",
      time: "~8 phút",
      reason: "Chỉ cần gạch 2–3 nhu cầu của mỗi người rồi rà đúng đoạn văn chứa đủ cả 2–3 ý đồng nghĩa."
    },
    {
      order: 4,
      partId: "p3",
      label: "Phần 3 · Đúng / Sai T–F (Câu 11–20)",
      points: "10 câu · 5 điểm",
      time: "~10 phút",
      reason: "Thứ tự câu hỏi chạy xuôi từ trên xuống dưới theo bài đọc, rất dễ khoanh vùng từng đoạn nhỏ để đối chiếu."
    },
    {
      order: 5,
      partId: "p4",
      label: "Phần 4 · Đọc hiểu A–D (Câu 21–25)",
      points: "5 câu · 5 điểm",
      time: "~10 phút + 2 phút soát bài",
      reason: "Bài văn dài nhất nên để làm cuối cùng để giữ bình tĩnh, không bị tâm lý thiếu giờ ảnh hưởng các phần dễ ăn điểm."
    }
  ],
  goldenRules: [
    {
      title: "1. Không dịch cả bài — Chỉ bắt từ khóa lõi",
      desc: "Người mất gốc rất dễ nản khi cố dịch từ đầu tới cuối. Hãy chỉ gạch tên riêng, con số, địa điểm, động từ chính và các từ phủ định (not, never, only, didn't)."
    },
    {
      title: "2. Đọc câu hỏi trước, soi bài đọc sau",
      desc: "Với Phần 2, 3, 4: luôn đọc câu hỏi và gạch từ khóa trước để biết mình cần tìm thông tin gì trong bài, trừ Phần 1 quá ngắn có thể đọc biển báo trước."
    },
    {
      title: "3. Luôn dùng phép loại trừ trước khi chọn",
      desc: "Nếu chưa chắc đáp án nào đúng 100%, hãy gạch bỏ 1–2 đáp án sai rõ rệt (ngược nghĩa, thêm chi tiết không có, hoặc dùng từ tuyệt đối sai sự thật)."
    },
    {
      title: "4. Tuyệt đối không để trống đáp án",
      desc: "Câu nào tốn quá 60 giây hãy chọn tạm một phương án, ghi chú số câu và quay lại ở 2 phút cuối giờ. Bỏ trống là mất chắc điểm."
    }
  ],
  structure: [
    {
      id: "p1",
      part: "Phần 1 (Câu 1 - 5) · Biển báo / Tin nhắn",
      points: "5 điểm (5 câu)",
      time: "~5 phút",
      priority: "Làm thứ #2 · Dễ ăn điểm",
      format: "Đọc 5 biển báo, tin nhắn, email, thông báo ngắn (hình ảnh) và chọn A, B hoặc C.",
      tip: "MẸO VÀNG MẤT GỐC: Đáp án nào lặp lại Y HỆT các từ trong biển báo thường là đáp án SAI (bẫy)! Đáp án ĐÚNG luôn dùng TỪ ĐỒNG NGHĨA (Ví dụ: 'return books' = 'take back books'; 'see someone at the desk' = 'ask staff'; 'book in advance' = 'reserve').",
      steps: [
        "Bước 1: Đọc tiêu đề / người gửi – người nhận (nếu là tin nhắn/email) để biết ai đang nhắn cho ai, nhằm mục đích gì.",
        "Bước 2: Đọc hết 2–3 dòng nội dung chính, gạch chân hành động chính (cấm làm gì, phải làm gì, thay đổi giờ/người đón...).",
        "Bước 3: Đọc lần lượt A, B, C — cảnh giác với câu copy y nguyên vài từ trong biển báo nhưng bẻ lái nghĩa.",
        "Bước 4: Chọn câu diễn đạt lại ĐÚNG ý chính bằng từ đồng nghĩa (paraphrase)."
      ],
      traps: [
        "Bẫy lặp từ (Word-matching): Đáp án B/C hay nhặt y nguyên chữ 'basketball match', 'phone' hoặc 'library books' từ đề nhưng ghép sai hành động.",
        "Bẫy thiếu điều kiện hoặc suy diễn quá đà: Ví dụ biển ghi 'cấm trẻ dưới 12 tuổi đi một mình' ≠ 'trẻ em không bao giờ được vào'."
      ],
      example: {
        source: "Đề 01 – Câu 1 (Tin nhắn mẹ gửi Anton)",
        prompt: "\"Anton, When you see your sister at the basketball match later, can you make sure she remembers that Dad's coming to fetch her instead of me? I've tried ringing, but her phone's off. Thanks, Mum\"",
        promptVi: "Anton ơi, lát nữa khi con gặp chị gái ở trận bóng rổ, con nhớ nhắc chị là Bố sẽ đến đón chị thay vì mẹ nhé? Mẹ gọi mãi mà điện thoại chị tắt máy. Cảm ơn con, Mẹ.",
        walkthrough: [
          "Ý chính tin nhắn: Nhờ Anton 'make sure she remembers' (đảm bảo chị nhớ) việc 'Dad's coming to fetch her instead of me' (bố đến đón thay mẹ).",
          "Đổi sang từ đồng nghĩa: 'make sure she remembers' = 'check his sister knows'; 'Dad's coming to fetch her' = 'arrangements for getting home' (sắp xếp việc về nhà)."
        ],
        wrongElimination: [
          "Loại B ('remind his sister to switch her phone back on'): Mẹ chỉ kể lý do không gọi được là máy tắt, không hề dặn bảo chị bật lại máy.",
          "Loại C ('ask his sister if she is taking part in a sports event'): Anton gặp chị ở trận bóng rổ chứ không phải hỏi chị có tham gia hay không."
        ],
        answer: "Chọn A — Anton has to check his sister knows about the arrangements for getting home."
      }
    },
    {
      id: "p2",
      part: "Phần 2 (Câu 6 - 10) · Ghép 5 người với 5 đoạn văn",
      points: "5 điểm (5 câu)",
      time: "~8 phút",
      priority: "Làm thứ #3 · Khớp đủ ý",
      format: "Ghép 5 người (1-5) với 5 đoạn văn ngắn (A-E) sao cho phù hợp nhu cầu từng người.",
      tip: "MẸO VÀNG MẤT GỐC: Mỗi người luôn có 2-3 yêu cầu (gạch chân từ sau 'want', 'like', 'enjoy', 'prefer'). Đoạn nào chỉ khớp 1 yêu cầu là BẪY, phải khớp đủ từ 2 đặc điểm đồng nghĩa trở lên mới chọn!",
      steps: [
        "Bước 1: Đọc mô tả của 1 người trước (chưa đọc 5 đoạn vội), tách thành 2–3 gạch đầu dòng nhu cầu sau các từ 'want / would like / prefer / enjoy / need'.",
        "Bước 2: Soi nhanh 5 đoạn A–E tìm đoạn xuất hiện cả 2–3 ý đồng nghĩa tương ứng.",
        "Bước 3: Kiểm tra chéo xem đoạn đó có chi tiết nào CHỐNG LẠI nhu cầu của người đó không (ví dụ: người cần chỗ yên tĩnh nhưng đoạn văn ghi quán rất ồn).",
        "Bước 4: Gạch tên đoạn đã chọn (mỗi đoạn A–E chỉ dùng đúng 1 lần) để các câu còn lại thu hẹp phạm vi tìm kiếm cực nhanh."
      ],
      traps: [
        "Bẫy khớp 1 ý duy nhất: Đề cố tình đặt 2 đoạn cùng có từ khóa 'car park' hoặc 'swimming', nhưng chỉ 1 đoạn đáp ứng ĐỦ cả 3 yêu cầu của người hỏi.",
        "Bẫy từ khóa giả: Người hỏi muốn 'cheap' (rẻ), đoạn khác nhắc tới 'price' nhưng thực chất là đắt đỏ / chỉ giảm cho sinh viên."
      ],
      example: {
        source: "Đề 01 – Người 1 (Chọn Bãi Biển · Beaches)",
        prompt: "\"1. Neil and his family want a beach that's close to a car park and offers several other activities apart from spending time in the sea. They'd also like a picnic area near the beach.\"",
        promptVi: "Gia đình Neil muốn bãi biển (1) gần bãi đỗ xe, (2) có thêm các hoạt động khác ngoài tắm biển, và (3) có khu vực ăn picnic gần biển.",
        walkthrough: [
          "Tách 3 yêu cầu: [1] close to a car park  |  [2] other activities  |  [3] picnic area.",
          "Đối chiếu với Đoạn D: 'Leave your car by the gardens, on the beach immediately' (= gần bãi đỗ xe); 'funfair nearby' (= hoạt động vui chơi khác ngoài tắm biển); 'tables and chairs where you can eat your own food' (= khu ăn picnic)."
        ],
        wrongElimination: [
          "Loại các đoạn chỉ có bãi biển hoặc chỉ có café bán đồ ăn sẵn mà không cho mang đồ picnic hay không sát chỗ đỗ xe."
        ],
        answer: "Chọn Đoạn D — Khớp đủ cả 3 nhu cầu bằng cụm từ đồng nghĩa."
      }
    },
    {
      id: "p3",
      part: "Phần 3 (Câu 11 - 20) · Đọc hiểu Đúng (T) / Sai (F)",
      points: "5 điểm (10 câu)",
      time: "~10 phút",
      priority: "Làm thứ #4 · Làm xuôi từ trên xuống",
      format: "Đọc 1 bài văn và chọn Đúng (T - True) hoặc Sai (F - False) cho 10 câu nhận định.",
      tip: "MẸO VÀNG MẤT GỐC: Thứ tự 10 câu hỏi đi từ trên xuống dưới theo đúng thứ tự đoạn văn. Cẩn thận các từ tuyệt đối như 'only' (chỉ), 'all' (tất cả), 'always' (luôn luôn), 'never' (không bao giờ) -> 80% câu có từ tuyệt đối mà bài đọc chỉ ghi 'some/often' thì đáp án là F (False)!",
      steps: [
        "Bước 1: Đọc câu hỏi số 1, khoanh tròn 2–3 từ khóa (tên riêng, số liệu, tính từ, động từ chính) — câu 1 gần như chắc chắn nằm ở đoạn đầu bài đọc.",
        "Bước 2: Soi câu văn chứa từ khóa trong bài đọc, kiểm tra kỹ 3 yếu tố: Chủ thể (Ai?), Phủ định (có NOT/NO/NEVER không?), Mức độ (all/only hay some/often?).",
        "Bước 3: Làm tuần tự 1 → 10 vì đáp án câu sau nằm bên dưới câu trước trong văn bản.",
        "Bước 4: Nếu gặp câu khẳng định y hệt ý bài đọc bằng từ đồng nghĩa → chọn T (True); nếu sai lệch dù chỉ 1 chi tiết (nguyên nhân, thời gian, chủ thể) → chọn F (False)."
      ],
      traps: [
        "Bẫy từ tuyệt đối (only, always, never, all, every): Câu hỏi nâng mức độ lên thành 'tất cả/chỉ có', trong khi bài chỉ nói 'một số/thường' → F.",
        "Bẫy tráo chủ thể hoặc nguyên nhân: Bài viết vẫn nhắc đủ cả hai từ khóa nhưng đảo vai (ví dụ: cơ thể lớn nhanh gây tai nạn chứ không phải não lớn nhanh)."
      ],
      example: {
        source: "Đề 01 – Câu 1 & Câu 2 (Amazing facts about teenager's brain)",
        prompt: "Câu 1: \"Teenagers sleep a lot because they are lazy.\" | Câu 2: \"Teenagers have lots of accidents because their brains are growing.\"",
        promptVi: "Câu 1: Thanh thiếu niên ngủ nhiều vì lười biếng. | Câu 2: Thanh thiếu niên hay gặp tai nạn vì não đang lớn.",
        walkthrough: [
          "Câu 1: Tìm chữ 'sleep / lazy' ở đoạn 1 → Bài ghi rõ 'they are NOT staying in bed because they are lazy' (không phải vì lười, mà do hormone melatonin) → Ngược nghĩa hoàn toàn → F.",
          "Câu 2: Tìm chữ 'accidents / growing' ngay đoạn tiếp theo → Bài ghi 'when the body grows quickly, the brain doesn't know how to control it' → Chính CƠ THỂ (body) lớn nhanh chứ không phải não (brain) đang lớn → Tráo chủ thể → F."
        ],
        wrongElimination: [
          "Mất gốc rất dễ thấy cả chữ 'sleep' và 'lazy' hoặc 'accidents' và 'growing' xuất hiện trong bài rồi chọn nhầm T — phải đọc kỹ từ phủ định NOT và danh từ đứng trước động từ!"
        ],
        answer: "Câu 1: F (False) · Câu 2: F (False)."
      }
    },
    {
      id: "p4",
      part: "Phần 4 (Câu 21 - 25) · Đọc hiểu Trắc nghiệm A–D",
      points: "5 điểm (5 câu)",
      time: "~10 phút",
      priority: "Làm cuối #5 · Giữ bình tĩnh",
      format: "Đọc 1 bài văn dài (250-300 từ) và chọn đáp án A, B, C hoặc D cho 5 câu hỏi.",
      tip: "MẸO VÀNG MẤT GỐC: Đọc kỹ xem đề hỏi câu ĐÚNG (TRUE) hay câu SAI (FALSE / NOT TRUE / EXCEPT). Nhiều câu trong đề cương tô đỏ sẵn đáp án, hãy học thuộc từ khóa cốt lõi của 10 bài đọc này!",
      steps: [
        "Bước 1: Đọc câu hỏi trước và GẠCH CHÂN từ khóa định hướng: câu hỏi tìm cái ĐÚNG (TRUE) hay tìm cái SAI (FALSE / NOT / DIDN'T / EXCEPT)?",
        "Bước 2: Với câu hỏi chi tiết ('What...', 'How...', 'Why...'), tìm từ khóa câu hỏi trong bài đọc rồi đọc kỹ câu trước – câu sau vị trí đó.",
        "Bước 3: Với câu 'Which statement is TRUE/FALSE?', kiểm tra lần lượt 4 lựa chọn A–D đối chiếu với bài; thấy câu nào sai chắc chắn trong đề hỏi FALSE thì chọn ngay để tiết kiệm thời gian.",
        "Bước 4: Với câu hỏi sắp xếp thứ tự hoặc so sánh 2 nhân vật (Test 02, Test 03, Test 04), gạch mốc thời gian hoặc tên người tương ứng trong bài để không bị nhầm giữa hai người."
      ],
      traps: [
        "Bẫy đọc nhầm đề TRUE / FALSE: Hầu hết học viên chọn nhầm đáp án đúng thực tế trong bài cho câu hỏi 'Which statement is FALSE / DIDN'T...'.",
        "Bẫy trộn thông tin 2 nhân vật hoặc 2 mốc thời gian (ví dụ thập niên 1970 vs Ngày nay, hoặc Galina vs Bruno)."
      ],
      example: {
        source: "Test 01 – Câu 1 (Health: 1970s and TODAY)",
        prompt: "\"1. Which of the following statements is FALSE?\"",
        promptVi: "Câu nào sau đây là SAI?",
        walkthrough: [
          "Bước 1: Khoanh đậm chữ FALSE (tức là đi tìm câu nói NGƯỢC lại với bài đọc).",
          "Bước 2: Soi 4 đáp án nói về thập niên 1970: A (không lo đồ ăn), B (chưa sống thọ bằng nay), C (dành nhiều thời gian ở phòng gym hơn), D (không ngồi trước máy tính).",
          "Bước 3: Tìm chữ 'gym / fitness' ở đoạn 1970s → Bài ghi 'there weren't many fitness centres' (lúc đó không có nhiều phòng tập thể hình)."
        ],
        wrongElimination: [
          "Loại A, B, D vì đều khớp đúng thực tế bài viết về thập niên 1970; câu C nói 'spent more time at the gym' là hoàn toàn trái ngược bài đọc → Đây chính là câu FALSE cần chọn!"
        ],
        answer: "Chọn C — In the 1970s, people spent more time at the gym."
      }
    },
    {
      id: "p5",
      part: "Phần 5 (Câu 26 - 35) · Điền từ vào đoạn văn",
      points: "10 điểm (10 câu - Quan trọng nhất!)",
      time: "~10 phút",
      priority: "Làm ĐẦU TIÊN #1 · Trọng số cao nhất",
      format: "Đọc đoạn văn có 10 chỗ trống, chọn từ A, B, C hoặc D để điền vào mỗi chỗ trống.",
      tip: "MẸO VÀNG MẤT GỐC: Phần này chiếm tới 10 điểm (1/3 tổng điểm bài Đọc)! Chỉ có đúng 10 bài trong đề cương (Cậu bé họa sĩ 11 tuổi, Michelle Obama, Thư gửi Lee, Tập bơi, Studio Ghibli, Thư nhà hàng gửi Phil, Cá vây tay cổ đại, Cá voi cứu người, Star Trek, Thằn lằn Việt Nam). Học thuộc các cụm từ điền của 10 bài này là lấy trọn 10/10 điểm trong 2 phút!",
      steps: [
        "Bước 1: Nhìn ngay 2–3 từ SÁT TRƯỚC và SÁT SAU chỗ trống (chưa cần dịch cả đoạn văn dài).",
        "Bước 2: Xác định chỗ trống cần loại từ nào dựa vào dấu hiệu ngữ pháp: sau a/an/the cần Danh từ hoặc Tính từ + Danh từ; sau can't/used to cần Động từ nguyên mẫu; trước năm (1964, 1938) cần 'in'.",
        "Bước 3: Nếu 4 đáp án là 4 từ khác nghĩa (giới từ, liên từ, cụm cố định), đọc cả câu chứa chỗ trống để xem quan hệ (nguyên nhân-kết quả dùng 'so', tương phản dùng 'but/however') hoặc cụm quen thuộc (get a place at university, go on sale, make sure...).",
        "Bước 4: Bật mí cực hay: Soi lại câu ngay trước hoặc ngay sau trong chính bài văn — rất nhiều từ đáp án đã được viết lặp lại sẵn ở câu kế bên!"
      ],
      traps: [
        "Bẫy đoán mò bằng cách dịch từng chữ rời rạc mà quên kiểm tra ngữ pháp (ví dụ thấy '11' tưởng bắt đầu bằng số phụ âm nhưng đọc là 'eleven' /ɪ/ nên phải đi với 'an', không dùng 'a').",
        "Bẫy cụm động từ / giới từ đi kèm cố định: 'interested' phải đi với 'in', 'fascinated' đi với 'by', nếu sau chỗ trống là V-ing không có giới từ thì phải chọn 'fancy'."
      ],
      example: {
        source: "3 câu kinh điển trong Test 01 & Test 06",
        prompt: "Test 01 (Câu 1): \"...is ___ 11-year-old artist\" | Test 01 (Câu 3): \"He has been painting ___ he started...\" | Test 06 (Câu 4): \"There were not enough waiters, ___ we had to wait a long time.\"",
        promptVi: "Áp dụng ngay mẹo nhìn 2 chữ cạnh chỗ trống mà không cần dịch toàn bài.",
        walkthrough: [
          "Test 01 – Câu 1: Chữ '11' đọc là /ɪˈlevən/ (nguyên âm) → Dùng mạo từ 'an' → Chọn B (an 11-year-old).",
          "Test 01 – Câu 3: Trước chỗ trống là Hiện tại hoàn thành ('has been'), sau là Quá khứ đơn ('started') → Dấu hiệu kinh điển của 'since' → Chọn C (since).",
          "Test 06 – Câu 4: Vế 1 là nguyên nhân ('không đủ nhân viên'), vế 2 là kết quả ('phải đợi lâu') → Nối bằng 'so' → Chọn B (so)."
        ],
        wrongElimination: [
          "Không cần hiểu toàn bộ bài họa sĩ hay nhà hàng vẫn chốt đúng ngay dựa vào dấu hiệu ngữ pháp sát chỗ trống."
        ],
        answer: "Test 01 Q1: B (an) · Test 01 Q3: C (since) · Test 06 Q4: B (so)."
      }
    }
  ],
  synonymTable: [
    { inText: "make sure she remembers", inOption: "check his sister knows", meaning: "đảm bảo / kiểm tra xem đã biết chưa", part: "Phần 1" },
    { inText: "Dad's coming to fetch her", inOption: "arrangements for getting home", meaning: "sắp xếp việc đón về nhà", part: "Phần 1" },
    { inText: "From the famous novel", inOption: "Based on a popular fiction book", meaning: "dựa trên cuốn tiểu thuyết nổi tiếng", part: "Phần 1" },
    { inText: "see someone at the desk", inOption: "ask staff at the desk", meaning: "gặp / hỏi nhân viên tại quầy", part: "Phần 1" },
    { inText: "return books", inOption: "take back books", meaning: "trả lại sách", part: "Phần 1" },
    { inText: "close to a car park", inOption: "leave your car by the gardens, on the beach immediately", meaning: "gần ngay bãi đỗ xe", part: "Phần 2" },
    { inText: "picnic area", inOption: "tables and chairs where you can eat your own food", meaning: "khu bàn ghế tự mang đồ ăn picnic", part: "Phần 2" },
    { inText: "at his own speed", inOption: "not shown around in groups / spend as much time as you want", meaning: "tự tham quan theo tốc độ riêng", part: "Phần 2" },
    { inText: "warm water", inOption: "sea temperature slightly higher", meaning: "nước biển ấm hơn", part: "Phần 2" },
    { inText: "no secret", inOption: "obvious", meaning: "không có gì bí mật / hiển nhiên", part: "Phần 3" },
    { inText: "weren't many fitness centres", inOption: "didn't spend more time at the gym", meaning: "không có nhiều phòng gym / không đi gym nhiều", part: "Phần 4" },
    { inText: "some / often / sometimes", inOption: "only / all / always / never (trong câu hỏi)", meaning: "Cảnh báo bẫy từ tuyệt đối -> thường chọn FALSE (F)", part: "Phần 3 & 4" }
  ],
  part5Patterns: [
    {
      id: 1,
      category: "1. Mạo từ (a / an / the)",
      rule: "Dùng 'an' trước âm nguyên âm (u, e, o, a, i); dùng 'the' trước thập niên có 's' và so sánh nhất.",
      examples: "an 11-year-old (Test 1), an exciting job (Test 3), an unexpected phone call (Test 7), the 1960s (Test 9), the most famous (Test 2)"
    },
    {
      id: 2,
      category: "2. Giới từ thời gian & nơi chốn (in / at / for / to)",
      rule: "'in' + năm/thế kỷ; 'at' + độ tuổi/nhà hàng nhỏ; 'for' + mục đích/dịp; 'sent ... to' + người nhận.",
      examples: "in 1964 (Test 2), in 1938 (Test 7), is set in the 23rd century (Test 9), at the age of 5 (Test 1), at a small village restaurant (Test 10), for my Mum's birthday (Test 6), sent some pictures to (Test 10)"
    },
    {
      id: 3,
      category: "3. Đại từ quan hệ (who / which / where)",
      rule: "Chỉ người dùng 'who'; chỉ vật/con vật dùng 'which'; thay cho địa điểm có đủ S+V phía sau dùng 'where'.",
      examples: "who worked in a museum (Test 7), fish which (Test 7), Scotland, where the young artist... (Test 1), a Chicago company, where she met... (Test 2)"
    },
    {
      id: 4,
      category: "4. Thì & Cấu trúc Quá khứ",
      rule: "Trước là HTHT (has been), sau là QKĐ → điền 'since'; thói quen cũ → 'used to / didn't use to'; tồn tại số nhiều quá khứ → 'There were'.",
      examples: "has been ... since he started (Test 1), didn't use to (Test 2), used to think (Test 7), There were problems (Test 6), The water was (Test 8)"
    },
    {
      id: 5,
      category: "5. Bắt loại từ quanh chỗ trống",
      rule: "'a/an + [Tính từ] + Danh từ'; 'the + [Danh từ]'; 'something + [Tính từ]'; 'can't / will be able to + V nguyên mẫu'.",
      examples: "different planets (Test 9), a confident diver (Test 8), a normal childhood (Test 1), make the discovery (Test 10), something special (Test 1), something more useful (Test 3)"
    },
    {
      id: 6,
      category: "6. Liên từ nối 2 vế câu",
      rule: "Nguyên nhân → Kết quả dùng 'so'; hai ý trái ngược dùng 'However / but'; nhượng bộ dùng 'even if'.",
      examples: "not enough waiters, so we had to wait (Test 6), However (Test 2), even if (Test 3)"
    },
    {
      id: 7,
      category: "7. Lượng từ đi với Danh từ",
      rule: "'a few' + danh từ đếm được số nhiều; 'large amounts of' + danh từ không đếm được; 'Most' + danh từ chung.",
      examples: "a few minutes (Test 8), large amounts of money (Test 1), Most modern animation (Test 5)"
    },
    {
      id: 8,
      category: "8. Cụm cố định (Collocations) hay lặp lại",
      rule: "Học thuộc lòng các cụm đi liền nhau từ 10 bài đề cương — gặp đúng cặp từ là khoanh trong 3 giây.",
      examples: "get a place at university (lặp ở cả Test 2 & Test 3!), go on sale (Test 1), make sure (Test 1), got married (Test 2), famous for + V-ing (Test 5), fancy + V-ing (Test 3), too cold to eat (Test 6), To begin with (Test 4)"
    },
    {
      id: 9,
      category: "9. Tuyệt chiêu soi từ lặp trong chính bài đọc",
      rule: "Nhiều đáp án xuất hiện y nguyên ở câu ngay trước hoặc câu ngay sau chỗ trống — hãy liếc nhanh 2 câu lân cận!",
      examples: "'getting into the water' lặp ngay câu dưới 'get into the water' (Test 4); 'competition' lặp ngay chữ 'the competition' (Test 8); 'the 1960s' lặp ở 'Since the 1960s' (Test 9)"
    }
  ]
};

// ==================== PHẦN 1: 6 ĐỀ (30 CÂU BIỂN BÁO / TIN NHẮN) ====================
const READING_PART1_TESTS = [
  {
    id: "p1_de1",
    title: "Phần 1 - Đề 01 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de1_q1.png",
        signText: "Anton, When you see your sister at the basketball match later, can you make sure she remembers that Dad's coming to fetch her instead of me? I've tried ringing, but her phone's off. Thanks, Mum",
        signVi: "Anton ơi, lát nữa khi con gặp chị gái ở trận bóng rổ, con nhớ nhắc chị là Bố sẽ đến đón chị thay vì mẹ nhé? Mẹ gọi mãi mà điện thoại chị tắt máy. Cảm ơn con, Mẹ.",
        options: [
          { key: "A", text: "A. Anton has to check his sister knows about the arrangements for getting home. (Anton phải kiểm tra xem chị gái đã biết về sự sắp xếp việc đón về nhà chưa)" },
          { key: "B", text: "B. Anton should remind his sister to switch her phone back on. (Anton nên nhắc chị bật lại điện thoại)" },
          { key: "C", text: "C. Anton needs to ask his sister if she is taking part in a sports event later. (Anton cần hỏi xem chị có tham gia sự kiện thể thao không)" }
        ],
        answer: "A",
        explanation: "Từ đồng nghĩa: 'make sure she remembers' = 'check his sister knows'; 'Dad's coming to fetch her instead of me' (bố đến đón thay mẹ) = 'arrangements for getting home' (sắp xếp việc về nhà) -> Chọn A."
      },
      {
        qNum: 2,
        image: "assets/reading/de1_q2.png",
        signText: "From the famous novel by Ben Whitham: a film about a bear's adventures. Fun for all the family!",
        signVi: "Chuyển thể từ cuốn tiểu thuyết nổi tiếng của Ben Whitham: một bộ phim về chuyến phiêu lưu của chú gấu. Vui nhộn cho cả gia đình!",
        options: [
          { key: "A", text: "A. About a family of wild animals. (Về một gia đình động vật hoang dã)" },
          { key: "B", text: "B. Not suitable for people under a certain age. (Không phù hợp với người dưới độ tuổi nhất định)" },
          { key: "C", text: "C. Based on a popular fiction book. (Dựa trên một cuốn sách tiểu thuyết nổi tiếng)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'From the famous novel' (từ tiểu thuyết nổi tiếng) = 'Based on a popular fiction book'. (Loại A vì chỉ có 1 chú gấu chứ không phải gia đình thú; loại B vì dành cho cả gia đình 'all the family') -> Chọn C."
      },
      {
        qNum: 3,
        image: "assets/reading/de1_q3.png",
        signText: "From: Mrs Hoskins | To: All students | Before the end of term, please return all books you have borrowed from the library, or see someone at the desk if you want to have them for the summer holiday.",
        signVi: "Từ: Cô Hoskins | Gửi: Toàn thể học sinh | Trước khi kết thúc học kỳ, vui lòng trả lại tất cả sách đã mượn từ thư viện, hoặc gặp nhân viên tại quầy nếu em muốn giữ sách đọc trong kỳ nghỉ hè.",
        options: [
          { key: "A", text: "A. You must take back all the library books you have got before the summer holiday. (Phải trả hết sách trước kỳ nghỉ hè - Sai vì phải trả trước cuối học kỳ hoặc xin phép giữ đọc hè)" },
          { key: "B", text: "B. If there are library books you want, borrow them before the end of term. (Nếu muốn mượn sách, hãy mượn trước cuối kỳ)" },
          { key: "C", text: "C. To keep any library books for holiday reading, ask staff at the desk. (Để giữ lại sách thư viện đọc trong kỳ nghỉ, hãy hỏi nhân viên tại quầy)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'have them for the summer holiday' = 'keep any library books for holiday reading'; 'see someone at the desk' = 'ask staff at the desk' -> Chọn C."
      },
      {
        qNum: 4,
        image: "assets/reading/de1_q4.png",
        signText: "Tina, When you come round tonight, can you bring that earring you found outside school the other day? I think I know who it belongs to, so I'll return it. Thanks, Nicola",
        signVi: "Tina à, tối nay khi bạn ghé qua nhà mình, bạn mang theo chiếc khuyên tai nhặt được ở ngoài trường hôm trước nhé? Mình nghĩ mình biết nó là của ai rồi, nên mình sẽ trả lại cho họ. Cảm ơn, Nicola.",
        options: [
          { key: "A", text: "A. Nicola is telling Tina to return something she was lent recently. (Nicola bảo Tina trả lại món đồ đã mượn)" },
          { key: "B", text: "B. Nicola is hoping she can give a lost item back to its owner. (Nicola hy vọng có thể trả lại món đồ bị thất lạc cho chủ nhân của nó)" },
          { key: "C", text: "C. Nicola is asking for help to find a lost earring belonging to her. (Nicola nhờ tìm khuyên tai của chính cô ấy)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'know who it belongs to, so I'll return it' (biết chủ nhân của chiếc khuyên tai bị rơi để trả lại) = 'give a lost item back to its owner' -> Chọn B."
      },
      {
        qNum: 5,
        image: "assets/reading/de1_q5.png",
        signText: "BIKES FOR HIRE: Adult cycles always available. Children's cycles - book in advance. 8 a.m. - 9 p.m. Only €20 per day.",
        signVi: "CHO THUÊ XE ĐẠP: Xe người lớn luôn có sẵn. Xe trẻ em - phải đặt trước. 8h sáng - 9h tối. Chỉ 20 Euro/ngày.",
        options: [
          { key: "A", text: "A. Families may not find suitable bikes for everyone unless they’ve reserved them. (Các gia đình có thể không tìm được xe phù hợp cho mọi thành viên trừ khi đã đặt trước)" },
          { key: "B", text: "B. You can always find a range of bikes for hire here. (Luôn có sẵn đủ loại xe - Sai vì xe trẻ em phải đặt trước)" },
          { key: "C", text: "C. Bikes are available for customers’ use in the evening. (Chỉ dùng buổi tối)" }
        ],
        answer: "A",
        explanation: "Từ đồng nghĩa: 'Children's cycles - book in advance' (Xe trẻ em phải đặt trước) -> Gia đình có trẻ em sẽ không có xe nếu không đặt trước ('unless they've reserved them', book in advance = reserve) -> Chọn A."
      }
    ]
  },
  {
    id: "p1_de2",
    title: "Phần 1 - Đề 02 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de2_q1.png",
        signText: "HEAVY SNOW EXPECTED OVERNIGHT. TRAIN AND BUS DELAYS POSSIBLE. CHECK WEBSITES REGULARLY - SOME SCHOOLS AND OFFICES MAY BE CLOSED TOMORROW.",
        signVi: "DỰ BÁO TUYẾT RƠI DÀY ĐÊM NAY. TÀU VÀ XE BUÝT CÓ THỂ BỊ TRỄ. HÃY KIỂM TRA TRANG WEB THƯỜNG XUYÊN - MỘT SỐ TRƯỜNG HỌC VÀ VĂN PHÒNG CÓ THỂ ĐÓNG CỬA NGÀY MAI.",
        options: [
          { key: "A", text: "A. The bad weather will make a lot of public transport late tomorrow. (Chắc chắn làm trễ - Sai vì biển ghi 'possible' là có thể thôi)" },
          { key: "B", text: "B. Snow that is falling will cause a number of problems tomorrow. (Tuyết đang rơi - Sai vì 'expected overnight' là dự báo đêm nay mới rơi)" },
          { key: "C", text: "C. Students should watch for announcements in case they are unable to attend classes tomorrow. (Học sinh nên theo dõi thông báo phòng trường hợp không thể đi học ngày mai)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'CHECK WEBSITES REGULARLY - SOME SCHOOLS MAY BE CLOSED TOMORROW' = 'Students should watch for announcements in case they are unable to attend classes tomorrow' -> Chọn C."
      },
      {
        qNum: 2,
        image: "assets/reading/de2_q2.png",
        signText: "Have you got books you've already read? Bring them to our Book Exchange on Friday - other students might enjoy them! Mrs Jones",
        signVi: "Các em có những cuốn sách đã đọc xong rồi không? Hãy mang chúng tới Ngày hội Đổi sách vào thứ Sáu - các bạn học sinh khác có thể sẽ thích chúng! Cô Jones.",
        options: [
          { key: "A", text: "A. Share books they no longer want with their schoolmates. (Chia sẻ những cuốn sách đã đọc/không còn cần nữa với bạn cùng trường)" },
          { key: "B", text: "B. Find out from other students which books they’ve enjoyed. (Hỏi bạn khác xem sách nào hay)" },
          { key: "C", text: "C. Bring in a good book to talk about on Friday. (Mang sách tới để thuyết trình)" }
        ],
        answer: "A",
        explanation: "Từ đồng nghĩa: 'books you've already read... Bring them to our Book Exchange - other students might enjoy them' = 'Share books they no longer want with their schoolmates' -> Chọn A."
      },
      {
        qNum: 3,
        image: "assets/reading/de2_q3.png",
        signText: "Billy, Have you got Joanna's number? I'm supposed to meet her at the cinema in 10 minutes, but Dad's driving me into town and we're in a huge traffic jam! Thanks! Sophie",
        signVi: "Billy ơi, bạn có số điện thoại của Joanna không? Lẽ ra mình hẹn gặp cô ấy ở rạp chiếu phim trong 10 phút nữa, nhưng bố đang chở mình vào thị trấn mà bị kẹt xe khủng khiếp! Cảm ơn! Sophie.",
        options: [
          { key: "A", text: "A. Sophie wants Billy to contact Joanna and warn her about traffic problems in town. (Sophie muốn Billy gọi cho Joanna)" },
          { key: "B", text: "B. Sophie needs to let Joanna know that she’s probably going to be late. (Sophie cần báo cho Joanna biết rằng cô ấy có lẽ sẽ đến muộn)" },
          { key: "C", text: "C. Sophie’s not sure when she’s supposed to meet Joanna to see a film. (Sophie không chắc mấy giờ hẹn gặp)" }
        ],
        answer: "B",
        explanation: "Sophie xin số Joanna vì chỉ còn 10 phút nữa tới giờ hẹn mà đang bị tắc đường ('in a huge traffic jam') -> Cần báo cho Joanna là mình sẽ đến muộn ('probably going to be late') -> Chọn B."
      },
      {
        qNum: 4,
        image: "assets/reading/de2_q4.png",
        signText: "From: Coach | To: Rugby club | Just wanted to thank players in Saturday's match, and people who supported them. Remember, the other side were league winners, so all wasn't bad - but next time let's beat them!",
        signVi: "Từ: Huấn luyện viên | Gửi: CLB Bóng bầu dục | Tôi muốn cảm ơn các cầu thủ trong trận đấu thứ Bảy và các cổ động viên. Hãy nhớ rằng đối thủ là nhà vô địch giải, nên kết quả vậy không tệ đâu - nhưng lần tới hãy đánh bại họ nhé!",
        options: [
          { key: "A", text: "A. Congratulating the team on their most recent win. (Chúc mừng chiến thắng - Sai vì đội đã thua nhà vô địch)" },
          { key: "B", text: "B. Letting the team’s fans know the positive effect of their support. (Báo cho người hâm mộ biết tác dụng của việc cổ vũ)" },
          { key: "C", text: "C. Encouraging the team to play even better in a future match. (Động viên toàn đội thi đấu tốt hơn nữa trong trận đấu tương lai)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'next time let's beat them!' (lần tới hãy đánh bại họ nhé!) = 'Encouraging the team to play even better in a future match' -> Chọn C."
      },
      {
        qNum: 5,
        image: "assets/reading/de2_q5.png",
        signText: "Café Menu: See below for our regular dishes - or for today's 'specials' go inside to see the board by the counter!",
        signVi: "Thực đơn Quán Café: Xem bên dưới để biết các món thường ngày - hoặc đối với các 'món đặc biệt' hôm nay, hãy vào bên trong xem bảng cạnh quầy thu ngân!",
        options: [
          { key: "A", text: "A. We have more food available, apart from what’s written on the menu. (Chúng tôi có thêm các món ăn khác ngoài những món ghi trên tờ thực đơn này)" },
          { key: "B", text: "B. To decide what to eat, you must go and look at the board inside. (Bắt buộc phải vào trong mới chọn được món - Sai)" },
          { key: "C", text: "C. Speak to someone at the counter when you want to order your food. (Nói với người ở quầy khi gọi món)" }
        ],
        answer: "A",
        explanation: "Ngoài các món thường ngày ('regular dishes') in bên dưới thực đơn, quán còn có thêm các món đặc biệt trong ngày ('today's specials') ghi trên bảng bên trong = 'more food available, apart from what's written on the menu' -> Chọn A."
      }
    ]
  },
  {
    id: "p1_de3",
    title: "Phần 1 - Đề 03 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de3_q1.png",
        signText: "Toni's Pizza Bar: Want to enjoy a pizza with your friends? This week only - special offers on our giant pizzas.",
        signVi: "Quán Pizza Toni: Bạn muốn thưởng thức pizza cùng bạn bè? Chỉ trong tuần này - giảm giá đặc biệt cho các bánh pizza khổng lồ của chúng tôi.",
        options: [
          { key: "A", text: "A. Choose which size of pizza you buy and still get a special price. (Chọn cỡ nào cũng được giảm giá - Sai vì chỉ giảm giá cỡ khổng lồ 'giant')" },
          { key: "B", text: "B. Pay less at the moment for pizzas big enough to share with other people. (Trả ít tiền hơn vào lúc này cho những chiếc pizza đủ lớn để ăn chung với nhiều người)" },
          { key: "C", text: "C. The very big pizzas at Toni’s are only available this week. (Pizza khổng lồ chỉ bán trong tuần này - Sai vì chỉ khuyến mãi tuần này thôi)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'special offers' = 'Pay less'; 'this week only' = 'at the moment'; 'giant pizzas... enjoy with your friends' = 'pizzas big enough to share with other people' -> Chọn B."
      },
      {
        qNum: 2,
        image: "assets/reading/de3_q2.png",
        signText: "From: Mrs Walsh, head teacher | To: All students | Lots of you have got in touch with me, with good ideas for increasing recycling around the school. I'll announce which ones we've chosen in the hall this afternoon.",
        signVi: "Từ: Cô hiệu trưởng Walsh | Gửi: Toàn thể học sinh | Rất nhiều em đã liên hệ với cô đóng góp ý tưởng hay để tăng cường tái chế trong trường. Chiều nay cô sẽ thông báo những ý tưởng nào được trường lựa chọn tại hội trường.",
        options: [
          { key: "A", text: "A. Mrs. Walsh wants students to contact her with plans for recycling around the school. (Muốn học sinh gửi thêm ý tưởng - Sai vì học sinh đã gửi rồi)" },
          { key: "B", text: "B. Mrs. Walsh intends to let students know which of their suggestions the school will use. (Cô Walsh dự định cho học sinh biết những gợi ý nào của các em sẽ được nhà trường áp dụng)" },
          { key: "C", text: "C. Mrs. Walsh wants students to go to the hall today to help recycle rubbish. (Ra hội trường để tái chế rác)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'announce which ones we've chosen' (thông báo ý tưởng nào được chọn) = 'let students know which of their suggestions the school will use' -> Chọn B."
      },
      {
        qNum: 3,
        image: "assets/reading/de3_q3.png",
        signText: "Tim, I'm going to a tree-planting day tomorrow, to help the environment by increasing the number of trees. If you're interested, come along - and bring some friends, if they'd also like to help! Sarah",
        signVi: "Tim ơi, mai mình tham gia ngày hội trồng cây bảo vệ môi trường. Nếu bạn hứng thú thì đi cùng nhé - và rủ thêm bạn bè nếu họ cũng muốn giúp một tay! Sarah.",
        options: [
          { key: "A", text: "A. Sarah is keen to get others involved in an environmental project she’s joining. (Sarah rất hào hứng rủ thêm những người khác cùng tham gia vào dự án môi trường mà cô ấy sắp đi)" },
          { key: "B", text: "B. Sarah says a tree-planting project is still short of volunteers to complete their work. (Dự án bị thiếu tình nguyện viên)" },
          { key: "C", text: "C. Sarah is wondering whether to take part in a project with her friend. (Sarah đang phân vân có nên đi không)" }
        ],
        answer: "A",
        explanation: "Từ đồng nghĩa: 'come along - and bring some friends, if they'd also like to help' = 'get others involved in an environmental project she's joining' -> Chọn A."
      },
      {
        qNum: 4,
        image: "assets/reading/de3_q4.png",
        signText: "BROWN'S BOOKS: Everything must go! Moving to a new location in town. All goods, including books, half-price this week.",
        signVi: "HIỆU SÁCH BROWN: Xả hàng toàn bộ! Chuyển tới địa điểm mới trong thị trấn. Tất cả mặt hàng, bao gồm cả sách, giảm nửa giá trong tuần này.",
        options: [
          { key: "A", text: "A. This bookstore will no longer serve customers in the town after this week. (Không còn phục vụ ở thị trấn nữa - Sai vì vẫn chuyển tới địa điểm mới TRONG thị trấn 'in town')" },
          { key: "B", text: "B. Only books are available here this week, at a reduced price. (Chỉ bán mỗi sách - Sai vì 'All goods, including books')" },
          { key: "C", text: "C. To buy books from Brown’s, find their new store in town after this week. (Để mua sách của hiệu sách Brown, hãy tìm cửa hàng mới của họ trong thị trấn sau tuần này)" }
        ],
        answer: "C",
        explanation: "Tuần này xả hàng để chuyển sang địa điểm mới trong thị trấn ('Moving to a new location in town') -> Sau tuần này muốn mua sách thì tới cửa hàng mới trong thị trấn -> Chọn C."
      },
      {
        qNum: 5,
        image: "assets/reading/de3_q5.png",
        signText: "Mum, Are you at work? I thought I'd put my gym kit in my room - and it's not in the washing machine either. Could it still be in your car? Call me? Thanks! Carrie",
        signVi: "Mẹ ơi, mẹ đang ở chỗ làm ạ? Con tưởng con để bộ đồ tập thể dục trong phòng - mà trong máy giặt cũng không có. Liệu nó có còn ở trong xe ô tô của mẹ không? Gọi cho con nhé! Carrie.",
        options: [
          { key: "A", text: "A. Carrie is asking if her mum has washed her gym kit for her. (Hỏi mẹ đã giặt đồ chưa)" },
          { key: "B", text: "B. Carrie has just remembered where she left her gym kit. (Vừa nhớ ra để quên ở đâu)" },
          { key: "C", text: "C. Carrie wonders if her mum has driven to work with her gym kit. (Carrie tự hỏi liệu mẹ có lái xe đi làm mang theo cả bộ đồ tập của cô ấy trong xe không)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'Are you at work?... Could it still be in your car?' (Mẹ đi làm rồi à? Liệu bộ đồ tập có còn nằm trong xe ô tô của mẹ không?) = 'wonders if her mum has driven to work with her gym kit' -> Chọn C."
      }
    ]
  },
  {
    id: "p1_de4",
    title: "Phần 1 - Đề 04 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de4_q1.png",
        signText: "Marta, I won't be ready in time to catch the bus into town with you, so I'll get a lift there with Mum instead. See you at the shopping centre at about 3 p.m. Lena",
        signVi: "Marta ơi, mình sẽ không chuẩn bị kịp giờ để bắt xe buýt vào thị trấn cùng bạn đâu, nên mình sẽ đi nhờ xe của Mẹ vào đó. Hẹn gặp bạn ở trung tâm mua sắm lúc khoảng 3 giờ chiều nhé. Lena.",
        options: [
          { key: "A", text: "A. suggesting that Marta travels into town without her. (Đề nghị Marta cứ đi vào thị trấn trước mà không có cô ấy)" },
          { key: "B", text: "B. offering Marta a lift into town instead of catching the bus. (Mời Marta đi nhờ xe ô tô của mẹ - Sai vì Lena tự đi với mẹ)" },
          { key: "C", text: "C. checking the time she arranged to meet Marta at the shopping Centre. (Kiểm tra lại giờ hẹn)" }
        ],
        answer: "A",
        explanation: "Lena không kịp giờ đi xe buýt cùng Marta nên bảo Marta cứ đi trước, còn Lena đi xe mẹ rồi gặp ở trung tâm lúc 3h = 'suggesting that Marta travels into town without her' -> Chọn A."
      },
      {
        qNum: 2,
        image: "assets/reading/de4_q2.png",
        signText: "From: Coach | To: Hockey team | You played well in last week's game, but we'll need extra practice before our match against Anbridge next month - they're good. So see you on Saturday, usual place, 1p.m. - or call me.",
        signVi: "Từ: Huấn luyện viên | Gửi: Đội khúc côn cầu | Các em đã chơi tốt ở trận tuần trước, nhưng chúng ta cần tập luyện thêm trước trận gặp đội Anbridge vào tháng tới - họ rất mạnh. Hẹn gặp thứ Bảy lúc 1h chiều ở chỗ cũ - hoặc gọi cho thầy.",
        options: [
          { key: "A", text: "A. The coach needs team members to tell him if they’re available for a match. (Bảo báo xem có rảnh đi thi đấu không)" },
          { key: "B", text: "B. The coach wants to help the team improve their performance before they play again. (Huấn luyện viên muốn giúp đội cải thiện phong độ trước khi thi đấu trận tiếp theo)" },
          { key: "C", text: "C. The coach is congratulating the netball team for winning their game last week. (Sai tên môn thể thao)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'need extra practice before our match against Anbridge' (cần tập luyện thêm trước trận đấu tới) = 'help the team improve their performance before they play again' -> Chọn B."
      },
      {
        qNum: 3,
        image: "assets/reading/de4_q3.png",
        signText: "Please give staff at the desk your college student number before using any of the computers in the Study Centre.",
        signVi: "Vui lòng đọc mã số sinh viên trường cao đẳng của bạn cho nhân viên tại quầy trước khi sử dụng bất kỳ máy tính nào trong Trung tâm Học tập.",
        options: [
          { key: "A", text: "A. Staff at the desk will show you how to use the computers here. (Nhân viên hướng dẫn cách dùng máy tính)" },
          { key: "B", text: "B. These computers are reserved only for students at this college. (Những máy tính này chỉ dành riêng cho sinh viên của trường cao đẳng này)" },
          { key: "C", text: "C. If you’re not a college student, ask staff for permission to use a computer. (Nếu không phải sinh viên thì xin phép nhân viên)" }
        ],
        answer: "B",
        explanation: "Phải cung cấp mã số sinh viên của trường ('your college student number') trước khi dùng máy tính -> Máy tính chỉ dành riêng cho sinh viên của trường ('reserved only for students at this college') -> Chọn B."
      },
      {
        qNum: 4,
        image: "assets/reading/de4_q4.png",
        signText: "Tom, The sports shop called - the one on Hatton Street. They've finally repaired your tennis racket! Will you have time to collect it, or shall I do it on my way home from work? Mum",
        signVi: "Tom à, cửa hàng thể thao trên phố Hatton vừa gọi đấy. Cuối cùng họ cũng sửa xong vợt tennis của con rồi! Con có thời gian đi lấy không, hay để mẹ lấy trên đường đi làm về? Mẹ.",
        options: [
          { key: "A", text: "A. How to find the sports shop that’s repaired Tom’s racket. (Cách tìm đường tới cửa hàng)" },
          { key: "B", text: "B. whether the sports shop will still be open when she finishes work. (Liệu cửa hàng còn mở cửa khi mẹ tan làm không)" },
          { key: "C", text: "C. if Tom is going to be available to pick up his racket. (Liệu Tom có rảnh để đi lấy vợt của mình không)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'Will you have time to collect it?' (Con có thời gian đi lấy vợt không?) = 'if Tom is going to be available to pick up his racket' (collect = pick up) -> Chọn C."
      },
      {
        qNum: 5,
        image: "assets/reading/de4_q5.png",
        signText: "Milton Music Store: Second-hand guitars and violins for sale. Very reasonable prices. New instruments also available. Call: 08413 672 521",
        signVi: "Cửa hàng Nhạc cụ Milton: Bán đàn guitar và violin cũ (đã qua sử dụng). Giá cả rất hợp lý (rẻ). Cũng có sẵn nhạc cụ mới.",
        options: [
          { key: "A", text: "A. This store has more second-hand instruments available than new ones. (Nhiều nhạc cụ cũ hơn mới - Không đề cập số lượng)" },
          { key: "B", text: "B. You can only buy instruments here that other people have already used. (Chỉ bán đồ cũ - Sai vì có cả 'New instruments')" },
          { key: "C", text: "C. This store doesn’t charge a lot for instruments that aren’t new. (Cửa hàng này không thu giá đắt cho những nhạc cụ không phải đồ mới)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'Second-hand guitars and violins' = 'instruments that aren't new'; 'Very reasonable prices' (giá rất hợp lý/rẻ) = 'doesn't charge a lot' -> Chọn C."
      }
    ]
  },
  {
    id: "p1_de5",
    title: "Phần 1 - Đề 05 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de5_q1.png",
        signText: "From: Mrs Evans | To: All students | Could everyone involved in the school performance for parents tomorrow please meet in the hall at 4 p.m. today for the final practice?",
        signVi: "Từ: Cô Evans | Gửi: Học sinh | Tất cả các em tham gia buổi biểu diễn của trường dành cho phụ huynh vào ngày mai vui lòng tập trung tại hội trường lúc 4h chiều nay để tổng duyệt lần cuối nhé?",
        options: [
          { key: "A", text: "A. Mrs. Evans wants to check who is taking part in the performance this afternoon. (Kiểm tra ai tham gia chiều nay)" },
          { key: "B", text: "B. Mrs. Evans wants everyone to practice their performance again before the audience sees it. (Cô Evans muốn mọi người tập luyện tiết mục một lần nữa trước khi khán giả xem)" },
          { key: "C", text: "C. Mrs. Evans is letting students know that parents are coming to the practice tomorrow. (Phụ huynh đến xem buổi tập)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'final practice' (tập lần cuối chiều nay) trước buổi biểu diễn cho phụ huynh ngày mai ('performance for parents tomorrow') = 'practice their performance again before the audience sees it' -> Chọn B."
      },
      {
        qNum: 2,
        image: "assets/reading/de5_q2.png",
        signText: "PLEASE DON'T FEED BREAD TO THE DUCKS! AVAILABLE FOR SALE INSIDE LAKE SHOP: SPECIAL FOOD PERMITTED FOR BIRDS",
        signVi: "VUI LÒNG KHÔNG CHO VỊT ĂN BÁNH MÌ! CÓ BÁN TRONG CỬA HÀNG BỜ HỒ: THỨC ĂN ĐẶC BIỆT ĐƯỢC PHÉP DÙNG CHO CHIM/VỊT.",
        options: [
          { key: "A", text: "A. If you need bread during your visit, it’s available for sale inside the shop. (Cửa hàng bán bánh mì - Sai)" },
          { key: "B", text: "B. Feeding the birds on the lake is not allowed unless you have special permission. (Cấm cho chim ăn trừ khi có giấy phép đặc biệt - Sai)" },
          { key: "C", text: "C. Visitors are encouraged not to give the birds anything apart from proper bird food. (Du khách được khuyến cáo không cho chim ăn bất cứ thứ gì ngoài thức ăn chuẩn dành cho chim)" }
        ],
        answer: "C",
        explanation: "Không cho ăn bánh mì, chỉ cho ăn thức ăn đặc biệt dành cho chim ('SPECIAL FOOD PERMITTED FOR BIRDS') = 'not to give the birds anything apart from proper bird food' -> Chọn C."
      },
      {
        qNum: 3,
        image: "assets/reading/de5_q3.png",
        signText: "Tim, Your swimming coach rang - he wants to know if you're swimming tomorrow, after your injury. I wasn't sure if you felt your leg was fully recovered, so can you let him know? Mum",
        signVi: "Tim à, thầy dạy bơi của con vừa gọi - thầy muốn biết ngày mai con có đi bơi không sau chấn thương vừa rồi. Mẹ không chắc con thấy chân đã hồi phục hẳn chưa, nên con báo cho thầy biết nhé? Mẹ.",
        options: [
          { key: "A", text: "A. Tim must decide whether he’s well enough to swim after his injury. (Tim phải tự quyết định xem mình đã đủ khỏe để đi bơi sau chấn thương chưa)" },
          { key: "B", text: "B. Tim’s mum doesn’t think Tim is fit and ready to go swimming yet. (Mẹ nghĩ Tim chưa khỏe)" },
          { key: "C", text: "C. Tim needs to inform his swimming coach that he’s injured his leg. (Báo cho thầy là bị đau chân - Sai vì thầy biết rồi)" }
        ],
        answer: "A",
        explanation: "Mẹ không chắc chân Tim đã khỏi hẳn chưa nên bảo Tim tự quyết định và báo cho thầy ('I wasn't sure if you felt your leg was fully recovered, so can you let him know?') -> Chọn A."
      },
      {
        qNum: 4,
        image: "assets/reading/de5_q4.png",
        signText: "Lucy, I discovered when I got home that one of my new earrings was missing from my ear. Can you remember which shop we got them from? I'll get another pair - they weren't expensive. Jade",
        signVi: "Lucy ơi, lúc về đến nhà mình mới phát hiện bị rơi mất một bên khuyên tai mới. Bạn có nhớ bọn mình mua nó ở cửa hàng nào không? Mình sẽ mua một đôi khác - nó cũng không đắt. Jade.",
        options: [
          { key: "A", text: "A. tell Jade if she knows where a missing item is. (Chỉ chỗ chiếc khuyên tai bị rơi)" },
          { key: "B", text: "B. accompany Jade on a shopping trip into town. (Đi mua sắm cùng Jade)" },
          { key: "C", text: "C. help Jade to replace something she’s lost. (Giúp Jade mua thay thế món đồ cô ấy đã làm mất)" }
        ],
        answer: "C",
        explanation: "Jade hỏi tên cửa hàng đã mua để đi mua lại đôi khác thay cho chiếc bị mất ('remember which shop we got them from? I'll get another pair') = 'help Jade to replace something she's lost' -> Chọn C."
      },
      {
        qNum: 5,
        image: "assets/reading/de5_q5.png",
        signText: "Art Room closed - heating problems. See Mr James in Room B16 to check where your art lessons will be.",
        signVi: "Phòng Mỹ thuật đóng cửa - hỏng hệ thống sưởi. Hãy gặp thầy James ở Phòng B16 để kiểm tra xem tiết học mỹ thuật của bạn sẽ học ở phòng nào.",
        options: [
          { key: "A", text: "A. Art classes will be in Room B16 as the Art Room is too cold. (Lớp vẽ học ở phòng B16 - Sai vì đến B16 chỉ để hỏi thầy James thôi)" },
          { key: "B", text: "B. To find out which room to go to for art lessons, ask Mr. James. (Để biết phải đến phòng nào học vẽ, hãy hỏi thầy James)" },
          { key: "C", text: "C. Mr. James is taking all art lessons until problems in the Art Room are fixed. (Thầy James dạy thay tất cả lớp vẽ)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'See Mr James in Room B16 to check where your art lessons will be' = 'To find out which room to go to for art lessons, ask Mr. James' -> Chọn B."
      }
    ]
  },
  {
    id: "p1_de6",
    title: "Phần 1 - Đề 06 (Câu 1 - 5)",
    questions: [
      {
        qNum: 1,
        image: "assets/reading/de6_q1.png",
        signText: "Erica, I've just read that novel you lent me - really enjoyed it, so I'm feeling sad I've finally finished it! Just wondering if you've got ideas for anything else I might like as much. Katie",
        signVi: "Erica ơi, mình vừa đọc xong cuốn tiểu thuyết bạn cho mượn - hay lắm, nên mình thấy tiếc vì đã đọc hết mất rồi! Không biết bạn có gợi ý cuốn nào khác hay tương tự mà mình có thể thích không. Katie.",
        options: [
          { key: "A", text: "A. Katie is upset that Erica hasn’t returned the book she’s borrowed. (Buồn vì Erica chưa trả sách)" },
          { key: "B", text: "B. Katie disagrees with Erica about a book they’ve both just read. (Bất đồng ý kiến về cuốn sách)" },
          { key: "C", text: "C. Katie wants some suggestions about what she could read next. (Katie muốn xin một vài gợi ý về cuốn sách cô ấy có thể đọc tiếp theo)" }
        ],
        answer: "C",
        explanation: "Từ đồng nghĩa: 'wondering if you've got ideas for anything else I might like' (xin gợi ý sách khác để đọc tiếp) = 'wants some suggestions about what she could read next' -> Chọn C."
      },
      {
        qNum: 2,
        image: "assets/reading/de6_q2.png",
        signText: "PLEASE DO NOT LEAVE BICYCLES HERE! ENTRANCE IN USE NIGHT AND DAY. CYCLE PARK BEHIND BUILDING.",
        signVi: "VUI LÒNG KHÔNG ĐỂ XE ĐẠP Ở ĐÂY! LỐI VÀO ĐƯỢC SỬ DỤNG CẢ NGÀY LẪN ĐÊM. BÃI ĐỖ XE ĐẠP Ở PHÍA SAU TÒA NHÀ.",
        options: [
          { key: "A", text: "A. This entrance is only for use by cyclists who need to enter the building. (Lối vào chỉ dành cho người đi xe đạp)" },
          { key: "B", text: "B. You will prevent people entering and leaving if your bicycle is left here. (Bạn sẽ cản trở người ra vào nếu để xe đạp ở đây)" },
          { key: "C", text: "C. There is somewhere you can leave your bicycle opposite this building. (Bãi xe đối diện tòa nhà - Sai vì ở đằng sau 'behind')" }
        ],
        answer: "B",
        explanation: "Không để xe đạp ở lối ra vào dùng cả ngày lẫn đêm ('ENTRANCE IN USE NIGHT AND DAY') vì sẽ chắn lối đi của người ra vào = 'prevent people entering and leaving if your bicycle is left here' -> Chọn B."
      },
      {
        qNum: 3,
        image: "assets/reading/de6_q3.png",
        signText: "From: Mr Davidson | To: Students | Thanks for attending the film show yesterday, and the director's interesting talk. The questions you asked him, and the lively discussion in class afterwards, showed you'd really thought about the film.",
        signVi: "Từ: Thầy Davidson | Gửi: Học sinh | Cảm ơn các em đã tham dự buổi chiếu phim hôm qua và buổi nói chuyện thú vị của đạo diễn. Những câu hỏi các em đặt cho ông ấy và cuộc thảo luận sôi nổi trong lớp sau đó cho thấy các em thực sự suy ngẫm sâu sắc về bộ phim.",
        options: [
          { key: "A", text: "A. to give his opinion of the film they watched together. (Đưa ra ý kiến của thầy về bộ phim)" },
          { key: "B", text: "B. to suggest that they should spend another lesson talking about the film. (Đề nghị dành thêm tiết nữa thảo luận)" },
          { key: "C", text: "C. to congratulate them on the way they took part in a film event. (Để khen ngợi/chúc mừng học sinh về cách các em tham gia tích cực vào sự kiện chiếu phim)" }
        ],
        answer: "C",
        explanation: "Thầy khen ngợi học sinh đã đặt câu hỏi hay cho đạo diễn và thảo luận sôi nổi = 'congratulate them on the way they took part in a film event' -> Chọn C."
      },
      {
        qNum: 4,
        image: "assets/reading/de6_q4.png",
        signText: "UNDER-16s SAILING CLUB: Now taking new members. Limited spaces available. Club meets every Saturday - come along! Fees: weekly or monthly.",
        signVi: "CLB ĐUA THUYỀN BUỒM DƯỚI 16 TUỔI: Hiện đang nhận thành viên mới. Số chỗ có hạn. CLB sinh hoạt thứ Bảy hàng tuần - hãy đến tham gia! Học phí: đóng theo tuần hoặc theo tháng.",
        options: [
          { key: "A", text: "A. Young people have the chance to learn some new watersports at this club. (Học nhiều môn thể thao dưới nước - Sai vì chỉ có môn Sailing)" },
          { key: "B", text: "B. You don’t need to pay for several sessions in advance at this club. (Bạn không cần phải đóng tiền trước cho nhiều buổi liền ở CLB này)" },
          { key: "C", text: "C. To become a member at this club, apply by Saturday at the latest. (Hạn chót đăng ký là thứ Bảy - Sai vì thứ Bảy hàng tuần là lịch sinh hoạt)" }
        ],
        answer: "B",
        explanation: "Từ đồng nghĩa: 'Fees: weekly or monthly' (Học phí có thể đóng từng tuần một, không bắt buộc đóng trước nhiều buổi) = 'You don't need to pay for several sessions in advance' -> Chọn B."
      },
      {
        qNum: 5,
        image: "assets/reading/de6_q5.png",
        signText: "Latest news! Despite previous difficulties between members, pop band Melt has just announced a concert tour later in the year. Tickets on sale from ticket agents soon! Watch this website for details.",
        signVi: "Tin mới nhất! Bất chấp những bất đồng trước đây giữa các thành viên, ban nhạc pop Melt vừa công bố chuyến lưu diễn vào cuối năm nay. Vé sẽ sớm được bán tại các đại lý vé! Hãy theo dõi trang web này để biết chi tiết.",
        options: [
          { key: "A", text: "A. To attend a Melt tour concert, check the site regularly to find out more. (Để tham dự buổi hòa nhạc của Melt, hãy kiểm tra trang web thường xuyên để biết thêm chi tiết)" },
          { key: "B", text: "B. You’ll soon be able to buy tickets for Melt’s concerts on this website. (Mua vé trên web này - Sai vì vé bán ở đại lý 'from ticket agents')" },
          { key: "C", text: "C. Melt has just started touring again even though they’ve had problems in the band. (Đã bắt đầu lưu diễn rồi - Sai vì cuối năm mới diễn 'later in the year')" }
        ],
        answer: "A",
        explanation: "Từ đồng nghĩa: 'Watch this website for details' (Theo dõi trang web này để biết chi tiết về buổi hòa nhạc) = 'To attend a Melt tour concert, check the site regularly to find out more' -> Chọn A."
      }
    ]
  }
];

// ==================== PHẦN 2: 5 ĐỀ GHÉP ĐOẠN VĂN (25 CÂU) ====================
const READING_PART2_TESTS = [
  {
    id: "p2_de1",
    title: "Phần 2 - Đề 01: Chọn Bãi Biển (Beaches)",
    topicVi: "5 người dưới đây muốn tìm một bãi biển để đi vào cuối tuần. Hãy ghép mỗi người (1-5) với bãi biển phù hợp nhất (A-E).",
    passages: [
      {
        key: "A",
        title: "A. Silver Sands",
        text: "This beach has a sea temperature slightly higher than other coastal areas, and with its gentle waves it’s perfect for children. There’s plenty to do, too, with play leaders offering games to entertain younger ones, and surfing and sailing available at all levels, including beginners. The snack bar is excellent, too.",
        textVi: "Bãi biển này có nhiệt độ nước biển ấm hơn các vùng khác, sóng nhẹ rất hoàn hảo cho trẻ em. Có người hướng dẫn tổ chức trò chơi cho trẻ nhỏ, cùng môn lướt sóng và chèo thuyền cho mọi cấp độ, kể cả người mới bắt đầu (beginners). Quầy đồ ăn nhẹ cũng rất tuyệt."
      },
      {
        key: "B",
        title: "B. Minton Strand",
        text: "The sea here offers safe swimming and sailing, even for beginners, but there's still plenty to do when you want a change from sunbathing. A teenagers' beach club offers sports like cycle rides, volleyball and beach chess - great for everyone getting to know each other!",
        textVi: "Biển ở đây bơi và chèo thuyền rất an toàn cho cả người mới bắt đầu (beginners). Câu lạc bộ bãi biển dành cho thanh thiếu niên có đạp xe, bóng chuyền và cờ vua bãi biển - rất tuyệt để mọi người làm quen kết bạn cùng lứa tuổi (getting to know each other)!"
      },
      {
        key: "C",
        title: "C. Holly Bay",
        text: "The café here serves delicious meals and sandwiches! The water’s calm in the bay, perfect for people wanting to swim across it - around 2 km! However, it’s very deep, so is only suitable for strong swimmers. There are often sand artists here, and horses for hire to take you along the beach.",
        textVi: "Quán cà phê phục vụ bữa ăn và bánh sandwich ngon tuyệt! Nước êm, hoàn hảo cho người muốn bơi đường dài qua vịnh khoảng 2 km (chỉ hợp với người bơi giỏi - strong swimmers). Ở đây còn có ngựa cho thuê (horses for hire) để cưỡi dọc bãi biển."
      },
      {
        key: "D",
        title: "D. South Beach",
        text: "This beautiful beach offers safe swimming. And when you fancy a change from sunbathing or watersports, there’s a funfair nearby, and beautiful gardens to walk through, with tables and chairs where you can eat your own food. Leave your car by the gardens, and you’ll be on the beach almost immediately.",
        textVi: "Bãi biển đẹp và bơi an toàn. Khi muốn đổi gió, có khu hội chợ (funfair) gần đó và khu vườn đẹp với bàn ghế nơi bạn có thể tự ăn đồ ăn mang theo (eat your own food = picnic). Đỗ xe ô tô cạnh khu vườn là bước ra tới biển ngay lập tức."
      },
      {
        key: "E",
        title: "E. Bar Mouth Beach",
        text: "This beach often has displays of animals and birds - skillfully made from sand, which you can also learn how to do. It’s also the perfect place for lying in the sun - or why not explore the beach paths on foot for an hour or two? The views are fantastic.",
        textVi: "Bãi biển thường có triển lãm hình thú và chim làm tinh xảo từ cát (made from sand) mà bạn có thể học cách làm. Đây cũng là nơi hoàn hảo để nằm tắm nắng (lying in the sun) hoặc đi bộ khám phá đường ven biển 1-2 tiếng."
      }
    ],
    questions: [
      {
        qNum: 1,
        text: "1. Neil and his family want a beach that’s close to a car park and offers several other activities apart from spending time in the sea. They’d also like a picnic area near the beach.",
        textVi: "1. Gia đình Neil muốn bãi biển gần bãi đỗ xe (close to a car park), có các hoạt động khác ngoài tắm biển, và có khu vực ăn picnic gần biển.",
        answer: "D",
        explanation: "Mẹo khớp từ: 'close to a car park' = 'Leave your car by the gardens, on the beach immediately'; 'other activities' = 'funfair nearby'; 'picnic area' = 'tables and chairs where you can eat your own food' -> Chọn D."
      },
      {
        qNum: 2,
        text: "2. Jack and Henry can swim well, so they’d like opportunities for distance swimming with their dad. Their mum wants to go riding on the beach, and also buy snacks for everyone there.",
        textVi: "2. Jack và Henry bơi giỏi, muốn bơi đường dài (distance swimming). Mẹ muốn cưỡi ngựa trên biển (go riding) và mua đồ ăn nhẹ.",
        answer: "C",
        explanation: "Mẹo khớp từ: 'swim well / distance swimming' = 'swim across it - 2 km / strong swimmers'; 'go riding' = 'horses for hire'; 'buy snacks' = 'café serves delicious meals and sandwiches' -> Chọn C."
      },
      {
        qNum: 3,
        text: "3. Salma and Katia want to go somewhere they can try watersports for the first time. Their mum wants a beach with warm water, and organized activities suitable for their small sister.",
        textVi: "3. Salma và Katia muốn thử thể thao dưới nước lần đầu (for the first time). Mẹ muốn biển nước ấm (warm water) và có trò chơi tổ chức cho em gái nhỏ.",
        answer: "A",
        explanation: "Mẹo khớp từ: 'watersports for the first time' = 'surfing and sailing... including beginners'; 'warm water' = 'sea temperature slightly higher'; 'activities for small sister' = 'play leaders offering games to entertain younger ones' -> Chọn A."
      },
      {
        qNum: 4,
        text: "4. Anna and her family would like to do some sunbathing, but also have a long walk along the coast. Anna also wants to try doing some sand sculptures.",
        textVi: "4. Gia đình Anna muốn tắm nắng (sunbathing), đi bộ đường dài dọc bờ biển (long walk) và học làm điêu khắc cát (sand sculptures).",
        answer: "E",
        explanation: "Mẹo khớp từ: 'sunbathing' = 'lying in the sun'; 'long walk' = 'explore the beach paths on foot for an hour or two'; 'sand sculptures' = 'animals and birds skillfully made from sand, learn how to do' -> Chọn E."
      },
      {
        qNum: 5,
        text: "5. Sylvie’s family wants a beach suitable for Sylvie’s small sister to go swimming, as she’s only just learned. Sylvie wants somewhere with various organised games and activities, where she can meet other people her age.",
        textVi: "5. Gia đình Sylvie muốn biển an toàn cho em gái mới tập bơi (just learned). Sylvie muốn nơi có nhiều trò chơi thể thao cho tuổi teen để kết bạn cùng tuổi (meet other people her age).",
        answer: "B",
        explanation: "Mẹo khớp từ: 'just learned swimming' = 'safe swimming, even for beginners'; 'games and activities / meet other people her age' = 'teenagers' beach club... getting to know each other' -> Chọn B."
      }
    ]
  },
  {
    id: "p2_de2",
    title: "Phần 2 - Đề 02: Chọn Phim Trường (Film Studios)",
    topicVi: "5 người dưới đây muốn đến thăm một phim trường (studio) nơi sản xuất các bộ phim. Hãy ghép mỗi người (1-5) với phim trường phù hợp nhất (A-E). (Mẹo nhớ nhanh: 1.C - 2.E - 3.B - 4.D - 5.A)",
    passages: [
      {
        key: "A",
        title: "A. Grand Studios",
        text: "Come and visit amazingly realistic sets, from the streets of New York to the historical sites of Rome - and walk around them. The tour also includes a bus ride to places in the surrounding area which have appeared in films, with a staff member to tell you whatever you'd like to know.",
        textVi: "Hãy đến thăm bối cảnh chân thực từ đường phố New York đến di tích lịch sử Rome. Chuyến đi còn bao gồm đi xe buýt tới các địa điểm quay phim bên ngoài phim trường (surrounding area), có nhân viên hướng dẫn giải đáp mọi câu hỏi của bạn."
      },
      {
        key: "B",
        title: "B. West Ways",
        text: "To visit this studio, get tickets in advance through the website, to avoid long queues - it’s very popular with people who love top movies from the 40s, many of which were filmed here. The studio also has a great selection of items from various movies, now on sale as souvenirs!",
        textVi: "Đặt vé trước qua trang web (through the website) để tránh xếp hàng - rất nổi tiếng với những người yêu thích các bộ phim kinh điển từ thập niên 1940. Phim trường còn bán nhiều đồ vật từng xuất hiện trong phim làm quà lưu niệm!"
      },
      {
        key: "C",
        title: "C. Waverley Studios",
        text: "These studios are huge, with plenty of space for displaying the scenery and stages where big stars acted in scenes from famous films. Check the website to see exactly what the studio offers inside. And because you’re not shown around in groups, you can spend as much time there as you want!",
        textVi: "Phim trường khổng lồ trưng bày bối cảnh và sân khấu thật nơi các ngôi sao từng đóng. Hãy xem trang web để biết chính xác bên trong có gì. Vì không phải đi theo đoàn, bạn có thể tự do tham quan theo tốc độ của riêng mình bao lâu tùy thích!"
      },
      {
        key: "D",
        title: "D. Movie World",
        text: "Many famous movies from the last century were made in these studios, and you can still see the costumes worn in them, and the original sets used in the films. There’s a useful digital guide you can buy here, so you’ll find your way through these studios really quickly!",
        textVi: "Nhiều phim nổi tiếng thế kỷ trước được quay tại đây. Tại đây có bán thiết bị hướng dẫn kỹ thuật số (useful digital guide) rất hữu ích giúp bạn tìm đường tham quan nhanh chóng!"
      },
      {
        key: "E",
        title: "E. Film Park",
        text: "Film Park has an amazing collection of old cars once used in films - and they still work! So, have a trip in one and see the studios as you’re driven around its huge city street scenes. There’s also a collection of original clothes that stars were dressed in for their movies. Visitors get free photos of themselves as they leave.",
        textVi: "Có bộ sưu tập ô tô cổ từng dùng trong phim vẫn còn chạy được - bạn có thể ngồi trên xe dạo quanh phim trường! Ngoài ra còn có bộ sưu tập trang phục gốc (original clothes = costumes) mà các ngôi sao đã mặc."
      }
    ],
    questions: [
      {
        qNum: 1,
        text: "1. Tom wants to look around the studio at his own speed, and visit the actual sets where films were made. His mum wants to see online what the studio is like before she buys tickets.",
        textVi: "1. Tom muốn tự do tham quan theo tốc độ riêng (at his own speed) và thăm bối cảnh thật. Mẹ muốn xem trước trên mạng (see online) bên trong có gì.",
        answer: "C",
        explanation: "Mẹo khớp từ: 'at his own speed' = 'not shown around in groups, spend as much time as you want'; 'see online what the studio is like' = 'Check the website to see exactly what the studio offers inside' -> Chọn C."
      },
      {
        qNum: 2,
        text: "2. Ingrid is interested in seeing costumes that famous actors have worn, and she’d also like to ride on a vehicle that originally appeared in a film.",
        textVi: "2. Ingrid muốn xem trang phục (costumes) diễn viên nổi tiếng đã mặc và đi trên một chiếc xe (ride on a vehicle) từng xuất hiện trong phim.",
        answer: "E",
        explanation: "Mẹo khớp từ: 'costumes' = 'original clothes that stars were dressed in'; 'ride on a vehicle that appeared in a film' = 'old cars once used in films... have a trip in one' -> Chọn E."
      },
      {
        qNum: 3,
        text: "3. Roberto wants to visit a studio where famous films were made many years ago, and buy something that appeared in one of the films. His dad wants to book online before they go.",
        textVi: "3. Roberto muốn thăm phim trường quay các phim nổi tiếng từ nhiều năm trước, mua món đồ xuất hiện trong phim. Bố muốn đặt vé online trước khi đi.",
        answer: "B",
        explanation: "Mẹo khớp từ: 'films made many years ago' = 'movies from the 40s'; 'buy something that appeared in films' = 'items from various movies, now on sale'; 'book online' = 'get tickets in advance through the website' -> Chọn B."
      },
      {
        qNum: 4,
        text: "4. Simone likes science fiction films, and prefers looking at digital displays about how special effects are achieved to reading information. Simone’s dad wants to get a digital guide.",
        textVi: "4. Bố của Simone muốn mua một thiết bị hướng dẫn kỹ thuật số (get a digital guide).",
        answer: "D",
        explanation: "Mẹo khớp từ: 'Simone's dad wants to get a digital guide' = 'There's a useful digital guide you can buy here' -> Chọn D."
      },
      {
        qNum: 5,
        text: "5. Ben is interested in how scenes from famous cities are created in studios. He’d also like to visit film locations outside the studios, accompanied by a guide who can answer his questions.",
        textVi: "5. Ben muốn xem bối cảnh các thành phố nổi tiếng (famous cities), đi thăm địa điểm quay bên ngoài phim trường (outside the studios) cùng hướng dẫn viên trả lời câu hỏi.",
        answer: "A",
        explanation: "Mẹo khớp từ: 'famous cities' = 'streets of New York to Rome'; 'outside the studios' = 'bus ride to places in the surrounding area'; 'guide answer questions' = 'staff member to tell you whatever you'd like to know' -> Chọn A."
      }
    ]
  },
  {
    id: "p2_de3",
    title: "Phần 2 - Đề 03: Chọn Phim Hoạt Hình (Animated Films)",
    topicVi: "5 người dưới đây muốn xem một bộ phim hoạt hình. Hãy ghép mỗi người (1-5) với bộ phim phù hợp nhất (A-E). (Mẹo nhớ nhanh: 1.A - 2.D - 3.B - 4.C - 5.E)",
    passages: [
      {
        key: "A",
        title: "A. Terry",
        text: "The pop music in this film is great, as it features the voices of top performers. The film follows a friendly tiger in the jungle, who becomes a hero to his friends. This film first came out in the 70s, and the graphics in this beautiful film have changed very little.",
        textVi: "Nhạc pop trong phim rất tuyệt với giọng hát của các ca sĩ hàng đầu (top performers). Phim kể về chú hổ thân thiện trong rừng (tiger = animal). Phim ra mắt từ thập niên 70 với nét vẽ truyền thống ít thay đổi."
      },
      {
        key: "B",
        title: "B. Constanz",
        text: "This beautiful film, with simple graphics, is based on the well-known novel, which has become very popular in school classrooms. Although it’s full of comedy situations and surprises from beginning to end, the film also has a serious message, and will leave you with something to think about.",
        textVi: "Bộ phim dựa trên cuốn tiểu thuyết nổi tiếng (well-known novel). Dù đầy tình huống hài hước (comedy) và bất ngờ, phim vẫn mang thông điệp sâu sắc để suy ngẫm và học hỏi."
      },
      {
        key: "C",
        title: "C. Magic Makers",
        text: "This is a gentle film about a village of animals who all help each other through life - but things don't always go at all as they expected. In fact, they're usually far better! A beautiful, funny film with great songs you won't forget. You'll never get tired of watching it!",
        textVi: "Bộ phim nhẹ nhàng vui vẻ về ngôi làng động vật giúp đỡ nhau (không phải anh hùng đánh kẻ xấu), mọi chuyện luôn diễn ra bất ngờ tốt đẹp hơn mong đợi! Bạn sẽ không bao giờ chán khi xem đi xem lại nó (never get tired of watching it)!"
      },
      {
        key: "D",
        title: "D. Imagining",
        text: "While you’re watching this beautiful film, you’ll also be entertained by the wonderful piano and violin music that accompanies it. It’s a film for the whole family, including young children, to sit down and see together. And everyone will find that they have something in common with the people in the film.",
        textVi: "Phim có nhạc đệm hoàn toàn bằng đàn piano và violin (chỉ có nhạc cụ, không có lời hát). Đây là bộ phim cho cả gia đình, kể cả trẻ nhỏ cùng xem, và ai cũng thấy nhân vật giống mình (something in common)."
      },
      {
        key: "E",
        title: "E. Roundabout",
        text: "The pictures are so fantastic, they almost need nothing more than the piano music that accompanies them. The film focuses on some brave friends who come together to support each other in various ways, and the well-known performers saying their words bring something really special to it.",
        textVi: "Hình ảnh hoạt hình tuyệt đẹp (pictures are so fantastic). Phim xoay quanh những người bạn dũng cảm (brave friends = show courage) hỗ trợ nhau, cùng các diễn viên nổi tiếng lồng tiếng (well-known performers saying their words)."
      }
    ],
    questions: [
      {
        qNum: 1,
        text: "1. Kerim wants a film that uses traditional animation methods, such as simple drawings rather than computers to create pictures. He particularly enjoys films about animals, and with great songs sung by well-known singers.",
        textVi: "1. Kerim muốn phim hoạt hình vẽ truyền thống, về động vật (animals) và có bài hát do ca sĩ nổi tiếng hát (well-known singers).",
        answer: "A",
        explanation: "Mẹo khớp từ: 'animals' = 'friendly tiger in the jungle'; 'great songs sung by well-known singers' = 'pop music... voices of top performers' -> Chọn A."
      },
      {
        qNum: 2,
        text: "2. Alice, her mum and small sister want a film they can all enjoy. Alice loves films where she feels the main characters are like her, and that have soundtracks involving only instruments, with no singing.",
        textVi: "2. Gia đình Alice và em gái nhỏ muốn phim cả nhà cùng xem được, nhân vật giống mình (like her) và nhạc phim chỉ có nhạc cụ không có hát (only instruments).",
        answer: "D",
        explanation: "Mẹo khớp từ: 'all enjoy' = 'for the whole family, including young children'; 'characters like her' = 'something in common with the people'; 'only instruments' = 'piano and violin music' -> Chọn D."
      },
      {
        qNum: 3,
        text: "3. Lukas enjoys films that make him laugh, but that he can learn something from at the same time. He’s a keen reader, and he’d like a film of something he’s probably already read.",
        textVi: "3. Lukas thích phim hài gây cười (make him laugh) nhưng có bài học ý nghĩa, và dựa trên cuốn sách cậu đã từng đọc (already read).",
        answer: "B",
        explanation: "Mẹo khớp từ: 'make him laugh' = 'comedy situations'; 'learn something' = 'serious message'; 'something he's already read' = 'based on the well-known novel, popular in school classrooms' -> Chọn B."
      },
      {
        qNum: 4,
        text: "4. Minnie wants to see a happy film that isn’t just about heroes against bad people. She’d like a film that’s full of surprises, that she’ll want to watch over and over again.",
        textVi: "4. Minnie muốn xem phim vui vẻ không phải chuyện anh hùng đánh kẻ ác, có nhiều bất ngờ và muốn xem đi xem lại nhiều lần (watch over and over again).",
        answer: "C",
        explanation: "Mẹo khớp từ: 'isn't about heroes against bad people' = 'gentle film about a village of animals who help each other'; 'watch over and over again' = 'never get tired of watching it' -> Chọn C."
      },
      {
        qNum: 5,
        text: "5. Susana wants to see a film about characters that show courage in different situations, and that have the voices of famous actors. She’d like the film to have really beautiful animation.",
        textVi: "5. Susana muốn xem phim về nhân vật dũng cảm (show courage), do diễn viên nổi tiếng lồng tiếng (voices of famous actors) và hình ảnh tuyệt đẹp.",
        answer: "E",
        explanation: "Mẹo khớp từ: 'show courage' = 'brave friends'; 'voices of famous actors' = 'well-known performers saying their words'; 'beautiful animation' = 'pictures are so fantastic' -> Chọn E."
      }
    ]
  },
  {
    id: "p2_de4",
    title: "Phần 2 - Đề 04: Chọn Trang Web Địa Lý (Geography Websites)",
    topicVi: "5 học sinh dưới đây đang làm dự án Địa lý và cần tìm trang web hỗ trợ. Hãy ghép mỗi người (1-5) với trang web phù hợp nhất (A-E). (Mẹo nhớ nhanh: 1.C - 2.A - 3.D - 4.B - 5.E)",
    passages: [
      {
        key: "A",
        title: "A. Geographical",
        text: "This website has lots of maps, quizzes and advice, to check your knowledge of what you've studied - and remind you of anything you've forgotten! There's a brilliant section about popular places in many different countries, which attract large numbers of visitors, with background historical details about the reasons these places are now so well known.",
        textVi: "Trang web có nhiều bản đồ, câu đố trò chơi (quizzes) giúp ghi nhớ kiến thức! Có chuyên mục tuyệt vời về các địa điểm du lịch nổi tiếng thu hút đông du khách cùng lịch sử lý giải tại sao chúng nổi tiếng."
      },
      {
        key: "B",
        title: "B. Planet Zoom",
        text: "Not sure how to understand the information included on maps? Here's a step-by-step guide to using them! The site also has games and puzzles about all the continents, including Africa, Asia and Europe, and important details about them, such as their huge size, and their mountain ranges, rivers and climate.",
        textVi: "Bạn chưa biết cách đọc bản đồ (understand maps)? Ở đây có hướng dẫn từng bước sử dụng bản đồ! Trang web còn cung cấp thông tin quan trọng về tất cả các lục địa lớn (continents = biggest land areas) như kích thước khổng lồ, dãy núi, sông và khí hậu."
      },
      {
        key: "C",
        title: "C. Geo watch",
        text: "What’s underneath the ground we walk on? You'll find maps and diagrams here to tell you - including what you’d see inside the planet if you cut it in half! There’s information, too, about parts of the world that aren’t land, but actually oceans and seas, and help on researching and presenting project information.",
        textVi: "Bên dưới mặt đất hay bên trong lòng Trái đất có cấu tạo gì nếu bổ đôi hành tinh (inside the planet)? Ngoài ra còn có thông tin về phần diện tích đại dương và biển (oceans and seas = covered by water), cùng lời khuyên cách nghiên cứu và trình bày dự án (presenting project)."
      },
      {
        key: "D",
        title: "D. Worldwide",
        text: "This website has lots of beautiful photos, maps and film clips to help you learn more about some of the highest - and coldest - peaks on the planet. You'll find plenty of amazing facts about them, together with details of the wildlife that makes its home in the surrounding areas.",
        textVi: "Trang web có nhiều ảnh đẹp, bản đồ và đoạn phim video (film clips) giúp bạn tìm hiểu về những đỉnh núi cao nhất hành tinh (highest peaks = biggest mountains) cùng động vật hoang dã (wildlife = animals) sống quanh đó."
      },
      {
        key: "E",
        title: "E. Go world",
        text: "How do people live in places with very high or low temperatures in different seasons? Find out how people adapt to the climate they live in, how it affects their lives and what they do to stay warm or keep cool, as necessary. You can also upload your own stories about life in extreme temperatures in your country.",
        textVi: "Con người sống thế nào ở những nơi nhiệt độ cực thấp (lạnh) hoặc cực cao? Tìm hiểu cách họ thích nghi để giữ ấm (stay warm) và bạn cũng có thể đăng tải câu chuyện của chính mình (upload your own stories) về cuộc sống ở xứ lạnh!"
      }
    ],
    questions: [
      {
        qNum: 1,
        text: "1. Sandra wants to learn more about what Planet Earth is actually made of, and how much of it is covered by water. She’d also like online advice about how to organize her work.",
        textVi: "1. Sandra muốn biết Trái đất cấu tạo từ gì (made of), bao nhiêu phần bao phủ bởi nước (covered by water) và lời khuyên cách sắp xếp bài dự án.",
        answer: "C",
        explanation: "Mẹo khớp từ: 'what Planet Earth is made of' = 'inside the planet if you cut it in half'; 'covered by water' = 'oceans and seas'; 'organize her work' = 'presenting project information' -> Chọn C."
      },
      {
        qNum: 2,
        text: "2. Miranda wants to learn about some of the famous tourist sites in the world, and why they have become famous. She’d like to play games on the website to help her remember the information.",
        textVi: "2. Miranda muốn tìm hiểu về các địa điểm du lịch nổi tiếng (famous tourist sites), tại sao chúng nổi tiếng và chơi trò chơi đố vui để nhớ bài.",
        answer: "A",
        explanation: "Mẹo khớp từ: 'famous tourist sites / why famous' = 'popular places attract visitors, reasons these places are well known'; 'play games to remember' = 'quizzes to remind you of anything you've forgotten' -> Chọn A."
      },
      {
        qNum: 3,
        text: "3. For his project, Billy needs to find out about the biggest mountains in the world, and the kind of animals living near them. He’d also like to see videos of the locations he’s studying.",
        textVi: "3. Billy cần tìm hiểu về những ngọn núi cao nhất thế giới (biggest mountains), động vật sống gần đó (animals) và xem video.",
        answer: "D",
        explanation: "Mẹo khớp từ: 'biggest mountains' = 'highest peaks on the planet'; 'animals living near them' = 'wildlife in the surrounding areas'; 'videos' = 'film clips' -> Chọn D."
      },
      {
        qNum: 4,
        text: "4. Anna wants to learn about the biggest land areas of the world, and get key facts about their geography. She’d also like advice on how to improve her map-reading skills.",
        textVi: "4. Anna muốn học về các vùng lục địa lớn nhất thế giới (biggest land areas) và hướng dẫn kỹ năng đọc bản đồ (map-reading skills).",
        answer: "B",
        explanation: "Mẹo khớp từ: 'biggest land areas' = 'continents, including Africa, Asia and Europe, their huge size'; 'map-reading skills' = 'understand information on maps, step-by-step guide' -> Chọn B."
      },
      {
        qNum: 5,
        text: "5. Kristofer’s country has very cold winters, so he’s interested in how other people in cold countries deal with their environment. He’d like to share his experiences online with teenagers there.",
        textVi: "5. Kristofer sống ở nước có mùa đông rất lạnh, muốn biết người ở xứ lạnh thích nghi thế nào và chia sẻ trải nghiệm của mình lên mạng.",
        answer: "E",
        explanation: "Mẹo khớp từ: 'cold countries deal with environment' = 'low temperatures... adapt to the climate, stay warm'; 'share his experiences online' = 'upload your own stories' -> Chọn E."
      }
    ]
  },
  {
    id: "p2_de5",
    title: "Phần 2 - Đề 05: Chọn Trung Tâm Thương Mại (Department Stores)",
    topicVi: "5 người dưới đây muốn tìm một trung tâm thương mại trong thành phố. Hãy ghép mỗi người (1-5) với trung tâm phù hợp nhất (A-E). (Mẹo nhớ nhanh: 1.B - 2.A - 3.E - 4.C - 5.D)",
    passages: [
      {
        key: "A",
        title: "A. Stafford’s",
        text: "This store is popular for its range of good-quality sportswear at very reasonable prices, which is hard to find elsewhere. And on the ground floor, you’ll find displays of their famous handmade candies - great for celebrations! And Stafford’s is always the first to offer new designs in men’s and women’s clothing, too!",
        textVi: "Nổi tiếng với đồ thể thao chất lượng tốt giá rẻ (sportswear at reasonable prices). Tầng trệt có kẹo thủ công nổi tiếng (handmade candies) tuyệt vời cho dịp lễ sinh nhật! Luôn đi đầu về các mẫu thiết kế thời trang nam nữ mới nhất!"
      },
      {
        key: "B",
        title: "B. Davidson’s",
        text: "This traditional-looking store opened in 1860, and still offers high-class, fashionable goods at reasonable prices, with many made from natural materials. The men’s clothes are particularly recommended, and there’s also an area selling nothing but beautiful jewellery. And on fine days, try the rooftop restaurant - the food is fantastic.",
        textVi: "Mở từ 1860, đặc biệt nổi tiếng với quần áo nam cao cấp (men's clothes), có khu bán trang sức đẹp (jewellery = necklace) và nhà hàng trên sân thượng ngoài trời (rooftop restaurant = eat outside) vào ngày đẹp trời."
      },
      {
        key: "C",
        title: "C. Barton's",
        text: "Barton has been here since it opened in 1930, and still has its huge glass door and beautiful windows. The first floor is fantastic for children, as it's packed with things to play with - at reasonable prices. And downstairs, you'll find a huge selection of amazing fresh food rarely found elsewhere.",
        textVi: "Đã nằm ở tòa nhà này từ năm 1930 (vẫn giữ cửa kính lớn cổ kính). Tầng 1 tuyệt vời cho trẻ em vì đầy đồ chơi (things to play with = toys). Tầng dưới có vô số thực phẩm tươi sống độc lạ hiếm thấy ở nơi khác (rarely found elsewhere = unusual ingredients)."
      },
      {
        key: "D",
        title: "D. Ford and Madecroft’s",
        text: "The café here serves fantastic meals, but also has amazing chocolates and frozen desserts of all kind, and the bakers produce fantastic biscuits and cakes to take away. Upstairs, you’ll find a display of toys and also a huge range of board games, together with instructions to help you play.",
        textVi: "Quán cà phê có món tráng miệng đông lạnh đủ loại (frozen desserts = ice creams), thợ làm bánh làm bánh quy và bánh ngọt tuyệt ngon để mang về (to take away = eat later). Tầng trên có rất nhiều bàn cờ (board games = chess sets)."
      },
      {
        key: "E",
        title: "E. Hallwick’s",
        text: "People often visit Hallwick’s just for the displays of lights that make it so attractive to shop here. And it was the first to sell clothes made of pure, natural cotton, grown in conditions that avoid creating pollution. The assistants are polite and will help with any questions about goods.",
        textVi: "Trang trí ánh sáng bên trong cực kỳ đẹp mắt (displays of lights make it so attractive). Đi đầu trong việc bán quần áo làm từ bông tự nhiên trồng theo phương pháp không gây ô nhiễm môi trường (avoid creating pollution). Nhân viên lịch sự, dịch vụ khách hàng tuyệt vời."
      }
    ],
    questions: [
      {
        qNum: 1,
        text: "1. Jasmine would like to find a store where they can eat outside, and her dad wants somewhere known for its good-quality suits. They also want to buy a necklace for Jasmine’s mum.",
        textVi: "1. Gia đình Jasmine muốn ăn ở ngoài trời (eat outside), bố muốn mua bộ vest nam chất lượng (men's suits) và mua vòng cổ (necklace) cho mẹ.",
        answer: "B",
        explanation: "Mẹo khớp từ: 'eat outside' = 'rooftop restaurant on fine days'; 'good-quality suits' = 'men's clothes are particularly recommended'; 'necklace' = 'beautiful jewellery' -> Chọn B."
      },
      {
        qNum: 2,
        text: "2. Peter wants to buy some special sweets for his grandma’s birthday, and his older sister, Nell, wants to see the latest women’s fashions. They also need to buy new tennis T-shirts, without spending a lot.",
        textVi: "2. Peter muốn mua kẹo đặc biệt (special sweets) mừng sinh nhật bà, chị gái muốn xem thời trang nữ mới nhất, và mua áo thun chơi tennis giá rẻ.",
        answer: "A",
        explanation: "Mẹo khớp từ: 'special sweets' = 'famous handmade candies for celebrations'; 'latest women's fashions' = 'first to offer new designs in women's clothing'; 'tennis T-shirts without spending a lot' = 'sportswear at reasonable prices' -> Chọn A."
      },
      {
        qNum: 3,
        text: "3. Maria wants a store selling clothes that use materials produced without damaging the environment. Her mum would like somewhere that has great customer service and is beautiful inside.",
        textVi: "3. Maria muốn mua quần áo làm từ chất liệu không gây hại môi trường (without damaging the environment). Mẹ muốn nơi có dịch vụ khách hàng tốt và bên trong trang trí đẹp.",
        answer: "E",
        explanation: "Mẹo khớp từ: 'without damaging the environment' = 'natural cotton, avoid creating pollution'; 'customer service' = 'assistants are polite and will help'; 'beautiful inside' = 'displays of lights make it so attractive' -> Chọn E."
      },
      {
        qNum: 4,
        text: "4. John enjoys cooking, and wants to buy some unusual ingredients. His parents like stores that have been in the same buildings since they were young, and that have great toys for John’s young sister.",
        textVi: "4. John thích nấu ăn, muốn mua nguyên liệu độc lạ (unusual ingredients). Bố mẹ thích cửa hàng lâu đời và có đồ chơi (toys) cho em gái.",
        answer: "C",
        explanation: "Mẹo khớp từ: 'unusual ingredients' = 'fresh food rarely found elsewhere'; 'same buildings since they were young' = 'been here since 1930'; 'great toys' = 'fantastic for children, packed with things to play with' -> Chọn C."
      },
      {
        qNum: 5,
        text: "5. Samuel and Mark want to visit a store with a good selection of chess sets. They’d like to have some delicious ice creams and buy something made in the store to eat later.",
        textVi: "5. Samuel và Mark muốn tìm nơi có nhiều bộ cờ vua (chess sets), ăn kem ngon (ice creams) và mua bánh làm tại cửa hàng để mang về ăn sau (eat later).",
        answer: "D",
        explanation: "Mẹo khớp từ: 'chess sets' = 'huge range of board games'; 'ice creams' = 'frozen desserts'; 'made in the store to eat later' = 'bakers produce biscuits and cakes to take away' -> Chọn D."
      }
    ]
  }
];

// ==================== PHẦN 3: 10 ĐỀ ĐỌC ĐÚNG/SAI TRUE/FALSE (100 CÂU) ====================
const READING_PART3_TESTS = [
  {
    id: "p3_de1",
    title: "Phần 3 - Đề 01: Bộ não tuổi dậy thì (Amazing facts about teenager's brain)",
    quickKey: "1.F - 2.F - 3.T - 4.F - 5.T - 6.F - 7.T - 8.F - 9.T - 10.F",
    passage: "The problem isn’t teenagers – it’s their brains. We know that being a teenager is the most difficult time in your life. It’s also the most stressful time for parents! But don’t blame the teenagers. Blame their brains.\nTeenagers sleep a lot. They need about 9–10 hours’ sleep a night, while adults need 6–8 hours. But they are not staying in bed because they are lazy. It’s because the levels of the ‘sleep’ hormone, melatonin, increase in teenagers later at night than in children or adults, and these hormone levels decrease later in the morning for teenagers. That’s why teenagers fall asleep later than adults, and wake up later.\nTeenage boys have lots of little accidents. They drop things. They knock over cups of coffee. Teenagers are often really clumsy. This is because they are growing so quickly. Sometimes boys can grow 3 centimetres in 3 months. And when the body grows quickly, the brain doesn’t know how to control it. It has to learn, and that takes time.\nTeenagers do dangerous things. They go climbing, or they go swimming in dangerous water. This is because their brains are changing. The front part of the brain plans things. But in a teenager’s brain, there are few connections between different parts of the brain. So, teenagers don’t plan before they do something. They just do it. It’s also because the ‘pleasure centre’ of the brain is very large when you’re a teenager. That’s why music sounds so great when you’re 15. It also means you look for pleasure and enjoyment more, and that can be dangerous.\nTeenagers have lots of emotions. They shout, they cry. They walk off and slam doors. The problem is an important part of the brain called the limbic system. It creates memories and emotions, and it grows when you’re a teenager. So teenagers are more likely to feel strong emotions.\nTeenagers worry about people’s opinions. They want to be cool. They want their friends to like them. When teenagers’ brains grow, they develop new skills. They can understand other people’s opinions better than younger children. They can see themselves from the viewpoint of others, especially their friends. And so the opinions of their friends become more important.\nBut the teenage years soon end, and you become an adult. You start to need less sleep. Your body stops growing, and your brain learns how to control it. The ‘pleasure centre’ becomes smaller when you’re an adult too. And the front part of your brain is closely connected to the rest of it. And then you’re an adult. And life becomes easier – and maybe a little more boring!",
    passageVi: "Vấn đề không phải ở thanh thiếu niên mà là ở bộ não của các em. Thanh thiếu niên ngủ rất nhiều (9-10 tiếng/đêm so với 6-8 tiếng ở người lớn). Nhưng không phải các em nằm trên giường vì lười biếng (not because they are lazy), mà vì hormone gây buồn ngủ melatonin tăng muộn hơn vào ban đêm.\nCác cậu bé tuổi teen hay gặp tai nạn nhỏ, đánh rơi đồ vì CƠ THỂ phát triển quá nhanh (body grows quickly) khiến não chưa kịp học cách điều khiển.\nThanh thiếu niên làm những việc nguy hiểm vì phần não trước lập kế hoạch có rất ít kết nối (few connections) với các phần khác, nên các em không lập kế hoạch trước khi làm. Ngoài ra 'trung tâm khoái cảm' (pleasure centre) rất lớn ở tuổi 15 khiến âm nhạc nghe hay hơn hẳn.\nThanh thiếu niên có nhiều cảm xúc mạnh vì hệ viền (limbic system - nơi tạo ký ức và cảm xúc) phát triển mạnh.\nKhi não phát triển, chính các em phát triển kỹ năng mới, hiểu góc nhìn của người khác nên coi trọng ý kiến bạn bè.\nKhi trưởng thành, bạn cần ngủ ít hơn, cơ thể ngừng lớn, não kiểm soát tốt hơn, cuộc sống trở nên dễ dàng hơn - và có lẽ hơi nhàm chán hơn một chút!",
    questions: [
      { qNum: 1, text: "1. Teenagers sleep a lot because they are lazy.", textVi: "1. Thanh thiếu niên ngủ nhiều vì các em lười biếng.", answer: "F", explanation: "Bài đọc ghi rõ: 'they are NOT staying in bed because they are lazy' (không phải vì lười mà do hormone melatonin) -> Sai (F)." },
      { qNum: 2, text: "2. Teenagers have lots of accidents because their brains are growing.", textVi: "2. Thanh thiếu niên gặp nhiều tai nạn vì não của họ đang lớn nhanh.", answer: "F", explanation: "Bài đọc ghi do CƠ THỂ lớn nhanh ('when the body grows quickly, the brain doesn't know how to control it') chứ không phải não lớn nhanh -> Sai (F)." },
      { qNum: 3, text: "3. Teenagers do dangerous things because they can’t plan.", textVi: "3. Thanh thiếu niên làm những việc nguy hiểm vì họ không lập kế hoạch trước.", answer: "T", explanation: "Bài đọc ghi: 'teenagers don't plan before they do something. They just do it.' -> Đúng (T)." },
      { qNum: 4, text: "4. Teenagers have lots of emotions because they have more memories.", textVi: "4. Thanh thiếu niên có nhiều cảm xúc vì họ có nhiều ký ức hơn.", answer: "F", explanation: "Do hệ limbic (bộ phận tạo ký ức và cảm xúc) đang phát triển ('it grows when you're a teenager') chứ không phải vì có nhiều ký ức hơn -> Sai (F)." },
      { qNum: 5, text: "5. The brain’s pleasure centre makes teenagers enjoy music more than other age groups.", textVi: "5. Trung tâm khoái cảm của não làm thanh thiếu niên yêu thích âm nhạc hơn các lứa tuổi khác.", answer: "T", explanation: "Bài đọc ghi: 'the pleasure centre is very large when you're a teenager. That's why music sounds so great when you're 15' -> Đúng (T)." },
      { qNum: 6, text: "6. Teenagers worry about their friends’ opinions because their friends have new skills.", textVi: "6. Thanh thiếu niên lo lắng về ý kiến của bạn bè vì bạn bè của họ có kỹ năng mới.", answer: "F", explanation: "Chính bản thân thanh thiếu niên phát triển kỹ năng mới hiểu quan điểm người khác, chứ không phải vì bạn bè có kỹ năng mới -> Sai (F)." },
      { qNum: 7, text: "7. Teenagers’ brains change when they become adults.", textVi: "7. Bộ não của thanh thiếu niên thay đổi khi họ trở thành người lớn.", answer: "T", explanation: "Đoạn cuối mô tả não học cách điều khiển cơ thể, pleasure centre nhỏ lại, phần não trước kết nối chặt với phần còn lại -> Đúng (T)." },
      { qNum: 8, text: "8. Adults need to sleep as much as teenagers.", textVi: "8. Người lớn cần ngủ nhiều ngang bằng thanh thiếu niên.", answer: "F", explanation: "Teen cần 9-10 tiếng, người lớn chỉ cần 6-8 tiếng ('You start to need less sleep') -> Sai (F)." },
      { qNum: 9, text: "9. There are some connections between different parts of the brain in a teenager’s brain.", textVi: "9. Có một vài kết nối giữa các phần khác nhau trong não của thanh thiếu niên.", answer: "T", explanation: "Bài đọc ghi 'there are few connections' (có ít kết nối = vẫn có một vài kết nối) -> Theo Key đề cương là Đúng (T)." },
      { qNum: 10, text: "10. When you’re an adult, life always becomes easier.", textVi: "10. Khi bạn là người lớn, cuộc sống LUÔN LUÔN trở nên dễ dàng hơn.", answer: "F", explanation: "Câu hỏi có từ tuyệt đối 'always' (luôn luôn) trong khi bài đọc không có từ always -> Sai (F)." }
    ]
  },
  {
    id: "p3_de2",
    title: "Phần 3 - Đề 02: Trò chơi máy tính và tương tác xã hội (Computer games)",
    quickKey: "1.T - 2.F - 3.F - 4.T - 5.T - 6.T - 7.F - 8.F - 9.T - 10.T",
    passage: "Most children enjoy playing computer games. However, parents often worry that if their children play computer games they will interact less with friends. Many people see this as a greater problem with boys than with girls. This is because boys often seem to enjoy games with non-stop high-speed action on the screen. The games in this category, which have been on the market for over 35 years, seem simple and repetitive, and many adults notice the violent elements in many of them. However, computer games are, after all, still games, and should be compared with other games. For example, look at table tennis. It is fast moving and repetitive, but very few people play it simply to win or to beat others. People play because it is a fun way to spend time together.\nChildren sometimes play computer games on their own – in the same way as they watch TV and read books on their own – as children often use media to pass the time when they are bored, just like adults. But there are very few children who would rather play computer games, watch TV or read books than spend time together with their friends and playmates.\nWhen children play computer games it is typical for them to do so in a group, and unless the surrounding environment prevents it, this group will consist of children of different ages – as is often the case in computer clubs. One reason these games are popular is that interest in them brings together different age groups.\nYoung children can play very complicated computer games that were originally designed for much older children and so should be above their level. However, as the children consider it important to be part of the group, they develop the skills and knowledge necessary.\nThe phenomenon of ‘the group around the computer’ also occurs with other media. Children often get together after school to watch online videos. They go to the cinema together, or they use TV series as the basis for games or as subject matter for conversations and social interaction.",
    passageVi: "Hầu hết trẻ em đều thích chơi game máy tính. Tuy nhiên phụ huynh thường lo rằng nếu con chơi game thì chúng sẽ ÍT tương tác với bạn bè hơn (interact less with friends). Nhiều người coi đây là vấn đề lớn ở các bé trai hơn là bé gái vì bé trai thích game hành động tốc độ cao và người lớn chú ý tới yếu tố bạo lực (violent elements). Nhưng hãy nhìn môn bóng bàn (table tennis): rất ít người chơi chỉ để thắng, mà chơi vì đó là cách vui vẻ để dành thời gian bên nhau.\nTrẻ em đôi khi chơi game một mình để giết thời gian khi buồn chán (pass the time when they are bored). Nhưng rất ít trẻ thích chơi một mình hơn là chơi cùng bạn bè. Thông thường trẻ chơi game theo nhóm gồm nhiều độ tuổi khác nhau (different ages). Trẻ nhỏ có thể chơi những game rất phức tạp (complicated) để hòa nhập vào nhóm. Giống như các phương tiện truyền thông khác, game mang lại cơ hội để trẻ em quây quần bên nhau.",
    questions: [
      { qNum: 1, text: "1. Most children are into playing computer games.", textVi: "1. Hầu hết trẻ em đều yêu thích chơi trò chơi máy tính.", answer: "T", explanation: "'Most children enjoy playing computer games' (enjoy = are into) -> Đúng (T)." },
      { qNum: 2, text: "2. Parents often worry that if their children play computer games they will interact with their friends.", textVi: "2. Bố mẹ lo rằng nếu con chơi game chúng sẽ tương tác với bạn bè.", answer: "F", explanation: "Bố mẹ lo con ÍT tương tác với bạn bè hơn ('interact LESS with friends'), câu hỏi thiếu chữ 'less' nên ngược nghĩa -> Sai (F)." },
      { qNum: 3, text: "3. Many people see playing games as a greater problem with girls than with boys.", textVi: "3. Nhiều người coi chơi game là vấn đề lớn ở bé gái hơn là bé trai.", answer: "F", explanation: "Bài đọc ghi ngược lại: 'greater problem with boys than with girls' (bé trai hơn bé gái) -> Sai (F)." },
      { qNum: 4, text: "4. Children sometimes play computer games to pass the time when they are bored.", textVi: "4. Trẻ em đôi khi chơi game để giết thời gian khi chúng thấy buồn chán.", answer: "T", explanation: "'use media to pass the time when they are bored' -> Đúng (T)." },
      { qNum: 5, text: "5. Some parents don’t like boys’ computer games because they’re often violent.", textVi: "5. Một số phụ huynh không thích game của con trai vì chúng thường bạo lực.", answer: "T", explanation: "'many adults notice the violent elements in many of them' -> Đúng (T)." },
      { qNum: 6, text: "6. Most people play table tennis to have a good time together.", textVi: "6. Hầu hết mọi người chơi bóng bàn để có khoảng thời gian vui vẻ bên nhau.", answer: "T", explanation: "'People play because it is a fun way to spend time together' -> Đúng (T)." },
      { qNum: 7, text: "7. Children of different ages rarely play computer games together.", textVi: "7. Trẻ em ở các độ tuổi khác nhau hiếm khi chơi game cùng nhau.", answer: "F", explanation: "Bài đọc ghi nhóm chơi thường gồm nhiều độ tuổi khác nhau ('consist of children of different ages') chứ không phải hiếm khi (rarely) -> Sai (F)." },
      { qNum: 8, text: "8. Most children prefer to play computer games alone.", textVi: "8. Hầu hết trẻ em thích chơi game một mình hơn.", answer: "F", explanation: "'very few children would rather play computer games... than spend time together with their friends' -> Sai (F)." },
      { qNum: 9, text: "9. Younger children usually find complicated computer games interesting and fun.", textVi: "9. Trẻ nhỏ thường thấy các game phức tạp của anh chị lớn thú vị (còn game đúng tuổi thì trẻ chê là trẻ con 'childish').", answer: "T", explanation: "Trẻ nhỏ thích chơi game phức tạp để hòa nhập nhóm, còn game đúng tuổi bị coi là 'childish and of little interest' -> Đúng (T)." },
      { qNum: 10, text: "10. Computer games are like other kinds of media because they give children opportunities for being together.", textVi: "10. Game máy tính giống các phương tiện truyền thông khác vì tạo cơ hội cho trẻ ở bên nhau.", answer: "T", explanation: "'The phenomenon of the group around the computer also occurs with other media. Children often get together...' -> Đúng (T)." }
    ]
  },
  {
    id: "p3_de3",
    title: "Phần 3 - Đề 03: Thời thơ ấu của Vua hài Charlie Chaplin (Charlie Chaplin's early life)",
    quickKey: "1.T - 2.F - 3.F - 4.F - 5.T - 6.T - 7.T - 8.T - 9.F - 10.F",
    passage: "He was believed to have been born on April 16, 1889. There is some doubt whether April 16 is actually his birthday, and it is possible he was not born in 1889. There is also uncertainty about his birthplace: London or Fontainebleau, France. There is no doubt, however, as to his parentage: he was born to Charles Chaplin, Sr. and Hannah Harriette Hill (aka Lily Harley on stage), both Music Hall entertainers. His parents separated soon after his birth, leaving him in the care of his increasingly unstable mother.\nIn 1896, Chaplin's mother was unable to find work; Charlie and his older half-brother Sydney Chaplin had to be left in the workhouse at Lambeth, moving after several weeks to Hanwell School for Orphans and Destitute Children. His father died an alcoholic when Charlie was 12, and his mother suffered a mental breakdown, and was eventually admitted temporarily to the Cane Hill Asylum at Coulsdon (near Croydon). She died in 1928 in the United States, two years after coming to the States to live with Chaplin, by then a commercial success.\nCharlie first took to the stage when, aged five, he performed in Music Hall in 1894, standing in for his mother... In 1903 he appeared in 'Jim, A Romance of Cockayne', followed by his first regular job, as the newspaper boy Billy in Sherlock Holmes, a part he played into 1906. This was followed by Casey's 'Court Circus' variety show, and, the following year, he became a clown in Fred Karno's 'Fun Factory' slapstick comedy company.\nAccording to immigration records, he arrived in the United States with the Karno troupe on October 2, 1912. In the Karno Company was Arthur Stanley Jefferson, who would later become known as Stan Laurel. Chaplin and Laurel shared a room in a boarding house. Stan Laurel returned to England but Chaplin remained in the United States. Chaplin's act was seen by film producer Mack Sennett, who hired him for his studio, the Keystone Film Company.",
    passageVi: "Người ta tin rằng Charlie Chaplin sinh ngày 16/4/1889, nhưng có nghi ngờ có thể ông không sinh năm 1889. Bố mẹ ông chia tay ngay sau khi ông chào đời (separated soon after his birth). Bố ông qua đời vì nghiện rượu khi Charlie 12 tuổi. Mẹ ông qua đời năm 1928 tại Mỹ, 2 năm sau khi sang Mỹ sống cùng Chaplin - lúc đó ông đã rất thành công về mặt thương mại (by then a commercial success).\nCharlie lần đầu lên sân khấu năm 5 tuổi (1894) tại Anh thay cho mẹ. Công việc thường xuyên đầu tiên của ông là đóng vai cậu bé bán báo Billy trong vở kịch Sherlock Holmes (chứ không phải đi giao báo ngoài đời!).\nTheo hồ sơ nhập cư, ông đến Mỹ cùng đoàn kịch Karno của Anh vào ngày 2 tháng 10 năm 1912 (October 2, 1912). Tại đoàn kịch Karno, Chaplin và bạn diễn Stan Laurel ở chung một phòng trong nhà trọ (shared a room in a boarding house). Khi diễn cho đoàn kịch Karno tại Mỹ, ông được nhà sản xuất phim Mack Sennett phát hiện và thuê.",
    questions: [
      { qNum: 1, text: "1. Chaplin might have been born some years earlier than is currently believed.", textVi: "1. Chaplin có thể đã sinh sớm hơn vài năm so với năm người ta vẫn tin hiện nay.", answer: "T", explanation: "'There is some doubt... it is possible he was not born in 1889' -> Đúng (T)." },
      { qNum: 2, text: "2. His parents got divorced soon after his birth.", textVi: "2. Bố mẹ ông ly hôn ngay sau khi ông sinh ra.", answer: "F", explanation: "Bài đọc chỉ ghi bố mẹ ông ly thân ('His parents separated soon after his birth'), không nói họ đã ly hôn ('got divorced') -> Đáp án chuẩn là F." },
      { qNum: 3, text: "3. Chaplin first performed on the stage after he arrived in the United States.", textVi: "3. Chaplin lần đầu biểu diễn trên sân khấu SAU KHI ông đến Mỹ.", answer: "F", explanation: "Ông lên sân khấu lần đầu năm 5 tuổi (1894) ở Anh, còn năm 1912 mới tới Mỹ -> Sai (F)." },
      { qNum: 4, text: "4. His first serious job was delivering newspapers.", textVi: "4. Công việc nghiêm túc đầu tiên của ông là đi giao báo.", answer: "F", explanation: "Bẫy kinh điển! Ông ĐÓNG VAI cậu bé bán báo Billy trong vở kịch Sherlock Holmes ('played a part as the newspaper boy Billy in Sherlock Holmes') chứ không phải đi giao báo -> Sai (F)." },
      { qNum: 5, text: "5. His first partner the actor, Stan Laurel shared a room with him in a boarding house.", textVi: "5. Bạn diễn Stan Laurel đã ở chung phòng với ông trong một nhà trọ.", answer: "T", explanation: "'Chaplin and Laurel shared a room in a boarding house' -> Đúng (T)." },
      { qNum: 6, text: "6. He was discovered while working for a British organisation in the United States.", textVi: "6. Ông được phát hiện khi đang làm việc cho một đoàn kịch của Anh (Karno) tại Mỹ.", answer: "T", explanation: "Khi đi lưu diễn cùng đoàn Karno (của Anh) tại Mỹ, ông được nhà sản xuất Mack Sennett phát hiện -> Đúng (T)." },
      { qNum: 7, text: "7. Charlie first took to the stage at the aged of five.", textVi: "7. Charlie lần đầu bước lên sân khấu năm 5 tuổi.", answer: "T", explanation: "'Charlie first took to the stage when, aged five' -> Đúng (T)." },
      { qNum: 8, text: "8. His father died an alcoholic when Charlie was 12 years old.", textVi: "8. Bố ông qua đời vì nghiện rượu khi Charlie 12 tuổi.", answer: "T", explanation: "'His father died an alcoholic when Charlie was 12' -> Đúng (T)." },
      { qNum: 9, text: "9. Chaplin's mother died before her son was successful.", textVi: "9. Mẹ của Chaplin qua đời TRƯỚC KHI con trai bà thành công.", answer: "F", explanation: "Mẹ mất năm 1928 sau khi sang Mỹ sống cùng Chaplin, lúc đó ông ĐÃ thành công rồi ('by then a commercial success') -> Sai (F)." },
      { qNum: 10, text: "10. Charlie went to the United States with the Karno troupe on October 20th 1912.", textVi: "10. Charlie tới Mỹ cùng đoàn Karno vào ngày 20 tháng 10 năm 1912.", answer: "F", explanation: "Bài đọc ghi ngày 2 tháng 10 ('October 2, 1912') chứ không phải ngày 20 ('October 20th') -> Sai (F)." }
    ]
  },
  {
    id: "p3_de4",
    title: "Phần 3 - Đề 04: Hai sinh viên ngành Sư phạm (Galina Amato and Bruno Silva)",
    quickKey: "1.F - 2.T - 3.T - 4.F - 5.F - 6.F - 7.T - 8.T - 9.T - 10.F",
    passage: "Galina Amato:\n• Tell us about yourself: Hi, everyone. I'm Galina, but my friends call me Gallia. I'm Italian, but my mum's from Russia. I'm studying both art and education. I hope to be an art teacher one day. I've done volunteer work teaching children art, but I've never taught at a school before. I really love it here in the US, but I miss spending time with my family.\n• How do you feel about this course? I'm very excited about this course – I can't wait to learn more about how to teach! I enjoy spending time with children, although I haven't done much real teaching. I want to meet more experienced teachers, so I can learn from them.\n• What do you do when you're not studying? I do a lot of painting in my flat. I also play guitar in a band with some friends here at the university. Sometimes we get paid to play shows, but usually we do it just for fun.\n\nBruno Silva:\n• Tell us about yourself: Hello, I'm Bruno, and I'm from São Paulo, in Brazil. I'm studying education. This is my last year, and I've learnt so much. I live here in São Paulo with my parents and my little sister. My father is a chef at a local restaurant, and my mum works at a hotel. My sister is still at school. She's only 14.\n• How do you feel about this course? I've got a lot of teaching experience, but I'm always interested in learning new ways to do things. As my father says, we never stop learning! I've been teaching primary-school students for five years in Brazil. Most of my students are between seven and ten years old.\n• What do you do when you're not studying? I teach English to children in my town after school, and sometimes I help secondary-school students with their homework at a homework help centre at the weekend. I also look after my little sister a lot, because my parents work long hours.",
    passageVi: "Galina Amato: Chào mọi người, mình là Galina. Mình là người Ý (Italian), nhưng MẸ MÌNH ĐẾN TỪ NGA (my mum's from Russia). Mình học cả mỹ thuật và sư phạm tại Mỹ. Mình từng làm tình nguyện dạy vẽ cho trẻ em nhưng chưa từng dạy ở trường học. Mình rất háo hức học thêm cách giảng dạy và muốn gặp các giáo viên giàu kinh nghiệm để học hỏi từ họ (so I can learn from them). Khi không học, mình vẽ tranh và chơi guitar trong ban nhạc với bạn chủ yếu cho vui (usually we do it just for fun).\nBruno Silva: Chào, mình là Bruno ở Brazil. Mình học sư phạm, đây là NĂM CUỐI của mình rồi (This is my last year). Mình sống với bố mẹ và em gái nhỏ 14 tuổi (little sister). Mình luôn hứng thú học những cách làm mới. Mình dạy học sinh tiểu học được 5 năm, đa số học sinh từ 7 đến 10 tuổi. Khi không học trên trường, mình dạy tiếng Anh cho trẻ em sau giờ học, còn CUỐI TUẦN thì giúp học sinh cấp 2 làm bài tập về nhà.",
    questions: [
      { qNum: 1, text: "1. The mother of Galina is Italian.", textVi: "1. Mẹ của Galina là người Ý.", answer: "F", explanation: "Galina là người Ý nhưng mẹ cô đến từ Nga ('my mum's from Russia') -> Sai (F)." },
      { qNum: 2, text: "2. Amato has never before instructed youngsters in art at a school.", textVi: "2. Amato chưa từng dạy mỹ thuật cho trẻ em tại trường học trước đây.", answer: "T", explanation: "Galina nói rõ: 'I've done volunteer work teaching children art, but I've never taught at a school before' -> Đáp án chuẩn là T. (Lưu ý: bản key cũ trước đây từng in là F)." },
      { qNum: 3, text: "3. Galina is interested in learning about how to instruct kids.", textVi: "3. Galina hứng thú tìm hiểu thêm về cách dạy học cho trẻ.", answer: "T", explanation: "'I can't wait to learn more about how to teach!' -> Đúng (T)." },
      { qNum: 4, text: "4. A lot of experienced educators are eager to meet Galina and learn from her.", textVi: "4. Nhiều giáo viên giàu kinh nghiệm háo hức gặp Galina để học hỏi từ cô ấy.", answer: "F", explanation: "Ngược nghĩa! Galina muốn gặp các giáo viên giàu kinh nghiệm để học hỏi từ họ ('so I can learn from them') -> Sai (F)." },
      { qNum: 5, text: "5. Galina performs in a band only for fun.", textVi: "5. Galina biểu diễn trong ban nhạc CHỈ để cho vui.", answer: "F", explanation: "Bài đọc ghi: 'Sometimes we get paid to play shows, but usually we do it just for fun' (đôi khi được trả tiền biểu diễn, chứ không phải CHỈ 'only' cho vui) -> Đáp án chuẩn là F. (Lưu ý: bản key cũ trước đây từng in là T)." },
      { qNum: 6, text: "6. This year, Bruno began studying education.", textVi: "6. Năm nay Bruno mới bắt đầu học ngành sư phạm.", answer: "F", explanation: "Năm nay là NĂM CUỐI của Bruno rồi ('This is my last year') chứ không phải mới bắt đầu -> Sai (F)." },
      { qNum: 7, text: "7. Bruno is the family's eldest kid.", textVi: "7. Bruno là anh cả trong gia đình.", answer: "T", explanation: "Bruno sống với bố mẹ và một cô em gái 14 tuổi ('my little sister... only 14') -> Đúng (T)." },
      { qNum: 8, text: "8. Finding new things is Bruno's greatest passion.", textVi: "8. Tìm tòi học hỏi những điều mới là niềm đam mê của Bruno.", answer: "T", explanation: "'I'm always interested in learning new ways to do things. We never stop learning!' -> Đúng (T)." },
      { qNum: 9, text: "9. The majority of his students are under the age of ten.", textVi: "9. Đa số học sinh của Bruno từ 10 tuổi trở xuống.", answer: "T", explanation: "'Most of my students are between seven and ten years old' -> Đúng (T)." },
      { qNum: 10, text: "10. Bruno assists in teaching English to secondary students after school.", textVi: "10. Bruno dạy tiếng Anh cho học sinh cấp 2 sau giờ học.", answer: "F", explanation: "Sau giờ học Bruno dạy tiếng Anh cho trẻ em ('children'), còn học sinh cấp 2 ('secondary-school students') là cậu giúp làm bài tập vào CUỐI TUẦN ('at the weekend') -> Sai (F)." }
    ]
  },
  {
    id: "p3_de5",
    title: "Phần 3 - Đề 05: Ba bức thư Email (Mr. Lockwood, Tarik, Frida & Nick)",
    quickKey: "1.T - 2.F - 3.T - 4.T - 5.F - 6.F - 7.F - 8.T - 9.T - 10.T",
    passage: "Email 1: Dear Mr. Lockwood,\nThank you for your email about the problem you had with your online course. We are writing to apologise about the program losing your homework. Recently, we've had a few problems, but we're working to fix them. I've found your work, and it's attached to this email. I've also spoken to your teacher, and she said I could pass on her email so you can send your work to her.\nWe really hope you will continue to study with us, so we're offering you 50% off your next course.\nYours sincerely, Jenny Coles (Student Affairs Office)\n\nEmail 2: Dear Tarik,\nI'm writing to let you know that I need to leave early today, and can't go to the meeting with the sales team this afternoon. I'm very sorry about this. Unfortunately, my sister fell and broke her leg when she was skiing at the weekend. They took her to the hospital and she's OK, but I need to look after her until she can walk again. I'm going to work from home for the rest of the week so she can stay with me. Our boss said it was OK, and I've already handed in the sales report we were working on, so you don't need to worry about that.\nBest wishes, Jenny\n\nEmail 3: Hi Frida and Nick,\nA quick message to say that Carolina fell while she was skiing at the weekend. Her leg is broken, but she'll be OK. The doctor says it's not that bad. I'm working from home for the rest of the week so she can stay with me... Carolina wants me to pass on the message that she really is fine, and not to worry about her.\nAll the best, Jenny",
    passageVi: "Email 1 (Gửi ông Lockwood): Cảm ơn ông đã gửi email về sự cố khóa học online làm mất bài tập của ông. Tôi ĐÃ TÌM LẠI ĐƯỢC bài tập của ông và đính kèm trong email này (I've found your work). Chúng tôi tặng ông ưu đãi giảm 50% học phí cho khóa tiếp theo.\nEmail 2 (Jenny gửi đồng nghiệp Tarik): Mình viết thư báo hôm nay phải về sớm, không dự cuộc họp nhóm kinh doanh chiều nay được. Em gái mình (Carolina) bị ngã gãy chân khi trượt tuyết cuối tuần qua. Mình phải chăm sóc em ấy cho tới khi em ấy đi lại được, nên mình sẽ làm việc tại nhà hết tuần này. Mình đã nộp báo cáo doanh số rồi nên bạn không cần lo nhé.\nEmail 3 (Jenny gửi Frida và Nick): Báo tin Carolina bị ngã gãy chân khi đi trượt tuyết nhưng không quá nặng. Mình làm việc ở nhà tuần này để em ấy ở cùng mình. Carolina nhắn mọi người là em ấy ổn, đừng lo lắng.",
    questions: [
      { qNum: 1, text: "1. The online course Mr. Lockwood was taking had an issue.", textVi: "1. Khóa học online mà ông Lockwood tham gia đã gặp sự cố.", answer: "T", explanation: "'the problem you had with your online course... program losing your homework' -> Đúng (T)." },
      { qNum: 2, text: "2. The Office of Student Affairs was unable to fully restore Mr. Lockwood's work.", textVi: "2. Phòng công tác sinh viên KHÔNG THỂ khôi phục lại bài tập của ông Lockwood.", answer: "F", explanation: "Họ ĐÃ tìm lại được bài tập và đính kèm trong email rồi ('I've found your work, and it's attached to this email') -> Sai (F)." },
      { qNum: 3, text: "3. Mr. Lockwood will receive a tuition offer of 50% off if he decides to continue his education.", textVi: "3. Ông Lockwood sẽ được giảm 50% học phí nếu tiếp tục học khóa sau.", answer: "T", explanation: "'we're offering you 50% off your next course' -> Đúng (T)." },
      { qNum: 4, text: "4. Jenny is unable to make it to this afternoon's sales meeting.", textVi: "4. Jenny không thể tham dự cuộc họp bán hàng chiều nay.", answer: "T", explanation: "'can't go to the meeting with the sales team this afternoon' -> Đúng (T)." },
      { qNum: 5, text: "5. Due to Jenny's damaged leg, Jenny's sister must take care of her.", textVi: "5. Vì Jenny bị gãy chân nên chị/em gái phải chăm sóc Jenny.", answer: "F", explanation: "Ngược chủ ngữ! Em gái của Jenny (Carolina) bị gãy chân và Jenny phải chăm sóc em gái -> Sai (F)." },
      { qNum: 6, text: "6. Tarik concerned about the sales reports Jenny has been working on.", textVi: "6. Tarik phải lo lắng về bản báo cáo doanh số mà Jenny đang làm.", answer: "F", explanation: "Jenny đã nộp báo cáo rồi nên Tarik không cần lo ('I've already handed in the sales report, so you don't need to worry') -> Sai (F)." },
      { qNum: 7, text: "7. Frida, Nick, and Carolina all had ski-related injuries over the weekend.", textVi: "7. Cả Frida, Nick và Carolina đều bị chấn thương khi trượt tuyết.", answer: "F", explanation: "Chỉ có một mình Carolina bị ngã gãy chân khi trượt tuyết, còn Frida và Nick là bạn nhận thông báo -> Sai (F)." },
      { qNum: 8, text: "8. For the rest of the week, Jenny can stay at home with Carolina.", textVi: "8. Trong những ngày còn lại của tuần, Jenny có thể ở nhà làm việc để chăm Carolina.", answer: "T", explanation: "'I'm going to work from home for the rest of the week so she can stay with me' -> Đúng (T)." },
      { qNum: 9, text: "9. As soon as Carolina can walk again, she'll be back.", textVi: "9. Ngay khi Carolina có thể đi lại được, Jenny sẽ quay lại công ty làm việc.", answer: "T", explanation: "'I need to look after her until she can walk again' -> Đúng (T)." },
      { qNum: 10, text: "10. Carolina is actually fine and everyone shouldn't be concerned about her.", textVi: "10. Carolina thực sự ổn và mọi người không cần phải lo lắng cho cô ấy.", answer: "T", explanation: "Email 3 viết rõ từng chữ: 'Carolina wants me to pass on the message that she really is fine, and not to worry about her' -> Đáp án chuẩn là T. (Lưu ý: bản key cũ trước đây từng in là F)." },
    ]
  },
  {
    id: "p3_de6",
    title: "Phần 3 - Đề 06: Du học tại Vương quốc Anh (Studying in the UK)",
    quickKey: "1.T - 2.F - 3.F - 4.F - 5.T - 6.T - 7.F - 8.F - 9.F - 10.T",
    passage: "Over 485,000 foreign students from nearly 200 countries study at universities in the UK, with the largest number, over 120,000, coming from China. Only the USA takes more foreign students.\nThe most popular courses for foreign students are business studies and engineering. Around 130,000 of those students do a degree in business and more than 50,000 study engineering in the UK.\nA recent report by the British Council suggests that by 2024 an additional 83,000 international students will come to the UK to study.\n\nLi Jing, 19, Hong Kong: I decided to study in Britain because I love reading English novels and I've always dreamed about coming here. I applied to five universities in Britain and got a place at Edinburgh to study medicine. Edinburgh is a friendly city.\n\nMushtaq, 20, Pakistan: I studied at a British school in Pakistan and I've been to the UK many times. I have family in Manchester so it seemed to be a good choice for me. I'm doing a degree in law. I have to write a lot of essays. At the end of the year I need to hand in three long essays and also pass my exams.\n\nAndreas, 23, Germany: I wanted to study abroad and because English is the only foreign language I speak I decided to come here. I'm happy I came to England. It's close to Germany, and the culture and the food are similar... I'm revising for my final exams in psychology at the moment.",
    passageVi: "Hơn 485.000 sinh viên quốc tế học tại Anh, đông nhất là từ Trung Quốc (hơn 120.000). Hai ngành học phổ biến nhất là Kinh doanh (business studies) và Kỹ thuật (engineering). Báo cáo của Hội đồng Anh dự đoán đến năm 2024 sẽ có THÊM 83.000 (an additional 83,000) sinh viên quốc tế tới Anh.\n- Li Jing (Hồng Kông): Luôn mơ ước tới Anh, hiện đang học ngành Y (medicine) tại thành phố Edinburgh thân thiện.\n- Mushtaq (Pakistan): Từng tới Anh nhiều lần, có gia đình họ hàng sống ở Manchester (have family in Manchester). Hiện học ngành Luật (law). Cuối năm nay cậu cần phải nộp 3 bài luận dài (chưa hoàn thành).\n- Andreas (Đức): Tiếng Anh là ngoại ngữ duy nhất cậu biết nói. Văn hóa và đồ ăn Anh tương đồng với Đức (culture and food are similar). Hiện cậu đang ôn thi ngành Tâm lý học (psychology).",
    questions: [
      { qNum: 1, text: "1. Chinese students made up the largest number of international students in the UK.", textVi: "1. Sinh viên Trung Quốc chiếm số lượng du học sinh đông nhất tại Anh.", answer: "T", explanation: "'with the largest number, over 120,000, coming from China' -> Đúng (T)." },
      { qNum: 2, text: "2. In the UK, there are three popular courses: psychology, business and engineering.", textVi: "2. Ở Anh có 3 ngành học phổ biến nhất là tâm lý học, kinh doanh và kỹ thuật.", answer: "F", explanation: "Đoạn 2 chỉ nêu 2 ngành phổ biến nhất là 'business studies and engineering' (không có psychology ở đoạn này) -> Sai (F)." },
      { qNum: 3, text: "3. A recent study predicted that by 2024, there will be 80,000 fewer overseas students.", textVi: "3. Nghiên cứu dự đoán đến 2024 sẽ GIẢM ĐI 80.000 du học sinh.", answer: "F", explanation: "Bài đọc ghi TĂNG THÊM 83.000 ('an additional 83,000') chứ không phải giảm đi ('fewer') -> Sai (F)." },
      { qNum: 4, text: "4. The three students' majors are literature, medicine, and psychology.", textVi: "4. Chuyên ngành của 3 bạn sinh viên là văn học, y khoa và tâm lý học.", answer: "F", explanation: "3 bạn học Y khoa (medicine), Luật (law) và Tâm lý học (psychology) - không ai học Văn học (literature) -> Sai (F)." },
      { qNum: 5, text: "5. Li Jing made the decision to pursue his long-held desire of studying in Britain.", textVi: "5. Li Jing quyết định theo đuổi ước mơ ấp ủ từ lâu là du học Anh.", answer: "T", explanation: "'I've always dreamed about coming here' -> Đúng (T)." },
      { qNum: 6, text: "6. The city of Edinburgh is welcoming.", textVi: "6. Thành phố Edinburgh rất thân thiện, mến khách.", answer: "T", explanation: "'Edinburgh is a friendly city' (friendly = welcoming) -> Đúng (T)." },
      { qNum: 7, text: "7. Mushtaq has traveled to the UK frequently and his family is based in Pakistan.", textVi: "7. Mushtaq từng tới Anh nhiều lần và gia đình cậu định cư ở Pakistan.", answer: "F", explanation: "Bài đọc nói cậu có gia đình ở Manchester, Anh ('I have family in Manchester') -> Sai (F)." },
      { qNum: 8, text: "8. Mushtaq has already finished three lengthy essays.", textVi: "8. Mushtaq ĐÃ hoàn thành xong 3 bài luận dài.", answer: "F", explanation: "Cuối năm cậu mới phải nộp và đang hy vọng sẽ làm xong ('At the end of the year I need to hand in three long essays... I hope I manage') -> Sai (F)." },
      { qNum: 9, text: "9. Andreas is an English-only speaker.", textVi: "9. Andreas là người chỉ biết nói mỗi tiếng Anh.", answer: "F", explanation: "Andreas là người Đức (Germany) và nói 'English is the only foreign language I speak' — tức ngoài tiếng Đức mẹ đẻ ra cậu nói được thêm tiếng Anh, chứ không phải chỉ biết nói mỗi tiếng Anh ('English-only speaker') -> Đáp án chuẩn là F." },
      { qNum: 10, text: "10. German food is comparable to English food.", textVi: "10. Đồ ăn Đức có nét tương đồng với đồ ăn Anh.", answer: "T", explanation: "'the culture and the food are similar' (similar = comparable) -> Đúng (T)." }
    ]
  },
  {
    id: "p3_de7",
    title: "Phần 3 - Đề 07: Một ngày ở trang trại bò California (Raskin Cattle Ranch)",
    quickKey: "1.F - 2.F - 3.T - 4.F - 5.T - 6.F - 7.T - 8.F - 9.T - 10.F",
    passage: "My California Travel Blog - A day at Raskin Cattle Ranch (By Tim Blanchflower)\nI spent most of last summer holiday in California on the beach - and who wouldn’t? However, one day I got the chance to try something a bit different – to go on a day trip to a working cattle ranch just north of Los Angeles.\nAlthough the ranch was only about 50 kilometres from where I was staying with my uncle, it took ages to get there because the traffic out of the city was so bad. Fortunately, our guide and coach driver, Maria, kept us entertained with her stories and jokes.\nThe Raskin Ranch is located in a beautiful little valley, and has been home for six generations of the Raskin family. It has been a family business since 1895, providing an income from both cattle and guest house... The people working there walk around in jeans and cowboy hats - not as part of a tourist show, but because that is the most practical way to dress for the work they do.\nThe first thing we did when we got there was eating lunch. You won’t be surprised to hear that there was one thing on the menu: steak, cooked on a barbecue. I am glad I am not vegetarian, because I have never eaten a steak as good as that one.\nYou’d think an afternoon and evening at a cattle ranch wouldn’t give you a lot of time to experience the place, but it was incredible how much we crammed into a short visit. First thing after lunch was a riding tour of the ranch. Don’t worry if, like me, you haven’t had much to do with horses in your life. These animals are well-trained and calm - perfect for beginners and experienced riders alike.\nLater, I learnt how to tie and throw a lasso (a rope for catching cattle) and how to build a campfire. They don’t teach you that sort of thing in school!... I don’t know if I will ever get the chance to go to California again, but if I do, I am definitely going to pay a visit to the Raskin ranch.",
    passageVi: "Kỳ nghỉ hè năm ngoái ở California, tôi có một chuyến đi chơi trong ngày (day trip) tới trang trại chăn nuôi bò Raskin. Dù chỉ cách 50km nhưng kẹt xe nên đi rất lâu; may mắn là hướng dẫn viên kiêm tài xế Maria đã kể chuyện cười giúp chúng tôi giải trí suốt đường đi (kept us entertained).\nTrang trại Raskin thuộc sở hữu của gia đình Raskin qua 6 thế hệ từ năm 1895 (hơn 100 năm). Những người làm việc ở đây mặc quần jean và đội mũ cao bồi KHÔNG PHẢI để biểu diễn cho khách du lịch xem, mà vì đó là trang phục thực tế nhất cho công việc.\nBữa trưa chỉ có DUY NHẤT một món trong thực đơn (one thing on the menu): bít tết nướng BBQ, và đó là miếng bít tết ngon nhất tôi từng ăn!\nChúng tôi đã trải nghiệm được nhiều hoạt động ngoài sức tưởng tượng trong chuyến thăm ngắn ngủi. Giống như những người mới bắt đầu, tôi chưa từng tiếp xúc nhiều với ngựa trước đây ('like me, you haven't had much to do with horses'). Sau đó tôi học được cách quăng dây thòng lọng bắt bò và nhóm lửa trại. Tôi không biết liệu mình có cơ hội quay lại California lần nữa hay không ('I don't know if I will ever get the chance').",
    questions: [
      { qNum: 1, text: "1. The reason Tim went to the cattle ranch was to find work.", textVi: "1. Lý do Tim đến trang trại bò là để tìm việc làm.", answer: "F", explanation: "Tim đi tham quan du lịch trong ngày ('go on a day trip') trong kỳ nghỉ hè chứ không phải đi tìm việc -> Sai (F)." },
      { qNum: 2, text: "2. Tim was bored on the long journey to the ranch.", textVi: "2. Tim cảm thấy buồn chán trên chặng đường dài tới trang trại.", answer: "F", explanation: "Tài xế Maria kể chuyện hài giúp cả đoàn vui vẻ ('kept us entertained with her stories and jokes') -> Sai (F)." },
      { qNum: 3, text: "3. The Raskin Cattle Ranch has been owned by the same family for over 100 years.", textVi: "3. Trang trại Raskin đã thuộc sở hữu của cùng một gia đình trong hơn 100 năm.", answer: "T", explanation: "Kinh doanh gia đình từ năm 1895 ('family business since 1895' -> tính đến nay đã hơn 120 năm) -> Đúng (T)." },
      { qNum: 4, text: "4. The workers on the ranch wear special clothes to entertain visitors.", textVi: "4. Công nhân trang trại mặc đồ cao bồi đặc biệt để mua vui cho du khách.", answer: "F", explanation: "Bài đọc ghi rõ: 'NOT as part of a tourist show, but because that is the most practical way to dress' -> Sai (F)." },
      { qNum: 5, text: "5. Everyone on the trip ate the same food for lunch.", textVi: "5. Mọi người trong chuyến đi đều ăn cùng một món vào bữa trưa.", answer: "T", explanation: "'there was ONE thing on the menu: steak' (chỉ có duy nhất món bít tết trong thực đơn) -> Đúng (T)." },
      { qNum: 6, text: "6. Tim was rather disappointed with the food he was given.", textVi: "6. Tim khá thất vọng với món ăn được phục vụ ở trang trại.", answer: "F", explanation: "Tim khen chưa bao giờ được ăn miếng bít tết nào ngon như thế ('never eaten a steak as good as that one') -> Sai (F)." },
      { qNum: 7, text: "7. Tim did more than he had expected to do on the ranch.", textVi: "7. Tim đã trải nghiệm được nhiều hoạt động hơn những gì cậu nghĩ trong chuyến thăm ngắn.", answer: "T", explanation: "'it was incredible how much we crammed into a short visit' -> Đúng (T)." },
      { qNum: 8, text: "8. Tim enjoyed the tour of the ranch because he was an experienced horse rider.", textVi: "8. Tim thích chuyến cưỡi ngựa vì cậu là người cưỡi ngựa giàu kinh nghiệm.", answer: "F", explanation: "Tim chưa từng cưỡi ngựa nhiều trong đời ('like me, you haven't had much to do with horses in your life') -> Sai (F)." },
      { qNum: 9, text: "9. Tim found his day on the ranch to be very educational.", textVi: "9. Tim thấy ngày ở trang trại giúp cậu học hỏi được nhiều điều bổ ích.", answer: "T", explanation: "Tim học được cách thắt dây bắt bò và nhóm lửa trại ('I learnt how to tie and throw a lasso and how to build a campfire') -> Đúng (T)." },
      { qNum: 10, text: "10. Tim is certain that he will return to Raskin Cattle Ranch one day.", textVi: "10. Tim CHẮC CHẮN rằng cậu sẽ quay lại trang trại Raskin một ngày nào đó.", answer: "F", explanation: "Tim nói không biết liệu có bao giờ có cơ hội quay lại California nữa không ('I don't know if I will ever get the chance to go California again') -> Sai (F)." }
    ]
  },
  {
    id: "p3_de8",
    title: "Phần 3 - Đề 08: Người du lịch tiết kiệm (The careful traveler - Steve Potter)",
    quickKey: "1.F - 2.F - 3.T - 4.F - 5.F - 6.F - 7.T - 8.T - 9.F - 10.T",
    passage: "The careful traveler\nSteve Potter travels all over the world, as cheaply as possible. To explain why he does this, he talks about the time he travelled to Havana, Cuba and played a musical instrument called the 'bagpipes'. Tourists visiting Havana often head for one of its elegant hotels to enjoy this fascinating city. The problem, according to Steve, is it can be hard to see the real culture of the city from a hotel. When Steve visited Havana, he stayed with a Cuban family, and although he couldn’t order room service, or enjoy views over the city from his bedroom window, he felt part of the community by having coffee with them in the morning and practicing his Spanish. The family introduced him to neighbors, and within days had taken him to poetry reading, to watch Cuban baseball games, and even see a bagpipe performance. Afterwards he talked with the performers who showed him how to play the bagpipes, discovering a side of Havana most people don’t see. For him, this shows how cheap travel can offer a closer look at life, and has unexpected benefits.\nTravelling cheaply is interesting for any kind of trip. When Steve visited the Czech Republic with his parents, they all checked into a youth hostel. His parents are in their 60s, but the backpackers there treated them just like everybody else, and offered some interesting suggestions for places to see. They spent three days exploring the city by public transport and as well as visiting the usual city highlights, they saw jazz performed by children in a public square, and admired the architecture of post offices and pizzerias. A guidebook is an essential source of information for many tourists, though according to Steve you can miss some treats if you just follow that too closely instead of getting recommendations from people you meet.\nSteve’s style of travelling developed after leaving college, when he set off on his first major journey. His savings were meant to be enough for a three-month trip, but he decided to try and cross three continents, and managed to make his money last for another three years.\nHow to spend so little is no secret according to Steve. He just avoids rushing around new cities trying to do everything. He travels on foot, sleeps out under the stars and sometimes even dines for free when invited by generous people... However, Steve says that the attraction of travel is learning to be imaginative with his plans, and making the most of any situation rather than just trying to live as cheaply as possible.",
    passageVi: "Steve Potter đi du lịch khắp thế giới càng tiết kiệm càng tốt. Khi đến Havana (Cuba), du khách thường ở khách sạn sang trọng, nhưng theo Steve, ở khách sạn rất khó thấy được văn hóa thực sự của thành phố (hard to see the real culture from a hotel). Steve ở nhà một gia đình Cuba, được họ dẫn đi xem đọc thơ, bóng chày và xem biểu diễn kèn túi (bagpipe). Sau buổi diễn, các nghệ sĩ đã chỉ cho anh cách chơi kèn túi. Điều này cho thấy du lịch giá rẻ giúp ta hiểu sâu hơn về cuộc sống.\nKhi Steve đi Cộng hòa Séc cùng bố mẹ (đã ngoài 60 tuổi), họ ở nhà nghỉ thanh niên và các phượt thủ đối xử với bố mẹ anh bình đẳng như mọi người khác (treated them just like everybody else). Theo Steve, nếu chỉ bám quá sát vào sách hướng dẫn (guidebook) thay vì hỏi gợi ý từ người dân, bạn sẽ bỏ lỡ nhiều điều thú vị.\nTrong chuyến đi lớn đầu tiên sau khi rời đại học, tiền tiết kiệm của anh vốn chỉ đủ cho 3 tháng, nhưng anh đã đi qua 3 châu lục và kéo dài số tiền đó thêm 3 năm.\nCách tiêu ít tiền không có gì là bí mật (no secret = obvious). Anh đi bộ, ngủ ngoài trời và đôi khi được người dân hào phóng mời ăn miễn phí (dines for free when invited by generous people). Tuy nhiên, sức hấp dẫn của du lịch là biết tận dụng tối đa mọi tình huống chứ không chỉ đơn thuần là sống tiết kiệm.",
    questions: [
      { qNum: 1, text: "1. Steve says hotels in the city centre are suitable places to start learning about a city.", textVi: "1. Steve nói khách sạn ở trung tâm là nơi phù hợp để tìm hiểu văn hóa thành phố.", answer: "F", explanation: "Steve nói ở khách sạn rất khó để thấy văn hóa thực sự ('hard to see the real culture of the city from a hotel') -> Sai (F)." },
      { qNum: 2, text: "2. Steve asked his Cuban friends if he could perform at a local concert.", textVi: "2. Steve xin những người bạn Cuba cho anh biểu diễn tại một buổi hòa nhạc địa phương.", answer: "F", explanation: "Gia đình Cuba dẫn anh đi XEM biểu diễn kèn túi, rồi nghệ sĩ dạy anh thổi thử sau buổi diễn chứ anh không xin lên biểu diễn -> Sai (F)." },
      { qNum: 3, text: "3. Steve thinks that being careful with money actually means you learn more while you are travelling.", textVi: "3. Steve nghĩ tiết kiệm tiền thực ra giúp bạn học hỏi, khám phá được nhiều hơn khi du lịch.", answer: "T", explanation: "'cheap travel can offer a closer look at life, and has unexpected benefits' -> Đúng (T)." },
      { qNum: 4, text: "4. Steve’s parents were shown great respect because of their age by other travelers they met.", textVi: "4. Bố mẹ Steve được các du khách khác kính trọng đặc biệt vì tuổi tác của họ.", answer: "F", explanation: "Các phượt thủ đối xử với bố mẹ anh bình thường như bao người khác ('treated them just like everybody else') -> Sai (F)." },
      { qNum: 5, text: "5. In the Czech Republic, they avoided the typical sightseeing areas popular with tourists.", textVi: "5. Ở Cộng hòa Séc, họ tránh các khu tham quan phổ biến với khách du lịch.", answer: "F", explanation: "Bài đọc ghi rõ: 'as well as visiting the usual city highlights' (họ VẪN đi thăm các điểm tham quan nổi tiếng thông thường, không hề tránh né) -> Đáp án chuẩn Cambridge PET là F. (Lưu ý: bản key cũ trước đây từng in là T)." },
      { qNum: 6, text: "6. Steve advises travelers to get a good guidebook to learn about the places they visit.", textVi: "6. Steve khuyên du khách nên mua sách hướng dẫn (guidebook) để tìm hiểu điểm đến.", answer: "F", explanation: "Steve nói nếu bám theo guidebook bạn sẽ bỏ lỡ nhiều điều thú vị, nên hỏi người dân gặp trên đường thì hơn -> Sai (F)." },
      { qNum: 7, text: "7. On his first big trip, Steve was able to use his money to travel much further than expected.", textVi: "7. Trong chuyến đi lớn đầu tiên, Steve đã dùng số tiền của mình đi được xa và lâu hơn nhiều so với dự tính.", answer: "T", explanation: "Tiền vốn chỉ đủ đi 3 tháng nhưng anh đã đi xuyên 3 châu lục trong suốt 3 năm -> Đúng (T)." },
      { qNum: 8, text: "8. Steve thinks it is obvious how to find ways to save money while travelling.", textVi: "8. Steve nghĩ cách tiết kiệm tiền khi đi du lịch là điều hiển nhiên, không có gì bí mật.", answer: "T", explanation: "'How to spend so little is no secret according to Steve' (no secret = obvious) -> Đúng (T)." },
      { qNum: 9, text: "9. Steve likes to buy meals for kind local people who have helped him.", textVi: "9. Steve thích mua bữa ăn mời những người dân địa phương tốt bụng đã giúp anh.", answer: "F", explanation: "Ngược nghĩa! Chính những người dân hào phóng mời Steve ăn miễn phí ('dines for free when invited by generous people') -> Sai (F)." },
      { qNum: 10, text: "10. For Steve, using his time well is even more important than saving money.", textVi: "10. Với Steve, tận dụng tốt thời gian/tình huống còn quan trọng hơn cả việc chỉ cố tiết kiệm tiền.", answer: "T", explanation: "'making the most of any situation rather than just trying to live as cheaply as possible' -> Đúng (T)." }
    ]
  },
  {
    id: "p3_de9",
    title: "Phần 3 - Đề 09: Nghiên cứu Đại dương (Ocean Research - Tessa Watt)",
    quickKey: "1.F - 2.F - 3.T - 4.F - 5.T - 6.T - 7.F - 8.T - 9.F - 10.F",
    passage: "Ocean Research\nTessa Watt’s biology teacher was delighted when Tessa told him she was joining a special project she had seen on a biology website. The project offered young people the chance to take part in sea-life research in a specially protected area around an island in the Indian Ocean for a month during the summer.\nThe place was known for its beauty, but the work was challenging. However, part of it involved going diving daily, so though Tessa’s parents had to pay a lot for her flight there, it still wasn’t as much as a week’s holiday in any diving resort.\nThe project she joined was solving a real problem. The level of ocean coral – a hard pink or white structure made up of millions of tiny sea creatures – had reduced by up to 90%, following unusual weather in previous years, possibly caused by global warming. The project’s divers had to discover how many different coral types were present in the sea and how healthy they looked. This information was sent to international scientists to help them learn about the effects of rising temperatures on these creatures.\nTessa’s home for a month was an old camp now used by project’s professional staff... Tessa and other group members quickly learnt the camp routine, which in addition to tasks like putting information onto the computer and checking the boats, included housework. Several people tried to avoid this, complaining that they were just there to help with research, but the organizers soon explained what was expected. There was also studying to do, with everyone needing to prove they could identify different coral before being allowed out to sea without a staff member.\nIt wasn’t all work though: Tessa’s group explored parts of the jungle with experts and made visits to a nearby school where they were taught more about the island by the children themselves. Trips further out were limited to weekends, and although Tessa and her friend occasionally hired cars to enjoy the Island’s beaches, they generally caught crowded local buses into the island’s capital, as there was little time to do more.\nA lot of work was needed to keep the camp running and everyone supplied with meals. They had very simple ingredients, and preparation wasn’t helped by having a basic kitchen. For Tessa, however, the whole experience was incredible.",
    passageVi: "Thầy giáo Sinh học của Tessa rất vui khi Tessa kể cho thầy rằng cô sắp tham gia một dự án đặc biệt mà cô ĐÃ THẤY TRÊN MỘT TRANG WEB SINH HỌC (seen on a biology website). Dù bố mẹ phải trả nhiều tiền vé máy bay, chi phí đó vẫn RẺ HƠN một tuần nghỉ dưỡng ở khu lặn biển (wasn't as much as a week's holiday in a diving resort).\nDự án thu thập dữ liệu về san hô gửi cho các nhà khoa học quốc tế nghiên cứu ảnh hưởng của việc tăng nhiệt độ / nóng lên toàn cầu (global warming / rising temperatures).\nNơi ở của Tessa là một khu trại cũ (an old camp). Công việc bao gồm cả việc nhà (housework); một số thành viên phàn nàn và tìm cách trốn việc này. Mọi người cũng phải học và vượt qua bài kiểm tra nhận diện san hô trước khi được phép ra biển.\nNhóm của Tessa đến thăm một trường học gần đó và chính các em học sinh địa phương đã dạy cho nhóm của Tessa biết thêm về hòn đảo (taught more about the island by the children themselves). Cuối tuần, thỉnh thoảng họ thuê ô tô (hired cars) đi biển, nhưng thường thì bắt xe buýt địa phương (caught local buses) vào thủ phủ vì có rất ít thời gian rảnh. Dù bếp ăn đơn sơ nhưng với Tessa toàn bộ trải nghiệm đều tuyệt vời!",
    questions: [
      { qNum: 1, text: "1. Tessa found out about the ocean wildlife project from her biology teacher at school.", textVi: "1. Tessa biết đến dự án đại dương nhờ thầy giáo Sinh học ở trường giới thiệu.", answer: "F", explanation: "Tessa tự thấy dự án trên một trang web Sinh học ('seen on a biology website') rồi mới kể cho thầy giáo nghe -> Sai (F)." },
      { qNum: 2, text: "2. Tessa’s trip cost considerably more than a holiday in a diving resort.", textVi: "2. Chuyến đi của Tessa đắt hơn nhiều so với kỳ nghỉ ở khu nghỉ dưỡng lặn biển.", answer: "F", explanation: "Bài đọc ghi chi phí KHÔNG đắt bằng 1 tuần ở khu nghỉ dưỡng ('still wasn't as much as a week's holiday in any diving resort') -> Sai (F)." },
      { qNum: 3, text: "3. Tessa had to collect information that would help researchers studying climate change.", textVi: "3. Tessa phải thu thập thông tin giúp các nhà khoa học nghiên cứu biến đổi khí hậu.", answer: "T", explanation: "'sent to international scientists to help them learn about the effects of rising temperatures / global warming' -> Đúng (T)." },
      { qNum: 4, text: "4. The place where Tessa stayed was specially built for people working on the project.", textVi: "4. Nơi Tessa ở được xây dựng riêng cho những người làm việc trong dự án này.", answer: "F", explanation: "Đó là một khu trại cũ nay được tận dụng lại ('an old camp now used by project's staff') chứ không phải xây riêng cho dự án -> Sai (F)." },
      { qNum: 5, text: "5. Some group members were unhappy about certain activities that they were asked to do.", textVi: "5. Một số thành viên trong nhóm không vui về một số công việc họ bị yêu cầu làm (việc nhà).", answer: "T", explanation: "'included housework. Several people tried to avoid this, complaining...' -> Đúng (T)." },
      { qNum: 6, text: "6. Group members were tested on their knowledge before they could collect information for the scientists.", textVi: "6. Các thành viên được kiểm tra kiến thức trước khi được phép ra biển thu thập thông tin.", answer: "T", explanation: "'needing to prove they could identify different coral before being allowed out to sea' -> Đúng (T)." },
      { qNum: 7, text: "7. Tessa’s group were pleased to spend some of their time teaching local schoolchildren.", textVi: "7. Nhóm của Tessa dành thời gian DẠY HỌC cho trẻ em địa phương.", answer: "F", explanation: "Ngược nghĩa! Chính trẻ em địa phương dạy cho nhóm Tessa về hòn đảo ('they were taught more about the island BY the children themselves') -> Sai (F)." },
      { qNum: 8, text: "8. Tessa’s group visited other parts of the island by car and bus.", textVi: "8. Nhóm của Tessa đi thăm các nơi khác trên đảo bằng ô tô và xe buýt.", answer: "T", explanation: "'occasionally hired cars... generally caught crowded local buses' -> Đúng (T)." },
      { qNum: 9, text: "9. Tessa took advantage of the many opportunities to relax on the beach at weekends.", textVi: "9. Tessa tận dụng RẤT NHIỀU cơ hội để thư giãn trên bãi biển vào cuối tuần.", answer: "F", explanation: "Họ chỉ thỉnh thoảng mới ra biển vì có rất ít thời gian ('occasionally... as there was little time to do more') -> Sai (F)." },
      { qNum: 10, text: "10. Tessa found it difficult to deal with the limited range of food available at the camp.", textVi: "10. Tessa cảm thấy khó chịu với đồ ăn hạn chế ở khu trại.", answer: "F", explanation: "Dù nguyên liệu đơn giản nhưng với Tessa toàn bộ trải nghiệm đều tuyệt vời ('For Tessa, however, the whole experience was incredible') -> Sai (F)." }
    ]
  },
  {
    id: "p3_de10",
    title: "Phần 3 - Đề 10: Nữ thủy thủ trẻ người Anh (A young English sailor - Sally Keeping)",
    quickKey: "1.F - 2.T - 3.F - 4.F - 5.F - 6.T - 7.F - 8.T - 9.T - 10.F",
    passage: "A young English sailor\nSally Keeping wasn’t the first person in her family to sail around Britain on her own but, for a while, she was the youngest. Last March, 17-year-old Sally, who lives in Penzance in the south of England, set off in her 10-metre sailing boat, and arrived home again three months later. One year after that, her 15-year-old cousin Mark did the same thing!\nAs you can imagine, Sally comes from a family of keen sailors. Her father has built and repaired boats all his life, and her mother was a sailing champion. In fact, Sally’s first home was a sailing boat!\nAlthough she grew up in Penzance, and attends secondary school there, her family have gone on long sailing trips all over the world. At one point, just before Sally was old enough to go to school, they took a six-month cruise of the Pacific islands. When she became a teenager, Sally started to save money to buy her own boat. She ended up with an old 11-metre yacht, which her father helped repair.\nSally also managed to get financial assistance when she found a sports company willing to give her money in return for advertising their product on the side of the boat.\nSally set off from Penzance on 29 March 2015, and headed east. Her father had arranged for her to stay with an old friend of his in Aberdeen - roughly half way through her journey. His friend had been a keen sailor in his younger days, but no longer took part due to an accident.\nWhen she set off, Sally still had some schoolwork to finish, so she carried on studying while she was away. She took a laptop and her schoolbooks with her. In the evening, she’d send her work to her father by email, and he’d check it to make sure she was doing okay.\nThe trip was not without problem. A faulty pump prevented the fuel from flowing to the engine. What is more, there were several occasions when she had to deal with two-metre waves. Also, a complete lack of wind meant that she couldn’t land in Aberdeen to see her father’s friend as soon as she would have liked to.\nOn June 30, after three months at sea, Sally arrived back in Penzance harbor. At the party put on for her, Sally’s cousin Mark - who was only 14 at the time - was so excited by her stories that he decided to copy her. From that day on, Sally did everything she could to encourage him to do that.",
    passageVi: "Sally Keeping từng là người trẻ nhất trong gia đình tự lái thuyền buồm vòng quanh nước Anh ở tuổi 17, nhưng chỉ được 1 năm vì sau đó em họ Mark (15 tuổi) đã phá kỷ lục này!\nBố của Sally đóng và sửa thuyền suốt cả cuộc đời ông (all his life), còn mẹ cô là nhà vô địch đua thuyền. Ngay trước khi Sally đủ tuổi đi học, cả nhà đã đi tàu 6 tháng quanh Thái Bình Dương. Khi thành thiếu niên, Sally tự tiết kiệm tiền mua thuyền cũ và bố giúp cô sửa lại thuyền. Cô cũng nhận được tài trợ từ một công ty thể thao bằng cách gắn quảng cáo sản phẩm của họ lên mạn thuyền (advertising their product on the side of the boat).\nTrên đường đi, cô ghé Aberdeen ở nhờ nhà một người bạn cũ của bố - ông ấy từng là một thủy thủ đam mê thời trẻ. Buổi tối, cô gửi bài tập qua email cho BỐ để bố kiểm tra (send her work to her father by email, and he'd check it).\nChuyến đi gặp sự cố bơm nhiên liệu bị hỏng (faulty pump), sóng cao 2m, và việc hoàn toàn không có gió (lack of wind) khiến cô cập bến Aberdeen muộn hơn dự định. Khi về, em họ Mark quyết định làm giống cô và Sally đã làm mọi thứ để khuyến khích em ấy (encourage him).",
    questions: [
      { qNum: 1, text: "1. Sally is the youngest person in her family to sail around Britain alone.", textVi: "1. Hiện nay Sally là người trẻ tuổi nhất trong gia đình tự lái thuyền vòng quanh nước Anh.", answer: "F", explanation: "Sally chỉ là người trẻ nhất trong 1 thời gian ngắn ('for a while'), vì 1 năm sau em họ Mark 15 tuổi đã làm điều tương tự (trẻ hơn Sally lúc 17 tuổi) -> Sai (F)." },
      { qNum: 2, text: "2. Sally’s father was interested in boats before Sally was born.", textVi: "2. Bố của Sally đã đam mê thuyền từ trước khi Sally ra đời.", answer: "T", explanation: "'Her father has built and repaired boats all his life, and Sally's first home was a sailing boat' -> Đúng (T)." },
      { qNum: 3, text: "3. Sally started school later than most children.", textVi: "3. Sally bắt đầu đi học muộn hơn hầu hết những đứa trẻ khác.", answer: "F", explanation: "Gia đình đi du ngoạn 6 tháng NGAY TRƯỚC KHI Sally đủ tuổi đi học ('just before Sally was old enough to go to school'), chứ cô không đi học muộn -> Sai (F)." },
      { qNum: 4, text: "4. Sally paid for her own boat with financial help from her parents.", textVi: "4. Sally mua thuyền bằng tiền hỗ trợ tài chính từ bố mẹ.", answer: "F", explanation: "Sally tự tiết kiệm tiền mua thuyền ('save money to buy her own boat'), bố chỉ giúp sửa thuyền ('helped repair') -> Sai (F)." },
      { qNum: 5, text: "5. Before beginning her trip, Sally made money by appearing in advertisements for a sports company.", textVi: "5. Trước chuyến đi, Sally kiếm tiền bằng cách xuất hiện đóng quảng cáo cho công ty thể thao.", answer: "F", explanation: "Cô gắn biển quảng cáo sản phẩm lên MẠN THUYỀN ('advertising their product on the side of the boat') chứ không phải tự xuất hiện đóng quảng cáo -> Sai (F)." },
      { qNum: 6, text: "6. Sally’s father’s friend had some personal experience of Sally’s sport.", textVi: "6. Người bạn của bố Sally từng có kinh nghiệm cá nhân về môn đua thuyền của Sally.", answer: "T", explanation: "'His friend had been a keen sailor in his younger days' -> Đúng (T)." },
      { qNum: 7, text: "7. Sally’s father emailed work she had completed to her school for checking.", textVi: "7. Bố của Sally gửi email bài tập của cô tới trường để trường kiểm tra.", answer: "F", explanation: "Sally gửi email bài tập cho bố và chính bố là người kiểm tra ('send her work to her father by email, and he'd check it') -> Sai (F)." },
      { qNum: 8, text: "8. Apart from the problem with the fuel pump, everything on Sally’s boat worked well.", textVi: "8. Ngoài sự cố hỏng bơm nhiên liệu, mọi thiết bị khác trên thuyền của Sally đều hoạt động tốt.", answer: "T", explanation: "Trong bài chỉ nêu duy nhất sự cố kỹ thuật trên thuyền là 'A faulty pump', còn lại là sóng và gió tự nhiên -> Đúng (T)." },
      { qNum: 9, text: "9. Sally’s arrival in Aberdeen was delayed because of the weather conditions.", textVi: "9. Việc Sally cập bến Aberdeen bị trễ do điều kiện thời tiết (thiếu gió).", answer: "T", explanation: "'a complete lack of wind meant that she couldn't land in Aberdeen as soon as she would have liked to' -> Đúng (T)." },
      { qNum: 10, text: "10. Sally was annoyed that her cousin wanted to do the same thing as her.", textVi: "10. Sally bực mình khi em họ Mark muốn bắt chước làm giống cô.", answer: "F", explanation: "Ngược lại, Sally hết lòng khuyến khích cổ vũ em họ ('Sally did everything she could to encourage him') -> Sai (F)." }
    ]
  }
];
