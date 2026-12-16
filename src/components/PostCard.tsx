import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { PostSchema } from "../schemas/post";
import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  canDelete: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
  onDelete: () => void;
  onUpdate: (content: string) => Promise<void>;
  deletePending: boolean;
  favoritePending: boolean;
  updatePending: boolean;
}

export function PostCard({
  post,
  canDelete,
  onToggleLike,
  onToggleFavorite,
  onDelete,
  onUpdate,
  deletePending,
  favoritePending,
  updatePending,
}: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [editError, setEditError] = useState<string | null>(null);

  function startEditing() {
    setEditContent(post.content);
    setEditError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setEditContent(post.content);
    setEditError(null);
    setIsEditing(false);
  }

  function handleEditChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setEditContent(event.target.value);
    setEditError(null);
  }

  async function submitEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = PostSchema.safeParse({ content: editContent });
    if (!result.success) {
      setEditError(result.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }

    try {
      await onUpdate(result.data.content);
      setIsEditing(false);
      setEditError(null);
    } catch (error) {
      setEditError(
        error instanceof Error ? error.message : "Impossible de modifier le post",
      );
    }
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <form onSubmit={submitEdit} noValidate>
          <label className="sr-only" htmlFor={`edit-post-${post.id}`}>
            Modifier le post
          </label>
          <textarea
            id={`edit-post-${post.id}`}
            className="post-form__textarea"
            rows={3}
            value={editContent}
            onChange={handleEditChange}
            aria-invalid={editError !== null}
          />
          {editError && <p role="alert">{editError}</p>}
          <div className="post-form__footer">
            <button type="button" onClick={cancelEditing}>
              Annuler
            </button>
            <button type="submit" disabled={updatePending}>
              {updatePending ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </form>
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        favorited={post.favoritedByMe}
        onToggleLike={onToggleLike}
        onToggleFavorite={onToggleFavorite}
        onDelete={canDelete ? onDelete : undefined}
        onEdit={canDelete ? startEditing : undefined}
        deletePending={deletePending}
        favoritePending={favoritePending}
      />
    </article>
  );
}
