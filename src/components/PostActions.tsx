import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  favorited: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  deletePending?: boolean;
  favoritePending?: boolean;
}

export function PostActions({
  likes,
  liked,
  favorited,
  onToggleLike,
  onToggleFavorite,
  onDelete,
  onEdit,
  deletePending = false,
  favoritePending = false,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        type="button"
        className="post-actions__btn post-actions__btn--like"
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <span aria-hidden="true">{liked ? "♥" : "♡"}</span> {likes}
      </button>
      <button
        type="button"
        className="post-actions__btn"
        aria-pressed={favorited}
        onClick={onToggleFavorite}
        disabled={favoritePending}
      >
        <span aria-hidden="true">{favorited ? "★" : "☆"}</span> Favori
      </button>
      {onEdit && (
        <button
          type="button"
          className="post-actions__btn"
          onClick={onEdit}
        >
          Modifier
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          className="post-actions__btn post-actions__btn--delete"
          onClick={onDelete}
          disabled={deletePending}
        >
          {deletePending ? "Suppression…" : "Supprimer"}
        </button>
      )}
    </footer>
  );
}
