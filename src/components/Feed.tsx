import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  query?: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({
  posts,
  currentUserId,
  query = "",
  onToggleLike,
  onDelete,
}: FeedProps) {
  if (posts.length === 0) {
    const trimmed = query.trim();
    const emptyMessage = trimmed
      ? `Aucun post ne contient « ${trimmed} »`
      : "Aucun post pour l'instant";

    return (
      <section className="feed feed--empty" aria-label="Fil d'actualité">
        <p className="feed__empty-message">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          canDelete={post.author.id === currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDelete(post.id)}
        />
      ))}
    </section>
  );
}
