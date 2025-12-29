import BlogCard from "../components/BlogCard";
import { getAllPosts } from "../lib/api/posts";
import { ROUTES } from "../lib/constants";

export default async function Page() {
  const allPosts = await getAllPosts();
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
            Blog Du Lịch Cao Bằng
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tất Cả Bài Viết
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Bộ sưu tập những câu chuyện, cẩm nang và trải nghiệm du lịch tại Cao Bằng.
          </p>
        </div>

        <div className="h-feed grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allPosts.map((post) => (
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
      </div>
    </div>
  );
}


