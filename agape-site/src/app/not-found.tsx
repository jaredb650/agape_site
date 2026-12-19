import { Publication } from "@/components/site/Publication";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return <Publication section="missing" />;
}
