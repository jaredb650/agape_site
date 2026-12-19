import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.residents,
  description: "Meet the resident DJs and producers of ÄGAPĒ Music in New York City.",
  path: "/residents/",
});

export default function Page() {
  return <Publication section="residents" />;
}
