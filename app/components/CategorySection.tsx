import Link from "next/link";
import { CATEGORIES, ROUTES } from "../lib/constants";

export default function CategorySection() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Khám Phá Theo Chủ Đề
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Tìm kiếm những bài viết về chủ đề bạn quan tâm
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={ROUTES.CATEGORY(category.slug)}
              className="group relative overflow-hidden rounded-xl border border-sky-50 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${category.color} opacity-0 transition-opacity group-hover:opacity-15`}></div>
              <div className="relative text-center">
                <div className="mb-3 text-4xl">{category.icon}</div>
                <h3 className="mb-1 text-sm font-semibold text-gray-900 group-hover:text-sky-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500">{category.count} bài viết</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

