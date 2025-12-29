import { getAllDestinations } from "../lib/api/destinations";

export default async function Page() {
  const destinations = await getAllDestinations();
  
  // Group destinations by region
  const destinationsByRegion = destinations.reduce((acc, dest) => {
    if (!acc[dest.region]) {
      acc[dest.region] = [];
    }
    acc[dest.region].push(dest);
    return acc;
  }, {} as Record<string, typeof destinations>);

  const regions = Object.keys(destinationsByRegion);

  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
            Gợi Ý Hành Trình
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Điểm Đến Phổ Biến
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-600">
            Một vài gợi ý điểm đến nổi bật tại Cao Bằng để bạn dễ dàng lên kế hoạch cho chuyến đi tiếp theo.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {regions.map((region) => (
            <div
              key={region}
              className="flex flex-col rounded-3xl bg-white/80 p-6 shadow-sm backdrop-blur-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                {region}
              </h2>
              <div className="space-y-4">
                {destinationsByRegion[region].map((place) => (
                  <div
                    key={place.name}
                    className="rounded-2xl border border-sky-50 bg-sky-50/40 p-4"
                  >
                    <h3 className="text-sm font-semibold text-slate-900">
                      {place.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {place.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


