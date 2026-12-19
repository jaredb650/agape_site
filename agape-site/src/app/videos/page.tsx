import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.videos,
  description: "Watch recorded DJ sets from ÄGAPĒ events in Brooklyn and New York City.",
  path: "/videos/",
});

export default function Page() {
  return <Publication section="videos" />;
}
