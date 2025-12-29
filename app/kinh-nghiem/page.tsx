import { getAllTravelTips } from "../lib/api/travelTips";

export default async function Page() {
  const tips = await getAllTravelTips();
  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
            Cẩm Nang Du Lịch
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Kinh Nghiệm Du Lịch Cao Bằng
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Một vài lưu ý và mẹo nhỏ giúp chuyến đi Cao Bằng của bạn an toàn, trọn vẹn và nhiều trải nghiệm thú vị hơn.
          </p>
        </div>

        <div className="space-y-6">
          {tips.map((block) => (
            <div
              key={block.category}
              className="rounded-3xl bg-white/80 p-6 shadow-sm backdrop-blur-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {block.category}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


