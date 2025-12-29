import type { Metadata } from "next";
import Image from "next/image";
import { getPostById } from "../../lib/api/posts";
import { SITE_CONFIG, ROUTES } from "../../lib/constants";
import { getExcerpt } from "../../lib/utils";
import PostSidebar from "../../components/PostSidebar";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return {
      title: `Bài viết không tồn tại | ${SITE_CONFIG.name}`,
    };
  }

  const slugOrId = post.slug || id;
  const canonicalPath = ROUTES.POST_DETAIL(slugOrId);
  const canonicalUrl = canonicalPath;
  const description =
    post.content ? getExcerpt(post.content, 150) : post.excerpt;

  return {
    title: `${post.title} | ${SITE_CONFIG.name}`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      siteName: SITE_CONFIG.name,
      title: post.title,
      description,
      url: canonicalUrl,
      locale: "vi_VN",
      images: post.image
        ? [
            {
              url: post.image,
              alt: post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-2xl font-bold text-slate-900">
          Không tìm thấy bài viết
        </h1>
        <p className="text-slate-600">
          Có vẻ như bài viết bạn tìm kiếm hiện không tồn tại. Vui lòng quay lại
          trang danh sách bài viết.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-600">
          <Link
            href={ROUTES.HOME}
            className="hover:text-sky-600 transition-colors"
          >
            Trang Chủ
          </Link>
          <span>/</span>
          <Link
            href={ROUTES.POSTS}
            className="hover:text-sky-600 transition-colors"
          >
            Bài Viết
          </Link>
          <span>/</span>
          <span className="text-slate-900">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Content */}
          <article className="h-entry lg:col-span-8">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="p-category inline-block rounded-full bg-sky-100 px-4 py-1.5 text-sm font-semibold text-sky-700">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="p-name mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <time className="dt-published" dateTime={post.date}>{post.date}</time>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{post.readTime}</span>
              </div>
              {post.location && (
                <div className="flex items-center gap-2">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{post.location}</span>
                </div>
              )}
            </div>

            {/* Featured Image */}
            {post.image && post.image.trim() !== "" && !post.image.includes("placeholder") ? (
              <div className="u-photo relative mb-8 h-96 w-full overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                  quality={90}
                  unoptimized={post.image.startsWith("http")}
                />
              </div>
            ) : (
              <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-sky-100 to-teal-100 shadow-lg">
                <div className="relative h-96 w-full">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mb-4 text-6xl opacity-30">🏞️</div>
                      <p className="text-sm font-medium text-slate-600">
                        Không có hình ảnh
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Content */}
            {post.content && (
              <div className="e-content prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-7 prose-a:text-sky-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-ul:text-slate-700 prose-li:text-slate-700">
                <div className="rounded-2xl bg-white p-8 shadow-sm">
                  {post.content.split("\n\n").map((para: string, index: number) => (
                    <p key={index} className="mb-6 last:mb-0">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )}
            
            {/* Hidden URL for Microformat */}
            <a href={ROUTES.POST_DETAIL(post.slug || id)} className="u-url hidden">{ROUTES.POST_DETAIL(post.slug || id)}</a>
            
            {/* Hidden summary for Microformat */}
            {post.excerpt && (
              <p className="p-summary hidden">{post.excerpt}</p>
            )}

            {/* Share Buttons */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Chia Sẻ Bài Viết
              </h3>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </button>
                <button className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                  Twitter
                </button>
                <button className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28">
              <PostSidebar currentPostId={post.id} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}


