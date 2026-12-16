import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  query?: string;
  onToggleLike: (postId: string) => void;
  onToggleFavorite: (postId: string) => void;
  onDelete: (postId: string) => void;
  onUpdate: (postId: string, content: string) => Promise<void>;
  deletingPostId: string | null;
  favoritePending: boolean;
  updatePending: boolean;
  deleteError: string | null;
  emptyMessage?: string;
}

export function Feed({
  posts,
  currentUserId,
  query = "",
  onToggleLike,
  onToggleFavorite,
  onDelete,
  onUpdate,
  deletingPostId,
  favoritePending,
  updatePending,
  deleteError,
  emptyMessage,
}: FeedProps) {
  if (posts.length === 0) {
    const trimmed = query.trim();
    const message = emptyMessage ?? (trimmed
      ? `Aucun post ne contient « ${trimmed} »`
      : "Aucun post pour l'instant");

    return (
      <section className="feed feed--empty" aria-label="Fil d'actualité">
        <p className="feed__empty-message">{message}</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {deleteError && <p role="alert">{deleteError}</p>}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          canDelete={post.author.id === currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onToggleFavorite={() => onToggleFavorite(post.id)}
          onDelete={() => onDelete(post.id)}
          onUpdate={(content) => onUpdate(post.id, content)}
          deletePending={deletingPostId === post.id}
          favoritePending={favoritePending}
          updatePending={updatePending}
        />
      ))}
    </section>
  );
}
