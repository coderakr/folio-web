import Site from "@/components/site";
import { REPOSITORY } from "@/lib/github";
import { fetchGitHubData } from "@/lib/github-server";
export const revalidate = 3600;
export default async function Home() {
  const data = await fetchGitHubData();
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Folio",
    operatingSystem: "Android 9+",
    applicationCategory: "ProductivityApplication",
    description:
      "An open-source, offline PDF reader and personal document library for Android.",
    downloadUrl: data.downloadUrl,
    sameAs: REPOSITORY,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    ...(data.version ? { softwareVersion: data.version } : {}),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Site initialData={data} />
    </>
  );
}
