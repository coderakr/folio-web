import "server-only";
import { normalizeGitHubData, type GitHubData } from "./github";

export async function fetchGitHubData(): Promise<GitHubData> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN)
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const get = async (path: string): Promise<unknown> => {
    const response = await fetch(
      `https://api.github.com/repos/coderakr/folio${path}`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      },
    );
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.json();
  };
  const values = await Promise.allSettled([
    get(""),
    get("/releases/latest"),
    get("/contributors?per_page=100"),
  ]);
  return normalizeGitHubData(
    ...(values.map((result) =>
      result.status === "fulfilled" ? result.value : null,
    ) as [unknown, unknown, unknown]),
  );
}
