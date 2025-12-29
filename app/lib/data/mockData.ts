// Centralized mock data - Replace with Sanity CMS queries later

import type { Post, Destination, TravelTip, Category } from "../types";

export const mockPosts: Post[] = [
  {
    id: 1,
    title: "Thác Bản Giốc - Viên Ngọc Giữa Núi Rừng Cao Bằng",
    excerpt:
      "Trải nghiệm vẻ đẹp hùng vĩ của thác Bản Giốc nằm trên đường biên giới Việt - Trung, với làn nước xanh ngọc bích và những tầng thác trắng xóa.",
    content:
      "Thác Bản Giốc nằm trên dòng sông Quây Sơn, thuộc địa phận xã Đàm Thủy, huyện Trùng Khánh, tỉnh Cao Bằng. Đây được xem là một trong những thác nước đẹp nhất Việt Nam với nhiều tầng nước đổ trắng xóa giữa khung cảnh núi đá vôi hùng vĩ.\n\nVào mùa nước lớn, thác Bản Giốc càng trở nên mạnh mẽ và ấn tượng. Bạn có thể đi thuyền tre để tiến gần chân thác, cảm nhận hơi nước mát lạnh phả vào mặt và nghe âm thanh thác đổ vang vọng núi rừng.\n\nKết hợp tham quan thác với các điểm lân cận như chùa Phật Tích Trúc Lâm Bản Giốc, làng đá Khuổi Ky để có một ngày khám phá trọn vẹn.",
    image: "/images/ban-gioc.jpg",
    category: "Thiên Nhiên",
    date: "15 Tháng 1, 2025",
    readTime: "5 phút đọc",
    location: "Trùng Khánh, Cao Bằng",
    slug: "thac-ban-gioc",
  },
  {
    id: 2,
    title: "Suối Lê Nin & Hang Pác Bó - Dấu Ấn Lịch Sử",
    excerpt:
      "Theo dấu chân Bác Hồ tại khu di tích Pác Bó, nơi Người đã sống và làm việc trong những ngày đầu trở về Tổ quốc.",
    content:
      "Khu di tích Pác Bó nằm ở huyện Hà Quảng, là nơi Chủ tịch Hồ Chí Minh đã sống và làm việc trong những ngày đầu trở về Tổ quốc. Dòng suối Lê Nin xanh ngọc bích và núi Các Mác là những hình ảnh đã đi vào sách giáo khoa.\n\nCon đường vào khu di tích được lát đá sạch sẽ, hai bên là cây xanh rợp bóng. Bạn có thể thong thả tản bộ, nghe tiếng suối chảy róc rách và tìm hiểu thêm về những câu chuyện lịch sử tại nhà trưng bày.\n\nĐây là địa điểm lý tưởng để kết hợp du lịch và học hỏi về lịch sử, đặc biệt phù hợp với gia đình và nhóm bạn yêu thích tìm hiểu văn hóa.",
    image: "/images/pac-bo.jpg",
    category: "Lịch Sử",
    date: "12 Tháng 1, 2025",
    readTime: "7 phút đọc",
    location: "Hà Quảng, Cao Bằng",
    slug: "suoi-le-nin-hang-pac-bo",
  },
  {
    id: 3,
    title: "Hồ Thang Hen - Bức Tranh Thủy Mặc Giữa Núi Non",
    excerpt:
      "Khám phá cụm hồ Thang Hen với làn nước xanh biếc, núi đá vôi bao quanh và những con đường uốn lượn giữa rừng.",
    content:
      "Hồ Thang Hen là một trong những điểm đến đẹp nhất tại Cao Bằng, nằm trong cụm hồ thuộc Công viên địa chất Non Nước Cao Bằng. Hồ có màu xanh ngọc bích đặc trưng, được bao quanh bởi những dãy núi đá vôi hùng vĩ.\n\nBạn có thể đi bộ quanh hồ, chụp ảnh check-in hoặc tham gia các hoạt động như chèo thuyền kayak. Vào mùa thu, cảnh sắc càng trở nên lãng mạn với lá vàng rơi và không khí se lạnh.",
    image: "/images/thang-hen.jpg",
    category: "Thiên Nhiên",
    date: "10 Tháng 1, 2025",
    readTime: "6 phút đọc",
    location: "Trùng Khánh, Cao Bằng",
    slug: "ho-thang-hen",
  },
  {
    id: 4,
    title: "Check-in Đèo Mẻ Pia - Con Đường 14 Tầng Uốn Lượn",
    excerpt:
      "Chinh phục một trong những cung đường đèo ấn tượng nhất vùng Đông Bắc với 14 tầng dốc quanh co nhìn từ trên cao.",
    content:
      "Đèo Mẻ Pia là một trong những cung đường đèo đẹp và thách thức nhất vùng Đông Bắc. Với 14 tầng dốc quanh co, đèo tạo nên một cảnh quan ngoạn mục khi nhìn từ trên cao xuống.\n\nĐây là điểm check-in yêu thích của dân phượt và nhiếp ảnh gia. Tuy nhiên, đường đèo khá nguy hiểm nên bạn cần cẩn thận khi lái xe, đặc biệt vào mùa mưa.",
    image: "/images/me-pia.jpg",
    category: "Phiêu Lưu",
    date: "8 Tháng 1, 2025",
    readTime: "8 phút đọc",
    location: "Bảo Lạc, Cao Bằng",
    slug: "deo-me-pia",
  },
  {
    id: 5,
    title: "Ẩm Thực Cao Bằng - Hương Vị Vùng Cao Khó Quên",
    excerpt:
      "Thưởng thức các món đặc sản như phở chua, vịt quay 7 vị, bánh khảo, bánh trứng kiến trong không khí se lạnh vùng cao.",
    content:
      "Cao Bằng có nền ẩm thực đặc sắc với nhiều món ăn độc đáo. Phở chua là món ăn sáng nổi tiếng với vị chua ngọt đặc trưng. Vịt quay 7 vị là đặc sản không thể bỏ qua với hương vị đậm đà.\n\nNgoài ra, bạn còn có thể thử bánh khảo, bánh trứng kiến, thịt trâu gác bếp và nhiều món ăn khác mang đậm hương vị vùng cao.",
    image: "/images/am-thuc-cao-bang.jpg",
    category: "Ẩm Thực",
    date: "5 Tháng 1, 2025",
    readTime: "6 phút đọc",
    location: "Cao Bằng",
    slug: "am-thuc-cao-bang",
  },
  {
    id: 6,
    title: "Lịch Trình 3 Ngày 2 Đêm Khám Phá Cao Bằng Tự Túc",
    excerpt:
      "Gợi ý hành trình chi tiết từ Hà Nội đến Cao Bằng, di chuyển, lưu trú và các điểm tham quan nên ghé.",
    content:
      "Ngày 1: Khởi hành từ Hà Nội sáng sớm, đến Cao Bằng vào buổi trưa. Check-in khách sạn và nghỉ ngơi. Chiều tham quan thành phố Cao Bằng.\n\nNgày 2: Tham quan thác Bản Giốc và chùa Phật Tích Trúc Lâm. Chiều về tham quan hồ Thang Hen.\n\nNgày 3: Tham quan khu di tích Pác Bó, sau đó lên đường về Hà Nội.",
    image: "/images/lich-trinh-cao-bang.jpg",
    category: "Kinh Nghiệm",
    date: "3 Tháng 1, 2025",
    readTime: "7 phút đọc",
    location: "Cao Bằng",
    slug: "lich-trinh-3n2d-cao-bang",
  },
];

export const mockDestinations: Destination[] = [
  {
    name: "Thác Bản Giốc",
    description:
      "Thác nước đẹp nhất Việt Nam nằm trên biên giới Việt - Trung, với nhiều tầng nước đổ trắng xóa giữa núi đá vôi.",
    region: "Trùng Khánh",
  },
  {
    name: "Khu Di Tích Pác Bó",
    description:
      "Nơi Chủ tịch Hồ Chí Minh đã sống và làm việc, với suối Lê Nin xanh ngọc và núi Các Mác.",
    region: "Hà Quảng",
  },
  {
    name: "Hồ Thang Hen",
    description:
      "Cụm hồ đẹp như tranh thủy mặc với nước xanh ngọc bích, nằm trong Công viên địa chất Non Nước Cao Bằng.",
    region: "Trùng Khánh",
  },
  {
    name: "Đèo Mẻ Pia",
    description:
      "Cung đường đèo 14 tầng uốn lượn với view nhìn từ trên cao xuống thung lũng xanh mướt.",
    region: "Bảo Lạc",
  },
  {
    name: "Chùa Phật Tích Trúc Lâm Bản Giốc",
    description:
      "Ngôi chùa lớn nằm gần thác Bản Giốc, là điểm tâm linh và check-in đẹp.",
    region: "Trùng Khánh",
  },
  {
    name: "Làng Đá Khuổi Ky",
    description:
      "Làng cổ với những ngôi nhà sàn bằng đá độc đáo, nằm gần thác Bản Giốc.",
    region: "Trùng Khánh",
  },
];

export const mockTravelTips: TravelTip[] = [
  {
    category: "Chuẩn Bị Hành Lý",
    items: [
      "Mang theo áo khoác ấm và áo mưa vì Cao Bằng có khí hậu lạnh, đặc biệt vào mùa đông và mùa mưa.",
      "Chuẩn bị giày thể thao hoặc giày trekking để đi bộ nhiều tại các điểm tham quan.",
      "Mang theo thuốc cảm, đau bụng, băng cá nhân và thuốc say xe vì đường đèo nhiều.",
    ],
  },
  {
    category: "Di Chuyển",
    items: [
      "Từ Hà Nội đến Cao Bằng khoảng 280km, mất khoảng 6-7 giờ đi xe khách hoặc tự lái.",
      "Đường đèo nhiều nên lái xe cẩn thận, đặc biệt vào mùa mưa và sương mù.",
      "Có thể thuê xe máy tại thành phố Cao Bằng để tự khám phá các điểm tham quan.",
    ],
  },
  {
    category: "Ăn Uống & Văn Hóa",
    items: [
      "Thử các món đặc sản như phở chua, vịt quay 7 vị, bánh khảo tại các quán địa phương.",
      "Tôn trọng phong tục địa phương, đặc biệt khi tham quan các di tích lịch sử.",
      "Học vài câu chào hỏi bằng tiếng Tày, Nùng để tạo thiện cảm với người bản địa.",
    ],
  },
];

export const mockCategoryData: Record<string, Category> = {
  "am-thuc": {
    name: "Ẩm Thực",
    slug: "am-thuc",
    icon: "🍜",
    count: 24,
    color: "from-sky-500 to-cyan-500",
    description:
      "Khám phá những món ăn đặc sản Cao Bằng, từ ẩm thực đường phố đến các quán địa phương nổi tiếng.",
    highlights: [
      "Phở chua - món ăn sáng đặc trưng",
      "Vịt quay 7 vị - đặc sản không thể bỏ qua",
      "Bánh khảo, bánh trứng kiến - bánh ngọt địa phương",
      "Thịt trâu gác bếp - món ăn vùng cao",
    ],
  },
  "van-hoa": {
    name: "Văn Hóa",
    slug: "van-hoa",
    icon: "🏛️",
    count: 18,
    color: "from-indigo-500 to-sky-500",
    description:
      "Tìm hiểu phong tục, lễ hội và nét đẹp truyền thống của các dân tộc Tày, Nùng, Dao tại Cao Bằng.",
    highlights: [
      "Lễ hội Lồng Tồng của người Tày",
      "Làng nghề truyền thống",
      "Văn hóa các dân tộc thiểu số",
      "Kiến trúc nhà sàn đặc trưng",
    ],
  },
  "thien-nhien": {
    name: "Thiên Nhiên",
    slug: "thien-nhien",
    icon: "🌿",
    count: 32,
    color: "from-emerald-500 to-teal-500",
    description:
      "Những cảnh quan thiên nhiên hùng vĩ tại Cao Bằng, từ thác nước đến hồ nước và núi đá vôi.",
    highlights: [
      "Thác Bản Giốc - thác nước đẹp nhất Việt Nam",
      "Hồ Thang Hen - bức tranh thủy mặc",
      "Công viên địa chất Non Nước Cao Bằng",
      "Các điểm trekking và hiking",
    ],
  },
  "lich-su": {
    name: "Lịch Sử",
    slug: "lich-su",
    icon: "📜",
    count: 15,
    color: "from-slate-500 to-sky-500",
    description:
      "Các di tích lịch sử quan trọng tại Cao Bằng, đặc biệt là khu di tích Pác Bó.",
    highlights: [
      "Khu di tích Pác Bó - nơi Bác Hồ sống và làm việc",
      "Suối Lê Nin và núi Các Mác",
      "Các di tích cách mạng khác",
      "Bảo tàng và nhà trưng bày",
    ],
  },
};

