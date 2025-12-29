import RelatedPostsSidebar from "./RelatedPostsSidebar";
import AdSpace from "./AdSpace";

interface PostSidebarProps {
  currentPostId: number | string;
}

export default function PostSidebar({ currentPostId }: PostSidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Related Posts */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <RelatedPostsSidebar currentPostId={currentPostId} />
      </div>

      {/* Ad Space - Medium Rectangle */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Quảng Cáo
        </div>
        <AdSpace size="medium" />
      </div>

      {/* Ad Space - Large Rectangle */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Quảng Cáo
        </div>
        <AdSpace size="large" />
      </div>
    </aside>
  );
}

