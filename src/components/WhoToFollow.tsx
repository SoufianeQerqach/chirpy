import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
  followedIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({
  users,
  followedIds,
  onToggleFollow,
}: WhoToFollowProps) {
  return (
    <section className="who-to-follow" aria-labelledby="who-to-follow-title">
      <h2 id="who-to-follow-title" className="who-to-follow__title">
        Qui suivre
      </h2>
      <ul className="who-to-follow__list">
        {users.map((user) => (
          <UserSuggestion
            key={user.id}
            user={user}
            followed={followedIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)}
          />
        ))}
      </ul>
    </section>
  );
}
