import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  onToggleLike: (postId: string) => void;
}

export function Feed({ posts, onToggleLike }: FeedProps) {
  if (posts.length === 0) {
    return (
      <section className="feed feed--empty" aria-label="Fil d'actualité">
        <p className="feed__empty-message">Aucun post pour l&apos;instant</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={() => onToggleLike(post.id)}
        />
      ))}
    </section>
  );
}
