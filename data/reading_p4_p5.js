// DỮ LIỆU ÔN TẬP KỸ NĂNG ĐỌC B1 - PHẦN 4 (10 ĐỀ) & PHẦN 5 (10 ĐỀ) (ĐẦY ĐỦ 100% ĐỀ CƯƠNG + DỊCH TIẾNG VIỆT)

// ==================== PHẦN 4: 10 ĐỀ ĐỌC HIỂU TRẮC NGHIỆM A, B, C, D (50 CÂU) ====================
const READING_PART4_TESTS = [
  {
    id: "p4_test1",
    title: "Phần 4 - Test 01: Sức khỏe thập niên 1970 và Ngày nay (Health: 1970s and TODAY)",
    quickKey: "1.C - 2.C - 3.D - 4.D - 5.A",
    passage: "Health: 1970s and TODAY\nPeople are often shocked by the unhealthy lifestyles shown in TV programmes and films from the 1970s. But are we really any healthier than we were 50 years ago?\n\nFood and drink:\nPeople didn't use to worry so much about the food they ate. Back then, people used to eat a lot more red meat. However, since then we've learned that too much red meat can be bad for your health. In the UK, people used to prefer white bread, but sales of white bread have dropped by 75% and British people now prefer wholemeal bread. In general, British people now eat a healthy diet, but they still love chips!\n\nHealthcare:\nPeople in the UK didn't use to live as long as they do today. Advances in drugs and technology have helped people to live longer lives. For example, drugs such as statins, which lower cholesterol in the blood, mean that fewer people suffer from heart disease. In hospitals, there are now MRI machines that can see inside a person's body. This means doctors can have a better understanding of health problems. One area that has become worse is allergies. These days more people are allergic to various foods than they were in the 1970s. One possible reason for this is a lack of Vitamin D because we spend less time in the sun.\n\nExercise:\nIt was in the 1970s that people began doing exercise regularly. In the beginning, there weren't many fitness centres, but the number grew because people decided they wanted to keep in shape and get fit. Since then, gyms and fitness centres have become more popular and more than 10 million British people go regularly to a gym. However, in general, they are less active in their normal day-to-day lives than they were in the 1970s. For example, more people own a car, so they do a lot less walking.\n\nTechnology:\nThere is no doubt that developments in technology have helped improve healthcare. However, they have also had a negative effect on people's health. In the 1970s people didn't use to spend time in front of a computer, but now they do. This means they are sitting for long periods of time and they don't get enough exercise. Too much computer use can also mean people have problems with their neck, shoulders and back because they don't sit properly. The blue light from computer screens can cause lack of sleep, so people suffer from stress. But it's also worth remembering that people can go online to watch and follow fitness workouts, most smartphones have health apps and many people wear fitness trackers.",
    passageVi: "Đồ ăn & thức uống: Thập niên 1970, người ta không lo nhiều về đồ ăn và ăn rất nhiều thịt đỏ (red meat). Từ đó đến nay chúng ta biết ăn nhiều thịt đỏ có hại nên đã giảm ăn thịt đỏ. Người Anh trước kia thích bánh mì trắng, nay thích bánh mì nguyên cám (wholemeal bread), nhưng vẫn thích khoai tây chiên (chips)!\nY tế: Người Anh trước kia không sống thọ như ngày nay. Thuốc (drugs) và công nghệ y tế (như máy chụp MRI) giúp bác sĩ hiểu rõ bệnh hơn và giúp con người sống lâu hơn. Tuy nhiên có một vấn đề TỆ HƠN là dị ứng thực phẩm (allergies) do thiếu Vitamin D vì ít ra nắng.\nTập thể dục: Đầu thập niên 1970 không có nhiều phòng tập gym (weren't many fitness centres), còn ngày nay hơn 10 triệu người Anh đi tập gym. Tuy nhiên trong sinh hoạt hàng ngày con người lại ít vận động hơn vì đi ô tô thay vì đi bộ.\nCông nghệ: Công nghệ vừa giúp cải thiện y tế (tích cực) vừa có tác động tiêu cực. Dùng máy tính quá nhiều khiến người ta ngồi lâu sai tư thế gây đau cổ, vai và lưng (neck, shoulders and back). Nhưng công nghệ cũng có mặt tốt là xem bài tập online và dùng ứng dụng theo dõi sức khỏe.",
    questions: [
      {
        qNum: 1,
        question: "1. Which of the following statements is FALSE?",
        questionVi: "1. Câu nào sau đây là SAI?",
        options: [
          { key: "A", text: "A. In the 1970s, people didn't worry so much about the food they ate. (Năm 1970 người ta không lo nhiều về đồ ăn)" },
          { key: "B", text: "B. In the 1970s, people didn't live as long as they do today. (Năm 1970 người ta không sống thọ như ngày nay)" },
          { key: "C", text: "C. In the 1970s, people spent more time at the gym. (Năm 1970 người ta dành nhiều thời gian ở phòng gym hơn - SAI!)" },
          { key: "D", text: "D. In the 1970s, people didn't spend time in front of computers. (Năm 1970 người ta không ngồi trước máy tính)" }
        ],
        answer: "C",
        explanation: "Trong bài nói thập niên 1970 không có nhiều phòng gym ('weren't many fitness centres'), ngày nay phòng gym mới phổ biến hơn -> Câu C sai -> Chọn C."
      },
      {
        qNum: 2,
        question: "2. What is a change in eating habits in the UK?",
        questionVi: "2. Đâu là sự thay đổi trong thói quen ăn uống ở Anh?",
        options: [
          { key: "A", text: "A. They don’t eat chips as much as in the 1970s. (Sai vì họ vẫn mê chips 'still love chips')" },
          { key: "B", text: "B. They don’t eat wholemeal bread as much as in the 1970s. (Sai vì nay họ ăn nhiều bánh mì nguyên cám hơn)" },
          { key: "C", text: "C. They don’t eat red meat as much as in the 1970s. (Họ không còn ăn nhiều thịt đỏ như thập niên 1970 nữa - ĐÚNG!)" },
          { key: "D", text: "D. In general, they eat unhealthy food as much as in the 1970s." }
        ],
        answer: "C",
        explanation: "'Back then, people used to eat a lot more red meat' (Trước kia ăn nhiều thịt đỏ hơn bây giờ) -> Chọn C."
      },
      {
        qNum: 3,
        question: "3. What hasn’t been improved to help people to live longer?",
        questionVi: "3. Điều gì KHÔNG được cải thiện mà ngày càng tệ hơn?",
        options: [
          { key: "A", text: "A. Drugs (Thuốc men)" },
          { key: "B", text: "B. Medical technology in hospitals. (Công nghệ y tế trong bệnh viện)" },
          { key: "C", text: "C. Doctors’ understanding of health problems. (Sự hiểu biết của bác sĩ)" },
          { key: "D", text: "D. Food allergies (Dị ứng thực phẩm - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "'One area that has become worse is allergies... allergic to various foods' -> Chọn D."
      },
      {
        qNum: 4,
        question: "4. Which of the following statements is FALSE?",
        questionVi: "4. Câu nào sau đây là SAI?",
        options: [
          { key: "A", text: "A. Nowadays there are more fitness centres than in the 1970s." },
          { key: "B", text: "B. Nowadays people are less active because they drive instead of walking." },
          { key: "C", text: "C. We shouldn’t sit in front of a TV for a long period of time because we can get health problems." },
          { key: "D", text: "D. Nowadays the developments of technology only leave negative effects on people’s health. (Công nghệ CHỈ mang lại tác động tiêu cực cho sức khỏe - SAI!)" }
        ],
        answer: "D",
        explanation: "Mẹo mất gốc: Thấy từ tuyệt đối 'only' (chỉ có tác hại) là SAI vì công nghệ còn giúp cải thiện y tế và có app tập thể dục -> Chọn D."
      },
      {
        qNum: 5,
        question: "5. In what ways can computer be bad for our health?",
        questionVi: "5. Máy tính có thể gây hại cho sức khỏe theo cách nào?",
        options: [
          { key: "A", text: "A. People can have problems with their neck, shoulders and back if they don’t sit properly for a long period of time. (Đau cổ, vai, lưng nếu ngồi lâu sai tư thế - ĐÚNG!)" },
          { key: "B", text: "B. People can follow fitness workouts online." },
          { key: "C", text: "C. People can’t do enough exercise without apps from computer." },
          { key: "D", text: "D. People suffer from stress because they are allergic to noise from computers." }
        ],
        answer: "A",
        explanation: "'problems with their neck, shoulders and back because they don't sit properly' -> Chọn A."
      }
    ]
  },
  {
    id: "p4_test2",
    title: "Phần 4 - Test 02: Thay đổi lối sống để tiết kiệm tiền (Living to change - Kieran)",
    quickKey: "1.B - 2.C - 3.C - 4.A - 5.B",
    passage: "Living to change\nAbout two years ago, I was unhappy with my life. I didn't love my job, but it was OK. I was healthy even though I didn't exercise. I earned a good salary, but I used to spend the money as soon as I got paid. I ate in restaurants every day and bought new clothes all the time. I worried a lot about money, so I decided to make a change.\nTo begin with, I stopped buying new clothes. It wasn't that difficult – I had so many clothes already! I found a lot of things in my wardrobe that I used to love but I had forgotten about. After that, I got a roommate. I didn't use to like living with other people, but my roommate Tim was very nice. Then, I started cooking at home instead of eating in restaurants. At first, I was a terrible cook, and the food was awful. I started watching cooking videos online, and soon my cooking was delicious! The food was healthier than the food I used to eat in restaurants, so I lost weight. But then my clothes didn't fit, so I had to buy new ones. I found a website where I could buy used clothes, and sell my old clothes. My roommate helped me pick a few things that I needed, like nice shirts for work, and some new jeans. He also helped me to not buy things I didn't need – like the four pairs of trainers I wanted! And I actually made some money from selling my clothes. After a while, I didn't need my roommate's help with shopping, and I liked my food more than restaurant food.\nIn the end, I spent some of the money I'd saved on a cookery course, so I could study to be a chef. These days, instead of spending my time and money eating in restaurants, I spend it making money by cooking in restaurants!",
    passageVi: "Khoảng 2 năm trước, tôi kiếm lương khá nhưng luôn tiêu hết sạch tiền ngay khi vừa nhận lương. Tôi ăn nhà hàng mỗi ngày và mua quần áo mới suốt. Tôi lo lắng rất nhiều về tiền bạc (worried a lot about money), nên quyết định thay đổi.\n1. Đầu tiên (To begin with), tôi ngừng mua quần áo mới và mặc lại đồ có sẵn trong tủ.\n2. Sau đó (After that), tôi tìm một người bạn cùng phòng (roommate) tên là Tim.\n3. Tiếp theo (Then), tôi bắt đầu tự nấu ăn ở nhà. Ban đầu tôi nấu ăn cực kỳ tệ (At first, I was a terrible cook). Nhờ xem video dạy nấu ăn, tôi nấu ngon hơn và giảm cân.\n4. Vì giảm cân làm quần áo cũ bị rộng nên tôi lên trang web mua quần áo cũ (second-hand/used clothes) và bán đồ cũ của mình.\n5. Cuối cùng (In the end), tôi dùng tiền tiết kiệm đăng ký khóa học nấu ăn (cookery course = education) để trở thành đầu bếp!",
    questions: [
      {
        qNum: 1,
        question: "1. What big change did Kieran want to make in his life?",
        questionVi: "1. Thay đổi lớn nào mà Kieran muốn thực hiện trong cuộc sống?",
        options: [
          { key: "A", text: "A. He wanted to lose weight. (Muốn giảm cân)" },
          { key: "B", text: "B. He wanted to be better with his cash. (Anh ấy muốn quản lý tiền bạc tốt hơn - ĐÚNG!)" },
          { key: "C", text: "C. He wanted a new career. (Muốn đổi nghề)" },
          { key: "D", text: "D. He wanted to eat a healthier diet. (Muốn ăn kiêng)" }
        ],
        answer: "B",
        explanation: "'I used to spend the money as soon as I got paid... I worried a lot about money, so I decided to make a change' (cash = money) -> Chọn B."
      },
      {
        qNum: 2,
        question: "2. Which sentences about Kieran are true before he made the big change?",
        questionVi: "2. Câu nào ĐÚNG về Kieran trước khi anh thay đổi?",
        options: [
          { key: "A", text: "A. He was overweight." },
          { key: "B", text: "B. He ate at home a lot." },
          { key: "C", text: "C. He was bad at cooking. (Anh ấy nấu ăn rất tệ - ĐÚNG!)" },
          { key: "D", text: "D. He didn't like living alone." }
        ],
        answer: "C",
        explanation: "'At first, I was a terrible cook, and the food was awful' (bad at cooking = terrible cook) -> Chọn C."
      },
      {
        qNum: 3,
        question: "3. Which sentence about Kieran is TRUE before he made the big change?",
        questionVi: "3. Câu nào ĐÚNG về Kieran trước khi anh thay đổi? (Trong đề cương câu 3 in lặp lại câu 2)",
        options: [
          { key: "A", text: "A. He was overweight." },
          { key: "B", text: "B. He ate at home a lot." },
          { key: "C", text: "C. He was bad at cooking. (Anh ấy nấu ăn rất tệ - ĐÚNG!)" },
          { key: "D", text: "D. He didn't like living alone." }
        ],
        answer: "C",
        explanation: "Câu 3 giống hệt câu 2 trong đề cương trang 79 -> Chọn C (He was bad at cooking)."
      },
      {
        qNum: 4,
        question: "4. Which of the following DIDN’T Kieran use to save money on clothes?",
        questionVi: "4. Cách nào sau đây Kieran ĐÃ KHÔNG DÙNG để tiết kiệm tiền quần áo?",
        options: [
          { key: "A", text: "A. He only bought clothes in the sales. (Anh chỉ mua quần áo mới trong đợt giảm giá - KHÔNG CÓ TRONG BÀI!)" },
          { key: "B", text: "B. He bought clothes that used to be someone else's. (Mua đồ cũ của người khác)" },
          { key: "C", text: "C. People bought some of his old clothes. (Bán đồ cũ của mình)" },
          { key: "D", text: "D. He wore things he already owned. (Mặc đồ đã có sẵn trong tủ)" }
        ],
        answer: "A",
        explanation: "Kieran mặc đồ sẵn trong tủ (D), mua đồ cũ second-hand (B) và bán đồ cũ (C), chứ không mua đồ đợt sale -> Chọn A."
      },
      {
        qNum: 5,
        question: "5. Choose the correct order about Kieran's decisions.",
        questionVi: "5. Chọn thứ tự ĐÚNG các quyết định của Kieran theo thời gian:",
        options: [
          { key: "A", text: "A. eating at home -> not getting new things -> spending money on education..." },
          { key: "B", text: "B. not getting new things to wear, finding someone to live with, eating at home, buying second-hand clothing, spending money on education (ĐÚNG!)" },
          { key: "C", text: "C. buying second-hand clothing -> finding someone to live with..." },
          { key: "D", text: "D. spending money on education -> eating at home..." }
        ],
        answer: "B",
        explanation: "Thứ tự 5 bước: 1. Ngừng mua đồ mới (not getting new things) -> 2. Tìm bạn cùng phòng (finding someone to live with) -> 3. Tự nấu ăn ở nhà (eating at home) -> 4. Mua đồ cũ (buying second-hand clothing) -> 5. Học khóa đầu bếp (spending money on education) -> Chọn B."
      }
    ]
  },
  {
    id: "p4_test3",
    title: "Phần 4 - Test 03: Đánh giá sách tiểu thuyết (The book reviews)",
    quickKey: "1.C - 2.A - 3.A - 4.C - 5.D",
    passage: "The book reviews\nReviewer 1: Margarita\nThe novel is pretty interesting. It's a love story and an adventure story. It starts in Mexico City, although it takes place all over the world. The lead character, Martha, is funny and clever. I really like her character. However, Marco was a bit boring. I feel like I've seen his character a lot in books – the quiet man who hides his feelings. The adventure parts were exciting, but other parts were hard to follow. The love story was a bit dull. It also just didn't feel realistic. The book didn't need the love story; it would be fine with just the adventure.\n\nReviewer 2: Tamika\nWhat a great book! It was written by my favourite author. I really enjoyed the book, although it's not my favourite of hers. The part when they were on the island being chased was really surprising! And I love Martha, although she's similar to other female characters by this author – intelligent and a little strange. However, Marco was amazing! He's so strong and the way the author describes him is very different, almost like poetry. And the love story was really sweet. I recommend it!\n\nReviewer 3: Oliver\nI thought the novel was OK. I really like love stories, but this one wasn't very exciting. I just didn't like Marco – he was a bit boring and annoying. Who wants to get together with someone who doesn't talk about their feelings? I thought that Martha forgave Marco too easily, although she was a great character. The book would be better without Marco.\n\nReviewer 4: Mae\nI couldn't put the book down! It was really well written – the descriptions were so good, and there was a lot of action. I felt like I was hiding in that empty train with them. However, the romance part was a little dull and pretty complicated. Although Marco's character was a bit unrealistic, I did enjoy reading the parts with him in it. He doesn't say much. However, when he does, he says wonderful things. I really enjoyed it.",
    passageVi: "- Margarita: Truyện vừa là tình cảm vừa là phiêu lưu giữa Martha và Marco. Phần phiêu lưu rất gay cấn thú vị (The adventure parts were exciting), nhưng phần chuyện tình cảm thì hơi nhàm chán (The love story was a bit dull). Cuốn sách không cần chuyện tình cảm.\n- Tamika: Cảnh phiêu lưu bị rượt đuổi trên đảo cực kỳ bất ngờ thú vị! Marco thật tuyệt vời và chuyện tình rất ngọt ngào.\n- Oliver: Tôi thích truyện tình cảm nhưng chuyện tình cuốn này không hấp dẫn (wasn't very exciting). Martha đã tha thứ và quay lại với Marco quá dễ dàng (get together / forgave Marco).\n- Mae: Nhiều cảnh hành động rất hay, tuy nhiên phần tình cảm lãng mạn hơi chán và phức tạp (the romance part was a little dull). Marco không nói nhiều, nhưng một khi anh ấy nói thì đều nói những lời tuyệt vời (when he does, he says wonderful things).",
    questions: [
      {
        qNum: 1,
        question: "1. Which of the followings is from both Margarita’s and Tamika’s reviews?",
        questionVi: "1. Ý kiến nào xuất hiện ở CẢ HAI bài đánh giá của Margarita và Tamika?",
        options: [
          { key: "A", text: "A. I liked the love story. (Chỉ Tamika thích)" },
          { key: "B", text: "B. Marco's character was nothing special. (Chỉ Margarita chê)" },
          { key: "C", text: "C. The adventure parts were good. (Các phần phiêu lưu rất hay - ĐÚNG!)" },
          { key: "D", text: "D. Martha's character doesn't seem very original." }
        ],
        answer: "C",
        explanation: "Margarita khen 'The adventure parts were exciting', Tamika khen cảnh rượt đuổi trên đảo 'really surprising' -> Chọn C."
      },
      {
        qNum: 2,
        question: "2. Which of the followings is true about the book’s content?",
        questionVi: "2. Điều nào ĐÚNG về nội dung cuốn sách?",
        options: [
          { key: "A", text: "A. The novel is about two people getting together. (Cuốn tiểu thuyết kể về hai người đến với nhau - ĐÚNG!)" },
          { key: "B", text: "B. Marco is very talkative. (Sai vì Marco ít nói 'quiet man / doesn't say much')" },
          { key: "C", text: "C. The characters stay in Mexico City. (Sai vì họ đi khắp thế giới 'all over the world')" },
          { key: "D", text: "D. Martha and Marco have ordinary lives. (Sai vì họ bị rượt đuổi trên đảo, trốn trên tàu)" }
        ],
        answer: "A",
        explanation: "Truyện tình cảm về Martha và Marco yêu nhau ('get together / forgave Marco') -> Chọn A."
      },
      {
        qNum: 3,
        question: "3. Which of the following is false about the reviewers’ ideas and options?",
        questionVi: "3. Câu nào SAI về ý kiến của những người đánh giá?",
        options: [
          { key: "A", text: "A. Margarita liked the love story more than the adventure story. (Margarita thích chuyện tình cảm hơn chuyện phiêu lưu - SAI!)" },
          { key: "B", text: "B. Margarita thinks the story would be better without the love story." },
          { key: "C", text: "C. Tamika really likes the author's other books." },
          { key: "D", text: "D. Tamika thinks other people should read the book." }
        ],
        answer: "A",
        explanation: "Margarita thích phần phiêu lưu ('adventure parts were exciting') và chê chuyện tình cảm chán ('love story was dull') -> Câu A nói ngược lại nên A là câu SAI -> Chọn A."
      },
      {
        qNum: 4,
        question: "4. Which of the followings is from both Oliver’s and Mae’s reviews?",
        questionVi: "4. Ý kiến nào có ở CẢ HAI bài đánh giá của Oliver và Mae?",
        options: [
          { key: "A", text: "A. Marco isn't a very interesting character." },
          { key: "B", text: "B. The book doesn't need Marco in it." },
          { key: "C", text: "C. The love story was a bit disappointing. (Câu chuyện tình cảm hơi đáng thất vọng/nhàm chán - ĐÚNG!)" },
          { key: "D", text: "D. The love story was a little confusing." }
        ],
        answer: "C",
        explanation: "Oliver chê chuyện tình 'wasn't very exciting', Mae chê 'the romance part was a little dull' -> Cả hai đều thấy phần tình cảm hơi chán/thất vọng -> Chọn C."
      },
      {
        qNum: 5,
        question: "5. Which of the followings is true?",
        questionVi: "5. Câu nào sau đây là ĐÚNG?",
        options: [
          { key: "A", text: "A. Oliver doesn’t enjoy love stories. (Sai vì Oliver rất thích truyện tình cảm nói chung)" },
          { key: "B", text: "B. Oliver thought Marco was too kind to Martha." },
          { key: "C", text: "C. Mae thinks she'll meet someone like Marco in real life." },
          { key: "D", text: "D. Mae likes what Marco says. (Mae thích những lời Marco nói - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "Mae viết: 'He doesn't say much. However, when he does, he says wonderful things' -> Chọn D."
      }
    ]
  },
  {
    id: "p4_test4",
    title: "Phần 4 - Test 04: Hai sinh viên Sư phạm (Galina Amato & Bruno Silva)",
    quickKey: "1.C - 2.C - 3.B - 4.D - 5.B",
    passage: "Galina Amato:\n• Tell us about yourself: Hi, everyone. I'm Galina, but my friends call me Gallia. I'm Italian, but my mum is from Russia. I'm studying both art and education. I hope to be an art teacher one day. I've done volunteer work teaching children art, but I've never taught at a school before. I really love it here in the US, but I miss spending time with my family. However, I've made some really good friends.\n• How do you feel about this course? I'm very excited about this course – I can't wait to learn more about how to teach! I enjoy spending time with children, although I haven't done much real teaching. I want to meet more experienced teachers, so I can learn from them.\n• What do you do when you're not studying? I do a lot of painting in my flat. I also play guitar in a band with some friends here at the university.\n\nBruno Silva:\n• Tell us about yourself: Hello, I'm Bruno, and I'm from São Paulo, in Brazil. I'm studying education. This is my last year, and I've learnt so much. I live here in São Paulo with my parents and my little sister. My father is a chef at a local restaurant, and my mum works at a hotel. My sister is still at school. She's only 14.\n• How do you feel about this course? I've got a lot of teaching experience, but I'm always interested in learning new ways to do things. As my father says, we never stop learning! I've been teaching primary-school students for five years in Brazil. Most of my students are between seven and ten years old. If I get a degree, I might get a job at a private school.\n• What do you do when you're not studying? I teach English to children in my town after school, and sometimes I help secondary-school students with their homework at a homework help centre at the weekend. I also look after my little sister a lot, because my parents work long hours.",
    passageVi: "(Bài đọc này trùng với bài Galina & Bruno ở Phần 3 - Đề 04!)\n- Cả Galina và Bruno đều đang học khóa học Sư phạm (studying education).\n- Bruno đang học năm cuối (This is my last year), có 5 năm kinh nghiệm dạy tiểu học (nhiều kinh nghiệm dạy học hơn Galina). Ngoài giờ học, Bruno dành nhiều thời gian trông em gái nhỏ vì bố mẹ đi làm nhiều giờ (look after my little sister a lot, because my parents work long hours).",
    questions: [
      {
        qNum: 1,
        question: "1. What kind of course are Galina and Bruno taking?",
        questionVi: "1. Galina và Bruno đang theo học khóa học gì?",
        options: [
          { key: "A", text: "A. an art course" },
          { key: "B", text: "B. a music course" },
          { key: "C", text: "C. an education course (Khóa học sư phạm / giáo dục - ĐÚNG!)" },
          { key: "D", text: "D. a cookery course" }
        ],
        answer: "C",
        explanation: "Galina: 'studying both art and education'; Bruno: 'studying education' -> Điểm chung là 'an education course' -> Chọn C."
      },
      {
        qNum: 2,
        question: "2. Which is false about Galina?",
        questionVi: "2. Câu nào SAI về Galina? (Lưu ý lỗi đề gốc trang 91: cả 4 ý đều đúng trong bài, key trường chọn C)",
        options: [
          { key: "A", text: "A. Galina is from Italy." },
          { key: "B", text: "B. She's studying art and education." },
          { key: "C", text: "C. She wants to teach art. (Key trường chọn C)" },
          { key: "D", text: "D. She doesn’t live with her family." }
        ],
        answer: "C",
        explanation: "LƯU Ý ĐỀ GỐC LỖI: Đề cương PDF trang 91 vẫn giữ câu hỏi 'Which is false about Galina?' dù cả A, B, C, D đều đúng theo bài đọc; đáp án theo key trường là C ('She wants to teach art')."
      },
      {
        qNum: 3,
        question: "3. Which is false about Bruno?",
        questionVi: "3. Câu nào SAI về Bruno?",
        options: [
          { key: "A", text: "A. Bruno is close to his family." },
          { key: "B", text: "B. Bruno has just started university. (Bruno vừa mới bắt đầu học đại học - SAI vì cậu học năm cuối rồi!)" },
          { key: "C", text: "C. Bruno's family works hard." },
          { key: "D", text: "D. Bruno wants to try new things as a teacher." }
        ],
        answer: "B",
        explanation: "Bruno nói 'This is my last year' (Đây là năm cuối của tôi) nên câu B nói mới bắt đầu đại học là SAI -> Chọn B."
      },
      {
        qNum: 4,
        question: "4. Which is true about Bruno?",
        questionVi: "4. Câu nào ĐÚNG về Bruno?",
        options: [
          { key: "A", text: "A. Bruno teaches adults" },
          { key: "B", text: "B. He is going to university so he can open a private school." },
          { key: "C", text: "C. At the weekend he helps children in his town with homework." },
          { key: "D", text: "D. Bruno spends a lot of time babysitting his sister to help his family. (Bruno dành nhiều thời gian trông em gái giúp gia đình - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "'I also look after my little sister a lot, because my parents work long hours' (look after = babysit) -> Chọn D."
      },
      {
        qNum: 5,
        question: "5. Which of the following is a true statement?",
        questionVi: "5. Phát biểu nào sau đây là ĐÚNG?",
        options: [
          { key: "A", text: "A. Bruno lives in a different country where they were born." },
          { key: "B", text: "B. Bruno has more teaching experience than Galina. (Bruno có nhiều kinh nghiệm giảng dạy hơn Galina - ĐÚNG!)" },
          { key: "C", text: "C. Galina works more than Bruno." },
          { key: "D", text: "D. Bruno spends more time with their friends than Galina." }
        ],
        answer: "B",
        explanation: "Bruno đã dạy tiểu học 5 năm ('a lot of teaching experience... five years'), còn Galina chưa từng dạy ở trường ('haven't done much real teaching') -> Chọn B."
      }
    ]
  },
  {
    id: "p4_test5",
    title: "Phần 4 - Test 05: Niềm vui từ việc đọc sách (We get great pleasure from reading)",
    quickKey: "1.D - 2.C - 3.B - 4.A - 5.C",
    passage: "We get great pleasure from reading\nThe more advanced a man is, the greater delight he will find in reading. The ordinary man may think that subjects like philosophy or science are very difficult and that if philosophers and scientists read these subjects, it is not for pleasure.\nBut this is not true. The mathematician finds the same pleasure in his mathematics as the school boy in an adventure story. For both, it is a play of the imagination, a mental recreation and exercise. The pleasure derived from this activity is common to all kinds of reading. But different types of books give us different types of pleasure. First in order of popularity is novel-reading. Novels contain pictures of imaginary people in imaginary situations, and give us an opportunity of escaping into a new world very much like our world and yet different from it. Here we seem to live a new life, and the experience of this new life gives us a thrill of pleasure. Next in order of popularity are travel books, biographies and memoirs. These tell us tales of places we have not seen and of great men in whom we are interested.\nSome of these books are as wonderful as novels, and they have an added value that they are true. Such books give us knowledge, and we also find immense pleasure in knowing details of lands we have not seen and of great men we have only heard of. Reading is one of the greatest enjoyments of life.",
    passageVi: "Chúng ta nhận được niềm vui lớn từ việc đọc sách (pleasure from reading). Người bình thường có thể nghĩ triết học hay khoa học rất khó và các nhà khoa học đọc chúng không phải vì niềm vui. Nhưng điều này KHÔNG ĐÚNG (But this is not true): nhà toán học cũng tìm thấy niềm vui trong toán học giống như cậu học trò đọc truyện phiêu lưu.\nPhổ biến nhất (First in order of popularity) là đọc tiểu thuyết (novel-reading). Tiểu thuyết giúp ta thoát vào một thế giới mới rất giống thế giới của chúng ta nhưng lại khác với nó (like our world and yet different from it -> 'it' = our world). Xếp tiếp theo về độ phổ biến (Next in order of popularity - tức là kém phổ biến hơn tiểu thuyết) là sách du lịch, tiểu sử và hồi ký. Chúng mang lại cho ta niềm vui lớn lao (immense pleasure -> 'immense' = great) khi biết về những vùng đất chưa từng thấy.",
    questions: [
      {
        qNum: 1,
        question: "1. What does the passage mainly discuss?",
        questionVi: "1. Đoạn văn chủ yếu thảo luận về điều gì?",
        options: [
          { key: "A", text: "A. Different types of books" },
          { key: "B", text: "B. Different kinds of reading" },
          { key: "C", text: "C. Reading as an exercise for the brain" },
          { key: "D", text: "D. Reading as a pleasurable activity (Đọc sách là một hoạt động mang lại niềm vui thích - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "Ngay tiêu đề bài đọc là 'We get great pleasure from reading' và toàn bài nói về 'pleasure/delight/enjoyment' từ việc đọc sách -> Chọn D."
      },
      {
        qNum: 2,
        question: "2. According to paragraph 1, which of the following is NOT true?",
        questionVi: "2. Theo đoạn 1, điều nào sau đây KHÔNG ĐÚNG?",
        options: [
          { key: "A", text: "A. Ordinary people may think that philosophy and science are difficult." },
          { key: "B", text: "B. Reading about mathematics is mentally entertaining for a mathematician." },
          { key: "C", text: "C. Philosophers and scientists do not read for pleasure. (Các nhà triết học và khoa học không đọc sách vì niềm vui - SAI!)" },
          { key: "D", text: "D. A more advanced person takes greater pleasure in reading." }
        ],
        answer: "C",
        explanation: "Bài đọc nói người thường nghĩ nhà khoa học không đọc vì niềm vui, 'But this is NOT true' -> Câu C là câu KHÔNG ĐÚNG -> Chọn C."
      },
      {
        qNum: 3,
        question: "3. The word “it” in paragraph 2 refers to",
        questionVi: "3. Từ 'it' (in đậm ở đoạn 2: 'like our world and yet different from it') chỉ cái gì?",
        options: [
          { key: "A", text: "A. a new life" },
          { key: "B", text: "B. our world (Thế giới của chúng ta - ĐÚNG!)" },
          { key: "C", text: "C. an opportunity" },
          { key: "D", text: "D. a thrill of pleasure" }
        ],
        answer: "B",
        explanation: "'a new world very much like our world and yet different from it' (giống thế giới của chúng ta nhưng lại khác với nó) -> 'it' thay cho 'our world' -> Chọn B."
      },
      {
        qNum: 4,
        question: "4. The word “immense” in paragraph 3 is closest in meaning to",
        questionVi: "4. Từ 'immense' (to lớn, mênh mông) trong đoạn 3 gần nghĩa nhất với từ nào?",
        options: [
          { key: "A", text: "A. great (To lớn, tuyệt vời - ĐÚNG!)" },
          { key: "B", text: "B. limited (Hạn chế)" },
          { key: "C", text: "C. personal (Cá nhân)" },
          { key: "D", text: "D. controlled (Bị kiểm soát)" }
        ],
        answer: "A",
        explanation: "immense pleasure = great pleasure (niềm vui to lớn) -> Chọn A."
      },
      {
        qNum: 5,
        question: "5. According to the passage, travel books, biographies and memoirs",
        questionVi: "5. Theo bài đọc, sách du lịch, tiểu sử và hồi ký thì:",
        options: [
          { key: "A", text: "A. are wonderful novels" },
          { key: "B", text: "B. tell stories of well-known places" },
          { key: "C", text: "C. are less popular than novels (Ít phổ biến hơn tiểu thuyết - ĐÚNG!)" },
          { key: "D", text: "D. are more valuable than novels" }
        ],
        answer: "C",
        explanation: "'First in order of popularity is novel-reading... Next in order of popularity are travel books, biographies and memoirs' (Đứng thứ nhất là tiểu thuyết, đứng tiếp theo mới là sách du lịch/tiểu sử -> ít phổ biến hơn tiểu thuyết) -> Chọn C."
      }
    ]
  },
  {
    id: "p4_test6",
    title: "Phần 4 - Test 06: Phương pháp học của học sinh thành công (Successful students)",
    quickKey: "1.D - 2.B - 3.A - 4.B - 5.C",
    passage: "Successful students\nSuccessful students often do the followings while studying. First, they have an overview before reading. Next, they look for important information and pay greater attention to it (which often needs jumping forward or backward to process information). They also relate important points to one another. Also, they activate and use their prior knowledge. When they realize that their understanding is not good, they do not wait to change strategies. Last, they can monitor understanding and take an action to correct or 'fix up' mistakes in comprehension.\nConversely, students with low academic achievement often demonstrate ineffective study skills. They tend to assume a passive role, in learning and rely on others (e.g., teachers, parents) to monitor their studying, for example, low-achieving students often do not monitor their understanding of content; they may not be aware of the purpose of studying; and they show little evidence of looking back, or employing 'fix-up' strategies to fix understanding problems.\nChildren with learning disabilities do not plan and judge the quality of their studying. Their studying may be disorganized... Unlike good studiers who employ a variety of study skills in a flexible yet purposeful manner, low-achieving students use a restricted range of study skills. They cannot explain why good study strategies are important for learning; and they tend to use the same, often ineffective study approach for all learning tasks, ignoring task content, structure or difficulty.",
    passageVi: "Bài đọc so sánh cách học hiệu quả và không hiệu quả (Effective and ineffective ways of learning).\n- Học sinh thành công: xem tổng quan trước khi đọc, tìm thông tin quan trọng, kích hoạt và sử dụng kiến thức đã có từ trước (prior knowledge -> 'prior' = earlier). Khi thấy chưa hiểu bài, họ đổi chiến lược ngay và sử dụng đa dạng các kỹ năng học tập (employ a variety of study skills = various study skills).\n- Ngược lại, học sinh có kết quả thấp (low-achieving students) thường đóng vai trò thụ động (passive role) và phụ thuộc vào người khác như thầy cô, bố mẹ để giám sát việc học (rely on others to monitor their studying). Ở câu cuối: 'low-achieving students use a restricted range of study skills. They cannot explain...' -> Từ 'They' chỉ 'low-achieving students'.",
    questions: [
      {
        qNum: 1,
        question: "1. What is the topic of the passage?",
        questionVi: "1. Chủ đề chính của toàn bộ bài đọc là gì?",
        options: [
          { key: "A", text: "A. Successful and low-academic achieving students" },
          { key: "B", text: "B. Successful learners and their learning strategies" },
          { key: "C", text: "C. Study skills for high school students" },
          { key: "D", text: "D. Effective and ineffective ways of learning (Các phương pháp học tập hiệu quả và không hiệu quả - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "Bài văn phân tích các phương pháp học tập hiệu quả của học sinh giỏi và cách học kém hiệu quả của học sinh yếu -> Chọn D."
      },
      {
        qNum: 2,
        question: "2. The word “prior” in the first paragraph is closest meaning to………….",
        questionVi: "2. Từ 'prior' (trước đó) trong đoạn 1 gần nghĩa nhất với từ nào?",
        options: [
          { key: "A", text: "A. important" },
          { key: "B", text: "B. earlier (Trước đó / sớm hơn - ĐÚNG!)" },
          { key: "C", text: "C. forward" },
          { key: "D", text: "D. good" }
        ],
        answer: "B",
        explanation: "prior knowledge = kiến thức đã có từ trước (earlier) -> Chọn B."
      },
      {
        qNum: 3,
        question: "3. According to the passage, what can be learnt about passive students?",
        questionVi: "3. Theo bài đọc, có thể biết điều gì về những học sinh thụ động (passive students)?",
        options: [
          { key: "A", text: "A. They depend on other people to organize their learning. (Họ phụ thuộc vào người khác như giáo viên, bố mẹ để giám sát việc học - ĐÚNG!)" },
          { key: "B", text: "B. They are slow in their studying" },
          { key: "C", text: "C. They monitor their understanding" },
          { key: "D", text: "D. They know the purpose of studying" }
        ],
        answer: "A",
        explanation: "'assume a passive role in learning and rely on others (teachers, parents) to monitor their studying' (rely on = depend on) -> Chọn A."
      },
      {
        qNum: 4,
        question: "4. In compared with low-achieving students, successful students use………….",
        questionVi: "4. So với học sinh yếu, học sinh thành công sử dụng:",
        options: [
          { key: "A", text: "A. aimless study techniques" },
          { key: "B", text: "B. various study skills (Đa dạng các kỹ năng học tập - ĐÚNG!)" },
          { key: "C", text: "C. restricted strategies" },
          { key: "D", text: "D. inflexible study ways" }
        ],
        answer: "B",
        explanation: "'good studiers who employ a variety of study skills' (a variety of = various) -> Chọn B."
      },
      {
        qNum: 5,
        question: "5. The underlined pronoun “They” in the last sentence refers to ………….",
        questionVi: "5. Đại từ 'They' ở câu cuối cùng chỉ đối tượng nào?",
        options: [
          { key: "A", text: "A. study strategies" },
          { key: "B", text: "B. study skills" },
          { key: "C", text: "C. low-achieving students (Những học sinh có kết quả học tập thấp - ĐÚNG!)" },
          { key: "D", text: "D. good studiers" }
        ],
        answer: "C",
        explanation: "Câu ngay trước đó: '...low-achieving students use a restricted range of study skills. They cannot explain...' -> 'They' thay cho 'low-achieving students' -> Chọn C."
      }
    ]
  },
  {
    id: "p4_test7",
    title: "Phần 4 - Test 07: Tàu Apollo 11 đổ bộ Mặt Trăng (Apollo 11 Moon Landing)",
    quickKey: "1.C - 2.C - 3.C - 4.B - 5.C",
    passage: "Just two months after the flight of Apollo 10, the Apollo 11 astronauts made their historic landing on the surface of the Moon. This momentous trip for humanity also provided scientists with an abundance of material for study; from rock and soil samples brought back from the Moon, scientists have been able to determine much about the composition of the Moon (as well as to draw inferences about the development of the Moon from its composition).\nThe Moon soil that came back on Apollo 11 contains small bits of rock and glass which were probably ground from larger rocks when meteors impacted with the surface of the Moon. The bits of glass are spherical in shape and constitute approximately half of the Moon soil. Scientists found no trace of animal or plant life in this soil.\nIn addition to the Moon soil, astronauts gathered two basic types of rocks from the surface of the Moon: Basalt and breccia. Basalt is a cooled and hardened volcanic lava common to the Earth. Since Basalt is formed under extremely high temperatures, the presence of this type of rock is an indication that the temperature of the Moon was once extremely hot. Breccia, the other kind of rock brought back by the astronauts, was formed during the impact of falling objects on the surface of the Moon. It consists of small pieces of rock compressed together by the force of impact. Gases such as hydrogen and helium were found in some of the rocks, and scientists believe that these gases were carried to the Moon by the solar wind, the streams of gases that are constantly emitted by the Sun.",
    passageVi: "Chỉ 2 tháng sau chuyến bay Apollo 10, các phi hành gia Apollo 11 đã hạ cánh lịch sử xuống bề mặt Mặt Trăng. Chuyến đi cung cấp nhiều mẫu đá và đất giúp các nhà khoa học khám phá ra nhiều điều về cấu tạo và sự phát triển của Mặt Trăng.\nĐất Mặt Trăng (Moon soil) chứa những mảnh đá nhỏ và thủy tinh (small bits of rock and glass). Các nhà khoa học KHÔNG tìm thấy dấu vết nào của động vật hay thực vật (no trace of animal or plant life).\nNgoài đất, phi hành gia mang về 2 loại đá: đá Basalt (dung nham núi lửa nguội đi) và đá Breccia (được tạo thành do va chạm của thiên thạch). Nó (It = Breccia) bao gồm các mảnh đá nhỏ bị nén lại với nhau. Các luồng khí liên tục được phát ra / phóng ra (emitted = sent out) bởi Mặt Trời.",
    questions: [
      {
        qNum: 1,
        question: "1. The author's purpose in this passage is to",
        questionVi: "1. Mục đích của tác giả trong đoạn văn này là để:",
        options: [
          { key: "A", text: "A. demonstrate the difference between basalt and breccia" },
          { key: "B", text: "B. explain some of the things learned from space flights" },
          { key: "C", text: "C. describe some rock and soil samples (Mô tả một số mẫu đá và đất mang về từ Mặt Trăng - ĐÚNG!)" },
          { key: "D", text: "D. propose a new theory about the creation of the Moon" }
        ],
        answer: "C",
        explanation: "Theo chuẩn TOEFL của bài Apollo 11, toàn bài tập trung mô tả cấu tạo của mẫu đất (Moon soil) và hai loại đá (basalt và breccia) được các phi hành gia mang về -> Chọn C."
      },
      {
        qNum: 2,
        question: "2. What does the word “It” refers to?",
        questionVi: "2. Từ 'It' trong đoạn 3 ('Breccia, the other kind of rock... It consists of small pieces of rock') chỉ cái gì?",
        options: [
          { key: "A", text: "A. the impact" },
          { key: "B", text: "B. the surface" },
          { key: "C", text: "C. breccia (Loại đá Breccia - ĐÚNG!)" },
          { key: "D", text: "D. the Moon" }
        ],
        answer: "C",
        explanation: "Câu trước đang định nghĩa đá 'Breccia', câu sau 'It consists of...' giải thích cấu tạo của đá Breccia -> Chọn C."
      },
      {
        qNum: 3,
        question: "3. According to the passage, what does Moon soil consist of?",
        questionVi: "3. Theo bài đọc, đất Mặt Trăng bao gồm những gì?",
        options: [
          { key: "A", text: "A. Large chunks of volcanic lava" },
          { key: "B", text: "B. Streams of gases." },
          { key: "C", text: "C. Tiny pieces of stones and glass. (Những mảnh đá nhỏ và thủy tinh - ĐÚNG!)" },
          { key: "D", text: "D. Hydrogen and helium." }
        ],
        answer: "C",
        explanation: "'The Moon soil... contains small bits of rock and glass' (small bits of rock and glass = tiny pieces of stones and glass) -> Chọn C."
      },
      {
        qNum: 4,
        question: "4. The word 'emitted' in the last paragraph is closest in meaning to",
        questionVi: "4. Từ 'emitted' (phát ra, tỏa ra) ở đoạn cuối gần nghĩa nhất với:",
        options: [
          { key: "A", text: "A. vaporized" },
          { key: "B", text: "B. sent out (Phóng ra / phát ra - ĐÚNG!)" },
          { key: "C", text: "C. separated" },
          { key: "D", text: "D. set off" }
        ],
        answer: "B",
        explanation: "emitted by the Sun = sent out by the Sun (được Mặt Trời phóng/phát ra) -> Chọn B."
      },
      {
        qNum: 5,
        question: "5. Which of the following was NOT brought back to the Earth by the astronauts?",
        questionVi: "5. Thứ nào sau đây KHÔNG được các phi hành gia mang về Trái Đất?",
        options: [
          { key: "A", text: "A. soil (Đất)" },
          { key: "B", text: "B. breccia (Đá breccia)" },
          { key: "C", text: "C. plant life (Sự sống thực vật - ĐÚNG vì không có dấu vết thực vật trên Mặt Trăng!)" },
          { key: "D", text: "D. basalt (Đá basalt)" }
        ],
        answer: "C",
        explanation: "'Scientists found no trace of animal or plant life in this soil' (Không hề có thực vật) -> Chọn C."
      }
    ]
  },
  {
    id: "p4_test8",
    title: "Phần 4 - Test 08: Cuộc đời và thơ ca của Marianne Moore (Marianne Moore)",
    quickKey: "1.C - 2.D - 3.D - 4.B - 5.B",
    passage: "Marianne Moore\nMarianne Moore (1887-1972) once said that her writing could be called poetry only because there was no other name for it. Indeed, her poems appear to be extremely compressed essays that happen to be printed in jagged lines on the page. Her subjects were varied: animals, laborers, artists, and the craft of poetry. From her general reading came quotations that she found striking or insightful. She included these in her poems, scrupulously enclosed in quotation marks, and sometimes identified in footnotes. Of this practice, she wrote, 'Why many quotation marks?' I am asked ... When a thing has been so well that it could not be said better, why paraphrase it? Hence, my writing is, if not a cabinet of fossils, a kind of collection of flies in amber.\nMarianne Moore grew up in Kirkwood, Missouri, near St. Louis. After graduation from Bryn Mawr College in 1909, she taught commercial subjects at the Indian School in Carlisle, Pennsylvania. Later she became a librarian in New York City. During the 1920’s she was editor of The Dial, an important literary magazine of the period. She lived quietly all her life, mostly in Brooklyn, New York. She spent a lot of time at the Bronx Zoo, fascinated by animals.\nHer first book of poems was published in London in 1921 by a group of friends associated with the Imagist movement. From that time on her poetry has been read with interest by succeeding generations of poets and readers. In 1952 she was awarded the Pulitzer Prize for her Collected Poems. She wrote that she did not write poetry for money or fame. To earn a living is needful, but it can be done in routine ways.",
    passageVi: "Bài văn viết về cuộc đời và sự nghiệp sáng tác của nhà thơ Marianne Moore (1887-1972).\n- Chủ đề thơ của bà rất đa dạng: động vật (animals), người lao động (laborers = workers), nghệ sĩ (artists) và nghệ thuật thơ ca. (Lưu ý: bà chỉ ví von cách dùng trích dẫn của mình như 'tủ đựng hóa thạch - cabinet of fossils' chứ không viết về hóa thạch!).\n- Bà sống lặng lẽ cả đời, phần lớn thời gian ở Brooklyn, New York (mostly in Brooklyn, New York).\n- Từ năm 1921 trở đi, thơ của bà được đọc với sự thích thú bởi các thế hệ kế tiếp / tương lai (succeeding generations -> 'succeeding' = future).\n- Bà viết: 'Kiếm sống là việc cần thiết, nhưng việc đó có thể làm bằng những cách thông thường' (To earn a living is needful, but it can be done in routine ways -> 'it' = earning a living).",
    questions: [
      {
        qNum: 1,
        question: "1. What is the passage mainly about?",
        questionVi: "1. Đoạn văn chủ yếu nói về điều gì?",
        options: [
          { key: "A", text: "A. Essayists and poets of the 1920's." },
          { key: "B", text: "B. The use of quotations in poetry." },
          { key: "C", text: "C. Marianne Moore's life and work. (Cuộc đời và sự nghiệp của Marianne Moore - ĐÚNG!)" },
          { key: "D", text: "D. The influence of the Imagists on Marianne Moore" }
        ],
        answer: "C",
        explanation: "Toàn bộ 3 đoạn giới thiệu phong cách thơ, tiểu sử cuộc đời và các tác phẩm của Marianne Moore -> Chọn C."
      },
      {
        qNum: 2,
        question: "2. According to the passage, Moore wrote about all of the following EXCEPT",
        questionVi: "2. Theo bài đọc, Moore đã viết về tất cả các chủ đề sau NGOẠI TRỪ:",
        options: [
          { key: "A", text: "A. artists (Nghệ sĩ)" },
          { key: "B", text: "B. workers (Người lao động = laborers)" },
          { key: "C", text: "C. animals (Động vật)" },
          { key: "D", text: "D. fossils (Hóa thạch - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "'Her subjects were varied: animals, laborers, artists, and the craft of poetry' -> Không viết về fossils -> Chọn D."
      },
      {
        qNum: 3,
        question: "3. Where did Moore spend most of her adult life?",
        questionVi: "3. Moore đã sống phần lớn cuộc đời trưởng thành ở đâu?",
        options: [
          { key: "A", text: "A. In Carlisle" },
          { key: "B", text: "B. In Kirkwood" },
          { key: "C", text: "C. In Los Angeles" },
          { key: "D", text: "D. In Brooklyn (Ở Brooklyn, New York - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "'She lived quietly all her life, mostly in Brooklyn, New York' -> Chọn D."
      },
      {
        qNum: 4,
        question: "4. The word “it” in the third paragraph refers to",
        questionVi: "4. Từ 'it' ở đoạn 3 ('To earn a living is needful, but it can be done in routine ways') chỉ cái gì?",
        options: [
          { key: "A", text: "A. writing poetry" },
          { key: "B", text: "B. earning a living (Việc kiếm sống - ĐÚNG!)" },
          { key: "C", text: "C. becoming famous" },
          { key: "D", text: "D. attracting readers" }
        ],
        answer: "B",
        explanation: "'To earn a living is needful, but it can be done...' -> 'it' thay cho 'To earn a living' -> Chọn B."
      },
      {
        qNum: 5,
        question: "5. The word 'succeeding' in the last paragraph is closest in meaning to",
        questionVi: "5. Từ 'succeeding' (trong cụm 'succeeding generations' - các thế hệ kế tiếp) gần nghĩa nhất với:",
        options: [
          { key: "A", text: "A. successful" },
          { key: "B", text: "B. future (Tương lai / tiếp theo - ĐÚNG!)" },
          { key: "C", text: "C. accomplishing" },
          { key: "D", text: "D. previous" }
        ],
        answer: "B",
        explanation: "succeeding generations = future generations (các thế hệ mai sau / kế tiếp) -> Chọn B."
      }
    ]
  },
  {
    id: "p4_test9",
    title: "Phần 4 - Test 09: Chúng tôi đã mua một sở thú (We Bought a Zoo - Benjamin Mee)",
    quickKey: "1.B - 2.C - 3.B - 4.D - 5.A",
    passage: "In March 2005, Benjamin Mee received a letter from his sister. Inside was an advertisement for a house that was for sale. It was a house with a zoo full of animals in its garden.\nEarlier that year, Benjamin's father had died and his mother was living alone in a large house in London, which she was trying to sell for £1.2 million, the same price as the zoo. Benjamin, who was living in France with his wife and two children, thought that it would be wonderful for his family to sell his mother's house and buy the zoo so that they could all live together and take care of each other.\nSurprisingly, his family agreed. Benjamin's mother was very generous and happy to buy the zoo after selling her house... Benjamin's wife was more anxious. She was very ill and didn't want to change her life, but Benjamin said that it would help her and the children think about something else.\nUnfortunately, buying the zoo was quite difficult, but Benjamin was patient and confident, and after a year of trying, in October 2006, they did it. But four days after the family moved into the zoo, there was a disaster. A jaguar, a large black cat, had escaped... Then while they were doing the repairs, Benjamin's wife died.\nOn 7 July 2007, the zoo opened and the first visitors came to see the animals... In 2008, he wrote a book called We Bought a Zoo, which became very popular. A Hollywood producer read the story and decided to make a film about it, and in 2012, the film was released and the money Benjamin earned from it helped to pay the bills and keep the zoo open.",
    passageVi: "Đầu năm 2005, bố của Benjamin qua đời, mẹ ông sống một mình ở London còn vợ ông thì đang ốm nặng. Benjamin nghĩ sẽ thật tuyệt nếu bán nhà của mẹ và mua sở thú để cả đại gia đình có thể sống cùng nhau và chăm sóc lẫn nhau trong giai đoạn khó khăn (live together and take care of each other).\nVợ của Benjamin lo lắng hơn (more anxious -> 'anxious' = worried) vì bà đang bị bệnh nặng.\nViệc mua sở thú khá khó khăn nhưng sau 1 năm nỗ lực, vào tháng 10/2006, họ đã làm được điều đó (they did it -> 'it' = buying the zoo).\nNăm 2008 ông viết cuốn sách tên là 'We Bought a Zoo' (Chúng tôi đã mua một sở thú). Một nhà sản xuất Hollywood đã dựng thành phim vào năm 2012, và số tiền Benjamin kiếm được từ bộ phim đã giúp trang trải hóa đơn và duy trì hoạt động của sở thú (pay the bills and keep the zoo open).",
    questions: [
      {
        qNum: 1,
        question: "1. Why did Benjamin want to buy the zoo?",
        questionVi: "1. Tại sao Benjamin muốn mua sở thú?",
        options: [
          { key: "A", text: "A. He had always wanted to work with animals." },
          { key: "B", text: "B. He wanted to bring his family closer at a difficult time. (Ông muốn gắn kết gia đình bên nhau trong giai đoạn khó khăn - ĐÚNG!)" },
          { key: "C", text: "C. His mother was a zoo keeper." },
          { key: "D", text: "D. Benjamin's father had died and his mother was living alone in a large house in London." }
        ],
        answer: "B",
        explanation: "Bố vừa mất, vợ ốm nặng, ông muốn mua sở thú 'so that they could all live together and take care of each other' -> Chọn B."
      },
      {
        qNum: 2,
        question: "2. What does the word “anxious” in paragraph 3, line 4, mean?",
        questionVi: "2. Từ 'anxious' (lo âu, lo lắng) ở đoạn 3 có nghĩa là gì?",
        options: [
          { key: "A", text: "A. Enjoyable" },
          { key: "B", text: "B. Patient" },
          { key: "C", text: "C. Worried (Lo lắng - ĐÚNG!)" },
          { key: "D", text: "D. Generous" }
        ],
        answer: "C",
        explanation: "anxious = worried (lo lắng) -> Chọn C."
      },
      {
        qNum: 3,
        question: "3. “…..in October 2006, they did it” – “it” refers to:",
        questionVi: "3. Cụm 'they did it' ở đoạn 4 - từ 'it' chỉ việc gì?",
        options: [
          { key: "A", text: "A. The zoo." },
          { key: "B", text: "B. buying the zoo (Việc mua sở thú - ĐÚNG!)" },
          { key: "C", text: "C. A disaster" },
          { key: "D", text: "D. The year 2006" }
        ],
        answer: "B",
        explanation: "'Unfortunately, buying the zoo was quite difficult... after a year of trying, in October 2006, they did it' -> 'it' là 'buying the zoo' -> Chọn B."
      },
      {
        qNum: 4,
        question: "4. How did the Hollywood film help Benjamin and the zoo?",
        questionVi: "4. Bộ phim Hollywood đã giúp Benjamin và sở thú như thế nào?",
        options: [
          { key: "A", text: "A. Lots of people visited the zoo after they saw the film." },
          { key: "B", text: "B. Benjamin wrote a book about it in 2008." },
          { key: "C", text: "C. The Hollywood film producer helped him to keep the zoo." },
          { key: "D", text: "D. The money he got from the film helped to run the zoo. (Số tiền ông nhận được từ bộ phim giúp duy trì hoạt động sở thú - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "'the money Benjamin earned from it helped to pay the bills and keep the zoo open' -> Chọn D."
      },
      {
        qNum: 5,
        question: "5. What is the most suitable title for the article?",
        questionVi: "5. Tiêu đề phù hợp nhất cho bài báo này là gì?",
        options: [
          { key: "A", text: "A. We bought a zoo. (Chúng tôi đã mua một sở thú - ĐÚNG!)" },
          { key: "B", text: "B. Benjamin Mee’s life and the zoo." },
          { key: "C", text: "C. The Mee and the zoo." },
          { key: "D", text: "D. How we bought a zoo." }
        ],
        answer: "A",
        explanation: "'We Bought a Zoo' chính là tên cuốn sách và bộ phim nổi tiếng về câu chuyện này -> Chọn A."
      }
    ]
  },
  {
    id: "p4_test10",
    title: "Phần 4 - Test 10: Vai trò của người cha xưa và nay (Fathers these days)",
    quickKey: "1.B - 2.B - 3.C - 4.A - 5.D",
    passage: "In the past, fathers earned money and mothers looked after the children. Fathers taught their sons how to play football and encouraged their children to work hard and get a good job. Mothers cooked and cleaned the home. Fathers did not dress or feed the children.\nToday's fathers, however, are far happier to try and be good parents and want to be closer to their children. They like playing with the kids and preparing meals for them. They are still not totally sure about babies.\nWhen I talked to new fathers, I found many did not think it was easy to look after very young babies. They are not always sure what to do and need more help from friends and family. Getting involved early is essential for men to do the many tasks of fatherhood in a good way. This is why paternity leave is important so that men are with the baby from the beginning.\nBeing a father changes men. Australian men in my research believed there was a defined traditional type of man. Men felt that they must be strong and never show that they can't do something. Men in one study said their children had made them better men and helped them understand themselves better.\nA father can bring many benefits to children, talking to them about the outside world of work, money, sport and adventure. Research has found that when their father takes an interest in them, kids' school results are better and they are less likely to have problems.",
    passageVi: "Trong quá khứ, người cha chỉ đi kiếm tiền còn người mẹ chăm con, người cha không mặc quần áo hay đút cho con ăn. Tuy nhiên các ông bố ngày nay muốn gần gũi con hơn, trực tiếp chơi với con và nấu bữa ăn cho con (More hands-on = trực tiếp bắt tay vào chăm con).\nKhi tôi nói chuyện với những người mới làm cha (new fathers), họ thấy chăm trẻ sơ sinh không dễ. Họ (They = New fathers) không phải lúc nào cũng biết phải làm gì. Việc tham gia chăm con từ sớm (Getting involved early) là yếu tố cốt lõi để làm tốt thiên chức làm cha.\nNgười cha mang lại nhiều lợi ích cho con cái bằng cách trò chuyện với con về thế giới bên ngoài (talking to them about the outside world of work, money, sport and adventure). Toàn bài viết nói về những thay đổi trong vai trò làm cha ngày nay (The changes in paternity these days).",
    questions: [
      {
        qNum: 1,
        question: "1. Fathers these days are…",
        questionVi: "1. Những người cha ngày nay thì...",
        options: [
          { key: "A", text: "A. More distant (Xa cách hơn)" },
          { key: "B", text: "B. More hands-on (Trực tiếp tham gia chăm sóc con nhiều hơn - ĐÚNG!)" },
          { key: "C", text: "C. Younger" },
          { key: "D", text: "D. Happier" }
        ],
        answer: "B",
        explanation: "Ngày nay các ông bố trực tiếp chơi và nấu ăn cho con ('playing with the kids and preparing meals for them') = 'More hands-on' -> Chọn B."
      },
      {
        qNum: 2,
        question: "2. One of the keys to good parenting is….",
        questionVi: "2. Một trong những chìa khóa để làm cha mẹ tốt là...",
        options: [
          { key: "A", text: "A. Being supportive" },
          { key: "B", text: "B. Getting involved early (Tham gia chăm con ngay từ sớm - ĐÚNG!)" },
          { key: "C", text: "C. Reading the research" },
          { key: "D", text: "D. Do many tasks of parenting." }
        ],
        answer: "B",
        explanation: "'Getting involved early is essential for men to do the many tasks of fatherhood in a good way' -> Chọn B."
      },
      {
        qNum: 3,
        question: "3. Fathers can have a good influence on their children by…",
        questionVi: "3. Người cha có thể tạo ảnh hưởng tốt lên con cái bằng cách...",
        options: [
          { key: "A", text: "A. Being distant." },
          { key: "B", text: "B. Demanding good school results." },
          { key: "C", text: "C. Talking about the outside world. (Trò chuyện với con về thế giới bên ngoài - ĐÚNG!)" },
          { key: "D", text: "D. Help the children keep away from problems at school." }
        ],
        answer: "C",
        explanation: "'A father can bring many benefits to children, talking to them about the outside world' -> Chọn C."
      },
      {
        qNum: 4,
        question: "4. “They are not always sure what to do…”. “They” refers to:",
        questionVi: "4. Từ 'They' trong câu 'They are not always sure what to do' chỉ ai?",
        options: [
          { key: "A", text: "A. New fathers (Những người mới làm cha - ĐÚNG!)" },
          { key: "B", text: "B. Young babies" },
          { key: "C", text: "C. Friends and family" },
          { key: "D", text: "D. Many tasks" }
        ],
        answer: "A",
        explanation: "Câu trước: 'When I talked to new fathers, I found many did not think it was easy... They are not always sure...' -> Chọn A."
      },
      {
        qNum: 5,
        question: "5. The article is about:",
        questionVi: "5. Bài báo này viết về chủ đề gì?",
        options: [
          { key: "A", text: "A. Paternity in the past" },
          { key: "B", text: "B. Why men want to look after the children." },
          { key: "C", text: "C. The children’s benefits of being distant from their fathers." },
          { key: "D", text: "D. The changes in paternity these days. (Những sự thay đổi trong vai trò làm cha ngày nay - ĐÚNG!)" }
        ],
        answer: "D",
        explanation: "Bài báo đối chiếu người cha trong quá khứ và sự thay đổi tích cực của người cha ngày nay -> Chọn D."
      }
    ]
  }
];

// ==================== PHẦN 5: 10 ĐỀ ĐIỀN TỪ VÀO ĐOẠN VĂN (100 CÂU - 10 ĐIỂM) ====================
const READING_PART5_TESTS = [
  {
    id: "p5_test1",
    title: "Phần 5 - Test 01: Họa sĩ nhí 11 tuổi (The 11-year-old artist - Daniel Johnson)",
    quickKey: "1.B (an) | 2.B (where) | 3.C (since) | 4.A (at) | 5.B (special) | 6.C (attention) | 7.C (sale) | 8.A (amounts) | 9.C (make) | 10.A (childhood)",
    passage: "Daniel Johnson is (1) ……………… 11-year-old artist. Recently, one of his paintings was sold for £30,000. The painting shows a winter snow scene near his home in Scotland, (2) ……………… the young artist has lived all his life. Daniel has been an artist (3) ……………… he first started painting scenes of nature on a family holiday (4) ……………… the age of 5. His abilities were quickly recognised by his parents and when his pictures were shown to art experts, they agreed the boy had something (5) ……… .\nA local artist gave Daniel lessons and he learned fast, and got a lot of (6) …… from the media. When his paintings go on (7) ………, they are bought for very large (8) ……. of money by people from places like the USA and South Africa. Daniel's parents have known for a long time that they need to (9) ……………… sure that he has a normal (10) ……….. Daniel has always loved football, and has been a member of the school football team for several years.",
    passageVi: "Daniel Johnson là một (1. an - đứng trước eleven bắt đầu bằng nguyên âm e) họa sĩ 11 tuổi. Bức tranh vẽ cảnh tuyết gần nhà cậu ở Scotland, nơi mà (2. where - chỉ nơi chốn) cậu đã sống cả đời. Daniel đã là họa sĩ kể từ khi (3. since - đi với hiện tại hoàn thành 'has been') cậu bắt đầu vẽ ở độ tuổi lên 5 (4. at -> at the age of 5). Các chuyên gia đồng ý cậu có điều gì đó đặc biệt (5. special - tính từ đứng sau something). Cậu nhận được nhiều sự chú ý (6. attention) từ truyền thông. Khi tranh của cậu được mở bán (7. sale -> go on sale), chúng được mua với khoản tiền rất lớn (8. amounts -> large amounts of money). Bố mẹ cậu cần đảm bảo chắc chắn (9. make -> make sure) rằng cậu có một tuổi thơ (10. childhood) bình thường.",
    questions: [
      { qNum: 1, options: ["A. a", "B. an", "C. the", "D. no article"], answer: "B", explanation: "Số 11 đọc là 'eleven' bắt đầu bằng nguyên âm /ɪ/ nên dùng mạo từ 'an' -> Chọn B." },
      { qNum: 2, options: ["A. which", "B. where", "C. that", "D. to whom"], answer: "B", explanation: "Thay thế cho địa điểm 'Scotland, where the young artist has lived' (nơi mà...) -> Chọn B." },
      { qNum: 3, options: ["A. when", "B. during", "C. since", "D. while"], answer: "C", explanation: "Trước có Hiện tại hoàn thành ('has been'), sau có Quá khứ đơn ('started') -> Dùng 'since' (kể từ khi) -> Chọn C." },
      { qNum: 4, options: ["A. at", "B. in", "C. to", "D. of"], answer: "A", explanation: "Cụm cố định: 'at the age of 5' (ở độ tuổi lên 5) -> Chọn A." },
      { qNum: 5, options: ["A. speciality", "B. special", "C. specialize", "D. specially"], answer: "B", explanation: "Đại từ bất định 'something' + Tính từ -> 'something special' (điều gì đó đặc biệt) -> Chọn B." },
      { qNum: 6, options: ["A. aim", "B. purpose", "C. attention", "D. challenge"], answer: "C", explanation: "Nhận được nhiều sự chú ý từ truyền thông -> 'got a lot of attention from the media' -> Chọn C." },
      { qNum: 7, options: ["A. sell", "B. bought", "C. sale", "D. purchase"], answer: "C", explanation: "Cụm cố định: 'go on sale' (được bày bán) -> Chọn C." },
      { qNum: 8, options: ["A. amounts", "B. lots", "C. plenty", "D. much"], answer: "A", explanation: "Cụm cố định: 'large amounts of money' (khoản tiền lớn - sau 'very large' không dùng lots/plenty/much) -> Chọn A." },
      { qNum: 9, options: ["A. assert", "B. claim", "C. make", "D. be"], answer: "C", explanation: "Cụm cố định: 'make sure' (đảm bảo chắc chắn) -> Chọn C." },
      { qNum: 10, options: ["A. childhood", "B. childish", "C. childlike", "D. children"], answer: "A", explanation: "Một tuổi thơ bình thường -> 'a normal childhood' -> Chọn A." }
    ]
  },
  {
    id: "p5_test2",
    title: "Phần 5 - Test 02: Cựu Đệ nhất Phu nhân Michelle Obama (Michelle Obama)",
    quickKey: "1.A (in) | 2.C (lived) | 3.D (use to) | 4.A (However) | 5.B (second) | 6.D (earn) | 7.C (place) | 8.B (where) | 9.A (got) | 10.B (famous)",
    passage: "Michelle LaVaughn Robinson was born (1) ……………… 1964 in Chicago, USA. She has a brother, Craig, who is older than her and the family (2) ……………… in a one-bedroom apartment in Chicago. They were a happy family but they didn’t (3) ……………… have a lot of money. (4) ………………, the Robinson children learned two things from their parents: the first was that you must do the best you can in school and the (5) ……………… was that it's more important to work hard than to (6) ……………… a lot of money.\nSo, Michelle used to work hard every day and got a (7) ……………… at Princeton University. She trained as a lawyer and used to work in a Chicago company, (8) ……………… she met her future husband, Barack Obama. They (9) ……………… married in 1992. However, after he became US President, she worked less often on her own career in order to support her husband.\nMichelle used to be unknown but she has become one of the most (10) ……… women in the world.",
    passageVi: "Michelle sinh vào năm 1964 (1. in + năm). Gia đình bà sống (2. lived) trong căn hộ 1 phòng ngủ. Họ hạnh phúc nhưng trước kia không (3. use to -> didn't use to) có nhiều tiền. Tuy nhiên (4. However), hai anh em học được 2 điều từ bố mẹ: điều thứ nhất (the first) là cố gắng hết sức ở trường, và điều thứ hai (5. second) là chăm chỉ quan trọng hơn kiếm (6. earn -> earn money) nhiều tiền. Bà đỗ một suất học (7. place -> got a place at university) tại Đại học Princeton. Bà làm việc ở một công ty tại Chicago, nơi mà (8. where) bà gặp chồng tương lai Barack Obama. Họ kết hôn (9. got -> got married) năm 1992 và bà trở thành một trong những phụ nữ nổi tiếng (10. famous) nhất thế giới.",
    questions: [
      { qNum: 1, options: ["A. in", "B. on", "C. since", "D. at"], answer: "A", explanation: "Trước năm (1964) dùng giới từ 'in' -> 'born in 1964' -> Chọn A." },
      { qNum: 2, options: ["A. existed", "B. had", "C. lived", "D. slept"], answer: "C", explanation: "Sống trong một căn hộ -> 'lived in a one-bedroom apartment' -> Chọn C." },
      { qNum: 3, options: ["A. wanted to", "B. managed to", "C. exactly", "D. use to"], answer: "D", explanation: "Sau 'didn't' dùng động từ nguyên mẫu 'use to' (trước kia thường không có nhiều tiền) -> Chọn D." },
      { qNum: 4, options: ["A. However", "B. Moreover", "C. Furthermore", "D. So that"], answer: "A", explanation: "Nghèo nhưng học được bài học quý từ bố mẹ -> 'However' (Tuy nhiên) -> Chọn A." },
      { qNum: 5, options: ["A. besides", "B. second", "C. next to", "D. then"], answer: "B", explanation: "Vế trước có 'the first was...' (điều thứ nhất là...) nên vế sau là 'and the second was...' (điều thứ hai là...) -> Chọn B." },
      { qNum: 6, options: ["A. keep", "B. try", "C. afford", "D. earn"], answer: "D", explanation: "Kiếm nhiều tiền -> 'earn a lot of money' -> Chọn D." },
      { qNum: 7, options: ["A. placement", "B. placing", "C. place", "D. position"], answer: "C", explanation: "Cụm cố định: 'got a place at university' (đỗ/nhận được 1 suất học tại trường đại học) -> Chọn C." },
      { qNum: 8, options: ["A. which", "B. where", "C. that", "D. when"], answer: "B", explanation: "Thay cho nơi chốn 'a Chicago company, where she met...' (nơi mà bà đã gặp...) -> Chọn B." },
      { qNum: 9, options: ["A. got", "B. engaged", "C. is", "D. decided"], answer: "A", explanation: "Cụm cố định: 'got married' (kết hôn) -> Chọn A." },
      { qNum: 10, options: ["A. fame", "B. famous", "C. infamous", "D. famously"], answer: "B", explanation: "Cần tính từ đứng trước danh từ 'women': 'one of the most famous women' -> Chọn B." }
    ]
  },
  {
    id: "p5_test3",
    title: "Phần 5 - Test 03: Bức thư của Barbara gửi Lee (Hi Lee)",
    quickKey: "1.C (sorry) | 2.C (revising) | 3.B (get) | 4.A (fancy) | 5.B (imagine) | 6.A (useful) | 7.A (exciting) | 8.B (pleased) | 9.C (if) | 10.D (able)",
    passage: "Hi Lee,\nHope you're well. I'm (1) ……………… I haven't written for a few weeks, but I'm very busy (2) ……………… for my exams at the moment. If I pass them all, I'll (3) ……………… a place at university! I'd like to do a degree in art. I (4) ……………… painting and drawing, and can't (5) ……………… doing anything else! My mother often asks me, 'What kind of job will you get if you do a degree in art?' She seems to think I should study something more (6) ………………, but I'm sure I'll manage to find a job after university.\nMy brother's studying business management and he's working hard at the moment too. If he’s lucky, he'll get an (7) ……………… job abroad. Of course, I'll be (8) ……………… for him, but I'll miss spending time with him.\nHow are your family? I'm sure that even (9) ……………… you can’t come to Edinburgh this year, you'll be (10) ……………… to visit one day. That'll be so great!\nWrite soon, Barbara",
    passageVi: "Chào Lee, mình xin lỗi (1. sorry) vì mấy tuần không viết thư, nhưng mình đang rất bận ôn thi (2. revising -> revising for exams). Nếu đỗ hết, mình sẽ nhận được (3. get -> get a place at university) một suất học đại học! Mình thích (4. fancy + V-ing) vẽ và không thể tưởng tượng (5. imagine + V-ing) làm việc gì khác! Mẹ nghĩ mình nên học ngành gì đó hữu ích/thực tế hơn (6. useful). Anh trai mình nếu may mắn sẽ có công việc thú vị (7. exciting - bổ nghĩa cho vật 'job') ở nước ngoài. Tất nhiên mình sẽ mừng (8. pleased - cảm xúc của người) cho anh ấy. Ngay cả nếu (9. if -> even if) năm nay bạn không tới được, bạn sẽ có thể (10. able -> be able to) tới thăm vào một ngày nào đó.",
    questions: [
      { qNum: 1, options: ["A. glad", "B. happy", "C. sorry", "D. sad"], answer: "C", explanation: "Xin lỗi vì lâu không viết thư -> 'I'm sorry I haven't written' -> Chọn C." },
      { qNum: 2, options: ["A. repairing", "B. remembering", "C. revising", "D. memorying"], answer: "C", explanation: "Ôn tập cho kỳ thi -> 'revising for my exams' -> Chọn C." },
      { qNum: 3, options: ["A. put", "B. get", "C. have", "D. enter"], answer: "B", explanation: "Cụm cố định (giống câu 7 Test 2!): 'get a place at university' -> Chọn B." },
      { qNum: 4, options: ["A. fancy", "B. dislike", "C. fascinated", "D. interested"], answer: "A", explanation: "Thích làm gì: 'fancy + V-ing' (interested phải có 'in', fascinated phải có 'by') -> Chọn A." },
      { qNum: 5, options: ["A. imagination", "B. imagine", "C. imaginative", "D. imaginatively"], answer: "B", explanation: "Sau động từ khuyết thiếu 'can't' cần động từ nguyên thể -> 'can't imagine doing' -> Chọn B." },
      { qNum: 6, options: ["A. useful", "B. useless", "C. usefully", "D. disused"], answer: "A", explanation: "Học ngành gì đó hữu ích hơn -> 'something more useful' -> Chọn A." },
      { qNum: 7, options: ["A. exciting", "B. excited", "C. wonderful", "D. interested"], answer: "A", explanation: "Trước chỗ trống là mạo từ 'an' + bổ nghĩa cho danh từ chỉ vật 'job' -> dùng tính từ đuôi -ing bắt đầu bằng nguyên âm 'an exciting job' -> Chọn A." },
      { qNum: 8, options: ["A. pleasure", "B. pleased", "C. pleasing", "D. unpleasure"], answer: "B", explanation: "Mừng cho anh ấy -> 'I'll be pleased for him' -> Chọn B." },
      { qNum: 9, options: ["A. when", "B. though", "C. if", "D. that"], answer: "C", explanation: "Theo Key tô đỏ của trường trang 99: 'even if' (ngay cả nếu) -> Chọn C." },
      { qNum: 10, options: ["A. could", "B. ability", "C. impossible", "D. able"], answer: "D", explanation: "Cấu trúc 'will be able to + V' (sẽ có thể làm gì) -> Chọn D." }
    ]
  },
  {
    id: "p5_test4",
    title: "Phần 5 - Test 04: Kỷ niệm ngã xuống sông và đi học bơi (Learning to swim)",
    quickKey: "1.B (slipped) | 2.C (felt) | 3.C (begin) | 4.D (into) | 5.D (easier) | 6.B (exercises) | 7.D (bit) | 8.B (how) | 9.D (progress) | 10.B (careful)",
    passage: "About a year ago, I was walking near a river and I (1) ……………… and fell in. I couldn't swim and I was really frightened. I (2) ……………… lucky because a friend was there and she helped me. So I decided that I needed to learn to swim.\nTo (3) ……………… with, I hated getting (4) ……………… the water, at the swimming pool. My teacher told me to take a shower before getting in, so I was already wet. It was a good idea. After that, I found it (5) ……………… to get into the water. I started with very easy (6) ………………, like putting my head underwater. I felt a (7) ……………… stupid. But my teacher made it fun and we laughed a lot. At first, I found it easy to put my head underwater. Learning (8) …………… to breathe out underwater was difficult, and it took a long time. After a while, it got easier and I made good (9) ……………… In the end, I learned how to swim. I'm not a great swimmer, but I'm not afraid of the water like I used to be. And I'm a lot more (10) ……………… near the river now!",
    passageVi: "Khoảng 1 năm trước, khi đi dạo gần sông tôi bị trượt chân (1. slipped) và ngã xuống nước. Tôi cảm thấy (2. felt) may mắn vì có bạn cứu. Ban đầu (3. begin -> To begin with), tôi rất ghét bước xuống (4. into -> getting into the water) nước. Sau khi tắm tráng trước, tôi thấy dễ dàng hơn (5. easier) khi xuống nước. Tôi bắt đầu với các bài tập thực hành (6. exercises) đơn giản như úp mặt xuống nước. Tôi thấy hơi (7. bit -> a bit stupid) ngốc nghếch. Học cách làm thế nào (8. how -> how to breathe) thở dưới nước rất khó. Sau một thời gian tôi đã có sự tiến bộ tốt (9. progress -> made good progress). Giờ tôi cẩn thận hơn (10. careful) nhiều khi đi gần bờ sông!",
    questions: [
      { qNum: 1, options: ["A. hit", "B. slipped", "C. slippery", "D. broke"], answer: "B", explanation: "Trượt chân và ngã xuống sông -> 'slipped and fell in' -> Chọn B." },
      { qNum: 2, options: ["A. had", "B. met", "C. felt", "D. imagined"], answer: "C", explanation: "Cảm thấy may mắn (+ tính từ lucky) -> 'I felt lucky' -> Chọn C." },
      { qNum: 3, options: ["A. start", "B. let", "C. begin", "D. end"], answer: "C", explanation: "Cụm mở đầu cố định theo Key đề cương trang 100: 'To begin with' (Đầu tiên là) -> Chọn C." },
      { qNum: 4, options: ["A. down", "C. under", "B. in", "D. into"], answer: "D", explanation: "Bước xuống nước (ngay câu dưới có lặp lại chữ 'get into the water'!) -> 'getting into the water' -> Chọn D." },
      { qNum: 5, options: ["A. difficult", "B. difficulty", "C. easily", "D. easier"], answer: "D", explanation: "Nhờ tắm ướt trước nên thấy dễ hơn khi xuống nước -> 'found it easier' -> Chọn D." },
      { qNum: 6, options: ["A. lessons", "B. exercises", "C. timetables", "D. schedules"], answer: "B", explanation: "Các bài tập động tác đơn giản như hụp đầu xuống nước -> 'very easy exercises' -> Chọn B." },
      { qNum: 7, options: ["A. little", "B. small", "C. tiny", "D. bit"], answer: "D", explanation: "Cụm 'a bit stupid' (hơi ngốc - theo Key đề cương trang 100 chọn D. bit) -> Chọn D." },
      { qNum: 8, options: ["A. why", "B. how", "C. when", "D. what"], answer: "B", explanation: "Học cách làm thế nào để thở -> 'Learning how to breathe' -> Chọn B." },
      { qNum: 9, options: ["A. advanced", "B. simple", "C. basic", "D. progress"], answer: "D", explanation: "Cụm cố định: 'made good progress' (có sự tiến bộ tốt) -> Chọn D." },
      { qNum: 10, options: ["A. careless", "B. careful", "C. pay attention", "D. thoughtful"], answer: "B", explanation: "Cẩn thận hơn khi ở gần sông -> 'more careful near the river' -> Chọn B." }
    ]
  },
  {
    id: "p5_test5",
    title: "Phần 5 - Test 05: Xưởng phim hoạt hình Studio Ghibli (Studio Ghibli)",
    quickKey: "1.A (well-known) | 2.B (produce) | 3.C (directed) | 4.A (for) | 5.D (modern) | 6.C (by) | 7.B (film) | 8.C (written) | 9.D (well) | 10.C (together)",
    passage: "Studio Ghibli is one of the most (1) ……………… animation studios in the world. Between 1985 and 2014, it (2) ……. over 20 animated (or cartoon) films. Most of the films were (3) …….. by Hayao Miyazaki and Isao Takahata. Ghibli is famous (4) ……………… using traditional animation methods. Most (5) ……. animation is done using computers. However, at Ghibli, every frame (or picture) is drawn (6) …….. hand. There are thousands of frames in a (7) ……………….! First, a script (or story) is (8) …..... and it is used to create a storyboard. Then, artists draw the scenes. Speaking parts are recorded as (9) ……. as music. Finally, all the pieces are put (10) ……………… by the director. It's a long process!",
    passageVi: "Studio Ghibli là một trong những xưởng phim hoạt hình nổi tiếng (1. well-known) nhất thế giới. Từ 1985 đến 2014, hãng đã sản xuất (2. produce - theo Key đề cương trang 101 chọn B) hơn 20 bộ phim. Hầu hết phim được đạo diễn (3. directed) bởi Hayao Miyazaki và Isao Takahata. Ghibli nổi tiếng về việc (4. for -> famous for) dùng phương pháp truyền thống. Hầu hết hoạt hình hiện đại (5. modern) làm bằng máy tính, nhưng ở Ghibli mỗi khung hình đều được vẽ bằng tay (6. by -> by hand). Có hàng ngàn khung hình trong một bộ phim (7. film)! Đầu tiên, kịch bản được viết ra (8. written - câu bị động is + V3) để tạo storyboard. Phần lời thoại được thu âm cũng như (9. well -> as well as) âm nhạc. Cuối cùng mọi mảnh ghép được đạo diễn ghép lại với nhau (10. together -> put together).",
    questions: [
      { qNum: 1, options: ["A. well-known", "B. intelligent", "C. careful", "D. ambitious"], answer: "A", explanation: "Nổi tiếng nhất thế giới -> 'most well-known animation studios' -> Chọn A." },
      { qNum: 2, options: ["A. production", "B. produce", "C. productivity", "D. productive"], answer: "B", explanation: "Cần một động từ (sản xuất hơn 20 bộ phim) -> Chỉ có B là động từ 'produce' -> Chọn B." },
      { qNum: 3, options: ["A. made", "B. shown", "C. directed", "D. created"], answer: "C", explanation: "Phim được đạo diễn bởi Hayao Miyazaki -> 'were directed by' -> Chọn C." },
      { qNum: 4, options: ["A. for", "B. of", "C. into", "D. about"], answer: "A", explanation: "Cấu trúc cố định: 'famous for + V-ing' (nổi tiếng về điều gì) -> Chọn A." },
      { qNum: 5, options: ["A. fashionable", "B. old", "C. new", "D. modern"], answer: "D", explanation: "Hầu hết hoạt hình hiện đại làm bằng máy tính -> 'Most modern animation' -> Chọn D." },
      { qNum: 6, options: ["A. from", "B. with", "C. by", "D. in"], answer: "C", explanation: "Cụm cố định: 'drawn by hand' (được vẽ bằng tay) -> Chọn C." },
      { qNum: 7, options: ["A. document", "B. film", "C. scenery", "D. sound"], answer: "B", explanation: "Có hàng ngàn khung hình trong một bộ phim -> 'in a film' -> Chọn B." },
      { qNum: 8, options: ["A. writer", "B. writing", "C. written", "D. wrote"], answer: "C", explanation: "Câu bị động: 'a script is written' (kịch bản được viết) -> Chọn C." },
      { qNum: 9, options: ["A. possible", "B. good", "C. fast", "D. well"], answer: "D", explanation: "Cụm cố định: 'as well as' (cũng như là) -> Chọn D." },
      { qNum: 10, options: ["A. the same", "B. column", "C. together", "D. aside"], answer: "C", explanation: "Cụm cố định: 'put together' (lắp ghép, kết hợp lại với nhau) -> Chọn C." }
    ]
  },
  {
    id: "p5_test6",
    title: "Phần 5 - Test 06: Thư hỏi nhà hàng cho sinh nhật mẹ (Hi Phil - Betty's email)",
    quickKey: "1.C (for) | 2.D (same) | 3.A (were) | 4.B (so) | 5.B (eat) | 6.A (would) | 7.C (drinks) | 8.C (honestly) | 9.B (good) | 10.D (book)",
    passage: "Hi Phil,\nCan you recommend a good restaurant (1) ……………….. my Mum’s birthday next month? I know we’d regret it if we chose the (2) ……………….. restaurant as last year. It was terrible!\nThere (3) ……………….. so many problems. First, there were not enough waiters (4) ……………….. we had to wait a long time for our food. Then, when it came, the food was too cold to (5) ……………….. There was too much salt in it as well. I think if they used less, the food (6) ……………….. be much nicer. There wasn’t any water on the table, so we ordered some drinks, but the waiter forgot our (7) ………… and we had to ask him three times.\n(8) ……………….., I never want to go back there again. Where would you go, if you were me? You would make my Mum very happy if we could find a (9) ……………….. Italian restaurant.\nCan you email me soon, so I can (10) ……………….. a table?\nThanks! Betty",
    passageVi: "Chào Phil, bạn có thể giới thiệu một nhà hàng tốt cho (1. for) sinh nhật mẹ mình tháng tới không? Mình sẽ hối hận nếu chọn cùng (2. same -> the same... as) nhà hàng như năm ngoái. Ở đó đã có (3. were - quá khứ số nhiều đi với 'so many problems') quá nhiều vấn đề. Đầu tiên là không đủ bồi bàn nên (4. so) chúng mình phải đợi rất lâu. Khi đồ ăn ra thì quá nguội để ăn (5. eat -> too cold to eat). Nếu họ cho ít muối hơn thì đồ ăn sẽ (6. would - câu điều kiện loại 2 'if they used less') ngon hơn. Bồi bàn còn quên đồ uống (7. drinks) của bọn mình. Thành thật mà nói (8. Honestly), mình không bao giờ muốn quay lại đó. Mẹ sẽ rất vui nếu tìm được một nhà hàng Ý tốt (9. good - đứng sau mạo từ 'a'). Email sớm để mình đặt (10. book -> book a table) bàn nhé!",
    questions: [
      { qNum: 1, options: ["A. to", "B. with", "C. for", "D. at"], answer: "C", explanation: "Nhà hàng cho dịp sinh nhật của mẹ -> 'for my Mum's birthday' -> Chọn C." },
      { qNum: 2, options: ["A. like", "B. similar", "C. identical", "D. same"], answer: "D", explanation: "Cấu trúc 'the same... as' (giống hệt như năm ngoái) -> Chọn D." },
      { qNum: 3, options: ["A. were", "B. are", "C. is", "D. was"], answer: "A", explanation: "Chuyện năm ngoái (quá khứ) + danh từ số nhiều 'problems' -> 'There were' -> Chọn A." },
      { qNum: 4, options: ["A. but", "B. so", "C. although", "D. because"], answer: "B", explanation: "Quan hệ nguyên nhân - kết quả: không đủ người phục vụ NÊN phải đợi lâu ('not enough waiters, so we had to wait a long time') -> Đáp án chuẩn là B. so. (Lưu ý: bản key cũ trước đây từng tô đỏ nhầm là A. but)." },
      { qNum: 5, options: ["A. bite", "B. eat", "C. chew", "D. swallow"], answer: "B", explanation: "Đồ ăn quá nguội không ăn được -> 'too cold to eat' -> Chọn B." },
      { qNum: 6, options: ["A. would", "B. will", "C. might", "D. can"], answer: "A", explanation: "Câu điều kiện loại 2 ('if they used less, the food would be much nicer') -> Chọn A." },
      { qNum: 7, options: ["A. to drink", "B. drinking", "C. drinks", "D. drank"], answer: "C", explanation: "Sau tính từ sở hữu 'our' cần danh từ (vế trước cũng có sẵn 'ordered some drinks'!) -> 'forgot our drinks' -> Chọn C." },
      { qNum: 8, options: ["A. honest", "B. dishonest", "C. honestly", "D. dishonestly"], answer: "C", explanation: "Trạng từ đứng đầu câu trước dấu phẩy: 'Honestly,' (Thật lòng mà nói) -> Chọn C." },
      { qNum: 9, options: ["A. excellent", "B. good", "C. prettier", "D. well"], answer: "B", explanation: "Trước chỗ trống là mạo từ 'a' nên không dùng 'excellent' (phải đi với an) -> 'a good Italian restaurant' -> Chọn B." },
      { qNum: 10, options: ["A. call", "B. bring", "C. put", "D. book"], answer: "D", explanation: "Cụm cố định: 'book a table' (đặt bàn nhà hàng) -> Chọn D." }
    ]
  },
  {
    id: "p5_test7",
    title: "Phần 5 - Test 07: Loài cá vây tay trở về từ cõi chết (The fish that came back from the dead)",
    quickKey: "1.A (which) | 2.D (used) | 3.A (in) | 4.C (worked) | 5.C (unexpected) | 6.B (back) | 7.D (at) | 8.B (famous) | 9.C (name) | 10.C (as)",
    passage: "Do you know what coelacanths are? They are fish (1) ………… lived in the sea a long, long time ago. In fact, scientists (2) ………… to think that they disappeared over 65 million years ago. But one day (3) ………… 1938, Marjorie Courtenay-Latimer, a young woman who (4) ………… in a museum in a small town in South Africa, received an (5) ………… phone call. It was from a fisherman who was called Captain Hendrik Goosen. Marjorie immediately got a taxi and went straight down to the sea. There, in Captain Goosen's boat, she saw a very strange fish. Marjorie put the fish in the taxi, and took it (6) ………… to the museum.\nShe contacted a friend, James Smith, a science teacher (7) ………… a nearby university, and he immediately told her that it was a coelacanth. It soon became the most (8) ……… fish in the world! Scientists gave it the (9) ………… Latimeria chalumnae, and the place where Marjorie first saw the fish is now known (10) ………… Latimer's Landing.",
    passageVi: "Bạn có biết cá vây tay (coelacanths) là gì không? Chúng là loài cá mà (1. which - thay cho vật/con vật 'fish') đã sống ở biển từ rất lâu. Các nhà khoa học từng (2. used -> used to think) nghĩ rằng chúng đã tuyệt chủng hơn 65 triệu năm trước. Nhưng một ngày vào năm 1938 (3. in + năm), Marjorie - cô gái làm việc (4. worked - quá khứ đơn sau đại từ quan hệ 'who') ở bảo tàng Nam Phi - nhận được một cuộc gọi bất ngờ (5. unexpected - tính từ sau mạo từ 'an'). Cô đưa con cá quay trở lại (6. back -> took it back to the museum) bảo tàng. Cô liên hệ với một giáo viên khoa học tại (7. at -> at a nearby university) trường đại học gần đó. Nó nhanh chóng trở thành con cá nổi tiếng (8. famous -> the most famous) nhất thế giới! Các nhà khoa học đặt cho nó cái tên (9. name -> gave it the name) là Latimeria chalumnae, và nơi đầu tiên thấy cá nay được biết đến với tên gọi (10. as -> known as) Bến Latimer.",
    questions: [
      { qNum: 1, options: ["A. which", "B. who", "C. where", "D. whose"], answer: "A", explanation: "Đại từ quan hệ thay thế cho danh từ chỉ con vật 'fish' -> dùng 'which' -> Chọn A." },
      { qNum: 2, options: ["A. have", "B. need", "C. manage", "D. used"], answer: "D", explanation: "Cấu trúc 'used to think' (đã từng nghĩ rằng) -> Chọn D." },
      { qNum: 3, options: ["A. in", "B. since", "C. during", "D. for"], answer: "A", explanation: "Trước năm (1938) dùng giới từ 'in' -> 'in 1938' -> Chọn A." },
      { qNum: 4, options: ["A. made", "B. working", "C. worked", "D. did"], answer: "C", explanation: "Sau đại từ quan hệ 'who' cần động từ chia thì quá khứ đơn 'who worked in a museum' -> Chọn C." },
      { qNum: 5, options: ["A. expecting", "B. expectation", "C. unexpected", "D. unexpectedly"], answer: "C", explanation: "Sau mạo từ 'an' và trước danh từ 'phone call' cần tính từ bắt đầu bằng nguyên âm -> 'an unexpected phone call' (cuộc gọi bất ngờ) -> Chọn C." },
      { qNum: 6, options: ["A. after", "B. back", "C. for", "D. into"], answer: "B", explanation: "Đem con cá quay về bảo tàng -> 'took it back to the museum' -> Chọn B." },
      { qNum: 7, options: ["A. in", "B. on", "C. beside", "D. at"], answer: "D", explanation: "Giảng viên tại một trường đại học -> 'at a nearby university' -> Chọn D." },
      { qNum: 8, options: ["A. fame", "B. famous", "C. rare", "D. beautiful"], answer: "B", explanation: "Con cá nổi tiếng nhất thế giới -> 'the most famous fish' -> Chọn B." },
      { qNum: 9, options: ["A. named", "B. namely", "C. name", "D. naming"], answer: "C", explanation: "Sau mạo từ 'the' cần danh từ: 'gave it the name...' (đặt cho nó cái tên...) -> Chọn C." },
      { qNum: 10, options: ["A. like", "B. same", "C. as", "D. similar"], answer: "C", explanation: "Cụm cố định: 'known as' (được biết đến với tên gọi là) -> Chọn C." }
    ]
  },
  {
    id: "p5_test8",
    title: "Phần 5 - Test 08: Cá voi Mila cứu mạng nữ thợ lặn (The whale that saved a woman's life)",
    quickKey: "1.A (competition) | 2.B (was) | 3.C (confident) | 4.D (water) | 5.D (few) | 6.B (at) | 7.C (help) | 8.A (understood) | 9.B (up) | 10.C (life)",
    passage: "Some years ago, a Chinese zoo organized a special diving (1) …….. They told the people who wanted to enter the competition to dive into a pool where there were some whales. The water (2) ………… 7 metres deep and very cold and they had to stay there for as long as possible without breathing. 26-year-old Yang Yun was a (3) …… diver, but she hadn’t ever dived in such cold, deep (4) ………… before. When Yun had been in the pool for a (5) ………… minutes, she found that she couldn't move her legs. Later, Yun said that she had felt very anxious and afraid (6) ………… that moment. But then a whale called Mila, which had lived at the zoo for some time and was sociable with humans, swam towards Yun. Mila had seen that Yun was in trouble, and wanted to (7) ………… her.\nWhen the people around the pool saw Mila pushing Yun out of the water, they (8) ………… that the whale had saved the woman. Yun later told journalists that she had known that there was ‘an incredible force’ pushing her (9) …………, but that she hadn’t realised it was a whale. And she said that she was never going to forget Mila – the whale that saved her (10) ………….",
    passageVi: "Vài năm trước, một sở thú Trung Quốc tổ chức một cuộc thi (1. competition - ngay câu sau có lặp lại chữ 'enter the competition'!) lặn đặc biệt. Nước hồ sâu (2. was - quá khứ số ít đi với 'The water') 7 mét và rất lạnh. Yang Yun là một thợ lặn tự tin (3. confident), nhưng chưa từng lặn ở vùng nước (4. water) lạnh và sâu như thế. Khi ở dưới hồ được vài (5. few -> a few minutes) phút, chân cô bị chuột rút cứng đờ. Cô rất sợ hãi vào khoảnh khắc đó (6. at -> at that moment). Cá voi Mila thấy cô gặp nạn và muốn giúp (7. help) cô. Khi mọi người thấy Mila đẩy Yun lên khỏi mặt nước, họ hiểu ra (8. understood) rằng cá voi đã cứu cô. Yun kể có một lực phi thường đẩy cô lên trên (9. up -> pushing her up). Cô không bao giờ quên Mila - chú cá voi đã cứu mạng (10. life -> saved her life - giống ngay tiêu đề bài đọc!) cô.",
    questions: [
      { qNum: 1, options: ["A. competition", "B. competitor", "C. compete", "D. competitive"], answer: "A", explanation: "Tổ chức một cuộc thi lặn (câu ngay sau có sẵn chữ 'the competition'!) -> Chọn A." },
      { qNum: 2, options: ["A. is", "B. was", "C. will", "D. are"], answer: "B", explanation: "Chuyện trong quá khứ ('Some years ago') + chủ ngữ không đếm được 'The water' -> dùng 'was' -> Chọn B." },
      { qNum: 3, options: ["A. confidence", "B. confidential", "C. confident", "D. self-confident"], answer: "C", explanation: "Thợ lặn tự tin -> 'a confident diver' -> Chọn C." },
      { qNum: 4, options: ["A. land", "B. sand", "C. coral", "D. water"], answer: "D", explanation: "Lặn trong nước lạnh và sâu -> 'cold, deep water' -> Chọn D." },
      { qNum: 5, options: ["A. little", "B. many", "C. amount", "D. few"], answer: "D", explanation: "Một vài phút ('minutes' là danh từ đếm được số nhiều) -> dùng 'a few minutes' -> Chọn D." },
      { qNum: 6, options: ["A. in", "B. at", "C. on", "D. to"], answer: "B", explanation: "Cụm cố định: 'at that moment' (vào khoảnh khắc đó) -> Chọn B." },
      { qNum: 7, options: ["A. find", "B. support", "C. help", "D. believe"], answer: "C", explanation: "Thấy Yun gặp rắc rối và muốn giúp đỡ cô -> 'wanted to help her' -> Chọn C." },
      { qNum: 8, options: ["A. understood", "B. misunderstood", "C. understanding", "D. outstanding"], answer: "A", explanation: "Mọi người hiểu ra rằng cá voi đã cứu cô -> 'they understood that...' -> Chọn A." },
      { qNum: 9, options: ["A. highly", "B. up", "C. down", "D. disappointed"], answer: "B", explanation: "Đẩy cô trồi lên mặt nước -> 'pushing her up' -> Chọn B." },
      { qNum: 10, options: ["A. living", "B. vital", "C. life", "D. alive"], answer: "C", explanation: "Cứu mạng cô (nhìn ngay tiêu đề bài đọc: 'saved a woman's life'!) -> 'saved her life' -> Chọn C." }
    ]
  },
  {
    id: "p5_test9",
    title: "Phần 5 - Test 09: Phim khoa học viễn tưởng Star Trek (Star Trek)",
    quickKey: "1.B (as) | 2.A (in) | 3.C (different) | 4.D (danger) | 5.A (the) | 6.C (was) | 7.B (make) | 8.A (called) | 9.C (directly) | 10.B (made)",
    passage: "Star Trek\nStar Trek started (1) ………… a TV series in 1966 and lasted for three years. The series is set (2) ………… the 23rd century. It tells the story of Captain James T. Kirk and his crew on the starship USS Enterprise as they explore space and travel to (3) …….. planets. Together, they face (4) ……….. and have many strange adventures. The starship Enterprise had a lot of futuristic inventions that seemed amazing in (5) ………… 1960s. For example, there (6) ………… a machine called a 'replicator', which could (7) ………… food and small objects very quickly, and another (8) ………… a 'communicator', which let the crew talk to each other (9) …… when they were away from the starship. Since the 1960s, many different Star Trek TV series and films have been (10) ……………",
    passageVi: "Star Trek bắt đầu với tư cách là (1. as -> started as) một bộ phim truyền hình năm 1966. Bộ phim lấy bối cảnh vào (2. in -> set in the 23rd century) thế kỷ 23. Phim kể về thuyền trưởng Kirk và phi hành đoàn du hành tới các hành tinh khác nhau (3. different - tính từ trước danh từ 'planets'). Cùng nhau họ đối mặt với hiểm nguy (4. danger - danh từ làm tân ngữ sau động từ 'face'). Tàu vũ trụ có nhiều phát minh đáng kinh ngạc vào thập niên 1960 (5. the -> in the 1960s). Ví dụ, đã có (6. was -> there was a machine) một cỗ máy tên là 'replicator' có thể tạo ra (7. make -> make food and small objects) thức ăn và đồ vật nhỏ cực nhanh, và một máy khác được gọi là (8. called - câu trước vừa có sẵn chữ 'a machine called'!) 'communicator' giúp phi hành đoàn nói chuyện với nhau trực tiếp (9. directly - trạng từ bổ nghĩa cho động từ 'talk') khi ở xa tàu. Từ thập niên 1960, nhiều bộ phim Star Trek khác nhau đã được sản xuất (10. made -> films have been made).",
    questions: [
      { qNum: 1, options: ["A. like", "B. as", "C. the same", "D. identically"], answer: "B", explanation: "Bắt đầu với tư cách là / dưới dạng là một loạt phim TV -> 'started as a TV series' -> Chọn B." },
      { qNum: 2, options: ["A. in", "B. on", "C. at", "D. to"], answer: "A", explanation: "Lấy bối cảnh vào thế kỷ 23 -> 'is set in the 23rd century' -> Chọn A." },
      { qNum: 3, options: ["A. difference", "B. differentially", "C. different", "D. differ"], answer: "C", explanation: "Trước danh từ 'planets' cần tính từ -> 'different planets' (các hành tinh khác nhau) -> Chọn C." },
      { qNum: 4, options: ["A. dangerous", "B. dangerously", "C. endanger", "D. danger"], answer: "D", explanation: "Sau động từ 'face' (đối mặt với) cần một danh từ -> 'face danger' (đối mặt với nguy hiểm) -> Chọn D." },
      { qNum: 5, options: ["A. the", "B. in", "C. since", "D. at"], answer: "A", explanation: "Trước thập niên có 's' (1960s) luôn dùng mạo từ 'the' (ngay câu cuối bài cũng có sẵn chữ 'Since the 1960s'!) -> Chọn A." },
      { qNum: 6, options: ["A. will be", "B. are", "C. was", "D. had"], answer: "C", explanation: "Quá khứ + danh từ số ít 'a machine' -> 'there was a machine' -> Chọn C." },
      { qNum: 7, options: ["A. do", "B. make", "C. cook", "D. repair"], answer: "B", explanation: "Tạo ra đồ ăn và các vật thể nhỏ -> 'make food and small objects' -> Chọn B." },
      { qNum: 8, options: ["A. called", "B. named", "C. had", "D. gave"], answer: "A", explanation: "Được gọi là (vế trước có sẵn mẫu 'a machine called a replicator'!) -> 'and another called a communicator' -> Chọn A." },
      { qNum: 9, options: ["A. direction", "B. director", "C. directly", "D. indirect"], answer: "C", explanation: "Bổ nghĩa cho động từ 'talk to each other' cần trạng từ -> 'directly' (trực tiếp) -> Chọn C." },
      { qNum: 10, options: ["A. done", "B. made", "C. shown", "D. acted"], answer: "B", explanation: "Sản xuất/làm phim -> 'films have been made' -> Chọn B." }
    ]
  },
  {
    id: "p5_test10",
    title: "Phần 5 - Test 10: Phát hiện loài thằn lằn mới trong thực đơn quán ăn ở Việt Nam (New Species of Lizard)",
    quickKey: "1.C (at) | 2.D (cooking) | 3.D (sent) | 4.A (biologist) | 5.B (discovery) | 6.A (However) | 7.C (served) | 8.A (arrived) | 9.C (same) | 10.A (species)",
    passage: "New Species of Lizard Discovered on Menu\nIn 2010, Ngo Van Tri, of the Vietnam Academy of Science and Technology, was (1) ………………. a small village restaurant. While he was eating, he saw a box of lizards on a (2) ………………. bench. He thought they looked unusual, so he (3) ………………. some pictures to a (4) ………………. in America, L. Lee Grismer. When Grismer saw the pictures, he was sure the lizards were special. He wanted to be the scientist to make the (5) ………………., so he got on a plane to Vietnam. Then he rode on a motorbike for eight hours to get from the airport to the restaurant. (6) ………………., unfortunately, while he was travelling, the restaurant owner cooked the lizards and (7) ………………. them to his customers. When Grismer (8) ………………., they were all gone. Luckily, a nearby restaurant also had the (9) ………………. kind of lizard on their menu. The (10) ………………. of lizard was new to scientists – but not to the Vietnamese villagers!",
    passageVi: "Năm 2010, ông Ngô Văn Trí đang ở tại (1. at -> at a small village restaurant) một quán ăn nhỏ ở làng. Khi đang ăn, ông thấy một hộp nhốt thằn lằn trên bàn nấu bếp (2. cooking -> cooking bench). Thấy chúng lạ, ông đã gửi (3. sent -> sent some pictures to) một vài bức ảnh cho một nhà sinh vật học (4. biologist) ở Mỹ là L. Lee Grismer. Grismer muốn trở thành nhà khoa học thực hiện khám phá này (5. discovery -> make the discovery), nên bay sang Việt Nam. Tuy nhiên (6. However), thật không may, chủ quán đã nấu số thằn lằn đó và phục vụ (7. served -> served them to his customers) cho khách ăn hết. Khi Grismer đến nơi (8. arrived), chúng đã hết sạch. May mắn là một quán gần đó cũng có cùng (9. same -> the same kind of lizard) loại thằn lằn này trong thực đơn. Loài (10. species - ngay tiêu đề có sẵn chữ 'New Species of Lizard'!) thằn lằn này mới mẻ với giới khoa học nhưng đã quá quen thuộc với dân làng Việt Nam!",
    questions: [
      { qNum: 1, options: ["A. in", "B. on", "C. at", "D. to"], answer: "C", explanation: "Ở tại một nhà hàng nhỏ -> 'at a small village restaurant' (Theo Key tô đỏ trang 107) -> Chọn C." },
      { qNum: 2, options: ["A. cooker", "B. cook", "C. cookery", "D. cooking"], answer: "D", explanation: "Bàn sơ chế/nấu ăn trong bếp -> 'a cooking bench' -> Chọn D." },
      { qNum: 3, options: ["A. hang", "B. drew", "C. bought", "D. sent"], answer: "D", explanation: "Gửi ảnh tới cho ai -> 'sent some pictures to...' -> Chọn D." },
      { qNum: 4, options: ["A. biologist", "B. biology", "C. historian", "D. sculpture"], answer: "A", explanation: "Gửi ảnh động vật cho một nhà sinh vật học -> 'a biologist' -> Chọn A." },
      { qNum: 5, options: ["A. discover", "B. discovery", "C. inventor", "D. invention"], answer: "B", explanation: "Sau mạo từ 'the' cần danh từ: 'make the discovery' (thực hiện khám phá khoa học này) -> Chọn B." },
      { qNum: 6, options: ["A. However", "B. But", "C. Moreover", "D. So"], answer: "A", explanation: "Đầu câu và đứng trước dấu phẩy chỉ sự tương phản dùng trạng từ nối 'However, unfortunately,...' -> Đáp án chuẩn là A. However. (Lưu ý: bản key cũ trước đây từng tô đỏ B. But)." },
      { qNum: 7, options: ["A. gave", "B. ate", "C. served", "D. brought"], answer: "C", explanation: "Nấu và phục vụ món ăn cho thực khách -> 'cooked the lizards and served them to his customers' -> Chọn C." },
      { qNum: 8, options: ["A. arrived", "B. came", "C. saw", "D. returned"], answer: "A", explanation: "Khi ông đến nơi (không có giới từ phía sau) -> 'When Grismer arrived' -> Chọn A." },
      { qNum: 9, options: ["A. identical", "B. like", "C. same", "D. look like"], answer: "C", explanation: "Cùng loại thằn lằn (đi sau mạo từ 'the') -> 'the same kind of lizard' -> Chọn C." },
      { qNum: 10, options: ["A. species", "B. kinds", "C. many", "D. amount"], answer: "A", explanation: "Loài thằn lằn (ngay tiêu đề bài đọc có sẵn chữ 'New Species of Lizard'!) -> 'The species of lizard' -> Chọn A." }
    ]
  }
];
