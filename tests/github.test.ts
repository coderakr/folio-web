import { test } from "node:test";
import assert from "node:assert/strict";
import { selectApk, REPOSITORY } from "../src/lib/github";
const asset = (
  name: string,
  url = `${REPOSITORY}/releases/download/v1/${name}`,
) => ({ name, size: 100, browser_download_url: url });
test("prefers universal APK over architecture-specific builds", () =>
  assert.equal(
    selectApk([asset("app-arm64.apk"), asset("app-universal.apk")])?.name,
    "app-universal.apk",
  ));
test("uses a single generic release APK and ignores checksums", () =>
  assert.equal(
    selectApk([asset("folio-v1.apk.sha256"), asset("folio-v1.apk")])?.name,
    "folio-v1.apk",
  ));
test("falls back for absent or ambiguous APKs", () => {
  assert.equal(selectApk([]), undefined);
  assert.equal(selectApk([asset("one.apk"), asset("two.apk")]), undefined);
  assert.equal(selectApk([asset("app-arm64.apk")]), undefined);
});
test("rejects debug, unsigned, empty and untrusted downloads", () => {
  assert.equal(
    selectApk([
      asset("debug.apk"),
      asset("unsigned.apk"),
      asset("app.apk", "https://example.com/app.apk"),
      { ...asset("empty.apk"), size: 0 },
    ]),
    undefined,
  );
});

import { normalizeGitHubData, fallbackData } from "../src/lib/github";
test("API failure preserves a usable Releases link without invented metrics", () => {
  assert.deepEqual(normalizeGitHubData(null, null, null), fallbackData);
});
test("partial API failure still exposes a verified stable APK", () => {
  const data = normalizeGitHubData(
    null,
    {
      prerelease: false,
      draft: false,
      tag_name: "v-test",
      assets: [asset("app.apk")],
    },
    null,
  );
  assert.equal(data.available, true);
  assert.equal(data.version, "v-test");
  assert.equal(data.stars, null);
});
test("draft and prerelease APKs cannot become the stable download", () => {
  for (const flags of [
    { draft: true, prerelease: false },
    { draft: false, prerelease: true },
  ])
    assert.equal(
      normalizeGitHubData(
        null,
        { ...flags, tag_name: "v-test", assets: [asset("app.apk")] },
        null,
      ).available,
      false,
    );
});
test("malformed assets and incomplete contributor totals degrade gracefully", () => {
  const data = normalizeGitHubData(
    { stargazers_count: -1, forks_count: 0 },
    { draft: false, prerelease: false, assets: [null, {}, { name: "x.apk" }] },
    Array.from({ length: 100 }, () => ({ login: "reader" })),
  );
  assert.equal(data.stars, null);
  assert.equal(data.forks, 0);
  assert.equal(data.available, false);
  assert.equal(data.contributors, null);
});
