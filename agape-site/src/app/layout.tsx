import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://agapemusic.us"
  ),
  title: {
    default: "ÄGAPĒ | Pushing the Limits of Electronic Music in NYC's Underground",
    template: "%s | ÄGAPĒ Music",
  },
  description:
    "New York underground electronic music platform and record label. Events, resident DJs, and community in Brooklyn.",
  openGraph: {
    title: "ÄGAPĒ | Underground Electronic Music — Brooklyn, NY",
    description: "New York underground electronic music platform and record label. Events, resident DJs, and community in Brooklyn.",
    siteName: "ÄGAPĒ Music",
    url: "https://agapemusic.us",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ÄGAPĒ | Underground Electronic Music — Brooklyn, NY",
    description: "New York underground electronic music platform and record label. Events, resident DJs, and community in Brooklyn.",
    images: ["/images/og-image.jpg"],
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
