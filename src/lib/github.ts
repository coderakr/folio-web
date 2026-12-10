export const REPOSITORY = "https://github.com/coderakr/folio";
export const RELEASES = `${REPOSITORY}/releases/`;
export interface ReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}
export interface GitHubData {
  stars: number | null;
  forks: number | null;
  contributors: number | null;
  version: string | null;
  downloadUrl: string;
  size: number | null;
  available: boolean;
}
export const fallbackData: GitHubData = {
  stars: null,
  forks: null,
  contributors: null,
  version: null,
  downloadUrl: RELEASES,
  size: null,
  available: false,
};
export function selectApk(assets: ReleaseAsset[]): ReleaseAsset | undefined {
  const valid = assets.filter(
    (a) =>
      a != null &&
      typeof a.name === "string" &&
      typeof a.browser_download_url === "string" &&
      /\.apk$/i.test(a.name) &&
      !/debug|unsigned/i.test(a.name) &&
      a.browser_download_url.startsWith(`${REPOSITORY}/releases/download/`) &&
      Number.isFinite(a.size) &&
      a.size > 0,
  );
  const universal = valid.find((a) => /universal/i.test(a.name));
  if (universal) return universal;
  const generic = valid.filter(
    (a) => !/(arm64|armeabi|armv7|x86|aarch64)/i.test(a.name),
  );
  return generic.length === 1 ? generic[0] : undefined;
}

export function normalizeGitHubData(
  repo: unknown,
  release: unknown,
  people: unknown,
): GitHubData {
  const data = { ...fallbackData };
  const record = (value: unknown): Record<string, unknown> =>
    value !== null && typeof value === "object"
      ? (value as Record<string, unknown>)
      : {};
  const r = record(repo),
    latest = record(release);
  const count = (value: unknown) =>
    typeof value === "number" && Number.isInteger(value) && value >= 0
      ? value
      : null;
  data.stars = count(r.stargazers_count);
  data.forks = count(r.forks_count);
  if (latest.prerelease === false && latest.draft === false) {
    data.version = typeof latest.tag_name === "string" ? latest.tag_name : null;
    const apk = selectApk(Array.isArray(latest.assets) ? latest.assets : []);
    if (apk) {
      data.downloadUrl = apk.browser_download_url;
      data.size = apk.size;
      data.available = true;
    }
  }
  // Do not present the first page of a larger contributor list as the total.
  if (
    Array.isArray(people) &&
    people.length < 100 &&
    people.every((person) => typeof record(person).login === "string")
  )
    data.contributors = people.length;
  return data;
}
