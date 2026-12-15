import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./UserSuggestion.css";

interface UserSuggestionProps {
  user: User;
  followed: boolean;
  onToggleFollow: () => void;
}

export function UserSuggestion({
  user,
  followed,
  onToggleFollow,
}: UserSuggestionProps) {
  return (
    <li className="user-suggestion">
      <Avatar user={user} size={40} />
      <div className="user-suggestion__info">
        <strong className="user-suggestion__name">{user.displayName}</strong>
        <span className="user-suggestion__username">@{user.username}</span>
      </div>
      <button
        type="button"
        className="user-suggestion__follow btn--outline"
        aria-pressed={followed}
        onClick={onToggleFollow}
      >
        {followed ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
