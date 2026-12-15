// DỮ LIỆU ÔN TẬP KỸ NĂNG NÓI B1 (10 ĐỀ ĐẦY ĐỦ 3 PHẦN + DỊCH CHI TIẾT + QUIZ PHẢN XẠ CHO NGƯỜI MẤT GỐC)

const SPEAKING_OVERVIEW = {
  title: "BÍ KÍP PHÒNG THI NÓI B1 CHO NGƯỜI MẤT GỐC NẶNG (10 - 12 PHÚT)",
  goldenSecret: "PHÁT HIỆN VÀNG TỪ ĐỀ CƯƠNG: Trong cả 10 Đề Nói (Đề 01 -> Đề 10), 4 câu hỏi đầu tiên của Phần 1 (Tên, Quê quán, Học hay đi làm, Sở thích lúc rảnh) GIỐNG HỆT NHAU 100%! Và toàn bộ 10 chủ đề Phần 2 (Long Turn) TRÙNG KHỚP 100% với 10 đề Viết đoạn văn (Writing Part 3)! Nghĩa là bạn chỉ cần học 1 lần mà thi được cả Nói lẫn Viết!",
  survivalPhrases: [
    {
      situation: "1. Khi mới bước vào bàn thi (Xin phép giới thiệu bản thân)",
      en: "Good morning/afternoon, teacher. May I introduce myself?",
      pronounce: "Gút mo-ninh / áp-tơ-nun, tít-chờ. Mây ai in-trơ-điu mai-seo?",
      vi: "Em chào thầy/cô ạ. Em xin phép được giới thiệu bản thân được không ạ?"
    },
    {
      situation: "2. Bài giới thiệu bản thân VẠN NĂNG (Trả lời luôn 4 câu đầu của cả 10 đề!)",
      en: "My name is [Tên bạn]. I am twenty years old. I come from Vietnam. My hometown is very beautiful and peaceful. Now, I am a university student. In my free time, I really like listening to music, watching movies, and playing sports with my friends because it helps me relax and stay healthy.",
      pronounce: "Mai nêm i-zờ [Tên]. Ai em thoen-ti dia-zờ âu. Ai căm phờ-rom Việt Nam. Mai hôm-thao i-zờ ve-ri biu-ti-phồ en pít-xờ-phồ. Nao, ai em ờ iu-ni-vơ-xi-ti sờ-tiu-đừn. In mai phờ-ri tham, ai ri-li lai lít-xần-ninh tu miu-dịch, goát-chinh mu-vi, en pờ-lây-inh sờ-pót guít mai phờ-ren bì-co-zờ ít hép mi ri-lác en sờ-tây heo-thì.",
      vi: "Tên em là [Tên]. Em 20 tuổi. Em đến từ Việt Nam. Quê em rất đẹp và yên bình. Hiện tại em đang là sinh viên đại học. Vào thời gian rảnh, em rất thích nghe nhạc, xem phim và chơi thể thao với bạn bè vì nó giúp em thư giãn và khỏe mạnh."
    },
    {
      situation: "3. Khi không nghe rõ câu hỏi của giám khảo (Xin nhắc lại)",
      en: "Sorry, could you repeat that, please?",
      pronounce: "So-ri, cút diu ri-pít đát, pờ-li-zờ?",
      vi: "Xin lỗi, thầy/cô có thể nhắc lại câu hỏi được không ạ?"
    },
    {
      situation: "4. Khi cần 'câu giờ' 3 giây để suy nghĩ câu trả lời (Phần 1 & Phần 3)",
      en: "That is an interesting question. Well, in my opinion, I think that...",
      pronounce: "Đát i-zờ ân in-trớt-xờ-tinh quét-chần. Geo, in mai ơ-pi-ni-ần, ai thinh đát...",
      vi: "Đó là một câu hỏi thật thú vị. Ờm, theo ý kiến của em, em nghĩ rằng..."
    },
    {
      situation: "5. Khung mở đầu và kết thúc cho bài Nói chủ đề Phần 2 (Long Turn)",
      en: "Today, I would like to talk about [Chủ đề]. Firstly,... Secondly,... Finally,... In conclusion, I really love it. Thank you for listening!",
      pronounce: "Tu-đây, ai gút lai tu tók ờ-bao [Chủ đề]. Phớt-xờ-li... Xe-cần-li... Phai-nơ-li... In cần-clu-giần, ai ri-li lấp ít. Thanh kiu pho lít-xần-ninh!",
      vi: "Hôm nay em xin nói về [Chủ đề]. Thứ nhất là... Thứ hai là... Cuối cùng là... Tóm lại, em rất thích điều đó. Em cảm ơn thầy cô đã lắng nghe ạ!"
    }
  ]
};

// 4 câu hỏi cố định xuất hiện ở đầu mọi đề Nói (Câu 1 -> Câu 4)
const COMMON_INTERVIEW_Q1_Q4 = [
  {
    qNum: 1,
    q: "1. What is your name?",
    qVi: "1. Tên của bạn là gì?",
    a: "My full name is Nguyen Van A. You can call me A. I am happy to be here today.",
    aVi: "Tên đầy đủ của em là Nguyễn Văn A. Thầy/cô có thể gọi em là A. Em rất vui được có mặt ở đây hôm nay."
  },
  {
    qNum: 2,
    q: "2. Where are you from?",
    qVi: "2. Bạn đến từ đâu (quê bạn ở đâu)?",
    a: "I am from Hanoi (or my hometown province), Vietnam. It is a very beautiful and famous place with friendly people and delicious food.",
    aVi: "Em đến từ Hà Nội (hoặc tỉnh quê bạn), Việt Nam. Đó là một nơi rất đẹp và nổi tiếng với con người thân thiện và đồ ăn ngon."
  },
  {
    qNum: 3,
    q: "3. Are you studying or working now?",
    qVi: "3. Hiện tại bạn đang đi học hay đi làm?",
    a: "Currently, I am a university student (or I am working at a company). I really enjoy my major because my teachers and friends are very helpful.",
    aVi: "Hiện tại em đang là sinh viên đại học (hoặc đang đi làm). Em rất thích ngành học của mình vì thầy cô và bạn bè rất nhiệt tình giúp đỡ."
  },
  {
    qNum: 4,
    q: "4. What do you like doing in your free time?",
    qVi: "4. Bạn thích làm gì vào thời gian rảnh rỗi?",
    a: "In my free time, I love listening to pop music, watching movies, and playing badminton with my friends. It helps me relax after studying.",
    aVi: "Vào thời gian rảnh, em thích nghe nhạc pop, xem phim và chơi cầu lông cùng bạn bè. Nó giúp em thư giãn sau giờ học."
  }
];

const SPEAKING_TESTS = [
  // ==================== ĐỀ NÓI 01 ====================
  {
    id: "s_de1",
    title: "ĐỀ NÓI 01: Sức khỏe & Giữ dáng (Staying Healthy & Keeping Fit)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Do you eat a healthy diet?",
        qVi: "5. Bạn có ăn chế độ ăn lành mạnh không?",
        a: "Yes, I do. I always try to eat a lot of fresh vegetables, fruits, and fish. I also drink plenty of water and avoid fast food.",
        aVi: "Dạ có ạ. Em luôn cố gắng ăn nhiều rau tươi, trái cây và cá. Em cũng uống nhiều nước và tránh đồ ăn nhanh."
      },
      {
        qNum: 6,
        q: "6. Do you suffer from stress?",
        qVi: "6. Bạn có bị căng thẳng (stress) không?",
        a: "Sometimes I feel stressed before my exams. When I have stress, I usually listen to music, sleep early, or talk with my friends to relax.",
        aVi: "Thỉnh thoảng em thấy căng thẳng trước các kỳ thi. Khi bị stress, em thường nghe nhạc, ngủ sớm hoặc nói chuyện với bạn bè để thư giãn."
      },
      {
        qNum: 7,
        q: "7. What do you do to keep fit?",
        qVi: "7. Bạn làm gì để giữ dáng / giữ sức khỏe?",
        a: "To keep fit, I go jogging in the park for thirty minutes every morning and play badminton with my friends at the weekend.",
        aVi: "Để giữ dáng, em chạy bộ trong công viên 30 phút mỗi buổi sáng và chơi cầu lông với bạn vào cuối tuần."
      }
    ],
    part2: {
      prompt: "Talk about some ways to stay healthy and keep fit.\nYou should talk about:\n- What kind of food and drinks we should eat\n- What some good exercises are\n- What a good sleeping habit is\n- How to improve our mental health.",
      promptVi: "Hãy nói về một số cách để giữ sức khỏe và giữ dáng:\n- Loại thức ăn và đồ uống chúng ta nên dùng\n- Một số bài tập thể dục tốt\n- Thói quen ngủ tốt là gì\n- Cách cải thiện sức khỏe tinh thần.",
      sampleSpeech: "Today, I would like to talk about some simple ways to stay healthy and keep fit. Firstly, about food and drinks, we should have a balanced diet. We should eat a lot of fresh vegetables, fruits, meat, and fish. We also need to drink two liters of water every day and avoid fast food or soft drinks. Secondly, doing regular exercise is very important. Good exercises are jogging, swimming, walking, and playing badminton for thirty minutes a day. Thirdly, we need a good sleeping habit. We should go to bed early before 11 p.m. and sleep about eight hours every night. Finally, to improve our mental health, we should think positively, listen to music, and spend time with our family and friends to reduce stress. In conclusion, eating well, exercising, and sleeping enough help us live a happy and healthy life.",
      sampleSpeechVi: "Hôm nay em xin nói về một số cách đơn giản để giữ sức khỏe và giữ dáng. Thứ nhất, về đồ ăn và thức uống, chúng ta nên có chế độ ăn cân bằng. Chúng ta nên ăn nhiều rau tươi, trái cây, thịt và cá. Chúng ta cũng cần uống 2 lít nước mỗi ngày và tránh đồ ăn nhanh hay nước ngọt. Thứ hai, tập thể dục đều đặn rất quan trọng. Các bài tập tốt là chạy bộ, bơi lội, đi bộ và chơi cầu lông 30 phút mỗi ngày. Thứ ba, chúng ta cần thói quen ngủ tốt. Chúng ta nên đi ngủ sớm trước 11 giờ đêm và ngủ khoảng 8 tiếng mỗi tối. Cuối cùng, để cải thiện sức khỏe tinh thần, chúng ta nên suy nghĩ tích cực, nghe nhạc và dành thời gian bên gia đình, bạn bè để giảm căng thẳng. Tóm lại, ăn uống tốt, tập thể dục và ngủ đủ giấc giúp chúng ta sống khỏe mạnh và hạnh phúc."
    },
    part3: [
      {
        qNum: 1,
        q: "1. On average, how much sleep is enough for babies, adults and old-aged people?",
        qVi: "1. Trung bình, trẻ sơ sinh, người lớn và người già ngủ bao nhiêu là đủ?",
        a: "In my opinion, babies need a lot of sleep, about 12 to 15 hours a day to grow. Adults need about 7 to 8 hours a night, while old people usually sleep less, around 6 hours a day.",
        aVi: "Theo ý kiến của em, trẻ nhỏ cần ngủ rất nhiều, khoảng 12 đến 15 tiếng mỗi ngày để lớn lên. Người lớn cần khoảng 7 đến 8 tiếng mỗi đêm, trong khi người lớn tuổi thường ngủ ít hơn, khoảng 6 tiếng một ngày."
      },
      {
        qNum: 2,
        q: "2. What are the benefits of having a routine for kids at school?",
        qVi: "2. Lợi ích của việc có thói quen sinh hoạt/học tập nề nếp cho trẻ em ở trường là gì?",
        a: "I think having a daily routine helps children manage their time well, finish their homework on time, and form good habits for their future.",
        aVi: "Em nghĩ việc có thói quen hàng ngày giúp trẻ em quản lý thời gian tốt, làm xong bài tập đúng hạn và hình thành những thói quen tốt cho tương lai."
      }
    ]
  },

  // ==================== ĐỀ NÓI 02 ====================
  {
    id: "s_de2",
    title: "ĐỀ NÓI 02: Giáo dục & Thành tựu tự hào (Education & Achievement)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Is it important to go to university? Why/ Why not?",
        qVi: "5. Việc đi học đại học có quan trọng không? Tại sao?",
        a: "Yes, I think going to university is very important because we can learn professional knowledge, make good friends, and easily get a good job with a high salary in the future.",
        aVi: "Dạ có, em nghĩ học đại học rất quan trọng vì chúng ta có thể học kiến thức chuyên môn, kết bạn tốt và dễ dàng có công việc tốt lương cao trong tương lai."
      },
      {
        qNum: 6,
        q: "6. How do you feel when you get high marks?",
        qVi: "6. Bạn cảm thấy thế nào khi đạt điểm cao?",
        a: "When I get high marks, I feel extremely happy and proud of myself. My parents are also very pleased and often give me a small gift.",
        aVi: "Khi đạt điểm cao, em cảm thấy vô cùng hạnh phúc và tự hào về bản thân. Bố mẹ em cũng rất vui và thường tặng em một món quà nhỏ."
      },
      {
        qNum: 7,
        q: "7. What subject are you good at?",
        qVi: "7. Bạn học giỏi môn gì?",
        a: "I am quite good at History and Literature (or Math) because I enjoy reading books and learning interesting facts.",
        aVi: "Em khá giỏi môn Lịch sử và Văn học (hoặc Toán) vì em thích đọc sách và tìm hiểu những thông tin thú vị."
      }
    ],
    part2: {
      prompt: "Describe something you have achieved and you are proud of.\nYou should mention:\n• What you have achieved\n• When you achieved it\n• What you did to achieve it\nand explain why you are proud of this achievement.",
      promptVi: "Miêu tả một điều bạn đã đạt được và cảm thấy tự hào:\n• Bạn đã đạt được thành tựu gì\n• Bạn đạt được nó khi nào\n• Bạn đã làm gì để đạt được nó\nvà giải thích tại sao bạn tự hào về thành tựu này.",
      sampleSpeech: "Today, I would like to talk about an achievement that I am very proud of. It was passing the university entrance exam and getting into my university. I achieved it three years ago when I was eighteen years old. To achieve this goal, I had to study very hard for many months. Every day, I went to school, did a lot of homework, and practiced solving exam tests until late at night. Whenever I had difficult lessons, I asked my teachers and friends for help. Finally, I passed the exam with high marks. I am very proud of this achievement because it made my parents very happy and opened a great future for my career.",
      sampleSpeechVi: "Hôm nay em xin kể về một thành tựu mà em rất tự hào. Đó là việc thi đỗ kỳ thi đại học và vào được trường đại học của em. Em đạt được điều đó cách đây 3 năm khi em 18 tuổi. Để đạt mục tiêu này, em đã phải học tập rất chăm chỉ trong nhiều tháng. Mỗi ngày, em đều đến trường, làm nhiều bài tập và luyện giải đề thi tới khuya. Khi gặp bài khó, em hỏi thầy cô và bạn bè. Cuối cùng em đã đỗ với số điểm cao. Em rất tự hào về thành tựu này vì nó làm bố mẹ em rất hạnh phúc và mở ra tương lai tốt đẹp cho sự nghiệp của em."
    },
    part3: [
      {
        qNum: 1,
        q: "1. What would you like to achieve in the next five years?",
        qVi: "1. Bạn muốn đạt được điều gì trong 5 năm tới?",
        a: "In the next five years, I want to pass my B1 English exam, graduate from university, and find a stable job with a good income to support my family.",
        aVi: "Trong 5 năm tới, em muốn thi đỗ chứng chỉ tiếng Anh B1, tốt nghiệp đại học và tìm được một công việc ổn định có thu nhập tốt để phụ giúp gia đình."
      },
      {
        qNum: 2,
        q: "2. Have your life goals changed since your childhood?",
        qVi: "2. Mục tiêu cuộc sống của bạn có thay đổi so với hồi nhỏ không?",
        a: "Yes, they have changed a lot. When I was a child, I wanted to be a singer or a pilot. But now, I just want to have a good job in my major and live a happy life.",
        aVi: "Dạ có thay đổi nhiều ạ. Khi còn nhỏ em từng muốn làm ca sĩ hoặc phi công. Nhưng bây giờ em chỉ muốn có một công việc tốt đúng chuyên ngành và sống hạnh phúc."
      }
    ]
  },

  // ==================== ĐỀ NÓI 03 ====================
  {
    id: "s_de3",
    title: "ĐỀ NÓI 03: Đọc sách & Cuốn sách yêu thích (Reading Books)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Do you like reading books?",
        qVi: "5. Bạn có thích đọc sách không?",
        a: "Yes, I really like reading books in my free time because books give me a lot of useful knowledge and help me relax before going to bed.",
        aVi: "Dạ có, em rất thích đọc sách vào lúc rảnh vì sách mang lại cho em nhiều kiến thức bổ ích và giúp em thư giãn trước khi đi ngủ."
      },
      {
        qNum: 6,
        q: "6. What kinds of book do you like?",
        qVi: "6. Bạn thích thể loại sách nào?",
        a: "I like many kinds of books, for example, adventure novels, comic books, and life-skill books because they are interesting and easy to read.",
        aVi: "Em thích nhiều thể loại sách, ví dụ như tiểu thuyết phiêu lưu, truyện tranh và sách kỹ năng sống vì chúng rất thú vị và dễ đọc."
      },
      {
        qNum: 7,
        q: "7. Do you like paper books or online books?",
        qVi: "7. Bạn thích đọc sách giấy hay sách điện tử (online)?",
        a: "I prefer reading paper books because holding a real book feels great and it does not hurt my eyes like reading on a phone screen.",
        aVi: "Em thích đọc sách giấy hơn vì cầm một cuốn sách thật cảm giác rất tuyệt và không bị mỏi mắt như đọc trên màn hình điện thoại."
      }
    ],
    part2: {
      prompt: "Describe a book you've recently read and enjoyed.\nYou should say:\n• What kind of book it is\n• What it is about\n• Why you enjoy reading it.",
      promptVi: "Miêu tả một cuốn sách bạn mới đọc gần đây và yêu thích:\n• Đó là thể loại sách gì\n• Cuốn sách nói về nội dung gì\n• Tại sao bạn thích đọc nó.",
      sampleSpeech: "Today, I would like to talk about a book I have recently read and enjoyed. It is Harry Potter by J.K. Rowling. Firstly, it is a famous adventure and magic novel for both children and adults. Secondly, the book is about a young boy named Harry Potter who went to a magic school. There, he made two close friends, Ron and Hermione. Together, they learned magic and fought against bad people to protect their school and friends. Finally, I really enjoy reading this book because the story is very exciting and full of surprises. It also teaches me great lessons about friendship, love, and courage. In conclusion, it is a wonderful book that everyone should read.",
      sampleSpeechVi: "Hôm nay em xin nói về một cuốn sách em mới đọc gần đây và rất thích. Đó là cuốn Harry Potter của J.K. Rowling. Thứ nhất, đây là cuốn tiểu thuyết phiêu lưu phép thuật nổi tiếng cho cả trẻ em và người lớn. Thứ hai, cuốn sách kể về cậu bé Harry Potter đi học ở trường phép thuật. Tại đó cậu kết bạn với Ron và Hermione. Cùng nhau họ học phép thuật và chiến đấu chống lại kẻ xấu để bảo vệ trường và bạn bè. Cuối cùng, em rất thích cuốn sách này vì cốt truyện vô cùng gay cấn và đầy bất ngờ. Nó còn dạy em bài học lớn về tình bạn, tình yêu thương và lòng dũng cảm. Tóm lại, đây là cuốn sách tuyệt vời mà ai cũng nên đọc."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Do you think/agree that nowadays people do not like reading books as they used to?",
        qVi: "1. Bạn có đồng ý rằng ngày nay mọi người không còn thích đọc sách nhiều như trước đây không?",
        a: "Yes, I agree. Nowadays, many people prefer watching short videos on TikTok, Facebook, or playing games on smartphones because it is faster and more entertaining than reading long books.",
        aVi: "Dạ em đồng ý. Ngày nay nhiều người thích xem video ngắn trên TikTok, Facebook hoặc chơi game trên điện thoại hơn vì nó nhanh và mang tính giải trí cao hơn đọc sách dài."
      },
      {
        qNum: 2,
        q: "2. What kind of books do children read nowadays?",
        qVi: "2. Trẻ em ngày nay thường đọc loại sách gì?",
        a: "Nowadays, children love reading comic books like Doraemon or Conan, fairy tales, and colorful picture books with funny stories.",
        aVi: "Ngày nay, trẻ em thích đọc truyện tranh như Doraemon hay Conan, truyện cổ tích và sách tranh nhiều màu sắc với những câu chuyện vui nhộn."
      }
    ]
  },

  // ==================== ĐỀ NÓI 04 ====================
  {
    id: "s_de4",
    title: "ĐỀ NÓI 04: Thể thao & Hoạt động giải trí (Sports & Leisure Activities)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. What is your most favorite sport?",
        qVi: "5. Môn thể thao yêu thích nhất của bạn là gì?",
        a: "My most favorite sport is badminton (or football). I play it three times a week with my friends at the park because it is fun and easy to play.",
        aVi: "Môn thể thao yêu thích nhất của em là cầu lông (hoặc bóng đá). Em chơi 3 lần một tuần với bạn bè ở công viên vì nó rất vui và dễ chơi."
      },
      {
        qNum: 6,
        q: "6. Can you name some winter sports?",
        qVi: "6. Bạn có thể kể tên một vài môn thể thao mùa đông không?",
        a: "Yes, some popular winter sports are skiing, snowboarding, and ice hockey. They are very popular in cold countries with snow.",
        aVi: "Dạ có, một số môn thể thao mùa đông phổ biến là trượt tuyết (skiing), trượt ván tuyết (snowboarding) và khúc côn cầu trên băng (ice hockey). Chúng rất phổ biến ở các nước lạnh có tuyết."
      },
      {
        qNum: 7,
        q: "7. Why do some people like going to the gym centers?",
        qVi: "7. Tại sao một số người thích đi tập ở các trung tâm phòng gym?",
        a: "People like going to the gym because there is modern equipment, air conditioning, and personal trainers to help them keep fit and build muscles quickly.",
        aVi: "Mọi người thích đến phòng gym vì ở đó có trang thiết bị hiện đại, có điều hòa mát mẻ và có huấn luyện viên hướng dẫn giúp họ giữ dáng và tăng cơ nhanh chóng."
      }
    ],
    part2: {
      prompt: "Talk about one of your sport or leisure activities.\nYou should say:\n- What it is\n- How often you play/ do it\n- Where you do it\n- And explain why you like to do it.",
      promptVi: "Hãy nói về một môn thể thao hoặc hoạt động giải trí của bạn:\n- Đó là môn gì\n- Bạn chơi nó thường xuyên như thế nào\n- Bạn chơi nó ở đâu\n- Giải thích tại sao bạn thích chơi môn đó.",
      sampleSpeech: "Today, I would like to talk about my favorite sport and leisure activity, which is playing badminton. Firstly, I play badminton about three or four times a week, usually in the late afternoon after I finish my classes. Secondly, I often play it at a green park near my house with my best friends or my family members. It is very convenient and cheap because we only need two rackets and a shuttlecock. Finally, I really like playing badminton for two main reasons. It helps me stay healthy, burn calories, and keep fit. Moreover, playing with my friends makes me laugh a lot and reduces my stress after studying. In conclusion, badminton is a great sport for my health and happiness.",
      sampleSpeechVi: "Hôm nay em xin nói về môn thể thao và hoạt động giải trí yêu thích của em, đó là chơi cầu lông. Thứ nhất, em chơi cầu lông khoảng 3 đến 4 lần một tuần, thường là vào cuối buổi chiều sau khi tan học. Thứ hai, em thường chơi ở công viên xanh gần nhà cùng bạn thân hoặc người thân trong gia đình. Môn này rất tiện và rẻ vì chỉ cần hai cây vợt và một quả cầu. Cuối cùng, em rất thích chơi cầu lông vì hai lý do chính: nó giúp em khỏe mạnh, đốt calo và giữ dáng; hơn nữa chơi cùng bạn bè giúp em cười vui vẻ và giảm căng thẳng sau giờ học. Tóm lại, cầu lông là môn thể thao tuyệt vời cho sức khỏe và niềm vui của em."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Do you think that outdoor activities are more beneficial than indoor activities?",
        qVi: "1. Bạn có nghĩ hoạt động ngoài trời có lợi hơn hoạt động trong nhà không?",
        a: "Yes, I think outdoor activities are more beneficial because we can breathe fresh air, get Vitamin D from sunlight, and make more friends.",
        aVi: "Dạ có, em nghĩ hoạt động ngoài trời có lợi hơn vì chúng ta được hít thở không khí trong lành, hấp thụ Vitamin D từ ánh nắng và kết bạn được nhiều hơn."
      },
      {
        qNum: 2,
        q: "2. What is the most popular leisure activity in your country?",
        qVi: "2. Hoạt động giải trí phổ biến nhất ở đất nước bạn là gì?",
        a: "In Vietnam, the most popular sport is football, and for leisure, people love going to coffee shops to chat with friends or watching movies.",
        aVi: "Ở Việt Nam, môn thể thao phổ biến nhất là bóng đá, còn về giải trí thì mọi người rất thích đi cà phê trò chuyện với bạn bè hoặc xem phim."
      }
    ]
  },

  // ==================== ĐỀ NÓI 05 ====================
  {
    id: "s_de5",
    title: "ĐỀ NÓI 05: Điện ảnh & Bộ phim yêu thích (Movies & Cinema)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Do you like going to the cinema?",
        qVi: "5. Bạn có thích đi xem phim ở rạp không?",
        a: "Yes, I really love going to the cinema at the weekend because the big screen and great sound system make the film much more exciting.",
        aVi: "Dạ có, em rất thích đi rạp chiếu phim vào cuối tuần vì màn hình lớn và hệ thống âm thanh sống động làm bộ phim hấp dẫn hơn nhiều."
      },
      {
        qNum: 6,
        q: "6. Do you want to go alone or with your friends?",
        qVi: "6. Bạn thích đi xem phim một mình hay đi cùng bạn bè?",
        a: "I prefer going to the cinema with my close friends because we can eat popcorn, laugh together, and talk about the film afterwards.",
        aVi: "Em thích đi rạp cùng bạn thân hơn vì bọn em có thể ăn bỏng ngô, cùng cười vui và bàn luận về bộ phim sau khi xem xong."
      },
      {
        qNum: 7,
        q: "7. Why do some people enjoy watching films online?",
        qVi: "7. Tại sao một số người thích xem phim trực tuyến (online) ở nhà?",
        a: "People enjoy watching films online at home because it is free or cheap, comfortable, and they can pause the film anytime they want.",
        aVi: "Mọi người thích xem phim online ở nhà vì nó miễn phí hoặc rẻ, thoải mái, và họ có thể tạm dừng phim bất cứ lúc nào họ muốn."
      }
    ],
    part2: {
      prompt: "Describe one of your favourite films.\nYou should say about:\n- What it was about\n- When and where you watched it\n- How you felt about it\n- Explain why it is your favourite film.",
      promptVi: "Miêu tả một bộ phim yêu thích của bạn:\n- Bộ phim nói về nội dung gì\n- Bạn đã xem nó khi nào và ở đâu\n- Bạn cảm thấy thế nào về bộ phim\n- Giải thích tại sao đó là bộ phim yêu thích của bạn.",
      sampleSpeech: "Today, I would like to talk about my favorite film, which is Titanic. Firstly, it is a famous romantic love story about two young people, Jack and Rose. They met and fell in love on a huge ship called Titanic. Sadly, the ship hit an iceberg and sank into the sea, and Jack gave his life to save Rose. Secondly, I first watched this film two years ago at home on TV with my family on a weekend evening. Thirdly, when I watched it, I felt very touched and sad at the ending, and I even cried. Finally, it is my favorite film because the acting is wonderful, the song My Heart Will Go On is very beautiful, and it teaches me about true love.",
      sampleSpeechVi: "Hôm nay em xin nói về bộ phim yêu thích nhất của em, đó là phim Titanic. Thứ nhất, đây là câu chuyện tình lãng mạn nổi tiếng về hai người trẻ là Jack và Rose. Họ gặp và yêu nhau trên con tàu lớn tên là Titanic. Đáng buồn là tàu đâm vào băng trôi và chìm xuống biển, và Jack đã hy sinh mạng sống để cứu Rose. Thứ hai, lần đầu em xem phim này là cách đây 2 năm trên TV ở nhà cùng gia đình vào tối cuối tuần. Thứ ba, khi xem phim em cảm thấy vô cùng xúc động và buồn ở đoạn kết, thậm chí em đã khóc. Cuối cùng, đây là bộ phim em thích nhất vì diễn xuất quá tuyệt vời, bài hát nhạc phim rất hay và phim dạy em về tình yêu đích thực."
    },
    part3: [
      {
        qNum: 1,
        q: "1. What are the differences between watching movies at home and in the cinema?",
        qVi: "1. Sự khác biệt giữa xem phim ở nhà và xem ở rạp chiếu phim là gì?",
        a: "Watching movies in the cinema gives us a big screen, great sound, and new films, but tickets are expensive. Watching at home is free, comfortable, and private.",
        aVi: "Xem phim ở rạp có màn hình lớn, âm thanh hay và phim mới nhất nhưng vé đắt. Còn xem ở nhà thì miễn phí, thoải mái và riêng tư."
      },
      {
        qNum: 2,
        q: "2. What can we learn from watching movies?",
        qVi: "2. Chúng ta có thể học được điều gì từ việc xem phim?",
        a: "From watching movies, we can learn about different cultures, history, foreign languages like English, and meaningful lessons about family and friendship.",
        aVi: "Từ việc xem phim, chúng ta có thể học về các nền văn hóa khác nhau, lịch sử, ngoại ngữ như tiếng Anh và những bài học ý nghĩa về gia đình, tình bạn."
      }
    ]
  },

  // ==================== ĐỀ NÓI 06 ====================
  {
    id: "s_de6",
    title: "ĐỀ NÓI 06: Mạng xã hội & Internet (Social Media & Internet)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Do you use social media networks? What are they?",
        qVi: "5. Bạn có dùng các mạng xã hội không? Đó là những mạng nào?",
        a: "Yes, I use social media every day. My favorite networks are Facebook, Zalo, TikTok, and YouTube to chat with friends and watch videos.",
        aVi: "Dạ có, em dùng mạng xã hội hàng ngày. Các mạng em hay dùng là Facebook, Zalo, TikTok và YouTube để nhắn tin với bạn bè và xem video."
      },
      {
        qNum: 6,
        q: "6. How long do you spend on social networks every day?",
        qVi: "6. Bạn dành bao lâu trên mạng xã hội mỗi ngày?",
        a: "I usually spend about two hours a day on social networks, mostly in the evening after I finish my studying and work.",
        aVi: "Em thường dành khoảng 2 tiếng mỗi ngày trên mạng xã hội, chủ yếu là vào buổi tối sau khi đã học và làm việc xong."
      },
      {
        qNum: 7,
        q: "7. What problems may you have when you use too much time on internet?",
        qVi: "7. Bạn có thể gặp vấn đề gì khi dùng quá nhiều thời gian trên Internet?",
        a: "If we spend too much time on the Internet, we can get tired eyes, back pain, lack of sleep, and waste time instead of studying.",
        aVi: "Nếu dành quá nhiều thời gian trên mạng, chúng ta có thể bị mỏi mắt, đau lưng, thiếu ngủ và lãng phí thời gian thay vì học tập."
      }
    ],
    part2: {
      prompt: "Describe something very interesting on social media.\nYou should say:\n- When it was\n- Where you saw it\n- What you saw\n- And explain why you think it was interesting.",
      promptVi: "Miêu tả một điều rất thú vị bạn thấy trên mạng xã hội:\n- Bạn thấy nó khi nào\n- Bạn thấy nó ở đâu\n- Bạn đã nhìn thấy nội dung gì\n- Giải thích tại sao bạn thấy nó thú vị.",
      sampleSpeech: "Today, I would like to talk about something very interesting that I saw on social media. Firstly, I saw it last Sunday evening when I was relaxing at home. Secondly, I found it on Facebook and YouTube while using my smartphone. Thirdly, it was a short cooking video made by a famous young chef. In the video, he taught people how to make a delicious chocolate birthday cake at home in just fifteen minutes without an oven. Finally, I thought it was very interesting and useful because the instructions were clear, funny, and easy to follow. Thanks to this video, I made a nice cake for my mother's birthday and she was very happy. In conclusion, social media helps me learn many great things.",
      sampleSpeechVi: "Hôm nay em xin kể về một điều rất thú vị em thấy trên mạng xã hội. Thứ nhất, em thấy nó vào tối Chủ nhật tuần trước khi đang nghỉ ngơi ở nhà. Thứ hai, em tìm thấy nó trên Facebook và YouTube khi đang dùng điện thoại. Thứ ba, đó là một video dạy nấu ăn ngắn của một đầu bếp trẻ nổi tiếng. Trong video, anh ấy dạy cách làm bánh kem sô-cô-la sinh nhật tại nhà chỉ trong 15 phút không cần lò nướng. Cuối cùng, em thấy nó rất thú vị và bổ ích vì hướng dẫn rõ ràng, hài hước và dễ làm theo. Nhờ video này em đã làm được chiếc bánh tặng sinh nhật mẹ và mẹ rất vui. Tóm lại, mạng xã hội giúp em học được nhiều điều hay."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Do you think social media is safe for children? Why/ Why not?",
        qVi: "1. Bạn có nghĩ mạng xã hội an toàn cho trẻ em không? Tại sao có / tại sao không?",
        a: "No, I do not think social media is completely safe for children. There is a lot of bad content, fake news, and strangers online. Also, using it too much can harm their eyes and studying, so parents should carefully guide and control their children.",
        aVi: "Không, em không nghĩ mạng xã hội hoàn toàn an toàn cho trẻ em. Trên mạng có nhiều nội dung xấu, tin giả và người lạ. Ngoài ra, dùng quá nhiều còn hại mắt và ảnh hưởng việc học, nên bố mẹ cần hướng dẫn và kiểm soát con cẩn thận."
      },
      {
        qNum: 2,
        q: "2. What is the most popular social media in Vietnam? Why?",
        qVi: "2. Mạng xã hội phổ biến nhất ở Việt Nam là gì? Tại sao?",
        a: "In Vietnam, Facebook, Zalo, and TikTok are the most popular social media platforms, especially Facebook. They are free and very easy to use on smartphones. People use them every day to chat with family and friends, read the news, study, and watch funny videos.",
        aVi: "Ở Việt Nam, Facebook, Zalo và TikTok là những mạng xã hội phổ biến nhất, đặc biệt là Facebook. Chúng miễn phí và rất dễ sử dụng trên điện thoại. Mọi người dùng hàng ngày để trò chuyện với gia đình bạn bè, đọc tin tức, học tập và xem video giải trí."
      }
    ]
  },

  // ==================== ĐỀ NÓI 07 ====================
  {
    id: "s_de7",
    title: "ĐỀ NÓI 07: Việc học & Môn học yêu thích (Favorite Subject & University)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. What do you do to get good marks?",
        qVi: "5. Bạn làm gì để đạt điểm cao?",
        a: "To get good marks, I always go to class on time, listen carefully to my teachers, do all my homework, and revise my lessons before exams.",
        aVi: "Để đạt điểm cao, em luôn đi học đúng giờ, chú ý nghe thầy cô giảng bài, làm đầy đủ bài tập về nhà và ôn bài kỹ trước kỳ thi."
      },
      {
        qNum: 6,
        q: "6. Have you ever failed an exam?",
        qVi: "6. Bạn đã bao giờ thi trượt một kỳ thi nào chưa?",
        a: "Yes, I failed an English test once when I was in high school because I did not revise carefully. After that, I worked harder and passed.",
        aVi: "Dạ có, em từng trượt một bài kiểm tra tiếng Anh hồi cấp 3 vì chưa ôn kỹ. Sau lần đó em đã học chăm chỉ hơn và thi đỗ."
      },
      {
        qNum: 7,
        q: "7. Were you happy when you got into university?",
        qVi: "7. Bạn có vui khi đỗ vào trường đại học không?",
        a: "Yes, I was extremely happy and excited when I got into university. My parents even organized a small party to celebrate with me.",
        aVi: "Dạ có, em đã vô cùng hạnh phúc và hào hứng khi đỗ đại học. Bố mẹ em thậm chí đã tổ chức một bữa tiệc nhỏ để chúc mừng em."
      }
    ],
    part2: {
      prompt: "Talk about your favorite subject.\nYou should say about:\n- What subject it is\n- When you started studying it\n- Why you like it\n- How important it is to your life.",
      promptVi: "Hãy nói về môn học yêu thích của bạn:\n- Đó là môn học gì\n- Bạn bắt đầu học môn đó khi nào\n- Tại sao bạn thích môn đó\n- Môn đó quan trọng như thế nào với cuộc sống của bạn.",
      sampleSpeech: "Today, I would like to talk about my favorite subject at school, which is English. Firstly, I started studying English about ten years ago when I was a primary school student. Secondly, I really like learning English because the lessons are fun and my teachers are very kind and helpful. Learning English also allows me to listen to English songs, watch Hollywood movies, and make friends online. Finally, English is very important to my life and future. Because it is an international language, having good English skills helps me pass my graduation exam and find a good job with a high salary at a big company. In conclusion, I will continue practicing English every day.",
      sampleSpeechVi: "Hôm nay em xin nói về môn học yêu thích nhất ở trường của em, đó là môn Tiếng Anh. Thứ nhất, em bắt đầu học tiếng Anh cách đây khoảng 10 năm khi còn là học sinh tiểu học. Thứ hai, em rất thích học tiếng Anh vì tiết học vui và thầy cô rất tận tình giúp đỡ. Học tiếng Anh còn giúp em nghe nhạc Anh, xem phim Mỹ và kết bạn trên mạng. Cuối cùng, tiếng Anh vô cùng quan trọng với cuộc sống và tương lai của em. Vì đây là ngôn ngữ quốc tế, có tiếng Anh tốt giúp em thi đỗ tốt nghiệp và tìm được công việc tốt lương cao ở công ty lớn. Tóm lại, em sẽ tiếp tục rèn luyện tiếng Anh mỗi ngày."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Why did you choose to go to university?",
        qVi: "1. Tại sao bạn lại chọn đi học đại học?",
        a: "I chose to go to university because I wanted to gain deeper knowledge in my major, get a university degree, and have better job opportunities in the future.",
        aVi: "Em chọn học đại học vì muốn có kiến thức chuyên sâu hơn về ngành học, có tấm bằng đại học và có cơ hội việc làm tốt hơn trong tương lai."
      },
      {
        qNum: 2,
        q: "2. What is your plan after graduation?",
        qVi: "2. Kế hoạch của bạn sau khi tốt nghiệp là gì?",
        a: "After graduation, I plan to find a good job related to my major in the city, earn money to support my parents, and travel to some new places.",
        aVi: "Sau khi tốt nghiệp, em dự định tìm một công việc tốt đúng chuyên ngành ở thành phố, kiếm tiền phụ giúp bố mẹ và đi du lịch vài nơi mới."
      }
    ]
  },

  // ==================== ĐỀ NÓI 08 ====================
  {
    id: "s_de8",
    title: "ĐỀ NÓI 08: Thiết bị điện tử & Điện thoại thông minh (Electronic Devices)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Do you have a smart phone?",
        qVi: "5. Bạn có điện thoại thông minh (smartphone) không?",
        a: "Yes, I have a smartphone. My parents bought it for me two years ago when I entered university, and I bring it with me everywhere.",
        aVi: "Dạ có, em có một chiếc điện thoại thông minh. Bố mẹ mua cho em cách đây 2 năm khi em vào đại học, và em mang nó theo khắp mọi nơi."
      },
      {
        qNum: 6,
        q: "6. What functions of the phone do you use most of the time?",
        qVi: "6. Bạn sử dụng những chức năng nào của điện thoại nhiều nhất?",
        a: "Most of the time, I use my phone to make phone calls, send messages on Zalo, search for study materials, and listen to music.",
        aVi: "Phần lớn thời gian, em dùng điện thoại để gọi điện, nhắn tin trên Zalo, tìm kiếm tài liệu học tập và nghe nhạc."
      },
      {
        qNum: 7,
        q: "7. How often do you use the phone to talk to your friends and family?",
        qVi: "7. Bạn có thường xuyên dùng điện thoại để nói chuyện với bạn bè và gia đình không?",
        a: "I use my phone every day to call my parents and chat with my friends because it is very fast, convenient, and free on the Internet.",
        aVi: "Em dùng điện thoại mỗi ngày để gọi cho bố mẹ và trò chuyện với bạn bè vì nó rất nhanh, tiện lợi và miễn phí qua mạng."
      }
    ],
    part2: {
      prompt: "Talk about your favorite electronic device.\nYou should say about:\n- What it is\n- How long you have had it\n- Why it is your favorite object.",
      promptVi: "Hãy nói về thiết bị điện tử yêu thích của bạn:\n- Đó là thiết bị gì\n- Bạn đã có nó được bao lâu\n- Tại sao đó là đồ vật yêu thích của bạn.",
      sampleSpeech: "Today, I would like to talk about my favorite electronic device, which is my smartphone. Firstly, I have had this smartphone for two years since my parents gave it to me as a birthday present. It is small, light, and easy to carry in my pocket. Secondly, it is my favorite object for three main reasons. First, it helps me keep in touch with my family and friends every day through calls and messages. Second, it is very useful for my studying because I can use dictionary apps to learn English and search for information on Google. Third, it helps me relax by listening to music, watching videos, and taking photos. In conclusion, my smartphone is a wonderful device that I cannot live without.",
      sampleSpeechVi: "Hôm nay em xin nói về thiết bị điện tử yêu thích của em, đó là chiếc điện thoại thông minh. Thứ nhất, em đã dùng chiếc điện thoại này được 2 năm kể từ khi bố mẹ tặng làm quà sinh nhật. Nó nhỏ gọn, nhẹ và dễ mang theo trong túi. Thứ hai, đó là đồ vật em yêu thích nhất vì 3 lý do chính. Một là nó giúp em giữ liên lạc với gia đình và bạn bè hàng ngày qua cuộc gọi và tin nhắn. Hai là nó rất hữu ích cho việc học vì em có thể dùng từ điển học tiếng Anh và tra cứu thông tin trên Google. Ba là nó giúp em thư giãn bằng cách nghe nhạc, xem video và chụp ảnh. Tóm lại, điện thoại thông minh là thiết bị tuyệt vời không thể thiếu với em."
    },
    part3: [
      {
        qNum: 1,
        q: "1. What would you do if you didn’t have your phone for a week?",
        qVi: "1. Bạn sẽ làm gì nếu không có điện thoại trong 1 tuần?",
        a: "If I didn't have my phone for a week, I would feel a bit bored at first, but I would spend more time reading paper books, playing sports outside, and talking directly with my family.",
        aVi: "Nếu không có điện thoại trong 1 tuần, ban đầu em sẽ thấy hơi buồn chán, nhưng em sẽ dành nhiều thời gian hơn để đọc sách giấy, chơi thể thao ngoài trời và trò chuyện trực tiếp với gia đình."
      },
      {
        qNum: 2,
        q: "2. What are the disadvantages of technology in your opinion?",
        qVi: "2. Theo ý kiến của bạn, mặt bất lợi (tác hại) của công nghệ là gì?",
        a: "In my opinion, technology makes people lazier and less active. Also, using phones and computers too much can harm our eyes and make people talk less in real life.",
        aVi: "Theo ý kiến của em, công nghệ làm con người lười vận động hơn. Ngoài ra, dùng điện thoại và máy tính quá nhiều có thể gây hại mắt và làm mọi người ít trò chuyện trực tiếp ngoài đời thực."
      }
    ]
  },

  // ==================== ĐỀ NÓI 09 ====================
  {
    id: "s_de9",
    title: "ĐỀ NÓI 09: Phát minh quan trọng nhất (The Most Important Invention)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. What famous inventors do you know?",
        qVi: "5. Bạn biết những nhà phát minh nổi tiếng nào?",
        a: "I know Thomas Edison, who invented the electric light bulb, and Alexander Graham Bell, who invented the telephone. Their inventions changed the world.",
        aVi: "Em biết ông Thomas Edison, người phát minh ra bóng đèn điện, và ông Alexander Graham Bell, người phát minh ra điện thoại. Phát minh của họ đã thay đổi thế giới."
      },
      {
        qNum: 6,
        q: "6. When did you buy or get your first mobile phone?",
        qVi: "6. Bạn mua hoặc nhận được chiếc điện thoại di động đầu tiên khi nào?",
        a: "I got my first mobile phone when I was fifteen years old, right after I passed my high school entrance exam.",
        aVi: "Em nhận được chiếc điện thoại di động đầu tiên năm em 15 tuổi, ngay sau khi em thi đỗ vào trường cấp 3."
      },
      {
        qNum: 7,
        q: "7. Do you use the Internet?",
        qVi: "7. Bạn có sử dụng Internet không?",
        a: "Yes, I use the Internet every day for studying English, reading news, watching YouTube videos, and chatting with my friends.",
        aVi: "Dạ có, em dùng Internet hàng ngày để học tiếng Anh, đọc tin tức, xem video YouTube và nhắn tin với bạn bè."
      }
    ],
    part2: {
      prompt: "Talk about the most important invention.\nYou should say about:\n- What it is\n- How it was invented\n- Why it is the most important.",
      promptVi: "Hãy nói về phát minh quan trọng nhất:\n- Đó là phát minh gì\n- Nó được phát minh như thế nào\n- Tại sao nó là phát minh quan trọng nhất.",
      sampleSpeech: "Today, I would like to talk about the most important invention in the world, which is the Internet (or the smartphone). Firstly, it was invented by computer scientists in the late twentieth century to connect computers together. Since then, it has developed very fast all over the world. Secondly, I think the Internet is the most important invention for three reasons. First, it helps people connect and talk with family and friends anywhere in the world in seconds for free. Second, it is a huge source of knowledge where students can learn English, read books, and take online courses easily. Third, it makes our daily life very convenient with online shopping and entertainment. In conclusion, the Internet has made our world much modern and better.",
      sampleSpeechVi: "Hôm nay em xin nói về phát minh quan trọng nhất trên thế giới, đó là Internet (hoặc điện thoại thông minh). Thứ nhất, nó được phát minh bởi các nhà khoa học máy tính vào cuối thế kỷ 20 nhằm kết nối các máy tính với nhau. Từ đó đến nay nó phát triển rất nhanh trên toàn cầu. Thứ hai, em nghĩ Internet là phát minh quan trọng nhất vì 3 lý do. Một là nó giúp con người kết nối và trò chuyện với gia đình, bạn bè ở bất cứ đâu chỉ trong vài giây hoàn toàn miễn phí. Hai là nó là nguồn tri thức khổng lồ nơi học sinh có thể học tiếng Anh, đọc sách và học trực tuyến dễ dàng. Ba là nó giúp cuộc sống tiện lợi hơn nhờ mua sắm online và giải trí. Tóm lại, Internet đã làm thế giới hiện đại và tốt đẹp hơn."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Can you tell the names of some technical equipment in your house?",
        qVi: "1. Bạn có thể kể tên một số thiết bị kỹ thuật/điện tử trong ngôi nhà của bạn không?",
        a: "In my house, there are many useful technical devices such as a television, a refrigerator, a washing machine, an air conditioner, a laptop, and smartphones.",
        aVi: "Trong nhà em có nhiều thiết bị kỹ thuật hữu ích như tivi, tủ lạnh, máy giặt, điều hòa, máy tính xách tay và điện thoại thông minh."
      },
      {
        qNum: 2,
        q: "2. In your opinion, what is the most helpful application to your studying?",
        qVi: "2. Theo ý kiến của bạn, ứng dụng (app) nào hữu ích nhất cho việc học tập của bạn?",
        a: "In my opinion, English dictionary apps and Google are the most helpful applications because they help me look up new words, practice pronunciation, and find study materials quickly.",
        aVi: "Theo ý kiến của em, ứng dụng từ điển tiếng Anh và Google là hữu ích nhất vì chúng giúp em tra từ mới, luyện phát âm và tìm tài liệu học tập nhanh chóng."
      }
    ]
  },

  // ==================== ĐỀ NÓI 10 ====================
  {
    id: "s_de10",
    title: "ĐỀ NÓI 10: Gia đình & Kỷ niệm gia đình đáng nhớ (Family Experience)",
    part1: [
      ...COMMON_INTERVIEW_Q1_Q4,
      {
        qNum: 5,
        q: "5. Who is the funniest person in your family?",
        qVi: "5. Ai là người vui tính/hài hước nhất trong gia đình bạn?",
        a: "My father (or my younger brother) is the funniest person in my family. He knows many funny jokes and always makes everyone laugh at dinner.",
        aVi: "Bố em (hoặc em trai em) là người hài hước nhất trong gia đình. Bố biết rất nhiều chuyện cười và luôn làm cả nhà cười vui vẻ trong bữa tối."
      },
      {
        qNum: 6,
        q: "6. Do your family often get together every day?",
        qVi: "6. Gia đình bạn có thường quây quần bên nhau mỗi ngày không?",
        a: "Yes, my family gets together every evening for dinner. We eat delicious food cooked by my mother and talk about our day.",
        aVi: "Dạ có, gia đình em quây quần bên nhau mỗi buổi tối để ăn cơm. Cả nhà ăn những món ngon mẹ nấu và kể chuyện về ngày hôm đó."
      },
      {
        qNum: 7,
        q: "7. Do you often take advice from your parents?",
        qVi: "7. Bạn có thường nghe theo lời khuyên của bố mẹ không?",
        a: "Yes, I always ask for and take advice from my parents when I have problems because they have a lot of life experience and always love me.",
        aVi: "Dạ có, em luôn xin và nghe theo lời khuyên của bố mẹ khi gặp khó khăn vì bố mẹ có nhiều kinh nghiệm sống và luôn yêu thương em."
      }
    ],
    part2: {
      prompt: "Describe a memorable family experience.\nYou should say about:\n- What you did\n- Who were with you\n- How you felt\n- Why the experience was memorable to you.",
      promptVi: "Miêu tả một trải nghiệm/kỷ niệm gia đình đáng nhớ:\n- Bạn đã làm gì\n- Ai đã ở đó cùng bạn\n- Bạn đã cảm thấy thế nào\n- Tại sao trải nghiệm đó lại đáng nhớ với bạn.",
      sampleSpeech: "Today, I would like to talk about a memorable family experience, which was our summer holiday trip to Da Nang beach last year. Firstly, I went there with my parents and my younger sister for three days. Secondly, we did many fun activities together. We swam in the blue sea, walked on the sandy beach, took a lot of beautiful family photos, and ate delicious fresh seafood at local restaurants. Thirdly, I felt extremely happy, warm, and relaxed during the whole trip. Finally, this experience was very memorable to me because my parents are usually busy with work, so this holiday gave our family precious time to be together and love each other more. I hope we can travel together again soon.",
      sampleSpeechVi: "Hôm nay em xin kể về một trải nghiệm gia đình đáng nhớ, đó là chuyến đi nghỉ hè tới biển Đà Nẵng vào năm ngoái. Thứ nhất, em đã đi cùng bố mẹ và em gái trong 3 ngày. Thứ hai, cả nhà đã làm rất nhiều hoạt động vui vẻ cùng nhau. Chúng em tắm biển, đi dạo trên bãi cát, chụp nhiều ảnh gia đình đẹp và ăn hải sản tươi ngon ở nhà hàng địa phương. Thứ ba, em cảm thấy vô cùng hạnh phúc, ấm áp và thư giãn suốt chuyến đi. Cuối cùng, kỷ niệm này rất đáng nhớ với em vì thường ngày bố mẹ bận đi làm, nên kỳ nghỉ này đã cho gia đình em khoảng thời gian quý giá bên nhau và yêu thương nhau hơn. Em hy vọng cả nhà sẽ sớm đi du lịch cùng nhau lần nữa."
    },
    part3: [
      {
        qNum: 1,
        q: "1. Who is the person you admire most in your family and why?",
        qVi: "1. Người bạn ngưỡng mộ nhất trong gia đình là ai và tại sao?",
        a: "The person I admire most in my family is my mother (or father) because she works very hard every day to take care of our family and always supports my education.",
        aVi: "Người em ngưỡng mộ nhất trong gia đình là mẹ (hoặc bố) vì mẹ làm việc rất vất vả mỗi ngày để chăm sóc gia đình và luôn ủng hộ việc học của em."
      },
      {
        qNum: 2,
        q: "2. Do you have a large or small family?",
        qVi: "2. Gia đình bạn là gia đình lớn (nhiều thế hệ) hay gia đình nhỏ?",
        a: "I have a small nuclear family with four people: my parents, my sister, and me. Although my family is small, our house is always full of love and laughter.",
        aVi: "Em có một gia đình hạt nhân nhỏ gồm 4 người: bố mẹ, em gái và em. Dù gia đình nhỏ nhưng ngôi nhà của em luôn tràn ngập tình yêu thương và tiếng cười."
      }
    ]
  }
];
