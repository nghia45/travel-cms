import HeroCarousel from "./components/HeroCarousel";
import BlogCard from "./components/BlogCard";
import CategorySection from "./components/CategorySection";
import { getFeaturedPosts } from "./lib/api/posts";
import { ROUTES } from "./lib/constants";
import Link from "next/link";

export default async function Home() {
  const featuredPosts = await getFeaturedPosts(6);
  // Get first 3-5 featured posts for carousel
  const carouselItems = featuredPosts.slice(0, 5);
  
  return (
    <div className="min-h-screen bg-linear-to-b from-white via-slate-50 to-white">
      <HeroCarousel items={carouselItems} />
      
      <main>
        {/* Featured Posts Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Bài Viết Nổi Bật
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Những câu chuyện và trải nghiệm du lịch đáng nhớ nhất tại Cao Bằng
          </p>
        </div>

            <div className="h-feed grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  excerpt={post.excerpt}
                  image={post.image}
                  category={post.category}
                  date={post.date}
                  readTime={post.readTime}
                  href={ROUTES.POST_DETAIL(post.slug || post.id)}
                />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href={ROUTES.POSTS}
                className="inline-block rounded-full border border-sky-500/70 bg-white/80 px-8 py-3 text-lg font-semibold text-sky-700 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
              >
                Xem Tất Cả Bài Viết
              </Link>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <CategorySection />

        {/* Newsletter Section */}
        <section className="bg-linear-to-r from-sky-400 via-sky-500 to-teal-400 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center text-white sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Đăng Ký Nhận Tin Về Cao Bằng
            </h2>
            <p className="mb-8 text-lg opacity-90">
              Nhận những bài viết mới nhất về du lịch Cao Bằng, lịch trình gợi ý và kinh nghiệm thực tế.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="flex-1 rounded-full border-0 px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white sm:max-w-md"
              />
              <button className="rounded-full bg-white/95 px-8 py-4 font-semibold text-sky-700 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg">
                Đăng Ký
              </button>
            </div>
        </div>
        </section>
      </main>
    </div>
  );
}
