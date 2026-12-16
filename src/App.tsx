import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { NewPostForm } from "./components/NewPostForm";
import { WhoToFollow } from "./components/WhoToFollow";
import { useCreatePost } from "./hooks/useCreatePost";
import { useCurrentUser } from "./hooks/useCurrentUser";
import { useDeletePost } from "./hooks/useDeletePost";
import { usePosts } from "./hooks/usePosts";
import { useToggleLike } from "./hooks/useToggleLike";
import { useToggleFavorite } from "./hooks/useToggleFavorite";
import { useUpdatePost } from "./hooks/useUpdatePost";
import type { FeedFilter, SortMode } from "./types";
import { getSuggestedUsers } from "./utils/users";

function App() {
  // Données du serveur : uniquement via TanStack Query, jamais dans un useState.
  const { data: posts = [], isPending, error } = usePosts();
  const { data: currentUser } = useCurrentUser();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();
  const deletePost = useDeletePost();
  const updatePost = useUpdatePost();

  // État purement UI.
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [feedFilter, setFeedFilter] = useState<FeedFilter>("all");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  const currentUserId = currentUser?.id ?? "";

  async function handleCreate(content: string) {
    await createPost.mutateAsync(content);
  }

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  const suggestions = getSuggestedUsers(posts, currentUserId);
  const normalizedQuery = query.trim().toLowerCase();
  const visiblePosts = posts
    .filter((post) => feedFilter === "all" || post.favoritedByMe)
    .filter((p) => p.content.toLowerCase().includes(normalizedQuery))
    .toSorted((a, b) =>
      sortMode === "popular"
        ? b.likes - a.likes
        : Date.parse(b.createdAt) - Date.parse(a.createdAt),
    );

  return (
    <Layout
      header={<Header followedCount={followedIds.length} />}
      sidebar={
        <WhoToFollow
          users={suggestions}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm
        onCreate={handleCreate}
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
          deletingPostId={
            deletePost.isPending ? deletePost.variables : null
          }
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

export default App;
