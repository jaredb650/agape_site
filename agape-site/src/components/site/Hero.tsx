"use client";

import Image from "next/image";
import { records } from "./options";
import { DownArrow } from "./Navigation";
import { useSchedule } from "./Schedule";

export default function Hero() {
  const { tickets } = useSchedule();
  const next = tickets[0];
  const showTitle = next?.title.split(/: | — /)[0];

  return (
    <section className="study-hero" data-theme="hardware-black" data-size="no-wordmark">
      <div className="study-message">
        <h1 className="study-copy">
          <Image className="hero-mark" src="/images/agape_logo_white.png" width={40} height={40} alt="" />
          <span className="copy-first">Pushing the Limits of Electronic Music</span>{" "}
          <span>in NYC’s Dance Scene</span>
        </h1>
        <a className="study-explore" href="#events">Explore Events <DownArrow /></a>
      </div>
      {next ? (
        <div className="study-strip">
          <a href="#events" className="study-fest">
            <small>Up next</small><b>{showTitle}</b><span>{next.venue}</span>
          </a>
          <time dateTime={next.dateISO}>{next.date}</time>
          <a className="study-tickets" href={next.ticketUrl} target="_blank" rel="noopener noreferrer"
            aria-label={"Get tickets for " + showTitle}>Get tickets</a>
        </div>
      ) : (
        <div className="study-floor">
          <a className="study-records" href={records} target="_blank" rel="noopener noreferrer">Records</a>
          <a className="study-tickets" href="#events">Events <DownArrow /></a>
        </div>
      )}
    </section>
  );
}
