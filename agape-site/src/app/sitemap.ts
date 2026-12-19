import type { MetadataRoute } from "next";
import { navigation } from "@/components/site/options";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://agapemusic.us";

  return [
    { url: siteUrl + "/", changeFrequency: "weekly", priority: 1 },
    ...[...navigation, "music", "news"].map((section) => ({
      url: siteUrl + "/" + section + "/",
    })),
  ];
}
