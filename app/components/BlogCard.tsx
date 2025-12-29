import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  href?: string;
}

export default function BlogCard({
  title,
  excerpt,
  image,
  category,
  date,
  readTime,
  href = "#",
}: BlogCardProps) {
  return (
    <article className="h-entry">
      <Link
        href={href}
        className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg u-url"
      >
        <div className="relative h-64 w-full overflow-hidden">
        {/* Background gradient fallback */}
        <div className="absolute inset-0 bg-linear-to-br from-sky-400 to-teal-300"></div>
        
        {/* Image if available */}
        {image && image.trim() !== "" && !image.includes("placeholder") ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized={image.startsWith("http")} // Sanity CDN images are already optimized
          />
        ) : (
          /* Placeholder emoji when no image */
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20">
            🏞️
          </div>
        )}
        
        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent"></div>
        
        {/* Category badge */}
        <div className="absolute top-4 left-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-600 backdrop-blur-sm">
          {category}
        </div>
        
        {/* Read time badge */}
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs text-gray-600 backdrop-blur-sm">
          <span>⏱️</span>
          <span>{readTime}</span>
        </div>
      </div>
      
      <div className="p-6">
        <time className="dt-published mb-2 text-sm text-gray-500" dateTime={date}>{date}</time>
        <h3 className="p-name mb-3 text-xl font-bold text-gray-900 group-hover:text-sky-600 transition-colors">
          {title}
        </h3>
        <p className="p-summary line-clamp-3 text-gray-600">{excerpt}</p>
        <div className="mt-4 flex items-center text-sm font-medium text-sky-600">
          Đọc thêm
          <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
      </Link>
    </article>
  );
}

