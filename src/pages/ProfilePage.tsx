import { useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";
import "./Profile.css";

export function ProfilePage() {
  const { username } = useParams();
  const profileUsername = username ?? "";
  const { user } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();
  const deletePost = useDeletePost();
  const updatePost = useUpdatePost();

  const profilePosts = posts.filter((post) => post.author.username === profileUsername);
  const profile = profilePosts[0]?.author;
  const totalLikes = profilePosts.reduce((total, post) => total + post.likes, 0);

  return (
    <Layout header={<Header />}>
      <section className="profile">
        <header className="profile__header">
          <h2>@{profileUsername}</h2>
          {profile ? (
            <>
              <p className="profile__name">{profile.displayName}</p>
              {profile.bio && <p className="profile__bio">{profile.bio}</p>}
            </>
          ) : null}
          <p className="profile__stats">
            {profilePosts.length} {profilePosts.length <= 1 ? "post" : "posts"} · {totalLikes} likes reçus
          </p>
        </header>
        {isPending ? (
          <p>Chargement…</p>
        ) : error ? (
          <p role="alert">Erreur : {error.message}</p>
        ) : (
          <Feed
            posts={profilePosts}
            currentUserId={user?.id ?? ""}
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
            emptyMessage="Aucun post pour l'instant"
          />
        )}
      </section>
    </Layout>
  );
}
