import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { WhoToFollow } from "./components/WhoToFollow";
import { usePosts } from "./hooks/usePosts";
import type { SortMode } from "./types";
import { getSuggestedUsers } from "./utils/users";

function App() {
  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  if (loading) return <p>Chargement…</p>;
  if (error) return <p role="alert">Erreur : {error.message}</p>;

  // v1 : création, like et suppression sont mis de côté (l'état local n'existe plus).
  const suggestions = getSuggestedUsers(posts, "");
  const normalizedQuery = query.trim().toLowerCase();
  const visiblePosts = posts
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
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      <Feed
        posts={visiblePosts}
        currentUserId=""
        query={query}
        onToggleLike={() => {}}
        onDelete={() => {}}
      />
    </Layout>
  );
}

export default App;
