import { Publication } from "@/components/site/Publication";
import { sections } from "@/components/site/options";
import { generatePageMetadata } from "@/lib/seo";

export const metadata = generatePageMetadata({
  title: sections.contact,
  description: "Bookings, press, and partnership inquiries for ÄGAPĒ Music.",
  path: "/contact/",
});

export default function Page() {
  return <Publication section="contact" />;
}
