export default function Page() {
  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
            Liên Hệ
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Kết Nối Với Chúng Tôi
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Nếu bạn có câu hỏi, góp ý hoặc muốn chia sẻ câu chuyện du lịch của
            mình, hãy gửi tin nhắn cho chúng tôi.
          </p>
        </div>

        <div className="space-y-6 rounded-3xl bg-white/80 p-6 shadow-sm backdrop-blur-sm">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Họ và tên
            </label>
            <input
              type="text"
              placeholder="Nhập họ tên của bạn"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Nội dung
            </label>
            <textarea
              rows={5}
              placeholder="Chia sẻ điều bạn muốn trao đổi..."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none ring-sky-500/0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
          <button className="w-full rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 hover:shadow-md">
            Gửi Tin Nhắn (Mock)
          </button>

          <div className="border-t border-slate-100 pt-4 text-sm text-slate-500">
            <p>
              Đây là form mock để minh họa giao diện. Bạn có thể kết nối form
              này với backend hoặc dịch vụ gửi email sau.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


