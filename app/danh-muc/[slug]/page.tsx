import { getCategoryBySlug } from "../../lib/api/categories";
import { getPostsByCategory } from "../../lib/api/posts";
import BlogCard from "../../components/BlogCard";
import { ROUTES } from "../../lib/constants";
import type { Post } from "../../lib/types";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getCategoryBySlug(slug);
  const posts = data ? await getPostsByCategory(slug) : [];

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-2xl font-bold text-slate-900">
          Danh mục chưa được cấu hình
        </h1>
        <p className="text-slate-600">
          Đây là trang mock cho danh mục bài viết. Bạn có thể mở rộng dữ liệu
          hoặc kết nối với CMS sau.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
          Danh Mục
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {data.name}
        </h1>
        <p className="mt-4 text-base text-slate-600">{data.description}</p>

        {data.highlights && data.highlights.length > 0 && (
          <div className="mt-8 rounded-3xl bg-white/80 p-6 shadow-sm backdrop-blur-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Gợi ý nội dung trong danh mục này
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {data.highlights.map((item: string) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {posts.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Bài viết trong danh mục
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: Post) => (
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
        )}
      </div>
    </div>
  );
}


