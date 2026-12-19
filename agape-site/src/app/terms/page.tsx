import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.terms,
  description: "Terms of service for ÄGAPĒ Music.",
  path: "/terms/",
  noindex: true,
});

export default function Page() {
  return <Publication section="terms" />;
}
