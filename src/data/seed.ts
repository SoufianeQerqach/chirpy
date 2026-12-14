import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Laurent",
  avatarUrl: "",
  bio: "UX designer & amatrice de typographie.",
};

const david: User = {
  id: "u-4",
  username: "david",
  displayName: "David Morel",
  avatarUrl: "",
  bio: "Architecte cloud et cycliste du dimanche.",
};

export const users: User[] = [alice, bob, chloe, david];

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    author: chloe,
    content:
      "Un bon composant fait une seule chose bien, avec des props claires et typées.",
    createdAt: "2026-12-13T16:45:00Z",
    likes: 19,
    comments: 4,
  },
  {
    id: "p-4",
    author: david,
    content:
      "Vite + TypeScript en mode strict : le retour d'erreur instantané fait gagner un temps fou.",
    createdAt: "2026-12-11T14:20:00Z",
    likes: 28,
    comments: 6,
  },
  {
    id: "p-5",
    author: alice,
    content:
      "Astuce du jour : toujours mettre une key stable sur les listes rendues avec .map().",
    createdAt: "2026-12-14T10:55:00Z",
    likes: 15,
    comments: 2,
  },
];
