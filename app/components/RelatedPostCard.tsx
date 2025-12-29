import Link from "next/link";
import type { Post } from "../lib/types";
import { ROUTES } from "../lib/constants";

interface RelatedPostCardProps {
  post: Post;
}

export default function RelatedPostCard({ post }: RelatedPostCardProps) {
  return (
    <Link
      href={ROUTES.POST_DETAIL(post.slug || post.id)}
      className="group flex gap-3 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm transition-all hover:border-sky-300 hover:shadow-md"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
        <div className="absolute inset-0 bg-linear-to-br from-sky-400 to-teal-300"></div>
        <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-20">
          🏞️
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-sky-600">
          {post.category}
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-sky-600 transition-colors">
          {post.title}
        </h3>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-500">
          <span>{post.readTime}</span>
        </div>
      </div>
    </Link>
  );
}

