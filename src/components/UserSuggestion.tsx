import type { User } from "../types";
import { Link } from "react-router";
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
        <Link className="user-suggestion__name" to={`/profile/${user.username}`}>
          {user.displayName}
        </Link>
        <Link className="user-suggestion__username" to={`/profile/${user.username}`}>
          @{user.username}
        </Link>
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
