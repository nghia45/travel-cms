// Application constants and configuration

export const SITE_CONFIG = {
  name: "Du Lịch Cao Bằng",
  description: "Blog du lịch Cao Bằng với những bài viết về thác Bản Giốc, hang Pác Bó, hồ Thang Hen, ẩm thực và kinh nghiệm khám phá non nước vùng biên.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "vi",
} as const;

export const NAVIGATION_ITEMS = [
  { label: "Trang Chủ", href: "/" },
  { label: "Bài Viết", href: "/bai-viet" },
  { label: "Điểm Đến", href: "/diem-den" },
  { label: "Kinh Nghiệm", href: "/kinh-nghiem" },
  { label: "Liên Hệ", href: "/lien-he" },
] as const;

export const CATEGORIES = [
  { 
    name: "Ẩm Thực", 
    icon: "🍜", 
    count: 24, 
    color: "from-sky-500 to-cyan-500",
    slug: "am-thuc",
  },
  { 
    name: "Văn Hóa", 
    icon: "🏛️", 
    count: 18, 
    color: "from-indigo-500 to-sky-500",
    slug: "van-hoa",
  },
  { 
    name: "Thiên Nhiên", 
    icon: "🌿", 
    count: 32, 
    color: "from-emerald-500 to-teal-500",
    slug: "thien-nhien",
  },
  { 
    name: "Lịch Sử", 
    icon: "📜", 
    count: 15, 
    color: "from-slate-500 to-sky-500",
    slug: "lich-su",
  },
  { 
    name: "Thành Phố", 
    icon: "🏙️", 
    count: 28, 
    color: "from-sky-500 to-blue-600",
    slug: "thanh-pho",
  },
  { 
    name: "Biển Đảo", 
    icon: "🏖️", 
    count: 22, 
    color: "from-teal-500 to-cyan-500",
    slug: "bien-dao",
  },
] as const;

export const ROUTES = {
  HOME: "/",
  POSTS: "/bai-viet",
  POST_DETAIL: (idOrSlug: number | string) => `/bai-viet/${idOrSlug}`,
  DESTINATIONS: "/diem-den",
  EXPERIENCES: "/kinh-nghiem",
  CONTACT: "/lien-he",
  CATEGORY: (slug: string) => `/danh-muc/${slug}`,
} as const;

