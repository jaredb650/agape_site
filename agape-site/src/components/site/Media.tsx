"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { artists } from "./catalogue";

const sets = [
  { id:"UReaV6W7AhA", artist:"Clara Cuvé", venue:"99 Scott, Brooklyn", photo:"clara.jpg" },
  { id:"oAfvbf5d2O0", artist:"David Löhlein", venue:"Chinatown, NYC", photo:"david-lohlein-chinatown.webp",
    framing:{objectPosition:"center 58%",transform:"scale(1.4)",transformOrigin:"right center"} },
];
const galleryPath = "/images/gallery/festival-2026/emilyguzz-";
const frames = [
  ["88","Red stage light flooding the courtyard between two industrial buildings"],
  ["139","DJ in pink raising both hands in a beam of blue light"],
  ["53","Dancers silhouetted against blue haze"],
  ["111","Two DJs facing each other across the decks in a crowded warehouse"],
  ["117","DJ adjusting headphones under a green spotlight"],
  ["37","Dancer holding an open fan in the amber light"],
  ["40","A sunlit patch of the crowd seen from above"],
  ["091","Curly-haired DJ in front of a red projection"],
  ["76","Fans leaning over the railing under blue light"],
  ["151","DJ in a cap laughing behind the mixer"],
  ["178","A glowing installation suspended over the warehouse dancefloor"],
  ["102","Two people dancing together at the front of the crowd"],
  ["198","Performer framed by yellow light reaching toward the audience"],
  ["11","DJ in white forming a heart overhead for the courtyard crowd"],
  ["188","Hands reaching up through red haze on the dancefloor"],
  ["43","DJ with both arms raised in front of the outdoor crowd"],
  ["57","Two people embracing beside the stage"],
  ["03","White beams fanning out over a line of silhouettes"],
] as const;
const number=(n:number)=>String(n).padStart(2,"0");
type StepProps = {at:number; length:number; pick:(i:number)=>void; label:"artist"|"profile"|"photo"};
function Steps({at,length,pick,label}:StepProps){
  return <div className="steps">
    {label==="photo"
      ? <output aria-live="polite">{number(at+1)} &nbsp;/&nbsp; {number(length)}</output>
      : <span aria-live="polite" className="sr-only">{artists[at].name}</span>}
    {[-1,1].map(dir=><button key={dir} type="button" aria-label={(dir===-1?"Previous ":"Next ")+label} onClick={()=>pick((at+length+dir)%length)}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d={dir===-1?"M22 12H3M12 3l-9 9 9 9":"M2 12h19M12 3l9 9-9 9"}/>
      </svg>
    </button>)}
  </div>;
}
export function Residents(){
  const [index,set]=useState(0);
  const [selected,select]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const rail=useRef<HTMLDivElement>(null);
  const artist=artists[selected];
  function go(i:number,instant=false){
    const strip=rail.current;
    if(!strip || strip.scrollWidth<=strip.clientWidth)return;
    const left=(strip.children[i] as HTMLElement).offsetLeft;
    strip.scrollTo({left,behavior:instant || matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
  }
  function show(i:number){
    select(i);
    const panel=dialog.current;
    if(panel){if(!panel.open) panel.showModal();panel.scrollTop=0;}
  }
  return <section className="chapter residents" id="residents">
    <div className="chapter-heading">
      <h2>Residents</h2>
      <Steps at={index} length={artists.length} pick={go} label="artist"/>
    </div>
    <div className="portrait-row" ref={rail} onScroll={e=>{
      const strip=e.currentTarget;
      const step=(strip.children[1] as HTMLElement).offsetLeft;
      if(step)set(Math.max(0,Math.min(artists.length-1,Math.round(strip.scrollLeft/step))));
    }}>
      {artists.map((a,i)=><button type="button" key={a.name} onClick={()=>show(i)}
        onFocus={event=>{if(event.currentTarget.matches(":focus-visible"))go(i,true)}}
        aria-label={"Read "+a.name+"’s bio"} aria-haspopup="dialog">
        <span className="portrait">
          <Image src={a.image} alt="" fill/>
          <span className="portrait-excerpt" aria-hidden="true">
            <span>{a.bio.match(/^[^.]+\./)?.[0]}</span>
          </span>
        </span>
        <span className="portrait-name">{a.name}</span>
      </button>)}
    </div>
    <dialog className="bio-panel" ref={dialog} aria-labelledby="artist-name"
      onKeyDown={e=>{if(e.key==="ArrowRight")show((selected+1)%artists.length);if(e.key==="ArrowLeft")show((selected+artists.length-1)%artists.length)}}>
      <button className="close-panel" aria-label="Close profile" type="button" onClick={()=>dialog.current?.close()}>×</button>
      <div className="bio-shape">
        <div className="bio-image"><Image key={artist.image} src={artist.image} fill alt={artist.name} style={{objectPosition:artist.bioPosition}}/></div>
        <div className="bio-copy">
          <span className="minor">{artist.role}</span><h3 id="artist-name">{artist.name}</h3>
          {artist.bio.split("\n\n").map((text,i)=><p key={i}>{text}</p>)}
          <Steps at={selected} length={artists.length} pick={show} label="profile"/>
        </div>
      </div>
    </dialog>
  </section>;
}

export function RecordedSets(){
  const [playing,setPlaying]=useState("");
  return <section id="videos" className="chapter sets">
    <div className="chapter-heading"><h2>Recorded sets</h2></div>
    <div className="player-grid">
      {sets.map(set=><figure key={set.id}>
        <div className="still">
          {playing===set.id ?
            <iframe src={"https://www.youtube-nocookie.com/embed/"+set.id+"?autoplay=1&rel=0"} title={set.artist+" — live set"} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> :
            <button type="button" onClick={()=>setPlaying(set.id)} aria-label={"Play "+set.artist+" set at "+set.venue}>
              <Image fill src={"/editorial/"+set.photo} alt="" style={set.framing}/>
              <span><svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M1 0l13 8L1 16z" fill="white"/></svg></span>
            </button>}
        </div>
        <figcaption><div><h3>{set.artist}</h3><p>{set.venue}</p></div>
          {playing===set.id&&<button type="button" className="minor" onClick={()=>setPlaying("")}>Close player ×</button>}
        </figcaption>
      </figure>)}
    </div>
  </section>;
}

export function Gallery(){
  const [at,pick]=useState(0);
  const strip=useRef<HTMLDivElement>(null);
  const viewer=useRef<HTMLDialogElement>(null);
  const start=useRef({x:0,y:0});
  const swiped=useRef(false);
  const [id,alt]=frames[at];
  const controls:StepProps={at,length:frames.length,pick,label:"photo"};
  const move=(step:number)=>pick(i=>(i+step+frames.length)%frames.length);
  const gesture={
    onTouchStart:(e:TouchEvent)=>{const t=e.touches[0];start.current={x:t.clientX,y:t.clientY};swiped.current=false},
    onTouchEnd:(e:TouchEvent)=>{
      const t=e.changedTouches[0];
      const dx=t.clientX-start.current.x,dy=t.clientY-start.current.y;
      if(Math.abs(dx)>Math.max(36,Math.abs(dy)*1.3)){swiped.current=true;move(dx<0?1:-1)}
    }
  };
  useEffect(()=>{
    const row=strip.current;
    if(!row)return;
    const thumb=row.children[at] as HTMLElement;
    row.scrollLeft=thumb.offsetLeft-(row.clientWidth-thumb.clientWidth)/2;
  },[at]);
  return <section id="gallery" className="chapter gallery" onKeyDown={e=>{
    if(e.key==="ArrowLeft")move(-1);
    if(e.key==="ArrowRight")move(1);
  }}>
    <div className="chapter-heading"><h2>Gallery</h2><Steps {...controls}/></div>
    <div className="gallery-spread" {...gesture} onPointerDown={()=>{swiped.current=false}}>
      {[0,1,2].map(offset=>{
        const index=(at+offset)%frames.length;
        const [pic,desc]=frames[index];
        return <button key={offset} className="scene" type="button" aria-haspopup="dialog"
          aria-label={"Enlarge photo "+(index+1)+", "+desc} onClick={()=>{
            if(!swiped.current){pick(index);viewer.current?.showModal()}
            swiped.current=false;
          }}>
          <Image src={galleryPath+pic+".webp"} alt={desc} fill/>
        </button>;
      })}
    </div>
    <div className="gallery-credit minor"><span>ÄGAPĒ Festival 2026</span><span>Photos by @emilyguzz</span></div>
    <div className="film-strip" ref={strip}>
      {frames.map(([pic,desc],i)=><button type="button" key={pic} aria-pressed={at===i} aria-label={"Show photo "+(i+1)} onClick={()=>pick(i)}>
        <Image src={galleryPath+pic+"-thumb.webp"} alt={desc} fill/>
      </button>)}
    </div>
    <dialog ref={viewer} aria-label="Gallery viewer" className="photo-viewer">
      <button type="button" aria-label="Close viewer" className="close-panel" onClick={()=>viewer.current?.close()}>×</button>
      <div className="viewer-photo" {...gesture}>
        <Image src={galleryPath+id+"-full.webp"} key={id} alt={alt} fill/>
      </div>
      <Steps {...controls}/>
    </dialog>
  </section>;
}
