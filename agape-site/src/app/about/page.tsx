import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.about,
  description: "ÄGAPĒ is a Brooklyn-based electronic music collective and record label pushing NYC’s underground forward.",
  path: "/about/",
});

export default function Page() {
  return <Publication section="about" />;
}
