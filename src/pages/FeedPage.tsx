import { useState } from "react";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";
import type { FeedFilter, SortMode } from "../types";
import { getSuggestedUsers } from "../utils/users";

export function FeedPage() {
  const { user } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();
  const deletePost = useDeletePost();
  const updatePost = useUpdatePost();

  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [feedFilter, setFeedFilter] = useState<FeedFilter>("all");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const currentUserId = user?.id ?? "";

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  const suggestions = getSuggestedUsers(posts, currentUserId);
  const normalizedQuery = query.trim().toLowerCase();
  const visiblePosts = posts
    .filter((post) => feedFilter === "all" || post.favoritedByMe)
    .filter((post) => post.content.toLowerCase().includes(normalizedQuery))
    .toSorted((a, b) =>
      sortMode === "popular"
        ? b.likes - a.likes
        : Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );

  return (
    <Layout
      header={<Header />}
      sidebar={
        <>
          <p className="follow-count">
            Vous suivez {followedIds.length} {followedIds.length <= 1 ? "compte" : "comptes"}
          </p>
          <WhoToFollow
            users={suggestions}
            followedIds={followedIds}
            onToggleFollow={toggleFollow}
          />
        </>
      }
    >
      <NewPostForm
        onCreate={async (content) => {
          await createPost.mutateAsync(content);
        }}
        isPending={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
        feedFilter={feedFilter}
        onFeedFilterChange={setFeedFilter}
      />
      {(toggleLike.error || toggleFavorite.error) && (
        <p role="alert">
          {toggleLike.error?.message ?? toggleFavorite.error?.message}
        </p>
      )}
      {isPending ? (
        <p>Chargement…</p>
      ) : error ? (
        <p role="alert">Erreur : {error.message}</p>
      ) : (
        <Feed
          posts={visiblePosts}
          currentUserId={currentUserId}
          query={query}
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onToggleFavorite={(postId) => toggleFavorite.mutate(postId)}
          onDelete={(postId) => deletePost.mutate(postId)}
          onUpdate={async (postId, content) => {
            await updatePost.mutateAsync({ postId, content });
          }}
          deletingPostId={deletePost.isPending ? deletePost.variables : null}
          favoritePending={toggleFavorite.isPending}
          updatePending={updatePost.isPending}
          deleteError={deletePost.error?.message ?? null}
          emptyMessage={
            feedFilter === "favorites"
              ? "Aucun post en favori pour l'instant"
              : undefined
          }
        />
      )}
    </Layout>
  );
}
