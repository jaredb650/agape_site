"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { events, isEventVisible, nyToday } from "./catalogue";
import Image from "next/image";
import { festival, records, listings, navigation, type Section } from "./options";

export function DownArrow() {
  return <svg className="study-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 2v19M3 12l9 9 9-9" />
  </svg>;
}
export function Mark({home="#top",close}: {home?:string;close?:()=>void}) {
  return <a className="study-mark" href={home} onClick={close} aria-label="ÄGAPĒ home">
    <Image src="/images/agape_logo_white.png" width={76} height={76} priority alt=""/>
  </a>;
}

export function minuteTick(notify:()=>void){
  const interval=window.setInterval(notify,60000);
  document.addEventListener("visibilitychange",notify);
  return ()=>{window.clearInterval(interval);document.removeEventListener("visibilitychange",notify)};
}
export function useFestivalOver(){
  return useSyncExternalStore(minuteTick,()=>Date.now() > festival.end,()=>false);
}

export function useShows(){
  const today=useSyncExternalStore(minuteTick,nyToday,()=>"");
  return events.filter(show=>isEventVisible(show,today));
}

// The calendar features the festival separately. Tickets and Up next need it in date order.
const winterShow = {
  title: "Winter Festival",
  dateISO: "2027-02-19",
  date: "Feb 19–20, 2027",
  venue: "Industry City, Brooklyn",
  ticketUrl: festival.tickets,
  image: festival.flyer,
  ticketArt: {objectPosition:"center 26%"},
};

export function useTicketSchedule(){
  const shows=useShows();
  const over=useFestivalOver();
  const schedule=over ? shows : [...shows,winterShow].sort((a,b)=>a.dateISO.localeCompare(b.dateISO));
  return {schedule,over};
}

type NavProps={base:string;active:string;close?:()=>void};
function Links({base,active,close}:NavProps) {
  return navigation.map(id=><a key={id} href={base+"#"+id} onClick={close}
    aria-current={id===active?"location":undefined}>{id[0].toUpperCase()+id.slice(1)}</a>);
}

function openPanel(panel:HTMLDialogElement|null){
  if(!panel)return;
  panel.showModal();
  // Keep the initial focus on the panel until keyboard navigation begins.
  if(document.activeElement!==panel)panel.focus({preventScroll:true});
}

function TicketList({base}:{base:string}) {
  const {schedule}=useTicketSchedule();
  const drawer=useRef<HTMLDialogElement>(null);
  const close=()=>drawer.current?.close();
  return <>
    <button className="ticket-trigger" type="button" aria-haspopup="dialog" aria-controls="ticket-panel"
      onClick={()=>openPanel(drawer.current)}>
      Tickets <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5 8 11 14 5" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
    </button>
    <dialog ref={drawer} id="ticket-panel" className="ticket-panel" aria-labelledby="ticket-title" autoFocus
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="ticket-sheet">
        <div className="ticket-heading"><h2 id="ticket-title">Tickets</h2><button className="cross" type="button" onClick={close} aria-label="Close tickets">×</button></div>
        {schedule.map(show=><a key={show.dateISO} href={show.ticketUrl} rel="noopener noreferrer" target="_blank" className="quick-show"
          aria-label={show.title+", "+show.date}>
          <Image src={show.image} alt="" fill className="ticket-flyer" style={show.ticketArt}/>
          <span><time dateTime={show.dateISO}>{show.date}</time><b>{show.title.split(/: | — /)[0]}</b></span>
          <span>{show.ticketUrl===festival.tickets?"DICE":new URL(show.ticketUrl).hostname.includes("eventbrite")?"Eventbrite":"POSH"}</span>
        </a>)}
        <div className="ticket-foot"><a href={base+"#events"} onClick={close}>Event calendar <DownArrow/></a>
        <a href={listings} rel="noopener noreferrer" target="_blank">All shows</a></div>
      </div>
    </dialog>
  </>;
}

function Menu({base,active}:NavProps) {
  const dialog=useRef<HTMLDialogElement>(null);
  const over=useFestivalOver();
  const close=()=>dialog.current?.close();
  useEffect(()=>{
    const desktop=matchMedia("(min-width:961px)");
    const reset=()=>{if(desktop.matches)close()};
    desktop.addEventListener("change",reset);
    return ()=>desktop.removeEventListener("change",reset);
  },[]);
  return <>
    <button type="button" className="study-burger" aria-label="Open menu" aria-controls="mobile-nav" aria-haspopup="dialog" onClick={()=>openPanel(dialog.current)}><i/><i/></button>
    <dialog ref={dialog} id="mobile-nav" className="site-menu" aria-label="Main menu" autoFocus>
      <div className="menu-bar"><Mark home={base||"#top"} close={close}/>
        <button type="button" className="study-burger" aria-label="Close menu" onClick={close}><i/><i/></button>
      </div>
      <nav><Links close={close} base={base} active={active}/></nav>
      <div className="menu-foot">
        <a href={records} target="_blank" rel="noopener noreferrer">ÄGAPĒ Records</a>
        <a href={over?base+"#events":festival.tickets} onClick={close} target={over?undefined:"_blank"} rel="noopener noreferrer">{over?"Events":"Festival tickets"}</a>
      </div>
    </dialog>
  </>;
}

// Single header for the entire document. Its height is independent of scroll position,
// so hash navigation and browser history land at the same offset in either direction.
export function Masthead({base,section}:{base:string;section?:Section}) {
  const ref=useRef<HTMLElement>(null);
  const [active,setActive]=useState<string>(section==="music"?"videos":section??"");
  useEffect(()=>{
    // A fresh deep link can land before fonts load or expired shows are removed.
    // Keep browser scroll restoration and any visitor input in control.
    const entry=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const hash=location.hash;
    const target=document.getElementById(hash.slice(1));
    if(entry?.type!=="navigate" || !target?.matches(".chapter, .privacy section"))return;
    const controller=new AbortController();
    const cancel=()=>controller.abort();
    for(const event of ["pointerdown","wheel","keydown","touchstart"]){
      window.addEventListener(event,cancel,{passive:true,signal:controller.signal});
    }
    document.fonts.ready.then(()=>requestAnimationFrame(()=>{
      if(!controller.signal.aborted && location.hash===hash) target.scrollIntoView({behavior:"instant"});
      cancel();
    }));
    return cancel;
  },[]);
  useEffect(()=>{
    const header=ref.current;
    if(!header)return;
    const hero=document.querySelector<HTMLElement>(".study-hero");
    const panels=Array.from(document.querySelectorAll<HTMLElement>(".publication>section[id]"));
    let task=0;
    function check(){
      task=0;
      if(!header)return;
      const bottom=header.getBoundingClientRect().bottom;
      const atEnd=Math.ceil(window.scrollY+window.innerHeight)>=document.documentElement.scrollHeight-1;
      const opening=!!hero && hero.getBoundingClientRect().bottom>bottom+1;
      const state=opening?(window.scrollY<=3?"top":"raised"):"content";
      if(header.dataset.state!==state)header.dataset.state=state;
      const threshold=bottom+Math.min(112,window.innerHeight*.14);
      const at=panels.filter(el=>el.getBoundingClientRect().top<=threshold).at(-1);
      const id=atEnd&&panels.at(-1)?.id==="contact"?"contact":at?.id||section||"";
      setActive(id==="music"?"videos":id);
    }
    function schedule(){if(!task)task=requestAnimationFrame(check)}
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    window.addEventListener("pageshow",schedule);
    const resize=new ResizeObserver(schedule);
    panels.forEach(el=>resize.observe(el));
    return ()=>{cancelAnimationFrame(task);resize.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);window.removeEventListener("pageshow",schedule)};
  },[section]);
  return <header ref={ref} className="masthead" data-state={base?"content":"top"}>
    <Mark home={base||"#top"}/>
    <nav aria-label="Site navigation"><Links active={active} base={base}/></nav>
    <div className="mast-actions"><TicketList base={base}/><Menu active={active} base={base}/></div>
  </header>;
}
