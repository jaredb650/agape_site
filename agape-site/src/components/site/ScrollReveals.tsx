"use client";

import { useEffect } from "react";

// Start a single entrance as each group reaches the viewport. The page is
// visible by default, including on first paint, deep links and without JS.
const groups = [
  ".chapter-heading", ".event-listing", ".festival-card", ".editorial-split",
  ".facts", ".portrait-row", ".player-grid figure", ".gallery-spread",
  ".statement-inner", ".address-list > div", ".past-shows", ".end-links",
];

export default function ScrollReveals(){
  useEffect(()=>{
    if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll(groups.map(s=>".publication "+s).join(",")).forEach(el=>{
      if(el.getBoundingClientRect().top>=window.innerHeight)observer.observe(el);
    });
    return ()=>observer.disconnect();
  },[]);
  return null;
}
