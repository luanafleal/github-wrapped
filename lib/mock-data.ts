export type PopularWrapped = {
  username: string;
  displayName: string;
  initials: string;
  year: number;
  repositories: number;
  contributions: number;
  accent: "lime" | "violet" | "blue";
};

export type MockWrapped = PopularWrapped & {
  activity: number[];
  weeklyActivity: number[];
};

export type RankedWrapped = {
  wrapped: PopularWrapped;
  count: number;
};

export type StoryReactionCounts = {
  fire: number;
  clap: number;
  wow: number;
};

export const featuredWrapped: MockWrapped = {
  username: "lina.codes",
  displayName: "Lina Costa",
  initials: "LC",
  year: 2026,
  repositories: 38,
  contributions: 1284,
  accent: "lime",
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

const mockWrappedViews: Record<string, number> = {
  "maria-builds": 1840,
  "pedro.dev": 1265,
  "bia.codes": 972,
};

const mockWrappedReactions: Record<string, number> = {
  "maria-builds": 132,
  "pedro.dev": 218,
  "bia.codes": 164,
};

export async function getMostViewedWrappeds(): Promise<RankedWrapped[]> {
  return popularWrappeds
    .map((wrapped) => ({
      wrapped,
      count: mockWrappedViews[wrapped.username],
    }))
    .sort((left, right) => right.count - left.count);
}

export async function getMostReactedWrappeds(): Promise<RankedWrapped[]> {
  return popularWrappeds
    .map((wrapped) => ({
      wrapped,
      count: mockWrappedReactions[wrapped.username],
    }))
    .sort((left, right) => right.count - left.count);
}

export const knownWrappedUsernames = [
  featuredWrapped.username,
  ...popularWrappeds.map((wrapped) => wrapped.username),
] as const;

export function normalizeUsername(username: string): string {
  return username.trim().replace(/^@/, "").toLowerCase();
}

export function isKnownUsername(username: string): boolean {
  const normalized = normalizeUsername(username);
  return knownWrappedUsernames.some(
    (knownUsername) => knownUsername.toLowerCase() === normalized,
  );
}

function createDemoActivity(seed: number): number[] {
  return Array.from({ length: 48 }, (_, index) => (index + seed) % 4);
}

export function getWrappedByUsername(username: string): MockWrapped {
  const normalized = normalizeUsername(username);
  if (normalized === featuredWrapped.username) {
    return featuredWrapped;
  }

  const popularWrapped = popularWrappeds.find(
    (wrapped) => wrapped.username.toLowerCase() === normalized,
  );

  if (popularWrapped) {
    return {
      ...popularWrapped,
      activity: createDemoActivity(popularWrapped.contributions % 4),
      weeklyActivity: [
        42, 58, 50, 72, 64, 88, 67, 79, 55, 69, 84, 73, 61, 81, 66, 92,
      ],
    };
  }

  const fallbackName = normalized || "usuario-demonstracao";
  const initials = fallbackName
    .split(/[.\-_]/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "UD";

  return {
    username: fallbackName,
    displayName: "Usuário em demonstração",
    initials,
    year: 2026,
    repositories: 12,
    contributions: 864,
    accent: "lime",
    activity: createDemoActivity(2),
    weeklyActivity: [32, 44, 38, 56, 48, 72, 58, 66, 42, 60, 76, 69, 52, 74, 63, 82],
  };
}

export function getStoryData(username: string): MockWrapped {
  return getWrappedByUsername(username);
}

export function getStoryReactionCounts(
  username: string,
  screen: number,
): StoryReactionCounts {
  const normalized = normalizeUsername(username);
  const seed = [...normalized].reduce(
    (total, character) => total + character.charCodeAt(0),
    screen * 7,
  );

  return {
    fire: 84 + (seed % 37),
    clap: 61 + (seed % 29),
    wow: 42 + (seed % 23),
  };
}
