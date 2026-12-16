export function normalizeRouteUsername(username: string): string {
  return username.trim().replace(/^@/, "").toLowerCase();
}

export function getWrappedPath(username: string): string {
  return `/${encodeURIComponent(normalizeRouteUsername(username))}`;
}

export function getStoryPath(username: string, screen: number): string {
  return `${getWrappedPath(username)}/${screen}`;
}

export function getSharePath(username: string): string {
  return `${getWrappedPath(username)}/compartilhar`;
}

export function isValidStoryScreen(screen: string): boolean {
  return ["1", "2", "3", "4", "5"].includes(screen);
}
