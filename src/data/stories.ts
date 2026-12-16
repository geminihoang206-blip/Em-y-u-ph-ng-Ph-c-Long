import { StoryBookData } from '../types/education';
import { SCHOOL_NAME } from './curriculum';

export const INITIAL_STORIES: StoryBookData[] = [
  {
    id: 'story-1',
    title: 'CHIẾC LÁ NHỎ VÀ KHU PHỐ XANH',
    topicId: 'module-4',
    topicLabel: 'Thiên nhiên và môi trường',
    themeSummary: 'Bảo vệ cây xanh và giữ gìn khu phố Phước Long luôn xanh – sạch – đẹp.',
    coverPreset: 'watering-trees',
    charactersIntro:
      'Bạn Nam (áo trắng, quần đỏ) và bạn Linh (áo trắng, váy đỏ) cùng cô giáo và gia đình chăm sóc góc cây xanh ở khu phố.',
    educationalMessage:
      'Hãy giữ gìn khu phố sạch đẹp, bỏ rác đúng nơi quy định và bảo vệ cây xanh quanh em.',
    createdAt: '2026-09-10',
    scenes: [
      {
        id: 's1-1',
        sceneNumber: 1,
        title: 'Buổi sáng ở công viên khu phố',
        narrative:
          'Sáng Chủ nhật nắng đẹp, bạn Nam và bạn Linh đi dạo ở góc cây xanh gần nhà tại phường Phước Long. Những tán lá non rung rinh trong gió mát thật dễ chịu.',
        dialogues: [
          { speaker: 'Linh', text: 'Nam ơi, cây xanh ở khu phố mình hôm nay nhiều lá non đẹp quá!' },
        ],
        illustrationPreset: 'watering-trees',
        mood: 'happy',
      },
      {
        id: 's1-2',
        sceneNumber: 2,
        title: 'Chuyện buồn dưới gốc cây nhỏ',
        narrative:
          'Khi bước tới gần bồn hoa, hai bạn bỗng thấy nhiều vỏ chai nhựa và túi giấy vứt bừa bãi quanh một cây non. Một chiếc lá nhỏ bị rác đè lên trông thật tội nghiệp.',
        dialogues: [
          { speaker: 'Nam', text: 'Ôi, ai lại vứt rác quanh gốc cây thế này? Cây sẽ bị ngộp mất!' },
        ],
        illustrationPreset: 'neighborhood-trash',
        mood: 'concerned',
      },
      {
        id: 's1-3',
        sceneNumber: 3,
        title: 'Cùng nhau bàn cách giúp cây',
        narrative:
          'Nam và Linh ngồi trên ghế đá trò chuyện. Hai bạn nhớ lại bài học ở Trường Tiểu học Nguyễn Văn Bá về việc giữ cho môi trường xanh và sạch sẽ.',
        dialogues: [
          {
            speaker: 'Linh',
            text: 'Rác làm khu phố mất đẹp và hại đất trồng cây. Chúng mình phải dọn sạch ngay thôi!',
          },
        ],
        illustrationPreset: 'park-discussion',
        mood: 'curious',
      },
      {
        id: 's1-4',
        sceneNumber: 4,
        title: 'Nhờ ba mẹ và cô giáo hướng dẫn',
        narrative:
          'Linh chạy về nhà kể cho mẹ nghe, còn Nam báo cho cô giáo ở gần khu phố. Mẹ và cô giáo khen hai bạn ngoan và chuẩn bị găng tay cùng túi đựng rác.',
        dialogues: [
          {
            speaker: 'Cô giáo',
            text: 'Hai em rất có ý thức! Cô và ba mẹ sẽ cùng các em làm sạch góc công viên nhé.',
          },
        ],
        illustrationPreset: 'cleaning-together',
        mood: 'helping',
      },
      {
        id: 's1-5',
        sceneNumber: 5,
        title: 'Phân loại rác đúng thùng',
        narrative:
          'Mọi người đeo găng tay sạch sẽ, nhặt từng vỏ chai nhựa bỏ vào thùng tái chế và gom lá khô gọn gàng. Chỉ một lát sau, bãi cỏ đã sạch bong.',
        dialogues: [
          { speaker: 'Nam', text: 'Chai nhựa vào thùng màu xanh, giấy vụn vào thùng màu vàng nè Linh!' },
        ],
        illustrationPreset: 'cleaning-together',
        mood: 'helping',
      },
      {
        id: 's1-6',
        sceneNumber: 6,
        title: 'Tưới nước mát cho cây non',
        narrative:
          'Dọn rác xong, Nam và Linh lấy bình tưới nhỏ tưới nước mát cho cây. Chiếc lá nhỏ được nâng niu vươn thẳng lên đón ánh nắng ban mai.',
        dialogues: [
          { speaker: 'Linh', text: 'Uống nước mát nhé cây nhỏ ơi! Mau lớn để cho khu phố nhiều bóng mát nha.' },
        ],
        illustrationPreset: 'watering-trees',
        mood: 'happy',
      },
      {
        id: 's1-7',
        sceneNumber: 7,
        title: 'Gắn bảng nhắc nhở dễ thương',
        narrative:
          'Cô giáo cùng các bạn nhỏ treo một tấm bảng gỗ xinh xắn cạnh bồn hoa. Các cô chú hàng xóm đi ngang qua đều mỉm cười ủng hộ.',
        dialogues: [
          { speaker: 'Bà hàng xóm', text: 'Các cháu lớp 1 giỏi quá! Bà cũng sẽ nhắc mọi người giữ gìn vườn hoa.' },
        ],
        illustrationPreset: 'neighbor-thank-you',
        mood: 'proud',
      },
      {
        id: 's1-8',
        sceneNumber: 8,
        title: 'Khu phố xanh tươi rộn rã tiếng cười',
        narrative:
          'Từ hôm đó, góc cây xanh phường Phước Long luôn sạch sẽ và tươi tốt. Nam và Linh rất vui vì đã góp sức giữ cho khu phố của mình thêm xanh – sạch – đẹp.',
        dialogues: [
          { speaker: 'Nam', text: 'Mỗi ngày giữ sạch một chút, khu phố mình sẽ luôn thật đẹp!' },
        ],
        illustrationPreset: 'green-street-happy',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q1-1',
        type: 'choice',
        question: 'Bạn Nam và bạn Linh đã nhìn thấy điều gì dưới gốc cây nhỏ ở công viên?',
        options: [
          'Nhiều vỏ chai nhựa và túi giấy vứt bừa bãi',
          'Một chiếc xe đạp màu đỏ',
          'Một quyển vở tập viết',
        ],
        correctIndex: 0,
      },
      {
        id: 'q1-2',
        type: 'good-bad',
        question: 'Hành động nào sau đây giúp bảo vệ cây xanh giống bạn Nam và bạn Linh?',
        options: [
          'Nhặt rác bỏ đúng thùng và tưới nước cho cây',
          'Vứt hộp sữa xuống bồn hoa',
          'Bẻ cành hoa mang về nhà',
        ],
        correctIndex: 0,
      },
      {
        id: 'q1-3',
        type: 'order',
        question: 'Việc nào xảy ra ĐẦU TIÊN trong câu chuyện?',
        options: [
          'Nam và Linh thấy rác quanh gốc cây nên bàn cách dọn sạch',
          'Cô giáo cùng hai bạn treo bảng giữ gìn vườn hoa',
          'Khu phố trở nên xanh tươi và sạch bóng',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'story-2',
    title: 'MỘT NGÀY Ở NGÔI TRƯỜNG THÂN YÊU',
    topicId: 'module-2',
    topicLabel: 'Ngôi nhà và trường học',
    themeSummary: `Tình yêu thầy cô, bạn bè và giữ lớp học sạch đẹp tại ${SCHOOL_NAME}.`,
    coverPreset: 'school-gate-morning',
    charactersIntro: `Bạn Nam và bạn Linh là học sinh lớp 1 tại ${SCHOOL_NAME}.`,
    educationalMessage:
      'Yêu quý ngôi trường Tiểu học Nguyễn Văn Bá, kính trọng thầy cô và biết quan tâm giúp đỡ bạn bè.',
    createdAt: '2026-09-11',
    scenes: [
      {
        id: 's2-1',
        sceneNumber: 1,
        title: 'Buổi sáng tại cổng trường',
        narrative: `Sáng sớm, mặt trời mỉm cười chiếu nắng xuống sân ${SCHOOL_NAME}. Nam và Linh đeo cặp sách gọn gàng, vui vẻ bước vào cổng trường.`,
        dialogues: [
          { speaker: 'Nam', text: 'Chào Linh nhé! Hôm nay chúng mình đến lớp thật sớm để trực nhật nào.' },
        ],
        illustrationPreset: 'school-gate-morning',
        mood: 'happy',
      },
      {
        id: 's2-2',
        sceneNumber: 2,
        title: 'Khoanh tay chào cô giáo',
        narrative:
          'Vừa vào đến cửa lớp 1, hai bạn thấy cô giáo đang mỉm cười đón học sinh. Nam và Linh đứng thẳng, khoanh tay thật lễ phép.',
        dialogues: [
          { speaker: 'Linh', text: 'Chúng em chào cô ạ!' },
          { speaker: 'Cô giáo', text: 'Cô chào hai em! Hôm nay các em trông thật tươi tắn.' },
        ],
        illustrationPreset: 'classroom-greeting',
        mood: 'happy',
      },
      {
        id: 's2-3',
        sceneNumber: 3,
        title: 'Giờ học vui và sôi nổi',
        narrative:
          'Trong giờ Tự nhiên và Xã hội, cả lớp lắng nghe cô giáo giảng bài. Khi muốn phát biểu ý kiến, Nam và Linh đều giơ tay ngay ngắn.',
        dialogues: [
          { speaker: 'Cô giáo', text: 'Nam trả lời rất đúng! Cả lớp vỗ tay khen bạn nào.' },
        ],
        illustrationPreset: 'classroom-greeting',
        mood: 'proud',
      },
      {
        id: 's2-4',
        sceneNumber: 4,
        title: 'Chia sẻ với bạn trong giờ học',
        narrative:
          'Đến giờ vẽ tranh, Nam tìm mãi không thấy hộp bút màu xanh đâu. Thấy vậy, Linh liền mở hộp bút của mình đưa sang cho bạn mượn.',
        dialogues: [
          { speaker: 'Linh', text: 'Nam dùng chung bút màu với tớ nhé!' },
          { speaker: 'Nam', text: 'Cảm ơn Linh nhiều lắm!' },
        ],
        illustrationPreset: 'classroom-tidy',
        mood: 'helping',
      },
      {
        id: 's2-5',
        sceneNumber: 5,
        title: 'Giờ ra chơi an toàn dưới sân trường',
        narrative:
          'Tiếng trống ra chơi vang lên. Các bạn nhỏ ùa ra sân trường rợp bóng cây. Nam, Linh và các bạn cùng chơi nhảy dây, không ai xô đẩy nhau.',
        dialogues: [
          { speaker: 'Nam', text: 'Chúng mình chơi nhảy dây nhẹ nhàng để không bị ngã nhé!' },
        ],
        illustrationPreset: 'school-break-play',
        mood: 'happy',
      },
      {
        id: 's2-6',
        sceneNumber: 6,
        title: 'Thu dọn lớp học cuối buổi',
        narrative:
          'Trước khi ra về, Nam xếp bàn ghế ngay ngắn, còn Linh nhặt mẩu giấy vụn bỏ vào sọt rác cuối lớp. Phòng học trở nên gọn gàng như mới.',
        dialogues: [
          { speaker: 'Linh', text: 'Lớp học sạch sẽ ngày mai cô và các bạn sẽ rất vui!' },
        ],
        illustrationPreset: 'classroom-tidy',
        mood: 'helping',
      },
      {
        id: 's2-7',
        sceneNumber: 7,
        title: 'Tạm biệt ngôi trường thân yêu',
        narrative: `Tan học, ba mẹ đến đón hai bạn ở cổng ${SCHOOL_NAME}. Nam và Linh vẫy tay chào cô giáo, lòng tràn ngập niềm vui.`,
        dialogues: [
          { speaker: 'Nam', text: 'Em chào cô em về ạ! Mai em lại đến trường học thật ngoan!' },
        ],
        illustrationPreset: 'school-gate-morning',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q2-1',
        type: 'choice',
        question: 'Bạn Nam và bạn Linh học tại ngôi trường nào?',
        options: [
          SCHOOL_NAME,
          'Trường Tiểu học Mùa Xuân',
          'Trường Mầm non Hoa Sen',
        ],
        correctIndex: 0,
      },
      {
        id: 'q2-2',
        type: 'match',
        question: 'Khi bạn Nam quên bút màu, bạn Linh đã làm gì?',
        options: [
          'Vui vẻ cho bạn mượn bút màu dùng chung',
          'Cất hộp bút đi không cho bạn thấy',
          'Chạy ra ngoài sân chơi',
        ],
        correctIndex: 0,
      },
      {
        id: 'q2-3',
        type: 'good-bad',
        question: 'Ở giờ ra chơi và cuối buổi học, việc nào là ĐÚNG?',
        options: [
          'Chơi an toàn không xô đẩy và xếp bàn ghế gọn gàng trước khi về',
          'Chạy nhảy trên cầu thang',
          'Vứt giấy nháp xuống gầm bàn',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'story-3',
    title: 'BÉ ĐI CHỢ CÙNG MẸ',
    topicId: 'module-3',
    topicLabel: 'Cộng đồng quanh em',
    themeSummary: 'Nhận biết hàng hóa quen thuộc và học cách cư xử lễ phép khi đi chợ.',
    coverPreset: 'market-entrance',
    charactersIntro: 'Bé Linh cùng mẹ đi chợ gần khu phố vào sáng cuối tuần.',
    educationalMessage:
      'Biết lễ phép chào hỏi người lớn, không tự ý lấy đồ và giữ trật tự khi đi mua sắm.',
    createdAt: '2026-09-12',
    scenes: [
      {
        id: 's3-1',
        sceneNumber: 1,
        title: 'Cùng mẹ chuẩn bị giỏ đi chợ',
        narrative:
          'Sáng thứ Bảy, mẹ rủ bé Linh cùng đi chợ gần nhà mua thức ăn cho bữa trưa. Linh vui vẻ mang theo chiếc giỏ mây nhỏ và nắm tay mẹ thật chặt.',
        dialogues: [
          { speaker: 'Mẹ', text: 'Hôm nay Linh đi chợ cùng mẹ và nhớ đi sát bên mẹ nhé!' },
        ],
        illustrationPreset: 'market-entrance',
        mood: 'happy',
      },
      {
        id: 's3-2',
        sceneNumber: 2,
        title: 'Gian hàng rau củ tươi xanh',
        narrative:
          'Vào trong chợ, Linh thấy rất nhiều sạp hàng sạch sẽ. Sạp bên trái bày đầy rau cải xanh mướt, cà rốt cam và những quả cà chua đỏ mọng.',
        dialogues: [
          { speaker: 'Linh', text: 'Mẹ ơi, rau cải và cà chua hôm nay tươi quá mẹ nhỉ!' },
        ],
        illustrationPreset: 'market-veggies',
        mood: 'curious',
      },
      {
        id: 's3-3',
        sceneNumber: 3,
        title: 'Chào hỏi cô bán hàng lễ phép',
        narrative:
          'Đến quầy trái cây, cô bán hàng tươi cười đón hai mẹ con. Linh khoanh tay cúi đầu chào cô thật ngoan khiến cô bán hàng rất vui.',
        dialogues: [
          { speaker: 'Linh', text: 'Cháu chào cô ạ!' },
          { speaker: 'Cô bán hàng', text: 'Ôi, bé Linh ngoan quá! Chào cháu nhé.' },
        ],
        illustrationPreset: 'market-polite',
        mood: 'happy',
      },
      {
        id: 's3-4',
        sceneNumber: 4,
        title: 'Không tự ý lấy đồ khi chưa xin phép',
        narrative:
          'Linh nhìn thấy chùm chôm chôm đỏ rực rất thích mắt. Nhưng Linh nhớ lời mẹ dạy, không tự ý đưa tay bốc mà đứng chờ mẹ hỏi mua.',
        dialogues: [
          { speaker: 'Linh', text: 'Mẹ ơi, mẹ mua giúp con mấy quả cam ngọt nhé ạ!' },
        ],
        illustrationPreset: 'market-veggies',
        mood: 'curious',
      },
      {
        id: 's3-5',
        sceneNumber: 5,
        title: 'Cẩn thận khi đi nơi đông người',
        narrative:
          'Lối đi trong chợ có nhiều cô chú qua lại. Linh luôn đi gọn về một bên, không chạy nhảy và không đùa nghịch làm đổ hàng hóa.',
        dialogues: [
          { speaker: 'Mẹ', text: 'Con đi ngoan như vậy thật là an toàn!' },
        ],
        illustrationPreset: 'market-entrance',
        mood: 'helping',
      },
      {
        id: 's3-6',
        sceneNumber: 6,
        title: 'Nói lời cảm ơn cô bán hàng',
        narrative:
          'Mẹ trả tiền cho cô bán hàng rồi nhận túi cam tươi. Linh dùng cả hai tay đỡ lấy túi nhỏ và nói lời cảm ơn thật rõ ràng.',
        dialogues: [
          { speaker: 'Linh', text: 'Cháu cảm ơn cô ạ! Cháu chào cô cháu về.' },
          { speaker: 'Cô bán hàng', text: 'Cảm ơn hai mẹ con, chúc bé học giỏi nhé!' },
        ],
        illustrationPreset: 'market-polite',
        mood: 'proud',
      },
      {
        id: 's3-7',
        sceneNumber: 7,
        title: 'Niềm vui trên đường về nhà',
        narrative:
          'Hai mẹ con xách giỏ rau quả tươi ngon về nhà nấu cơm trưa. Linh rất vui vì hôm nay mình đã là một người phụ tá nhỏ thật lễ phép.',
        dialogues: [
          { speaker: 'Mẹ', text: 'Hôm nay Linh vừa ngoan vừa giỏi, mẹ khen con!' },
        ],
        illustrationPreset: 'green-street-happy',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q3-1',
        type: 'choice',
        question: 'Khi thấy trái cây đẹp mắt ở sạp hàng, bạn Linh đã làm gì?',
        options: [
          'Không tự ý bốc đồ mà lễ phép xin phép mẹ mua',
          'Tự lấy bỏ vào túi ngay lập tức',
          'Chạy nhảy quanh quầy hàng',
        ],
        correctIndex: 0,
      },
      {
        id: 'q3-2',
        type: 'match',
        question: 'Khi nhận túi cam từ cô bán hàng, Linh nói câu gì?',
        options: [
          'Cháu cảm ơn cô ạ!',
          'Không nói gì và bỏ đi',
          'Đưa con nhanh lên!',
        ],
        correctIndex: 0,
      },
      {
        id: 'q3-3',
        type: 'good-bad',
        question: 'Cách đi chợ nào giúp bé luôn an toàn và lịch sự?',
        options: [
          'Nắm tay mẹ, đi gọn gàng và chào hỏi người lớn',
          'Chạy thật xa mẹ để tự chơi',
          'Chạm tay vào mọi đồ dễ vỡ',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'story-4',
    title: 'CON ĐƯỜNG ĐẾN TRƯỜNG AN TOÀN',
    topicId: 'module-5',
    topicLabel: 'An toàn mỗi ngày',
    themeSummary: 'Thực hành đội mũ bảo hiểm, đi vỉa hè và sang đường đúng luật.',
    coverPreset: 'traffic-helmet',
    charactersIntro: 'Bạn Nam, bạn Linh và ba cùng đi đến Trường Tiểu học Nguyễn Văn Bá.',
    educationalMessage:
      'Luôn tuân thủ quy tắc an toàn giao thông: đội mũ bảo hiểm, đi trên vỉa hè và nhìn đèn tín hiệu.',
    createdAt: '2026-09-13',
    scenes: [
      {
        id: 's4-1',
        sceneNumber: 1,
        title: 'Kiểm tra mũ bảo hiểm trước khi đi',
        narrative:
          'Sáng nay, ba chở Nam bằng xe máy đến trường. Trước khi lên xe, Nam tự đội mũ bảo hiểm vừa vặn và kiểm tra quai cài thật chắc.',
        dialogues: [
          { speaker: 'Ba', text: 'Nam nhớ cài quai mũ nghe tiếng tách mới an toàn con nhé!' },
        ],
        illustrationPreset: 'traffic-helmet',
        mood: 'happy',
      },
      {
        id: 's4-2',
        sceneNumber: 2,
        title: 'Bạn Linh đi bộ trên vỉa hè',
        narrative:
          'Ở con đường gần trường, bạn Linh và mẹ đi bộ tới lớp. Hai mẹ con đi gọn gàng trên phần vỉa hè dành cho người đi bộ, không bước xuống lòng đường.',
        dialogues: [
          { speaker: 'Mẹ', text: 'Đi trên vỉa hè tránh xa xe cộ sẽ rất an toàn con ạ!' },
        ],
        illustrationPreset: 'traffic-sidewalk',
        mood: 'happy',
      },
      {
        id: 's4-3',
        sceneNumber: 3,
        title: 'Gặp ngã tư có đèn tín hiệu',
        narrative:
          'Đến ngã tư, đèn giao thông chuyển sang màu đỏ rực. Mọi chiếc xe đều dừng lại ngay ngắn trước vạch trắng.',
        dialogues: [
          { speaker: 'Linh', text: 'Đèn đỏ rồi mẹ ơi, chúng mình đứng chờ trên vỉa hè nhé!' },
        ],
        illustrationPreset: 'traffic-light',
        mood: 'curious',
      },
      {
        id: 's4-4',
        sceneNumber: 4,
        title: 'Chú ý khi đèn chuyển màu vàng',
        narrative:
          'Từ xa, ba của Nam giảm tốc độ xe khi thấy đèn tín hiệu sắp đổi màu. Nam ngồi sau ôm chặt lưng ba, không quay đầu nghịch phá.',
        dialogues: [
          { speaker: 'Nam', text: 'Ba ơi, con ngồi ngoan ôm chặt ba rồi ạ!' },
        ],
        illustrationPreset: 'traffic-light',
        mood: 'helping',
      },
      {
        id: 's4-5',
        sceneNumber: 5,
        title: 'Qua đường trên vạch kẻ trắng',
        narrative:
          'Khi đèn xanh cho người đi bộ bật sáng, mẹ nắm tay Linh thật chặt. Hai mẹ con nhìn trái, nhìn phải rồi mới bước đều trên vạch kẻ đường.',
        dialogues: [
          { speaker: 'Linh', text: 'Đèn xanh rồi, nhìn hai bên an toàn mới qua đường ạ!' },
        ],
        illustrationPreset: 'traffic-crosswalk',
        mood: 'helping',
      },
      {
        id: 's4-6',
        sceneNumber: 6,
        title: 'Đến cổng trường đúng giờ',
        narrative: `Cả Nam và Linh cùng đến cổng ${SCHOOL_NAME} đúng giờ và an toàn. Hai bạn chào ba mẹ trước khi bước vào sân trường.`,
        dialogues: [
          { speaker: 'Nam', text: 'Chào ba con vào lớp ạ! Chiều ba đón con nha!' },
        ],
        illustrationPreset: 'school-gate-morning',
        mood: 'happy',
      },
      {
        id: 's4-7',
        sceneNumber: 7,
        title: 'Bài học giao thông em luôn nhớ',
        narrative:
          'Trong giờ sinh hoạt, cô giáo khen Nam và Linh đã nhớ đúng quy tắc đi đường an toàn. Các bạn cả lớp cùng hứa thực hiện mỗi ngày.',
        dialogues: [
          { speaker: 'Cô giáo', text: 'Đội mũ bảo hiểm và đi đúng phần đường giúp các em luôn bình an!' },
        ],
        illustrationPreset: 'classroom-greeting',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q4-1',
        type: 'choice',
        question: 'Trước khi ngồi lên xe máy đi học cùng ba, bạn Nam đã làm gì?',
        options: [
          'Đội mũ bảo hiểm vừa vặn và cài quai chắc chắn',
          'Cầm mũ bảo hiểm trên tay không đội',
          'Đứng trên yên xe',
        ],
        correctIndex: 0,
      },
      {
        id: 'q4-2',
        type: 'choice',
        question: 'Khi qua đường cùng mẹ, bạn Linh bước đi ở đâu?',
        options: [
          'Nắm tay mẹ đi trên vạch kẻ dành cho người đi bộ khi đèn xanh',
          'Chạy vội qua đường lúc đèn đỏ',
          'Đi một mình giữa dòng xe',
        ],
        correctIndex: 0,
      },
      {
        id: 'q4-3',
        type: 'order',
        question: 'Trước khi bước qua đường cùng người lớn, em cần làm gì?',
        options: [
          'Chờ đèn xanh, quan sát trái phải rồi mới đi trên vạch kẻ đường',
          'Nhắm mắt chạy thật nhanh',
          'Vừa qua đường vừa đá bóng',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'story-5',
    title: 'BẠN NHỎ GIÚP ĐỠ HÀNG XÓM',
    topicId: 'module-6',
    topicLabel: 'Em làm việc tốt',
    themeSummary: 'Lòng nhân ái, lễ phép và sẵn sàng giúp đỡ hàng xóm vừa sức mình.',
    coverPreset: 'neighbor-heavy-bags',
    charactersIntro: 'Bạn Linh và ba mẹ cùng giúp đỡ bà hàng xóm thân thiện ở đầu ngõ.',
    educationalMessage:
      'Hãy biết quan tâm, hỏi thăm và giúp đỡ mọi người xung quanh bằng những việc làm phù hợp với sức của em.',
    createdAt: '2026-09-14',
    scenes: [
      {
        id: 's5-1',
        sceneNumber: 1,
        title: 'Buổi chiều yên bình trong con hẻm nhỏ',
        narrative:
          'Chiều thứ Sáu, đi học về đến đầu ngõ, bạn Linh cùng mẹ đi bộ về nhà. Con hẻm nhỏ ở phường Phước Long thật sạch sẽ và rợp bóng cây.',
        dialogues: [
          { speaker: 'Linh', text: 'Mẹ ơi, hôm nay ở lớp con được cô giáo khen viết chữ đẹp đó ạ!' },
        ],
        illustrationPreset: 'explore-houses',
        mood: 'happy',
      },
      {
        id: 's5-2',
        sceneNumber: 2,
        title: 'Bà hàng xóm xách nhiều túi nặng',
        narrative:
          'Bỗng Linh nhìn thấy bà Tư hàng xóm đi chợ về. Trên tay bà xách mấy túi rau và trái cây trông hơi nặng nên bà đi khá chậm.',
        dialogues: [
          { speaker: 'Linh', text: 'Mẹ ơi, bà Tư xách nhiều đồ quá! Con muốn qua giúp bà được không ạ?' },
        ],
        illustrationPreset: 'neighbor-heavy-bags',
        mood: 'concerned',
      },
      {
        id: 's5-3',
        sceneNumber: 3,
        title: 'Xin phép mẹ trước khi giúp đỡ',
        narrative:
          'Mẹ mỉm cười gật đầu đồng ý và đi cùng Linh tới chỗ bà Tư. Linh chạy bước nhỏ lại gần, khoanh tay chào bà thật lễ phép.',
        dialogues: [
          { speaker: 'Linh', text: 'Cháu chào bà ạ! Bà để cháu và mẹ xách phụ bà nhé.' },
        ],
        illustrationPreset: 'neighbor-helping',
        mood: 'helping',
      },
      {
        id: 's5-4',
        sceneNumber: 4,
        title: 'Xách giúp túi đồ nhẹ vừa sức',
        narrative:
          'Mẹ xách giúp bà túi đồ nặng, còn Linh cẩn thận cầm giúp bà túi bánh mì và bó hành nhẹ nhàng bằng cả hai tay.',
        dialogues: [
          { speaker: 'Bà hàng xóm', text: 'Cảm ơn hai mẹ con! Bé Linh nhỏ mà khéo tay quá.' },
        ],
        illustrationPreset: 'neighbor-helping',
        mood: 'helping',
      },
      {
        id: 's5-5',
        sceneNumber: 5,
        title: 'Đưa bà về tới tận cửa nhà',
        narrative:
          'Chỉ một đoạn ngắn là tới cửa nhà bà Tư. Linh đặt túi đồ ngay ngắn lên chiếc bàn gỗ ngoài hiên nhà cho bà rồi mới đứng nghỉ.',
        dialogues: [
          { speaker: 'Linh', text: 'Cháu để đồ lên bàn cho bà rồi ạ!' },
        ],
        illustrationPreset: 'neighbor-thank-you',
        mood: 'happy',
      },
      {
        id: 's5-6',
        sceneNumber: 6,
        title: 'Nụ cười ấm áp tình hàng xóm',
        narrative:
          'Bà Tư vui mừng xoa đầu khen ngợi Linh chăm ngoan, hiếu thảo và biết thương người lớn tuổi. Mẹ cũng mỉm cười tự hào về con gái.',
        dialogues: [
          { speaker: 'Bà hàng xóm', text: 'Bà cảm ơn cháu nhiều lắm! Cháu thật là một bạn nhỏ tốt bụng.' },
        ],
        illustrationPreset: 'neighbor-thank-you',
        mood: 'proud',
      },
      {
        id: 's5-7',
        sceneNumber: 7,
        title: 'Ghi vào Nhật ký việc tốt của bé',
        narrative:
          'Về đến nhà, Linh lấy sổ tay đánh dấu thêm một việc tốt trong ngày. Linh hiểu rằng giúp đỡ hàng xóm khiến cả khu phố thêm ấm áp.',
        dialogues: [
          { speaker: 'Linh', text: 'Ngày mai em sẽ tiếp tục làm thêm nhiều việc tốt nữa!' },
        ],
        illustrationPreset: 'celebration-phuoc-long',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q5-1',
        type: 'choice',
        question: 'Thấy bà Tư xách nhiều túi nặng, bạn Linh đã làm gì đầu tiên?',
        options: [
          'Hỏi xin phép mẹ rồi cùng mẹ đến chào và giúp bà',
          'Đứng nhìn từ xa rồi bỏ đi',
          'Giật túi đồ trên tay bà chạy đi',
        ],
        correctIndex: 0,
      },
      {
        id: 'q5-2',
        type: 'match',
        question: 'Bạn Linh đã xách giúp bà món đồ nào?',
        options: [
          'Túi đồ nhẹ vừa sức mình',
          'Thùng nước thật to và nặng',
          'Không xách gì cả',
        ],
        correctIndex: 0,
      },
      {
        id: 'q5-3',
        type: 'good-bad',
        question: 'Việc làm của bạn Linh thể hiện điều gì?',
        options: [
          'Lòng tốt, sự lễ phép và biết giúp đỡ hàng xóm vừa sức',
          'Sự ồn ào gây phiền cho hàng xóm',
          'Sự cẩu thả khi đi đường',
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'story-6',
    title: 'HÀNH TRÌNH KHÁM PHÁ PHƯỚC LONG',
    topicId: 'module-1',
    topicLabel: 'Phước Long quê em',
    themeSummary: `Khám phá cảnh đẹp khu phố, công viên, chợ và ${SCHOOL_NAME} tại phường Phước Long.`,
    coverPreset: 'celebration-phuoc-long',
    charactersIntro: 'Nam, Linh cùng gia đình dạo quanh khám phá nơi mình sinh sống và lớn lên.',
    educationalMessage:
      'Thêm yêu quý, tự hào và chung tay giữ gìn phường Phước Long ngày càng văn minh, sạch đẹp.',
    createdAt: '2026-09-15',
    scenes: [
      {
        id: 's6-1',
        sceneNumber: 1,
        title: 'Chuyến dạo chơi cuối tuần',
        narrative:
          'Cuối tuần nắng dịu, ba mẹ dẫn Nam và Linh đi dạo quanh khu phố nơi gia đình sinh sống tại phường Phước Long, Thành phố Hồ Chí Minh.',
        dialogues: [
          { speaker: 'Nam', text: 'Hôm nay cả nhà mình cùng khám phá những nơi quen thuộc quanh nhà nhé!' },
        ],
        illustrationPreset: 'explore-houses',
        mood: 'happy',
      },
      {
        id: 's6-2',
        sceneNumber: 2,
        title: 'Những ngôi nhà ấm áp tình thương',
        narrative:
          'Dọc theo con đường sạch sẽ có những ngôi nhà mái ngói đỏ tươi, các tòa chung cư khang trang và nhiều chậu hoa rực rỡ trước hiên.',
        dialogues: [
          { speaker: 'Linh', text: 'Nhà nào cũng trồng cây hoa xanh mát nhìn thích quá ba ạ!' },
        ],
        illustrationPreset: 'explore-houses',
        mood: 'curious',
      },
      {
        id: 's6-3',
        sceneNumber: 3,
        title: `Ghé thăm ${SCHOOL_NAME}`,
        narrative: `Đi thêm một đoạn, hai bạn reo lên khi thấy cổng ${SCHOOL_NAME}. Ngôi trường khang trang với hàng cây rợp bóng mát là nơi các em học mỗi ngày.`,
        dialogues: [
          { speaker: 'Nam', text: 'Kia là Trường Tiểu học Nguyễn Văn Bá của chúng mình đó mẹ ơi!' },
        ],
        illustrationPreset: 'explore-school-map',
        mood: 'proud',
      },
      {
        id: 's6-4',
        sceneNumber: 4,
        title: 'Công viên xanh mát tiếng chim',
        narrative:
          'Cả nhà dừng chân nghỉ ngơi tại không gian công viên cây xanh. Các bác lớn tuổi tập thể dục, còn trẻ nhỏ vui chơi trên bãi cỏ sạch sẽ.',
        dialogues: [
          { speaker: 'Mẹ', text: 'Nhờ mọi người không xả rác mà công viên luôn xanh sạch đấy các con.' },
        ],
        illustrationPreset: 'explore-park-family',
        mood: 'happy',
      },
      {
        id: 's6-5',
        sceneNumber: 5,
        title: 'Những cô chú lao động thầm lặng',
        narrative:
          'Trên đường đi, Nam và Linh thấy cô công nhân vệ sinh đang quét lá và chú công an điều tiết giao thông. Hai bạn đều mỉm cười chào hỏi.',
        dialogues: [
          { speaker: 'Linh', text: 'Nhờ có các cô chú mà phường Phước Long mình vừa an toàn vừa sạch đẹp!' },
        ],
        illustrationPreset: 'green-street-happy',
        mood: 'helping',
      },
      {
        id: 's6-6',
        sceneNumber: 6,
        title: 'Ghi nhớ nơi em sống và lớn lên',
        narrative:
          'Ba lấy cuốn sổ tay nhỏ cùng Nam và Linh vẽ lại hành trình hôm nay: từ nhà ở, con đường đi học tới Trường Tiểu học Nguyễn Văn Bá thân yêu.',
        dialogues: [
          { speaker: 'Ba', text: 'Nơi đây chính là quê hương gần gũi nuôi dưỡng tuổi thơ của hai con.' },
        ],
        illustrationPreset: 'explore-school-map',
        mood: 'curious',
      },
      {
        id: 's6-7',
        sceneNumber: 7,
        title: 'Em yêu phường Phước Long',
        narrative:
          'Kết thúc chuyến đi, Nam và Linh cùng nắm tay nhau hứa sẽ học thật chăm ngoan, làm nhiều việc tốt để phường Phước Long mãi xanh tươi.',
        dialogues: [
          { speaker: 'Nam', text: 'Chúng mình mãi yêu phường Phước Long – nơi em sống và lớn lên!' },
        ],
        illustrationPreset: 'celebration-phuoc-long',
        mood: 'proud',
      },
    ],
    quiz: [
      {
        id: 'q6-1',
        type: 'choice',
        question: 'Nam và Linh đã ghé thăm ngôi trường nào trong chuyến đi?',
        options: [
          SCHOOL_NAME,
          'Trường Tiểu học Ngôi Sao',
          'Trường Trung học Lê Lợi',
        ],
        correctIndex: 0,
      },
      {
        id: 'q6-2',
        type: 'choice',
        question: 'Trong hành trình khám phá phường Phước Long, hai bạn đã thấy những nơi nào?',
        options: [
          'Nhà ở, trường học, công viên cây xanh và đường phố sạch đẹp',
          'Sa mạc đầy cát nóng',
          'Ngọn núi tuyết quanh năm',
        ],
        correctIndex: 0,
      },
      {
        id: 'q6-3',
        type: 'good-bad',
        question: 'Em cần làm gì để thể hiện tình yêu với phường Phước Long?',
        options: [
          'Học tập chăm ngoan, giữ gìn vệ sinh chung và lễ phép với mọi người',
          'Xả rác ra đường phố',
          'Quên chào hỏi hàng xóm',
        ],
        correctIndex: 0,
      },
    ],
  },
];
