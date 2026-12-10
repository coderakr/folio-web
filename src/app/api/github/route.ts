import { fetchGitHubData } from "@/lib/github-server";
export const revalidate = 3600;
export async function GET() {
  return Response.json(await fetchGitHubData(), {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
