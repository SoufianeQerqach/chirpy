import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(normalized),
  );

  return (
    <>
      <label htmlFor="ex-search" className="sr-only">
        Rechercher un post
      </label>
      <input
        id="ex-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}
