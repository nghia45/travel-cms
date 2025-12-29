export default function Hero() {
  return (
    <section className="relative h-[520px] w-full overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-r from-sky-400/90 via-sky-500/90 to-teal-400/90">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}
        ></div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <div className="mb-6 inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-medium backdrop-blur-md">
          <span className="mr-2 h-2 w-2 rounded-full bg-emerald-300"></span>
          Hành trình khám phá Cao Bằng
        </div>
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Khám Phá Cao Bằng
        </h1>
        <p className="mb-10 max-w-2xl text-lg text-sky-50 sm:text-xl md:text-2xl">
          Non nước hữu tình, thác Bản Giốc kỳ vĩ, hang Pác Bó lịch sử và những bản làng vùng cao bình yên.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <button className="rounded-full bg-white/95 px-8 py-3 text-lg font-semibold text-sky-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg">
            Bắt Đầu Hành Trình
          </button>
          <button className="rounded-full border border-white/70 bg-white/10 px-8 py-3 text-lg font-semibold text-white backdrop-blur-md transition-all hover:bg-white/15">
            Xem Bài Viết Mới Nhất
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-white to-transparent"></div>
    </section>
  );
}

