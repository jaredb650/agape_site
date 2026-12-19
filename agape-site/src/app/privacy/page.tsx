import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.privacy,
  description: "Privacy policy for ÄGAPĒ Music.",
  path: "/privacy/",
  noindex: true,
});

export default function Page() {
  return <Publication section="privacy" />;
}
