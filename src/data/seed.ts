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

export const currentUser: User = david;

export const users: User[] = [alice, bob, chloe, david];

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: chloe,
    content:
      "Maquette de composants prête : chaque bloc a une responsabilité claire et des props typées.",
    imageUrl: "/images/components-tree.svg",
    imageAlt: "Schéma de l'arbre de composants Chirpy",
    createdAt: "2026-12-13T16:45:00Z",
    likes: 19,
    comments: 4,
    likedByMe: true,
  },
  {
    id: "p-4",
    kind: "image",
    author: david,
    content:
      "Setup matinal avec Vite + TypeScript en mode strict. Le retour d'erreur instantané fait gagner un temps fou.",
    imageUrl: "/images/workspace.svg",
    imageAlt: "Illustration d'un espace de travail développeur",
    createdAt: "2026-12-11T14:20:00Z",
    likes: 28,
    comments: 6,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "text",
    author: alice,
    content:
      "Astuce du jour : toujours mettre une key stable sur les listes rendues avec .map().",
    createdAt: "2026-12-14T10:55:00Z",
    likes: 15,
    comments: 2,
    likedByMe: false,
  },
];
