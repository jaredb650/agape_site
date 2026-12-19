import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.gallery,
  description: "Photographs from ÄGAPĒ Festival in New York by @emilyguzz.",
  path: "/gallery/",
});

export default function Page() {
  return <Publication section="gallery" />;
}
