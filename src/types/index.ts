// Types alignés sur les réponses du backend (GET /posts, GET /auth/me).

export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  createdAt: string; // date ISO 8601
}

export interface Post {
  id: string;
  author: User;
  content: string;
  createdAt: string; // date ISO 8601
  likes: number;
  likedByMe: boolean;
  favoritedByMe: boolean;
}

export type SortMode = "recent" | "popular";
export type FeedFilter = "all" | "favorites";
