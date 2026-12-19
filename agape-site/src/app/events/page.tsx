import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.events,
  description: "Upcoming ÄGAPĒ events in Brooklyn and beyond. Ticket links, lineups, and venues.",
  path: "/events/",
});

export default function Page() {
  return <Publication section="events" />;
}
