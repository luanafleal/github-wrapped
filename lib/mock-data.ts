export type PopularWrapped = {
  username: string;
  displayName: string;
  initials: string;
  year: number;
  repositories: number;
  contributions: number;
  accent: "lime" | "violet" | "blue";
};

export const featuredWrapped = {
  username: "lina.codes",
  displayName: "Lina Costa",
  initials: "LC",
  year: 2026,
  contributions: 1284,
  activity: [
    0, 1, 2, 0, 1, 3, 0, 2, 1, 0, 3, 2, 1, 0, 2, 3, 1, 0, 1, 2, 3, 0, 1, 2,
    0, 3, 2, 1, 0, 2, 1, 3, 0, 1, 2, 3, 1, 0, 2, 1, 3, 0, 2, 1, 0, 3, 2, 1,
  ],
  weeklyActivity: [36, 54, 43, 68, 51, 84, 61, 76, 48, 64, 91, 70, 56, 78, 62, 96],
};

export const popularWrappeds: PopularWrapped[] = [
  {
    username: "maria-builds",
    displayName: "Maria Oliveira",
    initials: "MO",
    year: 2026,
    repositories: 24,
    contributions: 2186,
    accent: "lime",
  },
  {
    username: "pedro.dev",
    displayName: "Pedro Nascimento",
    initials: "PN",
    year: 2026,
    repositories: 17,
    contributions: 1632,
    accent: "violet",
  },
  {
    username: "bia.codes",
    displayName: "Beatriz Santos",
    initials: "BS",
    year: 2026,
    repositories: 31,
    contributions: 947,
    accent: "blue",
  },
];
