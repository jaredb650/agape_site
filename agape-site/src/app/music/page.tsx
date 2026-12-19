import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.music,
  description: "ÄGAPĒ Records releases and recorded sets from New York City.",
  path: "/music/",
});

export default function Page() {
  return <Publication section="music" />;
}
