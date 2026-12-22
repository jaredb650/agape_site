import { type Section } from "./options";
import { nyShowDate } from "./catalogue";
import { ScheduleProvider } from "./Schedule";
import Hero from "./Hero";
import { Masthead } from "./Navigation";
import Calendar from "./Calendar";
import { Residents, RecordedSets, Gallery } from "./Media";
import { About, Manifesto, Contact, Colophon, Editions } from "./Editorial";
import PrivacyPolicy from "./PrivacyPolicy";
import ScrollReveals from "./ScrollReveals";
import "./hero.css";
import "./publication.css";
import "./navigation.css";
import "./brand.css";
import "./motion.css";

type Page = Section | "missing";

// The homepage and standalone routes share their content and controls.
export function Publication({ section }: { section?: Page }) {
  const base = section ? "/" : "";
  const page = section === "missing" ? undefined : section;
  const show = (...ids: Section[]) => !section || (page && ids.includes(page));

  return (
    <div id="top" className="site-frame hardware-black-plain" data-opening={section ? undefined : "hardware-black"}>
      <ScheduleProvider initialDate={nyShowDate()}>
        <Masthead base={base} section={page} />
        {!section && <Hero />}
        <div className="publication" data-section={section}>
          <ScrollReveals />
          {show("events") && <Calendar />}
          {show("about") && <About />}
          {show("residents", "about") && <Residents />}
          {section === "music" && <Editions section="music" />}
          {show("videos", "music") && <RecordedSets />}
          {show("gallery") && <Gallery />}
          {show("manifesto", "about") && <Manifesto />}
          {show("contact") && <Contact />}
          {section === "privacy" && <PrivacyPolicy />}
          {(section === "news" || section === "terms" || section === "missing") && <Editions section={section} />}
          <Colophon base={base} />
        </div>
      </ScheduleProvider>
    </div>
  );
}
