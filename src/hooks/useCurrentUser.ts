import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

/** Utilisateur connecté (celui du token de développement). */
export function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await apiFetch("/auth/me", { signal });
      return res.json();
    },
  });
}
