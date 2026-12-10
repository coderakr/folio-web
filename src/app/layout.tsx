import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description =
  "Discover Folio, an open-source, offline PDF reader for Android. Organize, read, highlight, and personalize your documents in one beautiful reading space.";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "Folio — Your Personal PDF Reader",
  description,
  applicationName: "Folio",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Folio — Your Personal PDF Reader",
    description,
    type: "website",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Folio — Your Personal PDF Reader",
    description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};
export const viewport: Viewport = {
  themeColor: "#08090b",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
