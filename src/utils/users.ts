import type { Post, User } from "../types";

/** Auteurs distincts des posts, sans l'utilisateur connecté : dérivé des données du serveur. */
export function getSuggestedUsers(posts: Post[], currentUserId: string): User[] {
  const byId = new Map<string, User>();
  for (const post of posts) {
    if (post.author.id !== currentUserId) {
      byId.set(post.author.id, post.author);
    }
  }
  return [...byId.values()];
}
