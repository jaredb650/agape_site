import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.manifesto,
  description: "The ideas behind ÄGAPĒ Music, our artists and our dancefloors.",
  path: "/manifesto/",
});

export default function Page() {
  return <Publication section="manifesto" />;
}
