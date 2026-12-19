import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.news,
  description: "Recent shows and announcements from ÄGAPĒ Music.",
  path: "/news/",
});

export default function Page() {
  return <Publication section="news" />;
}
