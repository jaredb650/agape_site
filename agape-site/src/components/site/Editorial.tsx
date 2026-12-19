import Link from "next/link";
import Image from "next/image";
import { type ReactNode } from "react";
import { archive, events, isEventVisible, nyToday } from "./catalogue";
import { Mark } from "./Navigation";
import { festival, records, instagram, listings, type Section, sections } from "./options";

export function Out({href,children}:{href:string;children:ReactNode}){
  return <a className="detail-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function About(){
  return <section id="about" className="chapter about">
    <div className="editorial-split">
      <div className="about-lead"><h2>Born from the<br/>dancefloor.</h2></div>
      <div className="about-copy"><p>ÄGAPĒ is an independent electronic music platform and record label based in New York City. We bring artists and dancers together through club nights, festival weekends and releases on ÄGAPĒ Records.</p>
        <div><Out href={records}>ÄGAPĒ Records</Out><Out href={festival.info}>Festival</Out></div>
      </div>
    </div>
    <dl className="facts">
      {[["100+","Events hosted"],["120+","Artists featured"],["4K+","Community members"]].map(([n,term])=><div key={term}><dt>{term}</dt><dd>{n}</dd></div>)}
    </dl>
  </section>;
}
export function Manifesto(){
  return <section id="manifesto" className="chapter statement">
    <div className="statement-inner">
      <h2 className="minor">Manifesto</h2>
      <p>ÄGAPĒ is built around the dancefloor. We focus on good music, strong sound systems, and spaces where people can come together and experience the night without distractions.</p>
      <span className="minor">Est. 2023 &nbsp; / &nbsp; New York City</span>
    </div>
  </section>;
}
export function Contact(){
  return <section className="chapter contact" id="contact">
    <div className="chapter-heading"><h2>Get in touch</h2><Out href={listings}>Upcoming events</Out></div>
    <div className="address-list">
      <div><h3 className="minor">Bookings</h3><a href="mailto:bookings@agapemusic.us">bookings@agapemusic.us</a></div>
      <div>
        <h3 className="minor">Press &amp; partnerships</h3>
        <a href="mailto:dani@agapemusic.us">dani@agapemusic.us</a>
        <a href="mailto:louisa@agapemusic.us">louisa@agapemusic.us</a>
      </div>
    </div>
  </section>;
}
export function Editions({section}:{section:"music"|"news"|"terms"|"missing"}){
  const past=section==="news"?[...archive,...events.filter(e=>!isEventVisible(e,nyToday()))].reverse():[];
  return <section className={"chapter editions "+section}>
    <div className="chapter-heading">
      <h2>{section==="missing"?"Page not found":section==="music"?"ÄGAPĒ Records":section==="news"?"Recent shows":sections[section]}</h2>
      {section==="news"&&<Out href={instagram}>Instagram</Out>}
      {section==="music"&&<Out href={records}>SoundCloud</Out>}
    </div>
    {section==="news"&&<div className="past-shows">{past.slice(0,4).map(e=><figure key={e.dateISO}>
      <Image src={e.image} width={390} height={485} alt=""/>
      <figcaption><time className="minor" dateTime={e.dateISO}>{e.date}</time><h3>{e.title}</h3></figcaption>
    </figure>)}</div>}
    {section==="music"&&<p>Techno, trance and hard dance from New York’s underground. <a href="https://soundcloud.com/agape-nyc" target="_blank" rel="noopener noreferrer">Listen on SoundCloud</a></p>}
    {section==="news"&&<Out href="https://instagram.com/agapenyc">More announcements</Out>}
    {section==="missing"&&<Link href="/" className="detail-link">Back home</Link>}
    {section==="terms"&&<p>Our terms of service are being finalized. For questions, contact <a href="mailto:legal@agapemusic.us">legal@agapemusic.us</a></p>}
  </section>;
}
export function Colophon({base}:{base:string}){
  const route=(id:Section)=>"/"+id+"/";
  return <footer className="colophon">
    <div className="end-links">
      <div><Mark home={base||"#top"}/><p>ÄGAPĒ Music<br/>New York City</p></div>
      <nav aria-label="Explore"><a href={route("events")}>Events</a><a href={route("music")}>Music</a><a href={route("news")}>News</a><a href={route("about")}>About</a><a href={route("contact")}>Contact</a></nav>
      <nav aria-label="Media"><a href={base+"#residents"}>Residents</a><a href={base+"#videos"}>Recorded sets</a><a href={base+"#gallery"}>Gallery</a><a href={base+"#manifesto"}>Manifesto</a></nav>
      <nav aria-label="Connect"><Out href={instagram}>Instagram</Out><Out href={records}>SoundCloud</Out><Out href={listings}>POSH</Out></nav>
    </div>
    <div className="end-meta"><small suppressHydrationWarning>© {new Date().getFullYear()} ÄGAPĒ Music</small><a href={route("privacy")}>Privacy</a><a href={route("terms")}>Terms</a><a href={base||"#top"}>{base?"Back home":"Back to top"}</a></div>
  </footer>;
}
