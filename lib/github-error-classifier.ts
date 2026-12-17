export type SimulatedGitHubErrorKind =
  | "network"
  | "not-found"
  | "rate-limit"
  | "invalid-response"
  | "unknown";

export type SimulatedGitHubResponse = {
  status?: number;
  headers?: Record<string, string>;
  networkError?: boolean;
  invalidResponse?: boolean;
};

export function classifySimulatedGitHubError(
  response: SimulatedGitHubResponse,
): SimulatedGitHubErrorKind {
  if (response.networkError) {
    return "network";
  }
  if (response.status === 404) {
    return "not-found";
  }
  if (response.status === 429) {
    return "rate-limit";
  }
  if (
    response.status === 403 &&
    response.headers?.["x-ratelimit-remaining"] === "0"
  ) {
    return "rate-limit";
  }
  if (response.invalidResponse) {
    return "invalid-response";
  }
  return "unknown";
}

