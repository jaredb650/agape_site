"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { festival, listings } from "./options";
import { useSchedule } from "./Schedule";

const start=Date.parse("2027-02-19T00:00:00-05:00");
function tick(notify:()=>void){
  const id=window.setInterval(notify,1000);
  return ()=>window.clearInterval(id);
}
function Countdown(){
  const seconds=useSyncExternalStore(tick,()=>Math.max(0,Math.floor((start-Date.now())/1000)),()=>-1);
  if(seconds===0)return <p className="clock">Festival weekend</p>;
  const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
  return <div role="timer" className="clock" aria-label="Time until Winter Festival">
    {values.map((value,i)=><span key={i}>{seconds===-1?"––":String(value).padStart(2,"0")}{"DHMS"[i]}</span>)}
  </div>;
}

function Feature(){
  const video=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const v=video.current;
    if(!v)return;
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)v.pause()});
    observer.observe(v);
    return ()=>observer.disconnect();
  },[]);
  return <div className="festival-card">
    <Image src="/images/festival/industry-city.webp" alt="The festival crowd in the courtyard, seen from the DJ booth" fill className="fest-back"/>
    <video ref={video} className="fest-back" hidden={!playing} muted loop playsInline preload="none" src="/media/winter-fest-banner.mp4"
      onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <div className="winter"><Image src="/images/festival/afest-white.png" alt="ÄGAPĒ Festival" width={586} height={310}/><span>Winter Edition</span></div>
    <div className="winter-date"><h3>19–20 FEB 2027</h3><p>Industry City, Brooklyn</p><Countdown/></div>
    <a className="fest-buy" href={festival.tickets} target="_blank" rel="noopener noreferrer">Get tickets</a>
    <a className="fest-info detail-link" href={festival.info} target="_blank" rel="noopener noreferrer">Festival info</a>
    <button type="button" className="fest-movie" aria-label={playing?"Pause background video":"Play background video"}
      onClick={()=>{const v=video.current;if(!v)return;if(v.paused) v.play().catch(()=>setPlaying(false));else v.pause()}}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden>{playing?<path d="M4 2h3v12H4zm5 0h3v12H9z"/>:<path d="M4 2l9 6-9 6z"/>}</svg>
    </button>
  </div>;
}
export default function Calendar(){
  const {upcoming,festivalOver}=useSchedule();
  const [expanded,expand]=useState("");
  return <section className="chapter calendar" id="events">
    <div className="chapter-heading">
      <h2>Upcoming events</h2>
      <a className="detail-link" href={listings} target="_blank" rel="noopener noreferrer">View all</a>
    </div>
    {!festivalOver&&<Feature/>}
    {upcoming.map(event=>{
      const d=new Date(event.dateISO+"T12:00:00Z");
      const month=d.toLocaleString("en-US",{month:"short",timeZone:"UTC"});
      const weekday=d.toLocaleString("en-US",{weekday:"short",timeZone:"UTC"});
      const [title,bill]=event.title.split(/: | — /);
      const artists=bill?.split(", ")??[];
      const summary=artists.length>2 ? artists.slice(0,2).join(", ")+" and more" : bill;
      const open=expanded===event.dateISO;
      const id="details-"+event.dateISO;
      const place=event.venue.split(",")[0].replace("366 Ten Eyck","366 Ten Eyck St").replace("Warehouse Location — Brooklyn","Warehouse");
      return <article key={event.dateISO} className="event-listing">
       <div className="date-row">
        <time dateTime={event.dateISO}>{event.dateISO.slice(-2)} {month}<small>{weekday} &nbsp;/&nbsp; {event.dateISO.slice(0,4)}</small></time>
        <Image src={event.image} alt="" width={126} height={168}/>
        <div className="listing">
          <h3><button aria-expanded={open} aria-controls={id} onClick={()=>expand(open?"":event.dateISO)} type="button">
            {title}
          </button></h3>
          <p>{summary}</p>
        </div>
        <p className="venue">{place}<br/>Brooklyn, NY</p>
        <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer" aria-label={"Tickets for "+event.title}>{event.ctaLabel??"Tickets"}</a>
       </div>
       <div id={id} hidden={!open} className="show-details">
         <Image src={event.image} width={310} height={390} alt={title+" flyer"}/>
         <div><h4 className="minor">Lineup</h4>
           <p>{title==="Refuge"?bill:title+" — "+bill}</p></div>
         <div><h4 className="minor">Venue</h4><p>{place}<br/>Brooklyn, NY</p></div>
       </div>
      </article>
    })}
    {festivalOver&&!upcoming.length&&<p className="empty">New dates will appear here. <a href={listings}>View all events</a></p>}
  </section>;
}

export function RecentShows(){
  const {recent}=useSchedule();
  return <div className="past-shows">{recent.map(e=><figure key={e.dateISO}>
    <Image src={e.image} width={390} height={485} alt=""/>
    <figcaption><time className="minor" dateTime={e.dateISO}>{e.date}</time><h3>{e.title}</h3></figcaption>
  </figure>)}</div>;
}
