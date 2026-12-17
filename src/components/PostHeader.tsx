import type { User } from "../types";
import { Link } from "react-router";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";
import "./PostHeader.css";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const relativeDate = formatRelativeTime(createdAt);
  const fullDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <header className="post-header">
      <Avatar user={author} size={44} />
      <div className="post-header__meta">
        <div className="post-header__identity">
          <Link className="post-header__name" to={`/profile/${author.username}`}>
            {author.displayName}
          </Link>
          <Link className="post-header__username" to={`/profile/${author.username}`}>
            @{author.username}
          </Link>
        </div>
        <time className="post-header__date" dateTime={createdAt} title={fullDate}>
          {relativeDate}
        </time>
      </div>
    </header>
  );
}
