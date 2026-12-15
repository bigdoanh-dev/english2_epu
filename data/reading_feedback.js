// Phản hồi chi tiết cho từng phương án NHIỄU (SAI) trong Đọc hiểu Part 1, Part 4 và Part 5
// Cấu trúc key: `${test.id}_${q.qNum}` -> { [wrongOptionKey]: "Giải thích sai ở đâu & sai như thế nào" }

const READING_WRONG_REASONS = {
  // ==================== PART 1 (30 câu - 60 đáp án nhiễu) ====================
  p1_de1_1: {
    B: "Sai mục tiêu lời nhắn: Mẹ thử gọi nhưng máy chị gái tắt rồi ('her phone's off'), mẹ KHÔNG bảo Anton nhắc chị bật lại điện thoại mà bảo Anton nhắn trực tiếp khi gặp ở trận bóng rổ rằng bố sẽ đến đón thay mẹ.",
    C: "Sai thông tin: Mẹ biết chắc chị gái ở trận đấu bóng rổ ('When you see your sister at the basketball match later'), nên Anton không cần hỏi xem chị có tham gia sự kiện thể thao hay không."
  },
  p1_de1_2: {
    A: "Sai nội dung phim: Tờ quảng cáo ghi 'a film about a bear's adventures' (chỉ về cuộc phiêu lưu của MỘT chú gấu), không phải về 'a family of wild animals' (một gia đình động vật hoang dã). Chữ 'family' chỉ xuất hiện ở 'Fun for all the family!'.",
    B: "Ngược hoàn toàn với biển báo: Tờ quảng cáo nhấn mạnh 'Fun for all the family!' (vui cho cả gia đình ở mọi lứa tuổi), không hề giới hạn độ tuổi."
  },
  p1_de1_3: {
    A: "Sai mốc thời gian và thiếu ngoại lệ: Thông báo yêu cầu trả sách 'Before the end of term' (trước khi kết thúc học kỳ), KHÔNG phải trước kỳ nghỉ hè; hơn nữa học sinh vẫn có thể giữ sách đọc dịp hè nếu gặp nhân viên tại quầy.",
    B: "Sai hành động: Thông báo nhắc việc trả sách đã mượn ('return all books you have borrowed') hoặc xin gia hạn giữ sách cho kỳ hè, không phải kêu gọi đi mượn sách mới."
  },
  p1_de1_4: {
    A: "Sai nguồn gốc món đồ: Chiếc khuyên tai là do Tina nhặt được bên ngoài trường ('that earring you found outside school'), KHÔNG phải đồ Tina mượn của ai đó.",
    C: "Sai chủ nhân món đồ: Nicola viết 'I think I know who it belongs to' (mình nghĩ mình biết nó của ai để trả lại người ta), chiếc khuyên tai KHÔNG phải của Nicola và cũng không cần Tina đi tìm giúp vì Tina đang giữ nó rồi."
  },
  p1_de1_5: {
    B: "Sai ở chữ 'always' và 'a range of': Chỉ xe người lớn mới luôn có sẵn ('Adult cycles always available'), còn xe trẻ em bắt buộc phải đặt trước ('Children's cycles - book in advance'), nên không phải lúc nào đến cũng có đủ mọi loại xe.",
    C: "Sai khung giờ mở cửa: Biển ghi mở từ '8 a.m. - 9 p.m.' (cả ngày từ sáng đến tối), KHÔNG phải chỉ cho thuê vào buổi tối."
  },
  p1_de2_1: {
    A: "Sai ở mức độ chắc chắn: Biển chỉ cảnh báo 'TRAIN AND BUS DELAYS POSSIBLE' (có thể bị trễ), chứ không khẳng định chắc chắn ('will make a lot of public transport late').",
    B: "Sai thì/thời điểm: Biển ghi 'HEAVY SNOW EXPECTED OVERNIGHT' (dự báo đêm nay mới có tuyết rơi), không phải tuyết đang rơi ngay lúc này ('Snow that is falling')."
  },
  p1_de2_2: {
    B: "Sai mục đích ngày hội: Ngày hội Book Exchange dùng để mang sách mình đã đọc xong đến trao đổi cho bạn khác đọc, KHÔNG phải đi hỏi thăm xem các bạn thích cuốn sách nào.",
    C: "Sai hoạt động: Học sinh được mời mang sách tới để đổi và chia sẻ cùng bạn bè ('other students might enjoy them'), không có yêu cầu thuyết trình hay nói về sách ('talk about')."
  },
  p1_de2_3: {
    A: "Sai người liên hệ và nội dung: Sophie xin số để TỰ mình báo cho Joanna biết mình sắp đến muộn, chứ không nhờ Billy gọi hộ để cảnh báo chung về tình trạng giao thông trong thị trấn.",
    C: "Sai thông tin thời gian: Sophie biết rất rõ giờ hẹn là 'in 10 minutes' (10 phút nữa tại rạp chiếu phim), không phải 'not sure when she's supposed to meet'."
  },
  p1_de2_4: {
    A: "Ngược kết quả trận đấu: Câu 'the other side were league winners, so all wasn't bad - but next time let's beat them!' cho thấy đội đã THUA đội vô địch ở trận vừa rồi, không phải thắng.",
    B: "Sai trọng tâm lời nhắn: Huấn luyện viên chỉ cảm ơn khán giả đã cổ vũ cùng các cầu thủ ('thank players... and people who supported them'), không hề phân tích tác động tích cực của việc cổ vũ lên kết quả."
  },
  p1_de2_5: {
    B: "Sai ở từ bắt buộc 'must': Khách có thể xem luôn các món thường ngày ('regular dishes') ngay bên dưới thực đơn mà không bắt buộc phải vào trong nhìn bảng mới chọn được món.",
    C: "Bịa chi tiết không có trong biển: Bảng bên trong quầy chỉ dùng để xem thực đơn món đặc biệt hôm nay ('for today's specials go inside to see the board'), biển không yêu cầu ra quầy nói chuyện để gọi món."
  },
  p1_de3_1: {
    A: "Sai điều kiện giảm giá: Chương trình khuyến mãi tuần này CHỈ áp dụng cho cỡ khổng lồ ('special offers on our giant pizzas'), không áp dụng cho mọi kích cỡ pizza.",
    C: "Sai ở từ 'only available': Cụm 'This week only - special offers on our giant pizzas' có nghĩa là ƯU ĐÃI chỉ diễn ra trong tuần này, chứ không phải món pizza khổng lồ ngừng bán sau tuần này."
  },
  p1_de3_2: {
    A: "Sai thời điểm: Học sinh ĐÃ gửi nhiều ý tưởng rồi ('Lots of you have got in touch with me, with good ideas'), chiều nay cô hiệu trưởng thông báo kết quả chứ không phải kêu gọi gửi thêm ý tưởng.",
    C: "Sai mục đích tập trung ở hội trường: Chiều nay mọi người nghe công bố những ý tưởng được chọn ('announce which ones we've chosen'), không phải ra hội trường để trực tiếp dọn hay tái chế rác."
  },
  p1_de3_3: {
    B: "Không có chi tiết thiếu người: Sarah chỉ rủ Tim và bạn bè nếu hứng thú thì tham gia trồng cây cùng, trong tin nhắn không hề nói dự án đang thiếu tình nguyện viên ('short of volunteers').",
    C: "Ngược ý định: Sarah đã chắc chắn tham gia ('I'm going to a tree-planting day tomorrow'), cô không hề phân vân ('wondering whether to take part')."
  },
  p1_de3_4: {
    A: "Ngược thông tin địa điểm: Cửa hàng chuyển sang địa điểm mới VẪN NẰM TRONG THỊ TRẤN ('Moving to a new location in town'), không phải ngừng phục vụ khách tại thị trấn.",
    B: "Sai ở chữ 'Only books': Biển ghi rõ 'All goods, including books, half-price' (TẤT CẢ mặt hàng bao gồm sách đều giảm nửa giá), không phải chỉ bán mỗi sách."
  },
  p1_de3_5: {
    A: "Sai câu hỏi: Carrie biết bộ đồ tập không có trong máy giặt ('it's not in the washing machine either') và đang hỏi xem đồ có còn để trong xe ô tô của mẹ không, chứ không hỏi mẹ đã giặt chưa.",
    B: "Sai sự thật: Carrie mới chỉ suy đoán ('Could it still be in your car?') chứ chưa nhớ ra chính xác đã để quên ở đâu."
  },
  p1_de4_1: {
    B: "Sai đối tượng đi nhờ xe: Lena tự đi nhờ xe mẹ ('I'll get a lift there with Mum instead'), còn Marta vẫn tự vào thị trấn (bằng xe buýt), Lena không mời Marta đi chung xe ô tô.",
    C: "Sai mục đích tin nhắn: Cả hai đã hẹn lúc 3 giờ ở trung tâm mua sắm ('See you at the shopping centre at about 3 p.m.'), Lena báo để Marta khỏi chờ ở trạm xe buýt chứ không phải kiểm tra lại giờ hẹn."
  },
  p1_de4_2: {
    A: "Sai yêu cầu: Tin nhắn báo lịch tập thêm vào thứ Bảy 1 giờ chiều ở chỗ cũ và bảo gọi nếu cần ('see you on Saturday... or call me'), không bảo báo lịch rảnh đi đấu trận tháng sau.",
    C: "Sai tên môn thể thao và nội dung: Tin nhắn gửi cho đội Khúc côn cầu ('To: Hockey team'), không phải đội bóng lưới ('netball team'); và huấn luyện viên chỉ khen chơi tốt chứ chưa chắc chắn đã thắng trận tuần trước."
  },
  p1_de4_3: {
    A: "Sai vai trò của nhân viên: Đưa mã số sinh viên tại quầy là để kiểm tra tư cách sử dụng máy tính của trường, không phải để nhân viên hướng dẫn cách dùng máy.",
    C: "Ngược quy định: Vì phải xuất trình mã số sinh viên của trường ('your college student number') trước khi dùng máy, nên người ngoài không có quyền vào xin phép sử dụng."
  },
  p1_de4_4: {
    A: "Sai nội dung cần hỏi: Mẹ đã nói rõ tên đường của cửa hàng ('the one on Hatton Street'), không phải hỏi cách tìm đường đến đó.",
    B: "Không có trong tin nhắn: Mẹ chỉ hỏi Tom có kịp rảnh đi lấy vợt hay để mẹ ghé lấy trên đường đi làm về, không hề băn khoăn cửa hàng có còn mở cửa lúc tan làm hay không."
  },
  p1_de4_5: {
    A: "Không có thông tin so sánh số lượng: Biển chỉ nói có bán nhạc cụ cũ lẫn nhạc cụ mới ('New instruments also available'), không hề nói đồ cũ nhiều hơn đồ mới.",
    B: "Sai ở chữ 'only': Cửa hàng có bán CẢ nhạc cụ mới ('New instruments also available'), không phải chỉ bán mỗi đồ đã qua sử dụng."
  },
  p1_de5_1: {
    A: "Sai mục đích buổi hẹn: Cô Evans gọi TẤT CẢ những người tham gia tiết mục đến tổng duyệt lần cuối ('final practice'), không phải chỉ điểm danh xem ai tham gia chiều nay.",
    C: "Sai thời điểm phụ huynh tới: Buổi biểu diễn dành cho phụ huynh diễn ra vào NGÀY MAI ('performance for parents tomorrow'), còn chiều nay lúc 4 giờ chỉ là buổi tập cuối của học sinh."
  },
  p1_de5_2: {
    A: "Bẫy đọc lướt: Cửa hàng bán thức ăn chuyên dụng cho chim ('SPECIAL FOOD PERMITTED FOR BIRDS'), KHÔNG phải bán bánh mì — bánh mì còn bị cấm cho vịt ăn.",
    B: "Sai nghĩa 'special permission': Cụm 'SPECIAL FOOD PERMITTED' nghĩa là THỨC ĂN ĐẶC BIỆT được phép cho ăn, chứ không phải du khách cần xin 'giấy phép đặc biệt' mới được cho chim ăn."
  },
  p1_de5_3: {
    B: "Không đúng ý mẹ: Mẹ nói 'I wasn't sure if you felt your leg was fully recovered' (mẹ không chắc con tự thấy chân mình hồi phục hoàn toàn chưa), chứ mẹ không khẳng định Tim chưa khỏe.",
    C: "Sai diễn biến: Huấn luyện viên đã biết việc Tim bị chấn thương chân rồi ('wants to know if you're swimming tomorrow, after your injury'), Tim chỉ cần báo lại xem có bơi được không."
  },
  p1_de5_4: {
    A: "Sai cách giải quyết của Jade: Chiếc khuyên tai đã rơi mất trên đường, Jade định mua đôi mới giống vậy ('I'll get another pair') chứ không hỏi Lucy xem chiếc bị mất đang nằm ở đâu.",
    B: "Bịa chi tiết: Jade chỉ hỏi tên cửa hàng đã mua đôi khuyên tai đó ('Can you remember which shop we got them from?'), không rủ Lucy đi mua sắm cùng."
  },
  p1_de5_5: {
    A: "Hiểu nhầm mục đích đến phòng B16: Biển bảo tới gặp thầy James ở phòng B16 'to check where your art lessons will be' (để hỏi xem lớp chuyển sang học phòng nào), chứ KHÔNG phải học vẽ tại phòng B16.",
    C: "Không có trong biển báo: Thầy James chỉ là người thông báo phòng học tạm thời, không nói thầy sẽ dạy thay tất cả các tiết vẽ."
  },
  p1_de6_1: {
    A: "Ngược chủ thể và nội dung: Chính Katie là người mượn sách của Erica ('that novel you lent me') và cô rất buồn vì đã ĐỌC XONG cuốn sách hay quá ('feeling sad I've finally finished it'), không phải buồn vì Erica chưa trả.",
    B: "Sai nội dung: Katie khen cuốn sách hết lời ('really enjoyed it'), không hề tranh luận hay bất đồng với Erica."
  },
  p1_de6_2: {
    A: "Sai đối tượng sử dụng lối đi: Biển cấm người đi xe đạp để xe trước lối vào chung của tòa nhà ('PLEASE DO NOT LEAVE BICYCLES HERE!'), lối vào này không phải dành riêng cho người đi xe đạp.",
    C: "Sai vị trí bãi xe: Biển ghi bãi để xe ở PHÍA SAU tòa nhà ('CYCLE PARK BEHIND BUILDING'), không phải đối diện ('opposite')."
  },
  p1_de6_3: {
    A: "Sai người nêu ý kiến: Thầy Davidson cảm ơn và khen tinh thần đặt câu hỏi, thảo luận của học sinh chứ không phải viết thư để bình luận ý kiến cá nhân về nội dung phim.",
    B: "Không có đề nghị học thêm tiết: Thầy nhắc lại buổi thảo luận sôi nổi đã diễn ra sau buổi chiếu ('lively discussion in class afterwards'), không đề nghị dành thêm một tiết nữa."
  },
  p1_de6_4: {
    A: "Sai số môn thể thao: Đây là câu lạc bộ chèo thuyền buồm ('SAILING CLUB'), chỉ dạy môn thuyền buồm chứ không phải 'some new watersports' (nhiều môn thể thao dưới nước khác nhau).",
    C: "Hiểu nhầm ý 'every Saturday': 'Club meets every Saturday' là lịch sinh hoạt định kỳ hàng tuần của CLB, KHÔNG phải hạn chót nộp đơn đăng ký ('apply by Saturday at the latest')."
  },
  p1_de6_5: {
    B: "Sai nơi bán vé: Tin ghi rõ vé bán qua đại lý bán vé ('Tickets on sale from ticket agents soon!'), trang web này chỉ để theo dõi thông tin chi tiết chứ không bán vé trực tiếp.",
    C: "Sai thời gian lưu diễn: Ban nhạc mới THÔNG BÁO kế hoạch lưu diễn vào cuối năm nay ('just announced a concert tour later in the year'), chưa hề bắt đầu đi lưu diễn."
  },

  // ==================== PART 4 (50 câu - 150 đáp án nhiễu) ====================
  p4_test1_1: {
    A: "Đáp án này ĐÚNG theo bài đọc ('Food and drink: People didn't use to worry so much about the food they ate'), trong khi câu hỏi yêu cầu tìm câu SAI (FALSE).",
    B: "Đáp án này ĐÚNG theo bài đọc ('Healthcare: People in the UK didn't use to live as long as they do today'), trong khi câu hỏi tìm câu SAI.",
    D: "Đáp án này ĐÚNG theo bài đọc ('Technology: In the 1970s people didn't use to spend time in front of a computer'), trong khi câu hỏi tìm câu SAI."
  },
  p4_test1_2: {
    A: "Ngược thông tin bài đọc: Đoạn Food and drink khẳng định người Anh vẫn rất thích khoai tây chiên ('they still love chips!'), không hề ăn ít đi.",
    B: "Ngược thông tin bài đọc: Ngày nay người Anh chuyển sang chuộng bánh mì nguyên cám hơn ('British people now prefer wholemeal bread') thay vì ít ăn đi.",
    D: "Sai với nội dung bài đọc: Bài nói nhìn chung hiện nay người Anh có chế độ ăn lành mạnh ('In general, British people now eat a healthy diet'), không phải ăn đồ kém lành mạnh ngang thập niên 1970."
  },
  p4_test1_3: {
    A: "Drugs (thuốc như statins) ĐÃ được cải tiến giúp giảm bệnh tim và sống thọ hơn, còn câu hỏi hỏi lĩnh vực NÀO CHƯA được cải thiện (hasn't been improved).",
    B: "Medical technology (như máy MRI) ĐÃ phát triển giúp bác sĩ chẩn đoán bệnh tốt hơn, nên không phải đáp án cho 'hasn't been improved'.",
    C: "Doctors' understanding ĐÃ tốt hơn nhờ máy MRI ('doctors can have a better understanding of health problems'), trái với yêu cầu tìm thứ trở nên tệ/chưa cải thiện."
  },
  p4_test1_4: {
    A: "Câu này ĐÚNG với bài đọc ('there weren't many fitness centres... Since then, gyms and fitness centres have become more popular'), trong khi đề hỏi câu SAI (FALSE).",
    B: "Câu này ĐÚNG với bài đọc ('more people own a car, so they do a lot less walking'), trong khi đề hỏi câu SAI.",
    C: "Ý khuyên tránh ngồi lâu trước màn hình phù hợp với bài (ngồi lâu trước màn hình gây hại cổ, vai, lưng), trong khi D mới là câu sai hoàn toàn vì dùng từ tuyệt đối 'only'."
  },
  p4_test1_5: {
    B: "Đây là mặt TÍCH CỰC của công nghệ ('go online to watch and follow fitness workouts'), không trả lời câu hỏi máy tính gây HẠI cho sức khỏe như thế nào.",
    C: "Suy diễn sai lệch: Bài nói mọi người có thể lên mạng xem bài tập thể dục hoặc dùng app, chứ không hề nói 'không có app máy tính thì không tập thể dục đủ được'.",
    D: "Sai nguyên nhân gây stress: Bài viết nói ánh sáng xanh từ màn hình gây thiếu ngủ dẫn tới stress ('blue light... can cause lack of sleep, so people suffer from stress'), KHÔNG phải do dị ứng tiếng ồn từ máy tính."
  },
  p4_test2_1: {
    A: "Sai mục tiêu ban đầu: Kieran chỉ sụt cân như một hệ quả phụ sau khi tự nấu ăn ở nhà ('The food was healthier... so I lost weight'), chứ ban đầu anh gầy khỏe bình thường ('I was healthy').",
    C: "Sai trình tự động lực: Việc học nghề đầu bếp đến vào giai đoạn cuối nhờ số tiền đã tiết kiệm được, còn thay đổi lớn ban đầu xuất phát từ nỗi lo tiêu hết tiền lương ('I worried a lot about money, so I decided to make a change').",
    D: "Sai lý do chính: Kieran tự nấu ăn để đỡ tốn tiền đi ăn nhà hàng hàng ngày, không phải vì muốn ăn kiêng ngay từ đầu."
  },
  p4_test2_2: {
    A: "Sai thông tin về ngoại hình: Kieran nói trước khi thay đổi anh vẫn khỏe mạnh ('I was healthy even though I didn't exercise'), bài không nói anh bị thừa cân.",
    B: "Ngược hoàn toàn với bài đọc: Trước khi thay đổi anh ăn ở nhà hàng MỖI NGÀY ('I ate in restaurants every day'), không ăn ở nhà nhiều.",
    D: "Ngược thông tin bài đọc: Trước đó anh KHÔNG THÍCH sống chung với người khác ('I didn't use to like living with other people') chứ không phải ghét ở một mình. (Lưu ý đề bài hỏi bối cảnh đầu khi Kieran bắt đầu tự nấu ở nhà)."
  },
  p4_test2_3: {
    A: "Sai thông tin: Bài không hề nhắc Kieran bị thừa cân trước khi thay đổi ('I was healthy').",
    B: "Ngược với bài đọc: Trước đó Kieran ăn ở nhà hàng hàng ngày ('I ate in restaurants every day'), hoàn toàn không hay ăn tại nhà.",
    D: "Ngược với bài đọc: Trước đó anh không thích sống chung với ai ('I didn't use to like living with other people'), nên nói anh không thích ở một mình là sai."
  },
  p4_test2_4: {
    B: "Phương án B ĐÃ được Kieran sử dụng ('I found a website where I could buy used clothes'), trong khi câu hỏi tìm cách anh KHÔNG DÙNG (DIDN'T use).",
    C: "Phương án C ĐÃ được sử dụng ('and sell my old clothes'), nên loại khỏi câu hỏi phủ định DIDN'T.",
    D: "Phương án D ĐÃ được sử dụng đầu tiên ('I stopped buying new clothes... found a lot of things in my wardrobe'), nên không phải câu phủ định."
  },
  p4_test2_5: {
    A: "Sai thứ tự: Trong bài Kieran làm 3 việc theo thứ tự ngừng mua đồ mới ('To begin with, I stopped buying new clothes') -> tìm bạn cùng phòng ('After that, I got a roommate') -> tự nấu ở nhà ('Then, I started cooking at home'), không phải ăn ở nhà trước tiên.",
    C: "Sai thứ tự: Việc mua quần áo cũ xảy ra SAU khi anh tự nấu ăn và sụt cân khiến đồ cũ không vừa nữa, không phải bước đầu tiên.",
    D: "Ngược thứ tự từ cuối lên đầu: Chi tiền học khóa nấu ăn ('In the end, I spent some of the money I'd saved on a cookery course') là bước CUỐI CÙNG, không phải đầu tiên."
  },
  p4_test3_1: {
    A: "Sai vì chỉ có Tamika khen chuyện tình cảm ('the love story was really sweet'), còn Margarita chê nhạt nhẽo ('The love story was a bit dull').",
    B: "Sai vì chỉ có Margarita chê Marco nhàm chán ('Marco was a bit boring'), ngược lại Tamika hết lời khen Marco tuyệt vời ('Marco was amazing!').",
    D: "Sai vì chỉ có Tamika nhận xét Martha giống các nhân vật nữ trước của tác giả ('similar to other female characters by this author'), còn Margarita rất thích sự thông minh hài hước của Martha."
  },
  p4_test3_2: {
    B: "Ngược hoàn toàn với bài đọc: Cả Margarita lẫn Mae đều miêu tả Marco là người đàn ông ít nói ('the quiet man' / 'He doesn't say much'), không phải nói nhiều ('talkative').",
    C: "Sai chi tiết cốt truyện: Margarita nói rõ truyện bắt đầu ở Mexico City nhưng diễn ra trên KHẮP THẾ GIỚI ('although it takes place all over the world'), không ở lại một nơi.",
    D: "Sai chi tiết: Nhân vật bị rượt đuổi trên đảo ('on the island being chased') và trốn trên tàu trống ('hiding in that empty train'), không phải cuộc sống bình thường ('ordinary lives')."
  },
  p4_test3_3: {
    B: "Đây là nhận xét ĐÚNG của Margarita ('The book didn't need the love story; it would be fine with just the adventure'), trong khi đề yêu cầu tìm câu SAI (false).",
    C: "Đây là ý ĐÚNG theo bài review của Tamika ('It was written by my favourite author'), không phải câu sai.",
    D: "Đây là ý ĐÚNG của Tamika ('I recommend it!'), trong khi đề hỏi câu SAI."
  },
  p4_test3_4: {
    A: "Chỉ Oliver chê Marco nhạt nhẽo ('he was a bit boring and annoying'), còn Mae vẫn thích đọc các đoạn có Marco và thích lời anh ta nói ('did enjoy reading the parts with him in it').",
    B: "Chỉ có Oliver viết 'The book would be better without Marco', Mae KHÔNG đồng tình với ý này.",
    D: "Chỉ Mae nói chuyện tình cảm khá rắc rối ('pretty complicated'), còn Oliver chỉ thấy nó thiếu hấp dẫn chứ không kêu khó hiểu."
  },
  p4_test3_5: {
    A: "Ngược hoàn toàn với bài đọc: Oliver khẳng định 'I really like love stories' (tôi rất thích truyện tình cảm nói chung, chỉ riêng cuốn này không thú vị thôi).",
    B: "Ngược hoàn toàn: Oliver chê Marco tẻ nhạt, khó chịu và nói Martha quá dễ dãi tha thứ cho Marco ('Martha forgave Marco too easily'), không phải Marco tốt với Martha.",
    C: "Ngược thông tin của Mae: Mae cho rằng nhân vật Marco có chút phi thực tế ('a bit unrealistic'), không hề nói sẽ gặp người như vậy ngoài đời thực."
  },
  p4_test4_1: {
    A: "Chỉ Galina học cả nghệ thuật và giáo dục ('studying both art and education'), Bruno KHÔNG học nghệ thuật ('studying education').",
    B: "Sai thông tin: Galina chỉ chơi guitar trong ban nhạc lúc rảnh rỗi ('when you're not studying'), khóa học của cả hai không phải khóa âm nhạc.",
    D: "Sai thông tin: Bố của Bruno là đầu bếp ('father is a chef'), không phải Bruno hay Galina học khóa nấu ăn."
  },
  p4_test4_2: {
    A: "Chi tiết này ĐÚNG theo bài ('I'm Italian'). Lưu ý đề cương PDF gốc có lỗi ra đề (cả 4 phương án đều khớp bài đọc), nhưng key của trường quy định đáp án C.",
    B: "Chi tiết này ĐÚNG theo bài ('I'm studying both art and education'). Do đề gốc lỗi soạn thảo nên đây là câu nhiễu, đáp án trường chấm là C.",
    D: "Chi tiết này ĐÚNG theo bài ('here in the US... I miss spending time with my family'). Vì đề gốc bị lỗi nên chọn theo key chính thức của trường là C."
  },
  p4_test4_3: {
    A: "Câu này ĐÚNG theo bài ('I live here in São Paulo with my parents and my little sister... look after my little sister a lot'), trong khi câu hỏi tìm thông tin SAI (false).",
    C: "Câu này ĐÚNG theo bài ('my parents work long hours', còn Bruno vừa học vừa đi dạy thêm sau giờ học và cuối tuần), không phải câu sai.",
    D: "Câu này ĐÚNG theo bài ('always interested in learning new ways to do things'), trong khi câu hỏi yêu cầu tìm ý SAI."
  },
  p4_test4_4: {
    A: "Sai đối tượng giảng dạy: Bruno dạy học sinh tiểu học ('primary-school students', 7–10 tuổi) và giúp học sinh trung học cơ sở/phổ thông ('secondary-school students'), KHÔNG dạy người lớn.",
    B: "Sai mục tiêu: Bruno muốn lấy bằng để có thể XIN VIỆC tại một trường tư ('get a job at a private school'), chứ không phải tự mở trường tư ('open a private school').",
    C: "Sai cụ thể hoạt động cuối tuần: Cuối tuần Bruno hỗ trợ bài tập cho học sinh trung học TẠI TRUNG TÂM TRỢ GIÚP BÀI TẬP ('at a homework help centre'), không phải chung chung mọi trẻ nhỏ trong thị trấn; hơn nữa D bám sát từng chữ bài đọc nhất."
  },
  p4_test4_5: {
    A: "Ngược sự thật: Bruno người Brazil và hiện VẪN ĐANG SỐNG ở Brazil ('from São Paulo, in Brazil. I live here in São Paulo'), trong khi Galina là người Ý sống tại Mỹ.",
    C: "Không có cơ sở so sánh: Bài không nói Galina làm việc nhiều hơn Bruno; ngược lại Bruno đi dạy suốt 5 năm và làm thêm buổi tối lẫn cuối tuần.",
    D: "Sai người: Chính Galina chơi ban nhạc và dành thời gian với bạn đại học nhiều hơn, còn Bruno bận đi dạy thêm và trông em gái."
  },
  p4_test5_1: {
    A: "Quá hẹp: Các loại sách (tiểu thuyết, sách du lịch, tiểu sử) chỉ là ví dụ trong đoạn 2–3 để minh họa cho niềm vui đọc sách, không bao quát đoạn 1 và kết luận toàn bài.",
    B: "Quá hẹp/lệch trọng tâm: Bài không bàn về 'các cách đọc sách' mà bàn về NIỀM VUI ('pleasure/delight/enjoyment') mà việc đọc mang lại.",
    C: "Chi tiết phụ: Cụm 'a mental recreation and exercise' chỉ được nhắc lướt ở một câu trong đoạn 2, không phải chủ đề xuyên suốt toàn bài."
  },
  p4_test5_2: {
    A: "Thông tin này ĐÚNG theo đoạn 1 ('The ordinary man may think that subjects like philosophy or science are very difficult'), trong khi câu hỏi tìm câu KHÔNG ĐÚNG (NOT true).",
    B: "Thông tin này ĐÚNG theo đoạn 2 ('The mathematician finds the same pleasure in his mathematics... mental recreation'), không phải câu NOT true.",
    D: "Thông tin này ĐÚNG ngay câu mở đầu ('The more advanced a man is, the greater delight he will find in reading'), không phải câu NOT true."
  },
  p4_test5_3: {
    A: "Sai quy chiếu ngữ pháp: Câu gốc là 'escaping into a new world very much like our world and yet different from it' — đối chiếu trực tiếp giữa 'a new world' với 'our world', nên 'it' không thay cho 'a new life'.",
    C: "Sai nghĩa nếu thay vào: Không thể nói thế giới mới 'rất giống thế giới của chúng ta nhưng khác với một cơ hội (an opportunity)'.",
    D: "Sai nghĩa: 'a thrill of pleasure' nằm ở câu sau ('gives us a thrill of pleasure'), không nằm trong cụm danh từ làm mốc so sánh với 'new world'."
  },
  p4_test5_4: {
    B: "Ngược nghĩa: 'limited' nghĩa là hạn chế, ít ỏi; còn 'immense pleasure' là niềm vui bao la, to lớn ('great pleasure').",
    C: "Sai nghĩa: 'personal' là mang tính cá nhân, không đồng nghĩa với kích cỡ/mức độ to lớn của 'immense'.",
    D: "Sai nghĩa: 'controlled' là bị kiểm soát, không liên quan đến nghĩa 'rất lớn/tuyệt vời' của 'immense'."
  },
  p4_test5_5: {
    A: "Sai bản chất: Bài viết nói sách du lịch, tiểu sử có giá trị thực tế ('they are true') như tiểu thuyết, nhưng chúng KHÔNG PHẢI là tiểu thuyết ('novel-reading' và 'travel books...' là hai nhóm tách biệt).",
    B: "Sai nội dung: Đoạn 2 nói rõ các sách này kể về những nơi ta CHƯA TỪNG THẤY ('places we have not seen'), không phải nơi nổi tiếng.",
    D: "Bẫy đọc lướt chữ 'added value': Bài chỉ nói chúng có một giá trị cộng thêm là tính chân thực ('an added value that they are true'), KHÔNG khẳng định chúng có giá trị cao hơn tiểu thuyết ('more valuable than novels')."
  },
  p4_test6_1: {
    A: "Lệch trọng tâm: Bài văn mô tả CÁC HÀNH VI VÀ PHƯƠNG PHÁP HỌC TẬP của hai nhóm học sinh chứ không chỉ mô tả bản thân học sinh.",
    B: "Thiếu vế thứ hai: Bài dành hẳn đoạn 2 và 3 để phân tích cách học kém hiệu quả của nhóm học sinh yếu ('low academic achievement'), nên chỉ nói riêng 'successful learners' là thiếu nửa bài.",
    C: "Sai đối tượng: Bài viết nói chung về học sinh học tốt và học sinh gặp khó khăn trong học tập ('students', 'children with learning disabilities'), không thu hẹp riêng cho học sinh cấp 3 ('high school students')."
  },
  p4_test6_2: {
    A: "Sai nghĩa từ vựng: 'prior knowledge' là kiến thức nền ĐÃ CÓ TỪ TRƯỚC ('earlier'), không có nghĩa là kiến thức quan trọng ('important').",
    C: "Sai hướng nghĩa: 'prior' chỉ thứ tự thời gian trước đó ('before/earlier'), không phải hướng về phía trước ('forward').",
    D: "Sai nghĩa: 'prior' không mang nghĩa đánh giá chất lượng 'tốt' ('good')."
  },
  p4_test6_3: {
    B: "Không có chi tiết này trong bài: Bài không nói học sinh thụ động học 'chậm chạp' ('slow'), mà nói các em thiếu giám sát việc hiểu bài và thiếu chiến lược sửa lỗi.",
    C: "Ngược hoàn toàn với bài đọc: Đoạn 2 ghi rõ 'low-achieving students often do not monitor their understanding' (KHÔNG tự theo dõi mức độ hiểu bài của mình).",
    D: "Ngược hoàn toàn với bài đọc: Đoạn 2 ghi rõ 'they may not be aware of the purpose of studying' (có thể KHÔNG nhận thức được mục đích học)."
  },
  p4_test6_4: {
    A: "Ngược với nhóm giỏi: Học sinh giỏi dùng kỹ năng một cách có mục đích ('in a flexible yet purposeful manner'), không phải vô định ('aimless').",
    C: "Đây là đặc điểm của nhóm HỌC SINH YẾU ('low-achieving students use a restricted range of study skills'), đề đang hỏi về học sinh giỏi ('successful students').",
    D: "Ngược với bài đọc: Học sinh giỏi áp dụng kỹ năng linh hoạt ('flexible'), không phải cứng nhắc ('inflexible')."
  },
  p4_test6_5: {
    A: "Sai chủ thể hành động: Câu là 'low-achieving students use a restricted range of study skills. They cannot explain why good study strategies are important...' — chủ ngữ có khả năng giải thích/không giải thích được phải là NGƯỜI HỌC ('low-achieving students'), không phải bản thân chiến lược.",
    B: "Sai logic: 'study skills' (kỹ năng học tập) là vật vô tri, không thể tự thực hiện động từ 'explain' (giải thích).",
    D: "Sai danh từ tiền ngữ gần nhất: Câu liền trước đang nói về 'low-achieving students', nên 'They' bắt buộc thay cho nhóm học sinh yếu này, không phải 'good studiers'."
  },
  p4_test7_1: {
    A: "Quá hẹp: Hai loại đá basalt và breccia chỉ được giới thiệu trong nửa đầu đoạn 3, không bao quát đất Mặt Trăng (Moon soil) ở đoạn 2.",
    B: "Quá rộng và chung chung: Bài chỉ nói riêng về các mẫu đá và đất do tàu Apollo 11 mang về từ Mặt Trăng, không tổng kết chung các bài học từ mọi chuyến bay vũ trụ.",
    D: "Sai nội dung: Bài chỉ mô tả thành phần đất đá ('composition') và dấu hiệu nhiệt độ quá khứ của Mặt Trăng, KHÔNG hề đề xuất giả thuyết mới nào về sự hình thành Mặt Trăng ('creation of the Moon')."
  },
  p4_test7_2: {
    A: "Sai quy chiếu: Ở câu trước ('Breccia... was formed during the impact of falling objects...'), chủ ngữ chính đang được định nghĩa là đá 'Breccia', câu sau nói 'It consists of small pieces of rock' (nó cấu tạo từ các mảnh đá nhỏ -> không thể là 'the impact').",
    B: "Sai nghĩa: Không thể nói bề mặt ('the surface') của Mặt Trăng chính là phần 'consists of small pieces of rock compressed together' trong định nghĩa riêng về Breccia.",
    D: "Quá rộng: Đoạn này đang tách riêng hai loại đá Basalt và Breccia; từ 'It' chỉ đại diện cho loại đá vừa được định nghĩa ở câu ngay trước là 'Breccia'."
  },
  p4_test7_3: {
    A: "Sai đối tượng và kích thước: Dung nham núi lửa nguội cứng ('volcanic lava') là ĐÁ BASALT ở đoạn 3, còn đất Mặt Trăng (Moon soil) gồm mảnh nhỏ li ti ('small bits'), không phải tảng lớn ('large chunks').",
    B: "Sai vị trí: Dòng khí ('streams of gases') là gió Mặt Trời mang hydro/heli vào một số TẢNG ĐÁ (đoạn 3), không phải thành phần chính tạo nên đất Mặt Trăng ở đoạn 2.",
    D: "Sai chi tiết: Hydro và heli được tìm thấy trong một số loại đá ('found in some of the rocks'), không phải câu trả lời trực tiếp cho thành phần đất Mặt Trăng ('contains small bits of rock and glass')."
  },
  p4_test7_4: {
    A: "Sai nghĩa: 'vaporized' là làm bay hơi/bốc hơi, không đồng nghĩa với 'emitted' (phóng ra/phát ra từ Mặt Trời).",
    C: "Sai nghĩa: 'separated' là tách rời ra, không diễn tả hành động Mặt Trời phóng/phát các luồng khí ra ngoài ('sent out').",
    D: "Dễ nhầm vì giống giới từ 'out': 'set off' nghĩa là khởi hành hoặc kích nổ, KHÔNG đồng nghĩa với 'emit' (phát/tỏa ra) như 'sent out'."
  },
  p4_test7_5: {
    A: "Đất ('Moon soil') CÓ được mang về ('The Moon soil that came back on Apollo 11'), câu hỏi hỏi thứ KHÔNG được mang về (NOT brought back).",
    B: "Đá breccia CÓ được phi hành gia thu thập mang về ('astronauts gathered two basic types of rocks... Basalt and breccia').",
    D: "Đá basalt CÓ được mang về cùng với breccia, không phải đáp án của câu hỏi phủ định NOT."
  },
  p4_test8_1: {
    A: "Quá lệch nội dung: Bài chỉ xoay quanh tiểu sử và phong cách sáng tác của một mình nữ thi sĩ Marianne Moore, không tổng quan về nhiều nhà tiểu luận/nhà thơ thập niên 1920.",
    B: "Quá hẹp: Việc dùng dấu ngoặc kép trích dẫn chỉ chiếm nửa sau đoạn 1, không bao phủ toàn bộ cuộc đời bà ở đoạn 2 và giải thưởng ở đoạn 3.",
    D: "Quá hẹp: Phong trào Imagist chỉ được nhắc trong đúng một câu đoạn 3 về tập thơ đầu tay năm 1921, không phải nội dung chính của cả bài."
  },
  p4_test8_2: {
    A: "Chủ đề 'artists' (nghệ sĩ) CÓ được liệt kê trong bài ('Her subjects were varied: animals, laborers, artists, and the craft of poetry'), đề hỏi ngoại trừ (EXCEPT).",
    B: "Chủ đề 'workers' đồng nghĩa với 'laborers' (người lao động) CÓ xuất hiện trong danh sách chủ đề thơ của bà.",
    C: "Chủ đề 'animals' (động vật) CÓ được nhắc rất rõ ('animals' ở đoạn 1 và 'fascinated by animals' ở đoạn 2)."
  },
  p4_test8_3: {
    A: "Sai khoảng thời gian: Bà chỉ từng dạy học ở trường tại Carlisle, Pennsylvania sau khi tốt nghiệp năm 1909, không sống phần lớn cuộc đời ở đó.",
    B: "Sai giai đoạn: Kirkwood, Missouri là nơi bà lớn lên thời thơ ấu ('grew up in Kirkwood'), câu hỏi hỏi nơi sống phần lớn cuộc đời trưởng thành ('most of her adult life').",
    C: "Không có trong bài: Thành phố Los Angeles hoàn toàn không được nhắc đến trong bài đọc."
  },
  p4_test8_4: {
    A: "Ngược logic câu cuối: Bà nói không viết thơ để kiếm tiền ('did not write poetry for money or fame'), sau đó mới nói kiếm sống ('To earn a living') cần thiết nhưng có thể làm theo cách bình thường ('it can be done in routine ways').",
    C: "Không khớp tiền ngữ: Cụm 'becoming famous' không xuất hiện ở vế trước của câu chứa chữ 'it'.",
    D: "Sai quy chiếu: Cụm 'attracting readers' không phải chủ ngữ của câu 'To earn a living is needful, but it can be done in routine ways'."
  },
  p4_test8_5: {
    A: "Dễ nhầm mặt chữ: 'succeeding' trong cụm 'succeeding generations' mang nghĩa 'kế tiếp / thế hệ mai sau' (future), khác với 'successful' (thành công).",
    C: "Sai nghĩa: 'accomplishing' nghĩa là hoàn thành, đạt được; không mang nghĩa thời gian nối tiếp nhau ('future').",
    D: "Ngược nghĩa hoàn toàn: 'previous' là các thế hệ TRƯỚC ĐÓ (quá khứ), trái ngược với 'succeeding' (tiếp sau, tương lai)."
  },
  p4_test9_1: {
    A: "Không có trong bài: Không hề nói Benjamin từ lâu vẫn ước làm việc với động vật; thực tế anh đang sống ở Pháp cùng vợ con trước khi nhận thư của chị gái.",
    C: "Bịa chi tiết: Mẹ anh ở một mình trong ngôi nhà lớn tại London và bán nhà lấy tiền, bà không phải nhân viên trông thú ('zoo keeper').",
    D: "Chưa nêu mục đích mua sở thú: Đây chỉ là hoàn cảnh của bố mẹ anh, còn lý do thực sự anh muốn mua sở thú là 'so that they could all live together and take care of each other' (gắn kết gia đình trong lúc khó khăn)."
  },
  p4_test9_2: {
    A: "Ngược nghĩa: 'Enjoyable' là thú vị/vui vẻ; ngay câu sau cho biết vợ ông đang bệnh nặng và không muốn thay đổi cuộc sống, nên 'anxious' là lo lắng ('worried').",
    B: "Bẫy từ xuất hiện ở đoạn dưới: 'Patient' (kiên nhẫn) là tính cách của Benjamin ở đoạn 4, còn vợ ông đang bất an, lo lắng.",
    D: "Bẫy từ xuất hiện ngay câu trước: 'Generous' (hào phóng) dùng để miêu tả người mẹ đồng ý bán nhà mua sở thú, không phải nghĩa của 'anxious'."
  },
  p4_test9_3: {
    A: "Không khớp động từ 'did it': Người ta nói 'did it' (làm được điều đó = thực hiện thành công việc mua sở thú), không thể chỉ ghép với danh từ đứng riêng 'The zoo'.",
    C: "Sai thời điểm và nghĩa: Thảm họa con báo đốm xổng chuồng ('a disaster') xảy ra BỐN NGÀY SAU KHI chuyển đến, không phải việc họ nỗ lực 1 năm để làm ('did it').",
    D: "Sai ngữ pháp/logic: 'in October 2006, they did it' — '2006' là thời gian diễn ra hành động chứ không phải bản thân hành động được hoàn thành."
  },
  p4_test9_4: {
    A: "Không được nêu trực tiếp là nguyên nhân giúp sở thú từ bộ phim: Đoạn cuối chỉ nói rõ số tiền kiếm được từ phim giúp trả hóa đơn và giữ sở thú mở cửa.",
    B: "Sai trình tự: Benjamin viết sách năm 2008 RỒI nhà sản xuất Hollywood mới đọc truyện để làm phim năm 2012, không phải bộ phim giúp ông viết sách.",
    C: "Sai chủ thể giúp tài chính: Nhà sản xuất Hollywood làm bộ phim dựa trên cuốn sách, còn chính TIỀN bản thân Benjamin kiếm được từ phim ('the money Benjamin earned from it') mới giúp ông trang trải chi phí sở thú."
  },
  p4_test9_5: {
    B: "Không phải tên tác phẩm thực tế gắn với câu chuyện trong bài: Cuốn sách và bộ phim nổi tiếng kể về gia đình ông mang đúng tên 'We Bought a Zoo'.",
    C: "Quá gượng ép và thiếu tự nhiên, không bao quát câu chuyện mua và vận hành sở thú như tiêu đề chuẩn 'We bought a zoo'.",
    D: "Dễ nhầm với 'We bought a zoo': Bài báo kể toàn bộ hành trình trước, trong và sau khi mua sở thú (mở cửa, viết sách, làm phim), hơn nữa tên chuẩn trong đề và sách là 'We bought a zoo'."
  },
  p4_test10_1: {
    A: "Ngược hoàn toàn với bài đọc: Ngày nay các ông bố muốn gần gũi con cái hơn ('want to be closer to their children'), không phải xa cách hơn ('more distant').",
    C: "Không đề cập trong bài: Bài không so sánh độ tuổi làm cha ngày nay trẻ hơn hay già hơn trước kia.",
    D: "Bẫy đọc lướt chữ 'far happier': Bài viết nói 'far happier to try and be good parents' (rất vui lòng/sẵn sàng cố gắng làm người cha tốt), từ đó dẫn tới hành động chơi và nấu ăn cùng con — tức là xắn tay trực tiếp chăm con ('more hands-on'), chứ không phải kết luận chung chung họ vui vẻ hơn."
  },
  p4_test10_2: {
    A: "Không phải từ khóa trọng tâm câu đoạn 3: Đoạn 3 nhấn mạnh cụ thể rằng 'Getting involved early is essential for men to do the many tasks of fatherhood in a good way'.",
    C: "Sai chi tiết: Việc nghiên cứu ('research') là do tác giả thực hiện, không phải lời khuyên dành cho các ông bố muốn nuôi con tốt.",
    D: "Sai cả ngữ pháp lẫn ý: Sau giới từ 'is' cần danh động từ (V-ing) chứ không phải 'Do', hơn nữa bài nói tham gia SỚM ('Getting involved early') mới là chìa khóa để làm tốt các nhiệm vụ làm cha."
  },
  p4_test10_3: {
    A: "Ngược hoàn toàn: Người cha quan tâm gần gũi mới giúp con học tốt hơn và ít gặp rắc rối hơn, không phải giữ khoảng cách ('Being distant').",
    B: "Bịa chi tiết: Bài chỉ nói khi bố quan tâm ('takes an interest in them') thì kết quả học tập của con tự tốt hơn, không hề nói bố ép buộc/đòi hỏi điểm cao ('demanding').",
    D: "Sai ngữ pháp (thiếu V-ing sau 'by') và sai vai trò: Chính sự quan tâm trò chuyện giúp trẻ ít gặp rắc rối hơn ('they are less likely to have problems'), câu D viết 'Help the children...' không khớp cấu trúc sau 'by'."
  },
  p4_test10_4: {
    B: "Sai logic: Trẻ sơ sinh ('Young babies') không thể được miêu tả là 'lúng túng không biết phải làm gì và cần bạn bè, gia đình giúp đỡ'.",
    C: "Ngược vai trò ngữ pháp: Câu viết 'They are not always sure what to do and need more help from friends and family' — 'They' là người CẦN được giúp, nên không thể là 'friends and family'.",
    D: "Sai nghĩa: 'Many tasks' là danh từ chỉ công việc, không thể làm chủ ngữ cần bạn bè giúp đỡ."
  },
  p4_test10_5: {
    A: "Quá hẹp: Vai trò người cha trong quá khứ chỉ được nhắc gọn ở đoạn 1 để làm nền so sánh với sự thay đổi ngày nay ở 4 đoạn còn lại.",
    B: "Chưa đủ ý toàn bài: Bài không chỉ trả lời 'tại sao' mà mô tả toàn diện sự thay đổi từ truyền thống sang hiện đại, khó khăn với trẻ sơ sinh và lợi ích với cả bố lẫn con.",
    C: "Ngược hoàn toàn thông điệp bài viết: Bài khẳng định lợi ích đến từ việc người cha GẦN GŨI và quan tâm con ('want to be closer'), không phải xa cách con ('being distant')."
  },

  // ==================== PART 5 (100 câu - 300 đáp án nhiễu) ====================
  p5_test1_1: {
    A: "Sai phát âm mạo từ: Số '11' đọc là /ɪˈlev.ən/ bắt đầu bằng NGUYÊN ÂM /ɪ/, nên phải dùng 'an', không dùng 'a'.",
    C: "Sai ngữ pháp xác định: Câu giới thiệu lần đầu 'Daniel Johnson là một họa sĩ 11 tuổi' (danh từ đếm được số ít chưa xác định), không dùng 'the'.",
    D: "Sai ngữ pháp danh từ đếm được: Trước cụm danh từ đếm được số ít '11-year-old artist' bắt buộc phải có mạo từ, không thể bỏ trống."
  },
  p5_test1_2: {
    A: "Thiếu giới từ nơi chốn: Sau chỗ trống có đủ chủ-vị-tân ngữ 'the young artist has lived all his life' (live in Scotland). Dùng 'which' phải có 'in which', đứng một mình bị thiếu trạng ngữ nơi chốn.",
    C: "Không dùng sau dấu phẩy: Đây là mệnh đề quan hệ không xác định (sau dấu phẩy ','), tuyệt đối không dùng 'that' và 'that' cũng không thay cho trạng từ nơi chốn 'where'.",
    D: "Sai nghĩa đối tượng: 'to whom' dùng thay cho NGƯỜI ('who/whom'), không dùng để thay thế cho địa danh 'Scotland'."
  },
  p5_test1_3: {
    A: "Sai thì: Vế trước dùng Hiện tại hoàn thành ('has been an artist'), vế sau là mốc quá khứ ('he first started') nên phải dùng 'since' (kể từ khi), không dùng 'when'.",
    B: "Sai từ loại: 'during' là giới từ chỉ đi với CỤM DANH TỪ (vd: during the holiday), không đứng trước cả một mệnh đề có chủ-vị 'he first started...'.",
    D: "Sai thì và nghĩa: 'while' nghĩa là 'trong khi' thường đi với thì tiếp diễn diễn tả hai hành động song song, không kết hợp với Hiện tại hoàn thành 'has been... since started'."
  },
  p5_test1_4: {
    B: "Sai giới từ trong cụm cố định: Cụm chuẩn luôn là 'at the age of...' (ở độ tuổi...), không dùng 'in the age of' trong nghĩa nói tuổi một người.",
    C: "Sai giới từ: Không có cấu trúc 'to the age of 5' khi diễn tả mốc tuổi bắt đầu vẽ tranh.",
    D: "Sai giới từ: Không dùng 'of the age of 5' sau mệnh đề 'started painting...'."
  },
  p5_test1_5: {
    A: "Sai từ loại: 'speciality' là DANH TỪ (đặc sản/chuyên môn), trong khi sau đại từ bất định 'something' bắt buộc phải dùng TÍNH TỪ ('something special').",
    C: "Sai từ loại: 'specialize' là ĐỘNG TỪ (chuyên về), không thể đứng sau 'something' để bổ nghĩa cho nó.",
    D: "Sai từ loại: 'specially' là TRẠNG TỪ, còn đại từ bất định 'something' cần TÍNH TỪ đứng ngay sau."
  },
  p5_test1_6: {
    A: "Sai nghĩa: 'aim' (mục tiêu) không ghép hợp nghĩa với 'got a lot of ... from the media' (nhận nhiều sự chú ý từ truyền thông).",
    B: "Sai nghĩa: 'purpose' (mục đích) không dùng trong ngữ cảnh cậu bé họa sĩ được báo chí truyền thông săn đón chú ý.",
    D: "Sai ngữ cảnh: Đoạn văn đang kể cậu bé học nhanh và nổi tiếng ('learned fast'), không phải nhận nhiều 'thử thách' ('challenge') từ báo chí."
  },
  p5_test1_7: {
    A: "Sai từ loại trong cụm cố định: Sau giới từ 'on' của cụm 'go on sale' cần DANH TỪ 'sale', còn 'sell' là động từ.",
    B: "Sai thì/từ loại: 'bought' là quá khứ phân từ của động từ mua, không đi thành cụm 'go on bought'.",
    D: "Ngược nghĩa/sai cụm: 'purchase' là sự mua vào, hơn nữa thành ngữ bày bán hàng hóa luôn cố định là 'go on sale'."
  },
  p5_test1_8: {
    B: "Sai kết hợp từ: Người ta chỉ nói 'lots of' chứ không nói 'very large lots of', và 'money' là danh từ không đếm được hợp với cụm chuẩn 'large amounts of money'.",
    C: "Sai kết hợp từ: Không dùng tính từ 'very large' đứng trước 'plenty of money'.",
    D: "Sai ngữ pháp: Không nói 'very large much of money'."
  },
  p5_test1_9: {
    A: "Sai kết hợp từ: 'assert' (khẳng định) không tạo thành cụm cố định 'make sure' (đảm bảo chắc chắn).",
    B: "Sai kết hợp từ: 'claim sure' không tồn tại trong tiếng Anh; đi với 'sure that...' để mang nghĩa bảo đảm phải là 'make sure'.",
    D: "Sai nghĩa cấu trúc: 'need to be sure that...' là BẢN THÂN họ tự chắc chắn/yên tâm về điều gì, còn ở đây bố mẹ cần HÀNH ĐỘNG ĐẢM BẢO cho con có tuổi thơ bình thường ('make sure that he has...')."
  },
  p5_test1_10: {
    B: "Sai nghĩa và từ loại: Sau mạo từ 'a' và tính từ 'normal' cần một DANH TỪ ('childhood' - tuổi thơ), còn 'childish' là tính từ mang nghĩa tiêu cực (trẻ con, ấu trĩ).",
    C: "Sai từ loại: 'childlike' là tính từ (ngây thơ như trẻ con), chỗ trống đang thiếu DANH TỪ làm tân ngữ của 'has'.",
    D: "Sai số và nghĩa: Trước có mạo từ số ít 'a', nên không thể dùng danh từ số nhiều 'children' (những đứa trẻ), mà phải là 'a normal childhood' (một tuổi thơ bình thường)."
  },
  p5_test2_1: {
    B: "Sai giới từ chỉ năm: 'on' chỉ dùng với ngày cụ thể hoặc ngày-tháng (vd: on May 5th), còn chỉ năm đứng riêng ('1964') bắt buộc dùng 'in'.",
    C: "Sai nghĩa: 'was born since 1964' (được sinh ra từ năm 1964 đến nay) sai ngữ pháp và vô lý với hành động sinh ra tại một năm.",
    D: "Sai giới từ: 'at' dùng với giờ giấc hoặc điểm nhỏ, không dùng trước số năm ('1964')."
  },
  p5_test2_2: {
    A: "Sai nghĩa tự nhiên: 'existed in a one-bedroom apartment' (tồn tại trong căn hộ) không tự nhiên bằng 'lived in...' (sinh sống trong một căn hộ).",
    B: "Sai nghĩa khi có giới từ 'in': Nếu muốn nói 'có một căn hộ' thì dùng 'had a one-bedroom apartment' chứ không có giới từ 'in' phía sau.",
    D: "Quá hẹp nghĩa: Cả gia đình sinh sống ổn định tại căn hộ ở Chicago ('lived in'), không chỉ đơn thuần nói hành động 'ngủ' ('slept')."
  },
  p5_test2_3: {
    A: "Ngược logic: Gia đình hạnh phúc nhưng trước kia thường không có nhiều tiền ('didn't use to have a lot of money'), không thể nói 'họ không muốn có tiền' ('didn't wanted to' lại còn sai ngữ pháp vì sau didn't động từ phải nguyên mẫu!).",
    B: "Sai ngữ pháp sau 'didn't': 'managed' có đuôi '-ed' không thể đi sau trợ động từ 'didn't', hơn nữa nghĩa 'xoay xở để có' không hợp mạch 'tuy không giàu nhưng học được điều hay'.",
    C: "Sai trọng tâm ý quen thuộc quá khứ: Cả bài lặp đi lặp lại cấu trúc thói quen quá khứ 'used to' (used to work, used to meet, used to be), nên chỗ phủ định 'didn't ____ have' chuẩn nhất là 'use to'."
  },
  p5_test2_4: {
    B: "Ngược quan hệ logic: 'Moreover' mang nghĩa bổ sung (Hơn nữa), trong khi hai câu mang nghĩa TƯƠNG PHẢN (không có nhiều tiền NHƯNG học được bài học quý từ cha mẹ) nên phải dùng 'However'.",
    C: "Ngược quan hệ logic: 'Furthermore' (Hơn nữa/Ngoài ra) dùng để thêm ý đồng chiều, không thể nối ý đối lập nghèo tiền vs. giàu bài học.",
    D: "Sai cấu trúc: 'So that' (để mà) là liên từ nối mục đích đứng giữa hai vế, không đứng đầu câu trước dấu phẩy."
  },
  p5_test2_5: {
    A: "Sai từ loại và cấu trúc đối ứng: Vế trước là 'the first was...' (điều thứ nhất là...), sau 'the' bắt buộc là 'second' (điều thứ hai là...), không dùng giới từ/trạng từ 'besides'.",
    C: "Sai ngữ pháp: 'next to' là giới từ chỉ vị trí (bên cạnh), không đứng sau 'the' để đối xứng với 'the first'.",
    D: "Sai từ loại: 'then' là trạng từ chỉ thời gian (sau đó), không đứng sau 'the' ('and the then was' sai ngữ pháp)."
  },
  p5_test2_6: {
    A: "Sai cụm từ: Không nói 'keep a lot of money' để đối lập với việc chăm chỉ làm việc; cụm chuẩn nói về thu nhập lao động là 'earn a lot of money' (kiếm được nhiều tiền).",
    B: "Sai cấu trúc: Động từ 'try' (cố gắng) không đi trực tiếp với tân ngữ 'a lot of money' trong nghĩa kiếm tiền.",
    C: "Sai nghĩa: 'afford a lot of money' (đủ tiền chi trả cho rất nhiều tiền) là sai nghĩa; chỉ dùng afford cho món đồ/dịch vụ."
  },
  p5_test2_7: {
    A: "Sai cụm cố định: 'placement' là sự bố trí thực tập/công việc, còn trúng tuyển một suất học đại học dùng cụm chuẩn 'get a place at university'.",
    B: "Sai từ loại/cụm: 'placing' không đi với 'got a ... at Princeton University'.",
    D: "Sai nghĩa ngữ cảnh: 'position' dùng cho chức vụ công việc, còn Michelle vừa vào học đại học nên phải là 'got a place at Princeton University'."
  },
  p5_test2_8: {
    A: "Thiếu giới từ nơi chốn: Sau chỗ trống có đủ câu 'she met her future husband', thiếu 'in' nếu dùng 'which' ('in which' mới bằng 'where').",
    C: "Sai quy tắc dấu phẩy: Mệnh đề quan hệ sau dấu phẩy (',') KHÔNG được dùng 'that', và 'that' cũng không thay được cho cụm trạng ngữ nơi chốn 'at the company'.",
    D: "Sai nghĩa tiền ngữ: 'a Chicago company' là ĐỊA ĐIỂM (công ty), không phải thời gian nên không thể thay bằng 'when'."
  },
  p5_test2_9: {
    B: "Sai cụm giới từ đi kèm: 'engaged' đi với 'to' (engaged to someone), còn đứng trước tính từ 'married' bắt buộc phải là 'got married' (kết hôn).",
    C: "Sai thì và ngữ nghĩa: Năm 1992 là quá khứ, 'is' ở hiện tại là sai thì; hơn nữa 'is married' chỉ trạng thái chứ không diễn tả sự kiện cưới năm 1992.",
    D: "Sai cấu trúc: 'decided' phải có 'to' ('decided to get married'), không thể đứng trực tiếp trước 'married'."
  },
  p5_test2_10: {
    A: "Sai từ loại: 'fame' là DANH TỪ (danh tiếng), trong khi cấu trúc 'one of the most + TÍNH TỪ + danh từ' đòi hỏi tính từ 'famous'.",
    C: "Sai sắc thái nghĩa: 'infamous' nghĩa tiêu cực là KHÉT TIẾNG (nổi tiếng vì chuyện xấu), hoàn toàn sai khi nói về bà Michelle Obama.",
    D: "Sai từ loại: 'famously' là TRẠNG TỪ, không thể bổ nghĩa trực tiếp đứng trước danh từ 'women'."
  },
  p5_test3_1: {
    A: "Ngược ý hoàn toàn: Người viết đang xin lỗi bạn vì đã mấy tuần không viết thư ('haven't written for a few weeks'), không ai nói 'tôi rất mừng vì đã không viết cho bạn'.",
    B: "Ngược ý hoàn toàn: Không hợp lý khi viết 'I'm happy I haven't written' (tôi vui vì lâu không viết thư).",
    D: "Sai ngữ cảnh giao tiếp: Dù 'sad' có nghĩa buồn, trong mẫu mở đầu thư xin lỗi người Anh luôn dùng cố định 'I'm sorry I haven't written...'."
  },
  p5_test3_2: {
    A: "Sai nghĩa: 'repairing' là sửa chữa đồ vật hỏng, không dùng với 'for my exams' (ôn tập cho kỳ thi).",
    B: "Sai nghĩa và cấu trúc: 'remembering' (nhớ lại) không đi với giới từ 'for' để mang nghĩa ôn thi như 'revising for my exams'.",
    D: "Từ sai chính tả không tồn tại: Trong tiếng Anh không có từ 'memorying'."
  },
  p5_test3_3: {
    A: "Sai cụm từ: Không có cụm 'put a place at university'.",
    C: "Chưa sát ngữ cảnh động từ nhận được sau khi đỗ thi: Câu có điều kiện 'If I pass them all, I'll ... a place at university' -> diễn tả việc GIÀNH/ĐẠT ĐƯỢC suất vào đại học thì dùng cụm chuẩn 'get a place at university'.",
    D: "Sai cấu trúc: Dùng 'enter university' trực tiếp chứ không nói 'enter a place at university'."
  },
  p5_test3_4: {
    B: "Ngược ý hoàn toàn: Câu sau tác giả nói không tưởng tượng nổi mình làm việc khác ngoài vẽ vời ('can't imagine doing anything else'), nên không thể nói 'dislike' (ghét).",
    C: "Sai dạng bị động và thiếu giới từ: Phải dùng tính từ chủ động/bị động đúng cấu trúc 'am fascinated by...', không thể đặt mỗi 'fascinated' sau chủ ngữ 'I'.",
    D: "Thiếu 'am' và 'in': Phải viết là 'I am interested in painting', không thể viết 'I interested painting'."
  },
  p5_test3_5: {
    A: "Sai từ loại: 'imagination' là DANH TỪ, sau động từ khuyết thiếu 'can't' bắt buộc dùng ĐỘNG TỪ nguyên mẫu ('imagine').",
    C: "Sai từ loại: 'imaginative' là TÍNH TỪ, không thể đứng ngay sau 'can't'.",
    D: "Sai từ loại: 'imaginatively' là TRẠNG TỪ, sai vị trí sau động từ khuyết thiếu 'can't'."
  },
  p5_test3_6: {
    B: "Ngược nghĩa hoàn toàn: Mẹ lo con học mỹ thuật khó kiếm việc nên khuyên con học ngành gì đó HỮU ÍCH hơn ('something more useful'), không phải vô dụng ('useless').",
    C: "Sai từ loại: 'usefully' là TRẠNG TỪ, sau đại từ bất định 'something' bắt buộc phải dùng TÍNH TỪ ('useful').",
    D: "Sai nghĩa: 'disused' nghĩa là bỏ hoang, không còn được dùng nữa (như nhà ga bỏ hoang), không hợp ngữ cảnh chọn ngành học."
  },
  p5_test3_7: {
    B: "Sai cả mạo từ lẫn dạng tính từ: Dùng 'an excited' sai ngữ nghĩa vì tính từ đuôi '-ed' mô tả cảm xúc CON NGƯỜI, còn vật/công việc ('job') phải dùng tính từ đuôi '-ing' ('an exciting job').",
    C: "Sai mạo từ: Trước chỗ trống là 'an' nên tính từ đứng sau phải bắt đầu bằng NGUYÊN ÂM, còn 'wonderful' bắt đầu bằng phụ âm /w/ (phải đi với 'a').",
    D: "Sai ngữ nghĩa tính từ '-ed': 'interested' dùng cho cảm xúc người chứ không miêu tả tính chất công việc ('job'), và 'an interested job' là vô nghĩa."
  },
  p5_test3_8: {
    A: "Sai từ loại: 'pleasure' là DANH TỪ (niềm vui), còn sau động từ to-be 'I'll be' chỉ cảm xúc con người cần TÍNH TỪ ('pleased').",
    C: "Sai dạng tính từ: 'pleasing' (gây hài lòng) dùng miêu tả vật/sự việc, còn để nói TÔI mừng/vui cho anh ấy ('I'll be ... for him') phải dùng tính từ đuôi '-ed' ('pleased').",
    D: "Từ không tồn tại / sai từ loại: Trong tiếng Anh không dùng tính từ 'unpleasure', hơn nữa ý văn là rất vui mừng cho anh trai."
  },
  p5_test3_9: {
    A: "Sai cụm từ: Không nói 'even when you can't come... you'll be able to visit one day' theo nghĩa giả định nhượng bộ; cụm cố định trong đề là 'even if' (ngay cả nếu).",
    B: "Sai cụm từ thường gặp: Nếu muốn dùng though thì viết 'even though' cho sự thật hiển nhiên đã xảy ra, còn ở đây đang nói khả năng tương lai ('can't come this year') nên key chuẩn chọn 'even if'.",
    D: "Sai nghĩa: Không tồn tại liên từ nhượng bộ 'even that'."
  },
  p5_test3_10: {
    A: "Sai ngữ pháp: Động từ khuyết thiếu 'could' KHÔNG BAO GIỜ đứng sau 'will be' ('you'll be could to' hoàn toàn sai).",
    B: "Sai từ loại: 'ability' là DANH TỪ (khả năng), còn cấu trúc diễn tả khả năng ở thì tương lai là 'will be able to + V'.",
    C: "Ngược hoàn toàn ý câu: Câu sau nói 'That'll be so great!' (Điều đó sẽ rất tuyệt), nên phải là CÓ THỂ đến thăm ('able'), không phải bất khả thi ('impossible')."
  },
  p5_test4_1: {
    A: "Sai nghĩa: 'hit' (đâm/đánh vào cái gì) cần có tân ngữ hoặc ngữ cảnh va chạm, không diễn tả việc 'trượt chân rồi ngã xuống sông' tự nhiên như 'slipped and fell in'.",
    C: "Sai từ loại: 'slippery' là TÍNH TỪ (trơn trượt), trong khi sau 'and I' đang cần ĐỘNG TỪ quá khứ đơn song hành với 'fell in' ('slipped').",
    D: "Sai nghĩa: 'broke and fell in' (bị gãy/vỡ và ngã xuống) vô nghĩa với chủ ngữ người đi bộ cạnh bờ sông."
  },
  p5_test4_2: {
    A: "Sai kết hợp từ: 'lucky' là TÍNH TỪ, không đi sau 'had' (nếu dùng had phải là danh từ 'had luck'). Động từ nối với tính từ ở đây là 'felt lucky' (cảm thấy may mắn).",
    B: "Sai ngữ pháp: 'met lucky' sai ngữ pháp vì 'meet' là ngoại động từ cần danh từ tân ngữ theo sau, không đi với tính từ.",
    D: "Sai nghĩa: Thực tế có bạn ở đó cứu thật ('because a friend was there and she helped me'), nên tác giả CẢM THẤY may mắn ('felt lucky') chứ không phải 'tưởng tượng ra' ('imagined')."
  },
  p5_test4_3: {
    A: "Sai cụm cố định: Người ta dùng 'To start with' chứ ít dùng biến thể ghép lẻ trong câu này? Chú ý cả 'start' và 'begin' đều có cụm 'To start with / To begin with', nhưng theo key chính thức của đề cương EPU trang 100 thì chọn C. begin ('To begin with').",
    B: "Sai nghĩa và cụm: Không tồn tại cụm mở đoạn 'To let with'.",
    D: "Ngược vị trí hoàn toàn: Đây là đoạn MỞ ĐẦU quá trình học bơi (chưa kể còn câu cuối bài mới viết 'In the end'), nên không thể dùng 'To end with' ở đây."
  },
  p5_test4_4: {
    A: "Sai giới từ chỉ chuyển động: Động từ 'getting' đi với 'the water' mang nghĩa BƯỚC VÀO trong nước/hồ bơi dùng giới từ 'into' ('get into the water', ngay câu sau trong bài cũng lặp lại đúng chữ 'get into the water').",
    B: "Sai sắc thái chuyển động: Mặc dù đôi lúc nghe nói 'get in', ngay câu bên dưới trong cùng đoạn văn đã ghi nguyên mẫu 'get into the water' và 'getting in' (nếu có 'the water' theo sau luôn dùng 'into').",
    C: "Sai nghĩa: 'getting under the water' là chui hẳn xuống dưới đáy nước, trong khi tác giả mới tập bước xuống hồ bơi ('getting into the water')."
  },
  p5_test4_5: {
    A: "Ngược nghĩa với câu trước: Nhờ tắm ướt trước nên việc xuống nước trở nên DỄ HƠN ('easier'), không phải khó hơn ('difficult').",
    B: "Sai từ loại: Cấu trúc 'find it + TÍNH TỪ' (cảm thấy việc đó như thế nào), còn 'difficulty' là DANH TỪ.",
    C: "Sai từ loại: Sau 'found it' (cảm thấy điều đó ra sao) bắt buộc dùng TÍNH TỪ ('easier'), không dùng trạng từ 'easily'."
  },
  p5_test4_6: {
    A: "Chưa chính xác bằng 'exercises': 'putting my head underwater' (hụp đầu xuống nước) là một ĐỘNG TÁC BÀI TẬP đơn giản ('very easy exercises'), không phải cả một buổi học ('lessons').",
    C: "Sai nghĩa: 'timetables' nghĩa là thời khóa biểu, lịch học.",
    D: "Sai nghĩa: 'schedules' nghĩa là lịch trình, không khớp hành động thực hành động tác dưới nước."
  },
  p5_test4_7: {
    A: "Sai mạo từ cụm cố định: Để giảm nhẹ mức độ tính từ ('hơi ngốc') trong tiếng Anh dùng 'a little' hoặc 'a bit', nhưng trong bài/key trường EPU trang 100 quy định cụm chuẩn là 'a bit stupid' (D. bit).",
    B: "Sai cụm từ: Không nói 'a small stupid' để chỉ mức độ 'hơi hơi'.",
    C: "Sai cụm từ: 'tiny' nghĩa là bé xíu về kích thước, không dùng để bổ nghĩa trước tính từ 'stupid'."
  },
  p5_test4_8: {
    A: "Sai nghĩa: Câu đang nói việc học CÁCH THỞ ra dưới nước rất khó ('Learning how to breathe out'), không phải hỏi lý do tại sao thở ('why').",
    C: "Sai nghĩa: 'when to breathe out' là lúc nào thở ra, còn ở đây người mới học bơi chưa biết kỹ thuật/cách thức làm thế nào ('how to').",
    D: "Sai cấu trúc: 'breathe out' là nội động từ, không nói 'what to breathe out'."
  },
  p5_test4_9: {
    A: "Sai từ loại: Sau tính từ 'good' trong cụm 'made good ____' bắt buộc cần một DANH TỪ ('progress'), còn 'advanced' là tính từ.",
    B: "Sai từ loại: 'simple' là tính từ, không thể đứng sau tính từ 'good' khi thiếu danh từ.",
    C: "Sai từ loại: 'basic' là tính từ, còn cấu trúc cố định 'đạt được tiến bộ tốt' là 'make good progress'."
  },
  p5_test4_10: {
    A: "Ngược ý hoàn toàn: Sau trải nghiệm suýt đuối nước và học bơi, giờ tác giả CẨN THẬN HƠN nhiều khi ở gần sông ('more careful'), không phải bất cẩn hơn ('careless').",
    C: "Sai từ loại: Sau trạng từ chỉ mức độ 'a lot more' + to-be 'I'm' cần TÍNH TỪ ('careful'), còn 'pay attention' là cụm động từ.",
    D: "Sai sắc thái nghĩa: 'thoughtful' nghĩa là chu đáo, hay suy tư sâu sắc, không dùng để chỉ sự thận trọng tránh tai nạn sông nước như 'careful'."
  },
  p5_test5_1: {
    B: "Sai ngữ cảnh miêu tả xưởng phim: Không miêu tả một hãng phim hoạt hình là 'thông minh nhất' ('most intelligent').",
    C: "Sai ngữ cảnh: 'cẩn thận nhất thế giới' ('most careful') không khớp mạch giới thiệu danh tiếng toàn cầu của Studio Ghibli.",
    D: "Không hợp bằng 'well-known': Studio Ghibli nổi tiếng nhất thế giới ('one of the most well-known animation studios'), ý cả đoạn nhấn mạnh danh tiếng của hãng."
  },
  p5_test5_2: {
    A: "Sai từ loại: Sau chủ ngữ 'it' đang cần ĐỘNG TỪ chia thì (chú ý đề gốc dùng 'produce', là động từ duy nhất trong 4 phương án), còn 'production' là DANH TỪ.",
    C: "Sai từ loại: 'productivity' là DANH TỪ (năng suất), không thể làm vị ngữ cho câu.",
    D: "Sai từ loại: 'productive' là TÍNH TỪ (có năng suất), câu thiếu ĐỘNG TỪ chính."
  },
  p5_test5_3: {
    A: "Chưa sát vai trò của Hayao Miyazaki và Isao Takahata: Hai ông là ĐẠO DIỄN nổi tiếng trực tiếp đạo diễn phim ('were directed by'), hơn nữa đoạn dưới nói vẽ, ghi âm, rồi giám sát tổng hợp nên 'directed' chuẩn xác nhất.",
    B: "Sai nghĩa: 'shown by' (được chiếu bởi) không đúng vì Miyazaki là tác giả đạo diễn phim chứ không phải chủ rạp chiếu phim.",
    D: "Chưa chuẩn bằng 'directed': Với phim điện ảnh, thuật ngữ chuẩn đi với tên đạo diễn là 'films were directed by...'."
  },
  p5_test5_4: {
    B: "Sai giới từ: Không có cấu trúc 'famous of'; tính từ 'famous' chỉ đi với 'for' (nổi tiếng vì điều gì) hoặc 'as' (nổi tiếng với tư cách gì).",
    C: "Sai giới từ: Không dùng 'famous into'.",
    D: "Sai giới từ: Không dùng 'famous about' (dễ nhầm với sorry/excited about)."
  },
  p5_test5_5: {
    A: "Sai nghĩa: 'fashionable animation' (hoạt hình hợp thời trang) không phù hợp; câu sau dùng 'However' đối lập giữa hoạt hình HIỆN ĐẠI làm bằng máy tính với phương pháp truyền thống vẽ tay của Ghibli.",
    B: "Ngược hoàn toàn: Hoạt hình CŨ ('old') ngày xưa mới vẽ tay, còn hiện nay làm bằng máy tính phải là 'modern'.",
    C: "Không chuẩn bằng 'modern' khi đối lập với 'traditional' ở câu trước ('traditional animation methods' <-> 'modern animation')."
  },
  p5_test5_6: {
    A: "Sai giới từ thành ngữ: Cụm cố định chỉ phương thức thủ công là 'by hand' (bằng tay), không dùng 'from hand'.",
    B: "Sai bẫy dịch word-by-word từ tiếng Việt ('bằng tay'): Tiếng Anh chỉ dùng 'with' với dụng cụ cụ thể (with a pencil), còn thành ngữ làm thủ công luôn dùng 'by hand'.",
    D: "Sai giới từ: 'in hand' nghĩa là nằm trong tầm kiểm soát/đang giải quyết, khác với 'drawn by hand' (được vẽ bằng tay)."
  },
  p5_test5_7: {
    A: "Sai ngữ cảnh: Đang nói về phim hoạt hình ('animated films'), một bộ phim mới có hàng ngàn khung hình ('thousands of frames in a film'), không phải tài liệu ('document').",
    C: "Sai logic: Một bối cảnh/cảnh vật ('scenery') không chứa hàng ngàn khung hình như cả một bộ phim ('film'), hơn nữa ở bài nói cả bộ phim hoạt hình.",
    D: "Sai logic: Âm thanh ('sound') không chứa khung hình ('frames')."
  },
  p5_test5_8: {
    A: "Sai từ loại: Câu bị động hiện tại đơn 'is + V3/ed', không thể dùng danh từ 'writer' (nhà văn) ở vị trí động từ bị động ('a script is written').",
    B: "Sai thể chủ động/bị động: 'a script is writing' nghĩa là kịch bản tự cầm bút viết (vô lý), phải dùng bị động 'is written' (được viết).",
    D: "Sai phân từ: 'wrote' là quá khứ đơn (V2), còn trong câu bị động 'is + V3' bắt buộc phải dùng quá khứ phân từ 'written'."
  },
  p5_test5_9: {
    A: "Sai thành ngữ: Không ghép được cấu trúc '... are recorded as possible as music'.",
    B: "Sai cấu trúc: Cụm liên từ bổ sung nghĩa 'cũng như là' là 'as well as', không dùng tính từ 'good' trong 'as good as'.",
    C: "Sai nghĩa: Không hợp nghĩa khi nói lời thoại được thu âm 'nhanh bằng âm nhạc' ('as fast as music')."
  },
  p5_test5_10: {
    A: "Sai cấu trúc cụm động từ: Cụm từ chỉ việc lắp ghép các mảnh lại thành bộ phim hoàn chỉnh là 'put together', không có cụm 'put the same'.",
    B: "Sai nghĩa: 'put column' vô nghĩa trong ngữ cảnh dựng phim.",
    D: "Ngược hoàn toàn với ý câu: 'put aside' nghĩa là gạt sang một bên/để dành, trái ngược với nghĩa ghép toàn bộ thành phần lại với nhau ('put together')."
  },
  p5_test6_1: {
    A: "Sai giới từ chỉ mục đích/dịp: Gợi ý nhà hàng DÀNH CHO bữa tiệc sinh nhật mẹ dùng giới từ 'for' ('for my Mum's birthday'), không dùng 'to'.",
    B: "Sai giới từ: Không nói 'a good restaurant with my Mum's birthday'.",
    D: "Sai giới từ: Không dùng 'at' cho cả cụm 'a good restaurant at my Mum's birthday'."
  },
  p5_test6_2: {
    A: "Sai cấu trúc: Không kết hợp mạo từ 'the' và 'as' thành 'the like restaurant as'.",
    B: "Sai cấu trúc so sánh: 'similar' luôn đi với giới từ 'to' (similar to), KHÔNG đi trong cấu trúc 'the ... as' như 'the same ... as'.",
    C: "Sai cấu trúc: 'identical' đi với giới từ 'to' (hoặc đứng sau danh từ), không dùng mẫu 'the identical restaurant as last year'."
  },
  p5_test6_3: {
    B: "Sai thì: Câu chuyện xảy ra năm ngoái ('last year. It was terrible!'), nên 'are' (hiện tại) bị sai thì.",
    C: "Sai cả thì lẫn số: 'problems' là danh từ SỐ NHIỀU và chuyện xảy ra năm ngoái (quá khứ), nên 'is' vừa sai số ít vừa sai thì hiện tại.",
    D: "Sai số: 'so many problems' là số nhiều, nên phải dùng 'There were', không dùng 'There was'."
  },
  p5_test6_4: {
    A: "Ngược quan hệ nhân-quả: Không đủ người phục vụ là nguyên nhân, phải đợi đồ ăn lâu là kết quả — hai vế CÙNG CHIỀU hệ quả nên phải dùng 'so' (cho nên), không dùng 'but' (nhưng). (Lưu ý key cũ từng nhầm A, đáp án chuẩn là B. so).",
    C: "Ngược quan hệ logic: 'although' (mặc dù) nối hai ý tương phản, không thể nói 'không đủ phục vụ mặc dù phải đợi lâu'.",
    D: "Ngược chiều nguyên nhân-kết quả: Phải nói 'đợi lâu VÌ không đủ phục vụ', còn viết nguyên nhân trước kết quả thì phải dùng 'so' chứ không dùng 'because'."
  },
  p5_test6_5: {
    A: "Sai sắc thái: 'bite' là cắn bằng răng, không diễn tả tổng quát việc thưởng thức món ăn như 'too cold to eat' (quá nguội để ăn).",
    C: "Sai sắc thái: 'chew' là nhai, không tự nhiên khi phàn nàn chất lượng món ăn ở nhà hàng ('too cold to eat').",
    D: "Sai nghĩa: 'swallow' là nuốt, không dùng thay 'eat' trong mẫu phàn nàn đồ ăn quá nguội."
  },
  p5_test6_6: {
    B: "Sai loại câu điều kiện: Vế 'if' đang chia QUÁ KHỨ ĐƠN giả định ('if they used less') — đây là điều kiện loại 2 trái với sự thật đã xảy ra, vế chính phải dùng 'would', không dùng 'will'.",
    C: "Dễ nhầm nhưng chưa chuẩn công thức cốt lõi: Đề kiểm tra công thức chuẩn điều kiện loại 2 diễn tả kết quả chắc chắn hơn trong giả định ('If + V2/ed, S + would + V').",
    D: "Sai nghĩa và loại điều kiện: Không dùng 'can' ở vế chính điều kiện loại 2 mang nghĩa dự đoán kết quả ('the food would be much nicer')."
  },
  p5_test6_7: {
    A: "Sai từ loại sau tính từ sở hữu: Sau 'our' (của chúng tôi) bắt buộc là DANH TỪ ('drinks'), không dùng động từ 'to drink'.",
    B: "Sai kết hợp từ: Không dùng danh động từ 'our drinking' để chỉ các ly đồ uống đã gọi ở vế trước ('ordered some drinks').",
    D: "Sai từ loại: 'drank' là động từ quá khứ đơn (V2), không thể đứng sau tính từ sở hữu 'our'."
  },
  p5_test6_8: {
    A: "Sai từ loại: Trạng từ đứng đầu câu trước dấu phẩy để bày tỏ thái độ người nói phải là 'Honestly,' (Thật lòng mà nói), còn 'honest' là tính từ.",
    B: "Sai cả từ loại lẫn nghĩa: 'dishonest' là tính từ mang nghĩa không trung thực.",
    D: "Ngược nghĩa hoàn toàn: 'dishonestly' (một cách dối trá) trái ngược với lời chia sẻ chân thành 'Honestly, I never want to go back there again'."
  },
  p5_test6_9: {
    A: "Sai mạo từ đứng trước: Trước chỗ trống là mạo từ 'a', còn 'excellent' bắt đầu bằng NGUYÊN ÂM /e/ (phải dùng 'an excellent'), nên không thể điền vào sau 'a'.",
    C: "Sai cấp so sánh và ngữ cảnh: Không có đối tượng so sánh 'than...' để dùng so sánh hơn 'a prettier Italian restaurant', với lại khen đồ ăn ngon dùng 'good'.",
    D: "Sai từ loại: 'well' là TRẠNG TỪ (hoặc tính từ chỉ sức khỏe), không dùng để khen chất lượng một nhà hàng ('a good Italian restaurant')."
  },
  p5_test6_10: {
    A: "Sai cụm từ: Người ta nói 'call a taxi', không dùng 'call a table' cho việc đặt chỗ nhà hàng.",
    B: "Sai nghĩa: 'bring a table' nghĩa là vác/mang cái bàn tới.",
    C: "Sai cụm từ: Không dùng 'put a table' để chỉ việc đặt bàn trước."
  },
  p5_test7_1: {
    B: "Sai đối tượng đại từ quan hệ: 'who' chỉ dùng cho CON NGƯỜI, còn tiền ngữ ở đây là 'fish' (loài cá/động vật) nên phải dùng 'which'.",
    C: "Sai chức năng ngữ pháp: 'where' là trạng từ quan hệ thay cho NƠI CHỐN, không thay cho danh từ chỉ cá và cũng không làm chủ ngữ cho động từ 'lived'.",
    D: "Sai chức năng sở hữu: 'whose' mang nghĩa sở hữu + danh từ phía sau, ở đây sau chỗ trống là động từ 'lived' nên thiếu chủ ngữ -> phải dùng 'which'."
  },
  p5_test7_2: {
    A: "Sai thì và ngữ pháp: Sau 'have' nếu có 'to think' ('have to think') mang nghĩa 'phải nghĩ ở hiện tại', trái với vế sau 'over 65 million years ago' — cấu trúc đúng nói suy nghĩ trước kia nay đã đổi là 'used to think' (đã từng nghĩ).",
    B: "Sai nghĩa: 'scientists need to think' (cần nghĩ) không hợp với việc kể lại quan điểm cũ từ trước năm 1938.",
    C: "Sai nghĩa: 'manage to think' (xoay xở để nghĩ ra) sai hoàn toàn ngữ nghĩa."
  },
  p5_test7_3: {
    B: "Sai giới từ với mốc sự kiện xảy ra tại một năm: 'since 1938' dùng với thì Hiện tại hoàn thành cho sự việc kéo dài tới nay, còn ở đây kể một ngày cụ thể trong năm 1938 ('received') nên dùng 'in 1938'.",
    C: "Sai giới từ đi với số năm: Trước số năm cụ thể ('1938') tiếng Anh luôn dùng 'in', không dùng 'during 1938'.",
    D: "Sai giới từ: 'for' đi với khoảng thời gian (for 10 years), không đứng trước số năm '1938'."
  },
  p5_test7_4: {
    A: "Sai nghĩa: Không nói 'made in a museum' cho nghề nghiệp của một cô gái; bà ấy LÀM VIỆC tại bảo tàng ('worked in a museum').",
    B: "Thiếu trợ động từ 'was': Mệnh đề 'who working in a museum' sai ngữ pháp vì phân từ không đứng một mình làm động từ chính sau 'who' ở đây.",
    D: "Sai nghĩa: Không dùng 'did in a museum' để thay cho động từ làm việc ('worked')."
  },
  p5_test7_5: {
    A: "Sai nghĩa và dạng: 'an expecting phone call' (cuộc gọi đang mong đợi?) không chuẩn nghĩa bất ngờ vì cô lập tức bắt taxi chạy ra cảng xem con cá lạ.",
    B: "Sai từ loại: Trước danh từ 'phone call' cần TÍNH TỪ bổ nghĩa ('an unexpected phone call'), còn 'expectation' là DANH TỪ.",
    D: "Sai từ loại: 'unexpectedly' là TRẠNG TỪ, không thể bổ nghĩa trực tiếp cho danh từ 'phone call'."
  },
  p5_test7_6: {
    A: "Sai nghĩa: 'took it after to the museum' sai cụm từ; hành động mang con cá quay trở về bảo tàng của cô dùng 'took it back to the museum'.",
    C: "Sai giới từ: Không đi kèm 'for to the museum'.",
    D: "Dễ nhầm nhưng không chuẩn bằng 'back': Trước đó bà chạy TỪ bảo tàng ra biển, nên giờ mang con cá QUAY TRỞ VỀ bảo tàng ('took it back to the museum'), không thể viết liền hai giới từ 'into to the museum'!"
  },
  p5_test7_7: {
    A: "Chưa chuẩn giới từ chỉ nơi công tác: Với trường học/đại học cụ thể ('a nearby university'), cụm chuẩn khi nói giảng dạy/làm việc tại đó là 'a science teacher at a nearby university'.",
    B: "Sai giới từ: Không dùng 'on a nearby university'.",
    C: "Sai nghĩa: 'beside a university' nghĩa là đứng cạnh trường đại học (vị trí vật lý bên lề), không chỉ nơi công tác của giảng viên."
  },
  p5_test7_8: {
    A: "Sai từ loại: Trong cụm so sánh nhất 'the most + TÍNH TỪ + fish' cần tính từ 'famous', còn 'fame' là DANH TỪ.",
    C: "Sai dạng so sánh nhất: Tính từ 1 âm tiết 'rare' khi so sánh nhất phải là 'the rarest', không dùng 'the most rare'.",
    D: "Ngược mô tả trong bài: Đoạn trên miêu tả đó là 'a very strange fish' (con cá rất kỳ lạ), không phải con cá đẹp nhất thế giới, mà là NỔI TIẾNG nhất thế giới ('most famous')."
  },
  p5_test7_9: {
    A: "Sai từ loại: Sau cụm 'the' trong 'gave it the ____ Latimeria chalumnae' cần DANH TỪ ('name' - cái tên), còn 'named' là động từ/phân từ.",
    B: "Sai từ loại: 'namely' là trạng từ (tức là), không đứng sau mạo từ 'the'.",
    D: "Sai từ loại/nghĩa: Không dùng 'the naming Latimeria chalumnae' sau 'gave it'."
  },
  p5_test7_10: {
    A: "Sai cụm từ cố định: Cụm 'được biết đến với tên gọi...' luôn cố định là 'known as', không dùng 'known like'.",
    B: "Sai từ loại/cụm: Không tồn tại cấu trúc 'known same Latimer's Landing'.",
    D: "Sai từ loại: 'similar' là tính từ (tương tự), không đi sau 'known' thay cho giới từ 'as'."
  },
  p5_test8_1: {
    B: "Sai nghĩa: 'competitor' là NGƯỜI THI ĐẤU, ở đây sở thú tổ chức một CUỘC THI ('competition' — ngay câu sau cũng lặp lại chữ 'enter the competition').",
    C: "Sai từ loại: 'compete' là ĐỘNG TỪ, sau mạo từ 'a' và tính từ 'special diving' cần DANH TỪ.",
    D: "Sai từ loại: 'competitive' là TÍNH TỪ, chỗ trống cần DANH TỪ."
  },
  p5_test8_2: {
    A: "Sai thì: Câu mở đầu là 'Some years ago' (vài năm trước - quá khứ), toàn bộ bài kể ở quá khứ nên 'is' sai thì.",
    C: "Sai thì và thiếu động từ: Không dùng tương lai 'will' cho chuyện vài năm trước, và 'will 7 metres deep' còn thiếu 'be'.",
    D: "Sai cả thì lẫn số: 'The water' là danh từ KHÔNG ĐẾM ĐƯỢC và đang kể chuyện quá khứ, nên 'are' hoàn toàn sai."
  },
  p5_test8_3: {
    A: "Sai từ loại: Sau mạo từ 'a' và trước danh từ 'diver' cần TÍNH TỪ ('confident' - tự tin), còn 'confidence' là DANH TỪ.",
    B: "Sai nghĩa: 'confidential' nghĩa là TUYỆT MẬT (như tài liệu mật), hoàn toàn sai nghĩa khi miêu tả thợ lặn ('a confident diver').",
    D: "Thừa mạo từ hoặc sai chuẩn bài gốc: Mặc dù 'self-confident' cũng là tính từ, bài gốc giáo trình Speakout/Empower dùng đúng 'confident' (câu này đề trích nguyên văn 'a confident diver')."
  },
  p5_test8_4: {
    A: "Sai logic: Không thể lặn dưới 'đất liền' ('cold, deep land').",
    B: "Sai logic: Người ta lặn trong hồ nước sâu 7 mét ('cold, deep water'), không phải trong cát ('sand').",
    C: "Sai ngữ cảnh: Đây là hồ bơi cá voi ở sở thú ('into a pool'), không phải rạn san hô ('coral')."
  },
  p5_test8_5: {
    A: "Sai kết hợp danh từ đếm được: 'little' (chút ít) chỉ đi với danh từ KHÔNG ĐẾM ĐƯỢC, còn 'minutes' là danh từ đếm được số nhiều nên phải dùng 'a few minutes'.",
    B: "Sai mạo từ: Trước chỗ trống có chữ 'a', nên không thể ghép thành 'a many minutes' (và ý bài là cô mới ở dưới nước được VAI phút thì bị chuột rút chân).",
    C: "Sai cấu trúc: Không có cụm 'for a amount minutes' (lại còn thiếu 'of' và sai với danh từ đếm được)."
  },
  p5_test8_6: {
    A: "Sai giới từ cố định: Cụm cố định luôn là 'at that moment' (vào khoảnh khắc đó), không dùng 'in that moment'.",
    C: "Sai giới từ: Không dùng 'on that moment'.",
    D: "Sai giới từ: Không dùng 'to that moment'."
  },
  p5_test8_7: {
    A: "Sai nghĩa: Cá voi đã bơi lại gần và nhìn thấy Yun đang gặp nạn ngay trước mặt ('swam towards Yun... seen that Yun was in trouble'), không phải đi tìm ('find').",
    B: "Chưa sát ngữ cảnh cứu nạn: Trong tình huống khẩn cấp dưới nước ('in trouble'), cá voi muốn CỨU/GIÚP cô ('wanted to help her'), tự nhiên và chính xác hơn 'support'."
    ,
    D: "Sai nghĩa: 'wanted to believe her' (muốn tin cô ấy) hoàn toàn vô nghĩa."
  },
  p5_test8_8: {
    B: "Ngược nghĩa hoàn toàn: 'misunderstood' là hiểu nhầm; thực tế cá voi thực sự đã cứu Yun, nên mọi người ĐÃ HIỂU RA ('understood') điều đó.",
    C: "Sai từ loại: Sau chủ ngữ 'they' cần ĐỘNG TỪ chia thì quá khứ đơn ('understood'), còn 'understanding' là danh từ/tính từ/V-ing thiếu trợ động từ.",
    D: "Sai từ loại và nghĩa: 'outstanding' là tính từ (xuất sắc, nổi bật), câu đang thiếu ĐỘNG TỪ chính."
  },
  p5_test8_9: {
    A: "Sai từ loại và nghĩa: Phải dùng trạng từ chỉ hướng lên trên bề mặt nước ('pushing her up'), còn 'highly' chỉ mức độ cao trừu tượng (vd: highly recommend).",
    C: "Ngược hướng cứu người: Yun đang bị chìm chuột rút ở đáy hồ sâu 7 mét, cá voi phải đẩy cô LÊN ('pushing her up') chứ không dìm xuống ('down').",
    D: "Sai nghĩa và từ loại: 'disappointed' là tính từ (thất vọng), hoàn toàn vô nghĩa sau 'pushing her'."
  },
  p5_test8_10: {
    A: "Sai kết hợp từ: Không nói 'saved her living' để mang nghĩa cứu mạng; cụm cố định luôn là 'saved her life' (cũng xuất hiện ngay ở tiêu đề bài đọc).",
    B: "Sai từ loại: 'vital' là TÍNH TỪ (thiết yếu/sống còn), còn sau 'her' cần DANH TỪ 'life'.",
    D: "Sai từ loại: 'alive' là TÍNH TỪ (còn sống), không đứng sau tính từ sở hữu 'her' làm tân ngữ cho 'saved'."
  },
  p5_test9_1: {
    A: "Dễ nhầm nhưng sai sắc thái: 'like' là giống như (ví von), còn diễn tả vai trò/hình thức thực tế khi khởi đầu ('bắt đầu dưới dạng một loạt phim truyền hình') phải dùng giới từ 'as' ('started as a TV series').",
    C: "Sai cấu trúc: Không nói 'started the same a TV series'.",
    D: "Sai từ loại: 'identically' là trạng từ (một cách giống hệt), không đứng giữa động từ 'started' và danh từ 'a TV series'."
  },
  p5_test9_2: {
    B: "Sai giới từ: Không dùng 'on' trước thế kỷ; cấu trúc cố định 'lấy bối cảnh vào thế kỷ...' là 'is set in the 23rd century'.",
    C: "Sai giới từ: Không dùng 'at the 23rd century'.",
    D: "Sai giới từ: Không dùng 'to the 23rd century'."
  },
  p5_test9_3: {
    A: "Sai từ loại: Trước danh từ 'planets' cần TÍNH TỪ bổ nghĩa ('different planets' - nhiều hành tinh khác nhau), còn 'difference' là DANH TỪ.",
    B: "Sai từ loại: 'differentially' là TRẠNG TỪ, không đứng trực tiếp bổ nghĩa cho danh từ 'planets'.",
    D: "Sai từ loại: 'differ' là ĐỘNG TỪ (khác biệt), không đứng trước danh từ 'planets'."
  },
  p5_test9_4: {
    A: "Sai từ loại: Sau ngoại động từ 'face' (đối mặt với) cần một DANH TỪ ('danger' - nguy hiểm), còn 'dangerous' là TÍNH TỪ.",
    B: "Sai từ loại: 'dangerously' là TRẠNG TỪ, không làm tân ngữ cho động từ 'face'.",
    C: "Sai từ loại: 'endanger' là ĐỘNG TỪ (gây nguy hiểm cho ai), không dùng ngay sau 'face'."
  },
  p5_test9_5: {
    B: "Thừa/trùng giới từ: Đã có giới từ 'in' ở ngay phía trước rồi ('in ____ 1960s'), nên không thể điền thêm 'in' (tạo thành 'in in 1960s'); trước thập niên luôn cần mạo từ 'the' ('in the 1960s').",
    C: "Sai ngữ pháp: Đã có 'in' đứng trước thì không thể đặt 'since' vào sau ('in since 1960s' vô nghĩa).",
    D: "Sai ngữ pháp: Không thể đứng hai giới từ liền nhau 'in at 1960s'."
  },
  p5_test9_6: {
    A: "Sai thì: Câu trước đang chia quá khứ ('The starship Enterprise had...') nên đoạn kể về cỗ máy trên con tàu thập niên 1960 dùng thì quá khứ 'was', không dùng tương lai 'will be'.",
    B: "Sai thì: 'are' vừa sai thì hiện tại, vừa sai số ít với danh từ 'a machine'.",
    D: "Sai cấu trúc: Không có cấu trúc 'there had a machine' trong tiếng Anh chuẩn (phải dùng 'there was')."
  },
  p5_test9_7: {
    A: "Sai kết hợp từ: Người ta nói 'make food' (tạo ra/chế biến đồ ăn và vật thể), không dùng 'do food and small objects'.",
    C: "Quá hẹp với tân ngữ thứ hai: Chiếc máy có thể tạo ra cả 'small objects' (những vật dụng nhỏ), người ta không thể 'nấu' ('cook') các vật thể nhỏ.",
    D: "Sai chức năng máy: 'replicator' là máy TẠO RA đồ ăn và vật dụng ('make food'), không phải máy sửa chữa ('repair')."
  },
  p5_test9_8: {
    B: "Dễ nhầm về nghĩa: 'named' thường dùng cho đặt tên riêng (người, địa danh, tàu), còn giới thiệu thuật ngữ/thiết bị gọi tên là gì (nhất là mẫu câu trước đã có 'a machine called a replicator') thì dùng 'another called a communicator'.",
    C: "Sai nghĩa: 'another had a communicator' (một cái khác CÓ một máy liên lạc) làm sai hoàn toàn cấu trúc song song với 'a machine called a replicator'.",
    D: "Sai nghĩa: 'another gave a communicator' sai cấu trúc và vô nghĩa."
  },
  p5_test9_9: {
    A: "Sai từ loại: Cần TRẠNG TỪ bổ nghĩa cho động từ 'talk to each other' ('directly' - trực tiếp), còn 'direction' là DANH TỪ.",
    B: "Sai từ loại: 'director' là DANH TỪ chỉ người (đạo diễn/giám đốc).",
    D: "Sai cả từ loại lẫn nghĩa: 'indirect' là TÍNH TỪ mang nghĩa GIÁN TIẾP, trái với chức năng bộ đàm cho phép nói chuyện trực tiếp với nhau."
  },
  p5_test9_10: {
    A: "Sai kết hợp từ: Phim và chương trình TV dùng động từ 'make' (bị động: 'have been made'), không nói 'films have been done'.",
    C: "Chưa sát bằng 'made': Ý câu tổng kết rằng kể từ thập niên 1960 đã có rất nhiều loạt phim Star Trek được SẢN XUẤT/LÀM RA ('have been made').",
    D: "Sai cấu trúc bị động: Diễn viên đóng vai ('act'), không dùng bị động 'films have been acted' để chỉ phim được sản xuất."
  },
  p5_test10_1: {
    A: "Chưa khớp đáp án chuẩn của đề: Trong câu chỉ địa điểm có mặt tại một nhà hàng ('at a small village restaurant'), key chuẩn tô đỏ trong đề cương EPU trang 107 chọn C. at.",
    B: "Sai giới từ địa điểm: Không dùng 'on a small village restaurant'.",
    D: "Sai giới từ: Sau động từ tĩnh 'was' không dùng giới từ chỉ hướng 'to'."
  },
  p5_test10_2: {
    A: "Sai nghĩa danh từ: 'cooker' là CÁI BẾP NẤU (thiết bị), chứ không phải bàn sơ chế đồ ăn trong bếp ('cooking bench').",
    B: "Sai nghĩa: 'cook' là ĐẦU BẾP hoặc động từ nấu, không ghép thành danh từ ghép 'a cook bench' bằng nghĩa với 'a cooking bench' (bàn làm bếp).",
    C: "Sai sắc thái: 'cookery' dùng để chỉ nghệ thuật/khóa học nấu nướng (cookery book, cookery course), còn mặt bàn dùng để nấu nướng là 'cooking bench'."
  },
  p5_test10_3: {
    A: "Sai nghĩa và thì: 'hang' (treo) không đúng thì quá khứ và không đi với 'some pictures to a biologist' (gửi ảnh cho nhà sinh học).",
    B: "Sai nghĩa: Thấy loài thằn lằn lạ ông chụp ảnh rồi GỬI ('sent'), không phải vẽ tranh ('drew') gửi đi.",
    C: "Không khớp logic: Ông Ngô Văn Trí nhìn thấy thằn lằn ở Việt Nam và cần người kiểm chứng nên GỬI ảnh ('sent') sang Mỹ, chứ không phải đi mua ảnh ('bought') gửi cho nhà sinh vật học."
  },
  p5_test10_4: {
    B: "Sai loại danh từ: L. Lee Grismer là TÊN NGƯỜI (một nhà sinh vật học), không thể viết 'send pictures to a biology' (một môn sinh học).",
    C: "Sai chuyên ngành: Khám phá loài thằn lằn mới phải gửi cho NHÀ SINH VẬT HỌC ('biologist'), không phải nhà sử học ('historian').",
    D: "Sai nghĩa: 'sculpture' là tác phẩm điêu khắc (đồ vật), không phải người nhận ảnh để nghiên cứu động vật."
  },
  p5_test10_5: {
    A: "Sai từ loại: Sau mạo từ 'the' và động từ 'make' cần DANH TỪ ('discovery' - sự khám phá), còn 'discover' là ĐỘNG TỪ.",
    C: "Sai nghĩa: 'inventor' là người phát minh máy móc/vật dụng mới; với loài động vật có sẵn trong tự nhiên người ta thực hiện SỰ KHÁM PHÁ ('make the discovery'), và 'inventor' là danh từ chỉ người.",
    D: "Sai nghĩa: 'invention' là phát minh (tạo ra thứ chưa từng có), còn tìm ra loài thằn lằn mới là KHÁM PHÁ ('discovery')."
  },
  p5_test10_6: {
    B: "Sai quy tắc dấu câu: Liên từ 'But' không đứng đầu câu tách biệt trước dấu phẩy (', unfortunately,') trang trọng như trạng từ nối 'However,'. (Lưu ý: bản key cũ trước đây từng nhầm B, đáp án chuẩn ngữ pháp là A. However).",
    C: "Ngược quan hệ logic: Ông bay nửa vòng trái đất và đi xe máy 8 tiếng để xem thằn lằn, NHƯNG thật không may chủ quán đã nấu thịt mất rồi — hai vế TƯƠNG PHẢN chứ không phải bổ sung ('Moreover').",
    D: "Ngược quan hệ logic: 'So' (Vì vậy) chỉ kết quả thuận chiều, không diễn tả sự cố trớ trêu trái mong đợi như 'However'."
  },
  p5_test10_7: {
    A: "Chưa chuẩn ngữ cảnh nhà hàng: Chủ quán ăn nấu thằn lằn và PHỤC VỤ món ăn đó cho thực khách ('served them to his customers'), không phải 'tặng/cho không' ('gave').",
    B: "Sai logic chủ ngữ: Chủ ngữ là 'the restaurant owner' (ông chủ quán) và tân ngữ cuối là 'to his customers' — ông chủ không thể 'ăn chúng cho khách hàng' ('ate them to his customers' sai ngữ pháp).",
    D: "Chưa chuẩn thuật ngữ nhà hàng và cấu trúc 'serve something to someone': Trong ngữ cảnh bán đồ ăn cho khách dùng 'served them to his customers'."
  },
  p5_test10_8: {
    B: "Thiếu giới từ hoặc sai mẫu câu: Khi nói đến một nơi nào đó không có địa điểm cụ thể phía sau, người ta dùng nội động từ 'arrived' (tới nơi), ít dùng 'came' đứng trơ trọi thay 'arrived' ở đây.",
    C: "Sai cấu trúc: 'saw' là ngoại động từ bắt buộc có tân ngữ (nhìn thấy AI/CÁI GÌ), không thể kết thúc mệnh đề 'When Grismer saw,'.",
    D: "Ngược nghĩa: Đây là lần đầu Grismer từ Mỹ bay sang quán ăn ở Việt Nam này, không phải ông 'quay trở về' ('returned')."
  },
  p5_test10_9: {
    A: "Sai cấu trúc mạo từ: Sau 'the' dùng 'same' trong 'the same kind of lizard' (cùng một loại thằn lằn), không nói 'the identical kind of lizard' trong mẫu văn này.",
    B: "Sai cấu trúc: Không nói 'the like kind of lizard'.",
    D: "Sai từ loại: 'look like' là cụm ĐỘNG TỪ (trông giống), không thể đặt vào giữa 'the' và danh từ 'kind'."
  },
  p5_test10_10: {
    B: "Sai số: 'was' (động từ to-be SỐ ÍT) chỉ đi với danh từ số ít, còn 'kinds' là SỐ NHIỀU; thêm nữa tiêu đề bài đọc ghi sẵn 'New Species of Lizard' -> dùng 'species' (cùng nghĩa loài).",
    C: "Sai từ loại: Không thể viết 'The many of lizard was...'.",
    D: "Sai nghĩa: 'amount of' chỉ số lượng/lượng, không diễn tả khái niệm 'loài thằn lằn mới đối với giới khoa học' ('The species of lizard')."
  }
};
