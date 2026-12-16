import {
  GoodDeedItem,
  LearningModule,
  LearningResource,
  MapLocationNode,
} from '../types/education';

export const ASSETS = {
  heroNeighborhood: '/src/assets/images/hero_phuoc_long_neighborhood_1797428148016.jpg',
  mascotNam: '/src/assets/images/mascot_schoolboy_nam_1797428146654.jpg',
  mascotLinh: '/src/assets/images/mascot_schoolgirl_linh_1797428147976.jpg',
  schoolCampus: '/src/assets/images/school_nguyen_van_ba_1797428148936.jpg',
  communityMarket: '/src/assets/images/community_helpers_market_1797428149080.jpg',
  natureSafety: '/src/assets/images/nature_safety_good_deeds_1797428150031.jpg',
};

export const SCHOOL_NAME = 'TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ';
export const WARD_NAME = 'Phường Phước Long, Thành phố Hồ Chí Minh';

export const MODULES: LearningModule[] = [
  {
    id: 'module-1',
    order: 1,
    title: 'Phước Long quê em',
    shortTitle: 'Phước Long quê em',
    description: 'Làm quen với khu phố, con đường đến trường và cảnh đẹp quanh em.',
    objective:
      'Giúp học sinh lớp 1 nhận biết nơi mình đang sống tại phường Phước Long, quan sát đường phố, khu dân cư và con đường đến Trường Tiểu học Nguyễn Văn Bá.',
    accentColor: 'sky',
    imagePath: ASSETS.heroNeighborhood,
    imageAlt: 'Khung cảnh khu dân cư xanh sạch đẹp tại phường Phước Long',
    activityTitle: 'ĐÂU LÀ PHƯỚC LONG?',
    activitySubtitle: 'Bé hãy quan sát hình ảnh và chọn đáp án đúng về nơi em sinh sống nhé!',
    lessons: [
      {
        id: 'm1-l1',
        number: 'Bài 1',
        title: 'Phước Long trong mắt em',
        summary:
          'Phường Phước Long là nơi em cùng gia đình sinh sống, học tập và vui chơi mỗi ngày.',
        keyPoints: [
          'Phường Phước Long thuộc Thành phố Hồ Chí Minh, có nhiều khu dân cư ấm áp.',
          'Xung quanh có nhà ở, hàng cây xanh, đường phố sạch sẽ và trường học thân yêu.',
          'Em quan sát và ghi nhớ những địa điểm quen thuộc gần nhà mình.',
          'Em tự hào và yêu quý nơi mình đang lớn lên từng ngày.',
        ],
        observationPrompt:
          'Hãy nhìn bức tranh khu phố bên cạnh và kể tên 3 sự vật quen thuộc mà em nhìn thấy.',
        practiceTip: 'Cùng ba mẹ đi dạo cuối tuần và nói tên khu phố nơi gia đình mình ở.',
      },
      {
        id: 'm1-l2',
        number: 'Bài 2',
        title: 'Khu phố nơi em sống',
        summary:
          'Khu phố của em có nhà phố, chung cư, con hẻm nhỏ và những người hàng xóm hiền hòa.',
        keyPoints: [
          'Có nhiều kiểu nhà khác nhau: nhà tầng, nhà cấp bốn, căn hộ chung cư.',
          'Đường phố và con hẻm luôn cần được giữ gọn gàng, không xả rác bừa bãi.',
          'Mọi người trong khu phố chào hỏi thân thiện và giúp đỡ lẫn nhau.',
          'Buổi sáng và buổi chiều có nhiều hoạt động tập thể dục, dạo bộ vui vẻ.',
        ],
        observationPrompt:
          'Nhà của em giống kiểu nhà nào? Em thường thấy cô chú hàng xóm làm gì vào buổi sáng?',
        practiceTip: 'Gặp người lớn trong khu phố, em nhớ khoanh tay lễ phép chào hỏi nhé!',
      },
      {
        id: 'm1-l3',
        number: 'Bài 3',
        title: 'Con đường đến trường',
        summary:
          'Mỗi sáng em đi trên con đường quen thuộc để đến Trường Tiểu học Nguyễn Văn Bá.',
        keyPoints: [
          'Trên đường đến trường có vỉa hè, cây xanh, vạch kẻ đường và đèn tín hiệu.',
          'Các phương tiện phổ biến là xe đạp, xe máy, xe buýt và ô tô.',
          'Em nhận biết biển báo cơ bản: đèn đỏ dừng lại, đèn xanh được đi, vạch sang đường.',
          'Em luôn đi cùng người lớn và quan sát cẩn thận trên đường đến lớp.',
        ],
        observationPrompt:
          'Hằng ngày em đến Trường Tiểu học Nguyễn Văn Bá bằng phương tiện gì? Em đi qua những đâu?',
        practiceTip: 'Kể lại cho bạn nghe 2 vật quen thuộc em nhìn thấy trên đường đi học.',
      },
    ],
  },
  {
    id: 'module-2',
    order: 2,
    title: 'Ngôi nhà và trường học',
    shortTitle: 'Ngôi nhà & trường học',
    description: 'Khám phá gia đình ấm áp và Trường Tiểu học Nguyễn Văn Bá thân yêu.',
    objective:
      'Giúp học sinh hiểu về các thành viên trong gia đình, biết giữ nhà cửa gọn gàng và yêu mến thầy cô, bạn bè tại Trường Tiểu học Nguyễn Văn Bá.',
    accentColor: 'orange',
    imagePath: ASSETS.schoolCampus,
    imageAlt: 'Khuôn viên Trường Tiểu học Nguyễn Văn Bá thân thiện và xanh mát',
    activityTitle: 'EM HÃY TÌM ĐÚNG KHU VỰC TRONG TRƯỜNG',
    activitySubtitle:
      'Bé hãy bấm vào từng khu vực của Trường Tiểu học Nguyễn Văn Bá để khám phá nhé!',
    lessons: [
      {
        id: 'm2-l1',
        number: 'Bài 1',
        title: 'Ngôi nhà thân yêu',
        summary:
          'Ngôi nhà là tổ ấm che chở cho cả gia đình, nơi ông bà, cha mẹ và anh chị em yêu thương nhau.',
        keyPoints: [
          'Gia đình có ông bà, ba mẹ, anh chị em luôn quan tâm chăm sóc lẫn nhau.',
          'Mỗi bạn nhỏ đều có việc phù hợp với sức mình như xếp dép, cất đồ chơi, gấp chăn.',
          'Phòng khách, phòng ngủ, nhà bếp cần được giữ sạch sẽ và ngăn nắp.',
          'Em biết nói lời cảm ơn, xin phép và lễ phép với người thân.',
        ],
        observationPrompt:
          'Ở nhà, em thường làm việc gì để giúp đỡ ba mẹ và giữ phòng học của mình gọn gàng?',
        practiceTip: 'Sau khi học bài xong, em tự xếp sách vở vào cặp ngay ngắn nhé!',
      },
      {
        id: 'm2-l2',
        number: 'Bài 2',
        title: 'Ngôi trường thân yêu của em',
        summary:
          'Em là học sinh lớp 1 tại Trường Tiểu học Nguyễn Văn Bá – ngôi trường vui tươi, sạch đẹp.',
        keyPoints: [
          'Trường Tiểu học Nguyễn Văn Bá có lớp học sáng sủa, sân trường rợp bóng cây và thư viện nhiều sách hay.',
          'Ở trường có thầy cô giáo, bạn bè cùng lớp, cô chú bảo vệ và cô chú phục vụ thân thiện.',
          'Mỗi khu vực trong trường đều có ích: phòng học để tiếp thu bài, sân trường để vui chơi, thư viện để đọc sách, nhà vệ sinh sạch sẽ để giữ vệ sinh.',
          'Em yêu quý thầy cô và giữ gìn trường lớp luôn xanh – sạch – đẹp.',
        ],
        observationPrompt:
          'Em thích nhất khu vực nào ở Trường Tiểu học Nguyễn Văn Bá? Vì sao em thích nơi đó?',
        practiceTip: 'Nhớ giữ im lặng khi vào thư viện và bỏ rác đúng nơi quy định ở sân trường.',
      },
      {
        id: 'm2-l3',
        number: 'Bài 3',
        title: 'Một ngày ở trường em',
        summary:
          'Một ngày học tập ở trường thật vui với giờ học trên lớp, giờ ra chơi và các hoạt động tập thể.',
        keyPoints: [
          'Đầu giờ, em đến lớp đúng giờ, chào thầy cô và chuẩn bị sách vở.',
          'Trong giờ học, em chăm chú lắng nghe, giơ tay phát biểu lễ phép.',
          'Giờ ra chơi, em chơi trò chơi an toàn cùng bạn và không xô đẩy nhau.',
          'Cuối buổi, em cùng bạn trực nhật lau bảng, xếp bàn ghế gọn gàng trước khi ra về.',
        ],
        observationPrompt: 'Sáng nay khi đến lớp, em và các bạn đã làm những hoạt động gì?',
        practiceTip: 'Cùng bạn giữ ngăn bàn sạch sẽ, không viết vẽ bậy lên mặt bàn.',
      },
    ],
  },
  {
    id: 'module-3',
    order: 3,
    title: 'Cộng đồng quanh em',
    shortTitle: 'Cộng đồng quanh em',
    description: 'Tìm hiểu về chợ, cửa hàng, các nghề nghiệp và hàng xóm thân thiện.',
    objective:
      'Giúp học sinh nhận biết các hoạt động mua bán quen thuộc, biết ơn những người làm việc quanh em và cư xử lịch sự với hàng xóm.',
    accentColor: 'amber',
    imagePath: ASSETS.communityMarket,
    imageAlt: 'Chợ địa phương và những người lao động thân thiện quanh em',
    activityTitle: 'AI ĐANG GIÚP ÍCH CHO CỘNG ĐỒNG?',
    activitySubtitle: 'Bé hãy nối đúng nghề nghiệp với công việc giúp ích cho khu phố nhé!',
    lessons: [
      {
        id: 'm3-l1',
        number: 'Bài 1',
        title: 'Chợ và cửa hàng quanh em',
        summary:
          'Xung quanh khu phố có chợ truyền thống, cửa hàng tạp hóa và siêu thị bán nhiều hàng hóa quen thuộc.',
        keyPoints: [
          'Chợ và cửa hàng cung cấp rau củ, trái cây, gạo, sữa và đồ dùng hằng ngày.',
          'Siêu thị có các quầy hàng sắp xếp ngăn nắp theo từng nhóm thực phẩm.',
          'Khi đi mua sắm cùng người lớn, em không chạy nhảy và không tự ý mở đồ.',
          'Em biết nói lời lễ phép: "Cháu cảm ơn cô", "Con chào bác ạ".',
        ],
        observationPrompt: 'Khi cùng mẹ đi chợ hoặc siêu thị, em thường thấy những mặt hàng nào?',
        practiceTip: 'Tập nói lời cảm ơn cô bán hàng khi nhận đồ cùng mẹ nhé!',
      },
      {
        id: 'm3-l2',
        number: 'Bài 2',
        title: 'Những người làm việc quanh em',
        summary:
          'Khu phố luôn an toàn, sạch đẹp và tiện lợi nhờ công sức của rất nhiều cô chú lao động.',
        keyPoints: [
          'Chú công an giúp giữ gìn trật tự và điều tiết giao thông an toàn.',
          'Bác sĩ, nhân viên y tế chăm sóc sức khỏe cho mọi người.',
          'Cô chú công nhân vệ sinh quét dọn đường phố luôn sạch sẽ.',
          'Cô bán hàng, bác làm vườn và chú bảo vệ đều làm những công việc rất đáng quý.',
        ],
        observationPrompt: 'Nếu thiếu cô chú công nhân vệ sinh, đường phố của chúng ta sẽ ra sao?',
        practiceTip: 'Em hãy mỉm cười, chào hỏi và trân trọng mọi nghề nghiệp quanh mình.',
      },
      {
        id: 'm3-l3',
        number: 'Bài 3',
        title: 'Những người hàng xóm thân thiện',
        summary:
          'Hàng xóm là những người sống gần nhà ta, luôn thân ái và sẵn sàng giúp đỡ khi cần.',
        keyPoints: [
          'Khi gặp ông bà, cô chú hàng xóm, em mỉm cười chào hỏi lễ phép.',
          'Em chơi hòa thuận, biết chia sẻ đồ chơi với các bạn cùng khu phố.',
          'Không mở nhạc quá to hay nô đùa gây ồn làm phiền nhà bên cạnh.',
          'Biết quan tâm hỏi thăm khi người thân hoặc hàng xóm cần giúp đỡ việc nhỏ.',
        ],
        observationPrompt: 'Hôm nay gặp hàng xóm ở cổng nhà, em đã chào hỏi thế nào?',
        practiceTip: 'Giữ trật tự vào buổi trưa và buổi tối để hàng xóm nghỉ ngơi thoải mái.',
      },
    ],
  },
  {
    id: 'module-4',
    order: 4,
    title: 'Thiên nhiên và môi trường',
    shortTitle: 'Thiên nhiên & môi trường',
    description: 'Khám phá cây xanh, giữ khu phố xanh – sạch – đẹp và yêu thiên nhiên.',
    objective:
      'Giúp học sinh nhận biết các bộ phận của cây, hiểu lợi ích của cây xanh và thực hành các hành động bảo vệ môi trường xanh – sạch – đẹp.',
    accentColor: 'green',
    imagePath: ASSETS.natureSafety,
    imageAlt: 'Các bạn nhỏ tưới cây xanh và phân loại rác bảo vệ môi trường',
    activityTitle: 'HÀNH ĐỘNG NÀO ĐÚNG?',
    activitySubtitle: 'Bé hãy chọn hành động giúp khu phố Phước Long thêm xanh, sạch, đẹp nhé!',
    lessons: [
      {
        id: 'm4-l1',
        number: 'Bài 1',
        title: 'Cây xanh quanh em',
        summary:
          'Xung quanh nhà và sân trường có rất nhiều cây xanh mang lại bóng mát và không khí trong lành.',
        keyPoints: [
          'Một cây xanh thường gồm các bộ phận: rễ, thân, cành, lá, hoa và quả.',
          'Cây xanh cho bóng mát, lọc không khí sạch, cho hoa đẹp và trái ngọt.',
          'Em biết tưới nước vừa đủ, nhặt lá úa và không bẻ cành hái hoa.',
          'Chăm sóc cây mỗi ngày giúp góc học tập và sân trường thêm tươi mát.',
        ],
        observationPrompt:
          'Ở sân trường hoặc ban công nhà em có cây gì? Em nhìn thấy những bộ phận nào của cây?',
        practiceTip: 'Nhớ tưới nước cho một chậu cây nhỏ vào buổi sáng sớm hoặc chiều mát.',
      },
      {
        id: 'm4-l2',
        number: 'Bài 2',
        title: 'Khu phố xanh – sạch – đẹp',
        summary:
          'Môi trường sạch đẹp giúp mọi người khỏe mạnh và vui vẻ hơn mỗi ngày.',
        keyPoints: [
          'Nhận biết nơi sạch sẽ (không rác, cây tươi tốt) và nơi bị ô nhiễm (nhiều rác thải, nước bẩn).',
          'Bỏ rác đúng nơi quy định và tập phân loại rác nhựa, giấy, rác hữu cơ.',
          'Khóa vòi nước sau khi rửa tay và tắt điện khi ra khỏi phòng.',
          'Bảo vệ bồn hoa, thảm cỏ ở công viên và khu dân cư.',
        ],
        observationPrompt: 'Khi uống xong hộp sữa ở công viên, em cần làm gì với vỏ hộp?',
        practiceTip: 'Luôn mang theo chai nước cá nhân và bỏ rác vào đúng thùng phân loại.',
      },
      {
        id: 'm4-l3',
        number: 'Bài 3',
        title: 'Em yêu thiên nhiên',
        summary:
          'Thiên nhiên quanh em thật kỳ thú với cây cối, hoa lá, chim chóc và các con vật dễ thương.',
        keyPoints: [
          'Quan sát tiếng chim hót, đàn bướm bay quanh vườn hoa buổi sáng.',
          'Yêu thương vật nuôi và không trêu chọc, làm đau động vật nhỏ.',
          'Thực hiện thói quen thân thiện với thiên nhiên cùng bạn bè và gia đình.',
          'Giữ gìn vẻ đẹp tự nhiên của công viên và khu phố nơi em ở.',
        ],
        observationPrompt: 'Em yêu thích loài hoa hay con vật hiền lành nào nhất quanh nhà?',
        practiceTip: 'Đọc truyện tranh "Bạn nhỏ giữ khu phố xanh" ở mục Học liệu bên dưới nhé!',
      },
    ],
  },
  {
    id: 'module-5',
    order: 5,
    title: 'An toàn mỗi ngày',
    shortTitle: 'An toàn mỗi ngày',
    description: 'Thực hành đi đường an toàn, phòng tránh nguy hiểm ở nhà và trường học.',
    objective:
      'Trang bị cho học sinh lớp 1 kỹ năng tự bảo vệ bản thân khi tham gia giao thông, khi ở nhà, ở trường và nơi công cộng.',
    accentColor: 'rose',
    imagePath: ASSETS.natureSafety,
    imageAlt: 'Các bạn nhỏ đội mũ bảo hiểm an toàn cùng người thân',
    activityTitle: 'BÉ CHỌN CÁCH AN TOÀN',
    activitySubtitle: 'Gặp tình huống hằng ngày, bé hãy chọn cách xử lý an toàn nhất nhé!',
    lessons: [
      {
        id: 'm5-l1',
        number: 'Bài 1',
        title: 'Bé tham gia giao thông an toàn',
        summary:
          'Tuân thủ quy tắc giao thông giúp em đến trường và về nhà an toàn mỗi ngày.',
        keyPoints: [
          'Đi bộ trên vỉa hè, đi sát lề đường bên phải nếu không có vỉa hè.',
          'Luôn đội mũ bảo hiểm cài quai đúng cách khi ngồi trên xe máy.',
          'Khi qua đường phải nắm tay người lớn, đi trên vạch kẻ dành cho người đi bộ.',
          'Nhớ tín hiệu đèn: Đèn đỏ dừng lại, Đèn vàng đi chậm/dừng trước vạch, Đèn xanh mới đi.',
        ],
        observationPrompt: 'Trước khi bước qua đường cùng ba mẹ, em cần quan sát những hướng nào?',
        practiceTip: 'Nhắc bản thân và bạn bè cài quai mũ bảo hiểm thật chắc trước khi xe chạy.',
      },
      {
        id: 'm5-l2',
        number: 'Bài 2',
        title: 'Phòng tránh nguy hiểm',
        summary:
          'Ở nhà và ngoài đường có những đồ vật, nơi chốn nguy hiểm mà em cần tránh xa.',
        keyPoints: [
          'Tuyệt đối không thò tay hay chọc vật lạ vào ổ cắm điện.',
          'Không tự ý nghịch dao, kéo sắc nhọn, bật lửa hay nước sôi.',
          'Tránh xa ao hồ sâu, lan can cao hoặc công trình đang thi công.',
          'Không đi theo người lạ, không nhận quà từ người không quen và biết gọi người thân giúp đỡ.',
        ],
        observationPrompt: 'Nếu thấy ổ cắm điện bị hở hoặc sàn nhà trơn trượt, em nên báo cho ai?',
        practiceTip: 'Ghi nhớ số điện thoại của ba hoặc mẹ để phòng khi cần nhờ giúp đỡ.',
      },
      {
        id: 'm5-l3',
        number: 'Bài 3',
        title: 'An toàn ở trường và nơi công cộng',
        summary:
          'Giữ an toàn khi lên xuống cầu thang, vui chơi cùng bạn và khi đi nơi đông người.',
        keyPoints: [
          'Đi từng bước cẩn thận trên cầu thang, không trượt tay vịn hay chạy nhảy.',
          'Không xô đẩy, trêu chọc bạn bè khi xếp hàng và giờ ra chơi.',
          'Khi đi tham quan hoặc vào siêu thị, luôn đi theo cô giáo hoặc ba mẹ.',
          'Nếu bị lạc, đứng yên ở nơi an toàn có ánh sáng và nhờ chú bảo vệ, công an hoặc nhân viên mặc đồng phục giúp đỡ.',
        ],
        observationPrompt: 'Khi xếp hàng xuống cầu thang cùng lớp, các bạn cần đi như thế nào?',
        practiceTip: 'Luôn nắm tay người lớn khi đến công viên hoặc trung tâm mua sắm đông người.',
      },
    ],
  },
  {
    id: 'module-6',
    order: 6,
    title: 'Em làm việc tốt',
    shortTitle: 'Em làm việc tốt',
    description: 'Rèn thói quen làm việc tốt, giữ gìn nơi công cộng và yêu Phước Long.',
    objective:
      'Khuyến khích học sinh thực hành những việc tốt vừa sức mỗi ngày ở nhà, ở trường và trong cộng đồng phường Phước Long.',
    accentColor: 'teal',
    imagePath: ASSETS.mascotLinh,
    imageAlt: 'Bạn nhỏ vui vẻ thực hiện việc tốt mỗi ngày tại phường Phước Long',
    activityTitle: 'MỖI NGÀY MỘT VIỆC TỐT',
    activitySubtitle: 'Em đã làm được những việc tốt nào hôm nay? Hãy đánh dấu vào nhật ký nhé!',
    lessons: [
      {
        id: 'm6-l1',
        number: 'Bài 1',
        title: 'Việc tốt mỗi ngày',
        summary:
          'Những việc làm nhỏ bé nhưng chứa đựng tấm lòng yêu thương giúp mọi người xung quanh vui hơn.',
        keyPoints: [
          'Giúp ông bà, ba mẹ những việc nhỏ như lấy nước, dọn bát đũa, cất dép.',
          'Biết chia sẻ bút màu, truyện tranh và giúp đỡ bạn bè khi bạn cần.',
          'Sẵn sàng nhường đường, nhường chỗ cho người lớn tuổi hoặc em nhỏ.',
          'Luôn nói lời cảm ơn khi được giúp và xin lỗi chân thành khi lỡ làm sai.',
        ],
        observationPrompt: 'Hôm nay em đã làm việc tốt nào cho gia đình hoặc bạn cùng bàn?',
        practiceTip: 'Mỗi tối trước khi đi ngủ, kể cho ba mẹ nghe 1 việc tốt em làm trong ngày.',
      },
      {
        id: 'm6-l2',
        number: 'Bài 2',
        title: 'Em giữ gìn nơi công cộng',
        summary:
          'Nơi công cộng là không gian chung của tất cả mọi người, em cần cùng giữ gìn văn minh.',
        keyPoints: [
          'Không vứt rác xuống đường, công viên hay sân trường.',
          'Biết xếp hàng ngay ngắn, không chen lấn khi mua hàng hoặc lên xe.',
          'Giữ gìn ghế đá, xích đu, cầu trượt và hoa cỏ ở công viên.',
          'Nói năng nhỏ nhẹ, tôn trọng mọi người xung quanh.',
        ],
        observationPrompt: 'Khi thấy một vỏ chai nhựa rơi trên ghế đá công viên, em sẽ làm gì?',
        practiceTip: 'Nhắc nhẹ bạn cùng xếp hàng ngay ngắn khi chờ uống nước hoặc vào lớp.',
      },
      {
        id: 'm6-l3',
        number: 'Bài 3',
        title: 'Em yêu Phước Long',
        summary:
          'Mỗi việc tốt của em góp phần xây dựng Trường Tiểu học Nguyễn Văn Bá và phường Phước Long ngày càng văn minh.',
        keyPoints: [
          'Yêu ngôi nhà, yêu Trường Tiểu học Nguyễn Văn Bá và khu phố nơi em sống.',
          'Tham gia các hoạt động phù hợp lứa tuổi như trồng cây, giữ lớp học sạch đẹp.',
          'Cùng gia đình giữ gìn nếp sống văn minh, thân thiện trong khu dân cư.',
          'Tự hào là công dân nhỏ chăm ngoan của phường Phước Long.',
        ],
        observationPrompt: 'Em mong muốn khu phố Phước Long của mình luôn như thế nào?',
        practiceTip: 'Hoàn thành bảng "Mỗi ngày một việc tốt" để nhận ngôi sao thứ 6 nhé!',
      },
    ],
  },
];

export const GOOD_DEEDS_LIST: GoodDeedItem[] = [
  {
    id: 'deed-1',
    title: 'Chào hỏi lễ phép ông bà, ba mẹ và thầy cô',
    category: 'Lễ phép',
    iconName: 'smile',
  },
  {
    id: 'deed-2',
    title: 'Bỏ rác đúng nơi quy định ở nhà và ở trường',
    category: 'Bảo vệ môi trường',
    iconName: 'trash',
  },
  {
    id: 'deed-3',
    title: 'Tự xếp sách vở, đồ chơi gọn gàng sau khi dùng',
    category: 'Tự lập',
    iconName: 'book',
  },
  {
    id: 'deed-4',
    title: 'Tưới cây xanh hoặc nhặt lá khô chăm sóc bồn hoa',
    category: 'Yêu thiên nhiên',
    iconName: 'tree',
  },
  {
    id: 'deed-5',
    title: 'Chia sẻ đồ dùng học tập và giúp đỡ bạn cùng lớp',
    category: 'Đoàn kết',
    iconName: 'users',
  },
  {
    id: 'deed-6',
    title: 'Nói lời cảm ơn và xin lỗi chân thành',
    category: 'Ứng xử đẹp',
    iconName: 'heart',
  },
];

export const INITIAL_MAP_NODES: MapLocationNode[] = [
  {
    id: 'map-school',
    title: 'TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ',
    category: 'Trường học',
    xPercent: 50,
    yPercent: 45,
    description:
      'Ngôi trường thân yêu của các bạn học sinh lớp 1 tại phường Phước Long, có lớp học sáng sủa, sân trường rợp bóng cây và thư viện đọc sách.',
    activityQuestion: 'Khi đến Trường Tiểu học Nguyễn Văn Bá mỗi sáng, em cần làm gì đầu tiên?',
    activityOptions: [
      'Chào thầy cô, bạn bè và chuẩn bị sách vở ngay ngắn',
      'Chạy nhảy và nô đùa trên cầu thang',
      'Vứt giấy nháp xuống sân trường',
    ],
    correctOptionIndex: 0,
    imageUrl: ASSETS.schoolCampus,
    isIllustrative: false,
    notice: 'Hình minh họa khuôn viên trường — Giáo viên có thể thay bằng ảnh chụp thực tế của trường trong Góc giáo viên.',
  },
  {
    id: 'map-residential',
    title: 'Khu dân cư tại phường Phước Long',
    category: 'Khu dân cư',
    xPercent: 22,
    yPercent: 58,
    description:
      'Khu vực nhà ở và chung cư nơi gia đình em sinh sống cùng những người hàng xóm thân thiện, hiền hòa.',
    activityQuestion: 'Làm thế nào để khu dân cư nơi em sống luôn văn minh và ấm áp?',
    activityOptions: [
      'Chào hỏi hàng xóm và giữ gìn ngõ xóm sạch sẽ',
      'Mở nhạc thật to vào buổi trưa',
      'Để đồ chơi bừa bãi ra lối đi chung',
    ],
    correctOptionIndex: 0,
    imageUrl: ASSETS.heroNeighborhood,
    isIllustrative: true,
    notice: 'Hình minh họa khu dân cư — Giáo viên có thể tải lên ảnh thực tế khu phố gần trường.',
  },
  {
    id: 'map-park',
    title: 'Công viên & Không gian xanh khu phố',
    category: 'Công viên cây xanh',
    xPercent: 78,
    yPercent: 34,
    description:
      'Nơi có nhiều cây xanh, hoa tươi và ghế đá để mọi người đi dạo, tập thể dục và hít thở không khí trong lành.',
    activityQuestion: 'Khi vui chơi ở công viên, bạn nhỏ ngoan nên làm gì?',
    activityOptions: [
      'Bỏ rác đúng thùng và bảo vệ hoa lá',
      'Bẻ cành cây để làm đồ chơi',
      'Dẫm lên thảm cỏ mới trồng',
    ],
    correctOptionIndex: 0,
    imageUrl: ASSETS.natureSafety,
    isIllustrative: true,
    notice: 'Hình minh họa không gian xanh — Giáo viên có thể bổ sung ảnh công viên địa phương.',
  },
  {
    id: 'map-market',
    title: 'Chợ và cửa hàng gần khu dân cư',
    category: 'Chợ & Cửa hàng',
    xPercent: 25,
    yPercent: 27,
    description:
      'Nơi cung cấp thực phẩm tươi ngon, rau củ, trái cây và đồ dùng sinh hoạt hằng ngày cho các gia đình.',
    activityQuestion: 'Khi đi chợ hoặc cửa hàng cùng ba mẹ, em cần chú ý điều gì?',
    activityOptions: [
      'Nắm tay người lớn và lễ phép chào cô chú bán hàng',
      'Tự ý chạy xa khỏi ba mẹ',
      'Chạm vào mọi đồ vật dễ vỡ',
    ],
    correctOptionIndex: 0,
    imageUrl: ASSETS.communityMarket,
    isIllustrative: true,
    notice: 'Hình minh họa chợ khu phố — Giáo viên có thể bổ sung ảnh thực tế đã được xác minh.',
  },
  {
    id: 'map-community',
    title: 'Điểm sinh hoạt cộng đồng khu phố',
    category: 'Cơ sở cộng đồng',
    xPercent: 77,
    yPercent: 70,
    description:
      'Nơi người dân trong khu phố gặp gỡ, giữ gìn an ninh trật tự và tổ chức các hoạt động chung cho thiếu nhi.',
    activityQuestion: 'Ai thường góp phần giữ bình yên và sạch đẹp cho khu phố của chúng ta?',
    activityOptions: [
      'Chú công an, bác sĩ, cô chú vệ sinh và mọi người dân',
      'Chỉ có các bạn học sinh',
      'Không cần ai chăm sóc',
    ],
    correctOptionIndex: 0,
    imageUrl: ASSETS.communityMarket,
    isIllustrative: true,
    notice: 'Hình minh họa điểm sinh hoạt cộng đồng — Giáo viên có thể cập nhật ảnh thực tế.',
  },
];

export const INITIAL_RESOURCES: LearningResource[] = [
  {
    id: 'res-story-1',
    title: 'Truyện kể AI: Chiếc lá nhỏ và khu phố xanh (8 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-4',
    topicLabel: 'Thiên nhiên và môi trường',
    description: 'Câu chuyện 8 tranh minh họa kèm giọng kể tiếng Việt và câu hỏi hiểu truyện.',
    imageUrl: ASSETS.natureSafety,
    storyId: 'story-1',
    isPlaceholder: false,
    createdAt: '2026-09-10',
  },
  {
    id: 'res-story-2',
    title: 'Truyện kể AI: Một ngày ở ngôi trường thân yêu (7 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-2',
    topicLabel: 'Ngôi nhà và trường học',
    description: 'Nam và Linh học tập, vui chơi và giữ lớp sạch đẹp tại Trường Tiểu học Nguyễn Văn Bá.',
    imageUrl: ASSETS.schoolCampus,
    storyId: 'story-2',
    isPlaceholder: false,
    createdAt: '2026-09-11',
  },
  {
    id: 'res-story-3',
    title: 'Truyện kể AI: Bé đi chợ cùng mẹ (7 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-3',
    topicLabel: 'Cộng đồng quanh em',
    description: 'Linh đi chợ nhận biết rau quả tươi và thực hành nói lời lễ phép.',
    imageUrl: ASSETS.communityMarket,
    storyId: 'story-3',
    isPlaceholder: false,
    createdAt: '2026-09-12',
  },
  {
    id: 'res-story-4',
    title: 'Truyện kể AI: Con đường đến trường an toàn (7 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-5',
    topicLabel: 'An toàn mỗi ngày',
    description: 'Học đội mũ bảo hiểm, đi vỉa hè và qua đường theo tín hiệu đèn xanh.',
    imageUrl: ASSETS.natureSafety,
    storyId: 'story-4',
    isPlaceholder: false,
    createdAt: '2026-09-13',
  },
  {
    id: 'res-story-5',
    title: 'Truyện kể AI: Bạn nhỏ giúp đỡ hàng xóm (7 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-6',
    topicLabel: 'Em làm việc tốt',
    description: 'Câu chuyện ấm áp về lòng nhân ái và giúp đỡ người lớn tuổi vừa sức.',
    imageUrl: ASSETS.mascotLinh,
    storyId: 'story-5',
    isPlaceholder: false,
    createdAt: '2026-09-14',
  },
  {
    id: 'res-story-6',
    title: 'Truyện kể AI: Hành trình khám phá Phước Long (7 tranh)',
    category: 'Truyện tranh AI',
    topicId: 'module-1',
    topicLabel: 'Phước Long quê em',
    description: 'Cùng Nam và Linh dạo quanh khu phố, công viên và Trường Tiểu học Nguyễn Văn Bá.',
    imageUrl: ASSETS.heroNeighborhood,
    storyId: 'story-6',
    isPlaceholder: false,
    createdAt: '2026-09-15',
  },
  {
    id: 'res-photo-school',
    title: 'Bộ ảnh thực tế: Trường Tiểu học Nguyễn Văn Bá',
    category: 'Hình ảnh địa phương',
    topicId: 'module-2',
    topicLabel: 'Ngôi nhà và trường học',
    description: 'Không gian dành cho thầy cô tải lên ảnh chụp thực tế cổng trường, lớp học và thư viện.',
    imageUrl: ASSETS.schoolCampus,
    isPlaceholder: true,
    createdAt: '2026-09-08',
    content:
      'Hiện đang hiển thị ảnh minh họa. Giáo viên vui lòng vào Góc giáo viên để tải lên hình ảnh chụp thực tế của Trường Tiểu học Nguyễn Văn Bá.',
  },
  {
    id: 'res-photo-ward',
    title: 'Bộ ảnh địa phương: Khu phố tại phường Phước Long',
    category: 'Hình ảnh địa phương',
    topicId: 'module-1',
    topicLabel: 'Phước Long quê em',
    description: 'Không gian lưu trữ hình ảnh thực tế đường phố, khu dân cư và con đường đến trường.',
    imageUrl: ASSETS.heroNeighborhood,
    isPlaceholder: true,
    createdAt: '2026-09-08',
    content:
      'Để đảm bảo thông tin địa phương chính xác, giáo viên có thể tải ảnh chụp thực tế các tuyến đường an toàn quanh phường Phước Long tại Góc giáo viên.',
  },
  {
    id: 'res-video-safety',
    title: 'Video khám phá: Bé đi đường an toàn cùng ba mẹ',
    category: 'Video khám phá',
    topicId: 'module-5',
    topicLabel: 'An toàn mỗi ngày',
    description: 'Khung nhúng video YouTube bài học an toàn giao thông cho học sinh lớp 1.',
    imageUrl: ASSETS.natureSafety,
    isPlaceholder: true,
    createdAt: '2026-09-09',
    content:
      'Chưa có đường dẫn video YouTube được gắn. Giáo viên có thể dán link video YouTube phù hợp trong Góc giáo viên.',
  },
  {
    id: 'res-game-link',
    title: 'Trò chơi: Ai đang giúp ích cho cộng đồng?',
    category: 'Trò chơi tương tác',
    topicId: 'module-3',
    topicLabel: 'Cộng đồng quanh em',
    description: 'Trò chơi ghép đôi nghề nghiệp và đồ dùng quen thuộc ngay trong Góc trò chơi.',
    imageUrl: ASSETS.communityMarket,
    isPlaceholder: false,
    createdAt: '2026-09-10',
    content: 'Bấm để mở ngay bộ 6 trò chơi tương tác dành cho học sinh lớp 1.',
  },
  {
    id: 'res-worksheet-1',
    title: 'Phiếu học tập số 1: Con đường đến trường của em',
    category: 'Phiếu học tập',
    topicId: 'module-1',
    topicLabel: 'Phước Long quê em',
    description: 'Phiếu bài tập quan sát và tô màu/đánh dấu trực tiếp hoặc in giấy cho học sinh lớp 1.',
    imageUrl: ASSETS.heroNeighborhood,
    isPlaceholder: false,
    createdAt: '2026-09-10',
    content:
      'PHIẾU HỌC TẬP MÔN TỰ NHIÊN VÀ XÃ HỘI LỚP 1\nTrường: TRƯỜNG TIỂU HỌC NGUYỄN VĂN BÁ\nChủ đề: Phước Long quê em\n\nCâu 1: Em đi học cùng ai mỗi sáng? (Khoanh tròn câu trả lời đúng)\nA. Ba mẹ / người thân   B. Đi một mình băng qua đường lớn\n\nCâu 2: Em hãy kể tên 2 sự vật em nhìn thấy trên đường đến trường:\n1. ....................................................\n2. ....................................................\n\nCâu 3: Khi thấy đèn giao thông màu đỏ, em cần làm gì?\nTrả lời: Dừng lại trước vạch kẻ đường.',
  },
  {
    id: 'res-worksheet-pdf',
    title: 'Phiếu học tập PDF (Giáo viên tải lên)',
    category: 'Phiếu học tập',
    topicId: 'module-5',
    topicLabel: 'An toàn mỗi ngày',
    description: 'Khung mẫu để giáo viên đính kèm đường dẫn file PDF phiếu bài tập an toàn giao thông.',
    imageUrl: ASSETS.natureSafety,
    isPlaceholder: true,
    createdAt: '2026-09-11',
    content:
      'Chưa có tệp PDF được giáo viên tải lên. Hãy vào Góc giáo viên để thêm đường dẫn PDF phiếu học tập.',
  },
  {
    id: 'res-teacher-guide',
    title: 'Hướng dẫn tổ chức tiết học Giáo dục địa phương lớp 1',
    category: 'Tài liệu dành cho giáo viên',
    topicId: 'general',
    topicLabel: 'Tài liệu chung',
    description: 'Gợi ý tiến trình 35 phút dạy tích hợp Tự nhiên và Xã hội tại Trường Tiểu học Nguyễn Văn Bá.',
    imageUrl: ASSETS.schoolCampus,
    isPlaceholder: false,
    createdAt: '2026-09-12',
    content:
      'GỢI Ý TIẾN TRÌNH TIẾT HỌC (35 PHÚT)\n1. Khởi động (5 phút): Cho học sinh xem ảnh khu phố Phước Long và trò chuyện cùng bạn Nam & Linh.\n2. Khám phá (15 phút): Trình chiếu bài học tương tác trong mục 6 chủ đề và Bản đồ khám phá.\n3. Luyện tập qua trò chơi (10 phút): Tổ chức cho cả lớp thi đua ở Góc trò chơi.\n4. Vận dụng & dặn dò (5 phút): Giao phiếu học tập và nhắc học sinh tích dấu "Mỗi ngày một việc tốt" cùng phụ huynh.',
  },
];
