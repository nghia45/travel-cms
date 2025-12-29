import { getRelatedPostsById } from "../lib/api/posts";
import RelatedPostCard from "./RelatedPostCard";

interface RelatedPostsSidebarProps {
  currentPostId: number | string;
}

export default async function RelatedPostsSidebar({
  currentPostId,
}: RelatedPostsSidebarProps) {
  const relatedPosts = await getRelatedPostsById(currentPostId, 5);

  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Bài Viết Liên Quan</h2>
        <p className="mt-1 text-sm text-slate-600">
          Những bài viết bạn có thể quan tâm
        </p>
      </div>
      <div className="space-y-3">
        {relatedPosts.map((post) => (
          <RelatedPostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

