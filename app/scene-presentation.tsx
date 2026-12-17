"use client";
import { useCallback,useEffect,useRef,useState,type CSSProperties } from "react";
import { ArrowDown,ArrowLeft,ArrowRight,ArrowUpRight,Play,Pause,Volume2,VolumeX,Maximize,RotateCcw,Menu,X } from "lucide-react";
import { animateScene } from "./scene-motion";
import Entrance from "./entrance";
import GestureGuide from "./gesture-guide";
import EditNotebook from "./edit-notebook";
import ZoomVideo from "./zoom-video";
import type { Project } from "../src/data/studio";

type SceneBrand = {
 name: string; founder: string; location: string;
 portrait: string; hero: string; desk: string;
};

type SceneProps = { brand: SceneBrand; projects: Project[]; hiring: boolean };
const studioLinks = [["about me","studio"],["portfolio","portfolio"],["client work","clients"]];
const hiringLinks = [["campaigns","campaigns"],["reels","portfolio"],["AI workflows","ai-workflows"]];
const pad=(n:number)=>String(n).padStart(2,"0");
const clock=(v:number)=>Math.floor(v/60)+":"+pad(Math.floor(v%60));
function Badge({brand, hiring}: Pick<SceneProps, "brand" | "hiring">){
 const frame=useRef<HTMLDivElement>(null);
 return <div className="badge-drop"><div className="badge-swing" ref={frame} onPointerMove={e=>{if(e.pointerType==="mouse"&&e.buttons===1){const r=e.currentTarget.getBoundingClientRect();frame.current?.style.setProperty("--tilt",Math.max(-12,Math.min(12,(r.left+r.width/2-e.clientX)*.12))+"deg");}}} onPointerUp={()=>frame.current?.style.removeProperty("--tilt")} onPointerLeave={()=>frame.current?.style.removeProperty("--tilt")}>
 <div className="strap"/><div className="clasp"/><div className="holder"><div className="badge-slot"/><div className="badge-paper">
 <div className="badge-top"><strong>{brand.name}</strong><span>CREATIVE ID</span></div><h3>CREATIVE<br/>{hiring ? "PRODUCER CARD" : "DIRECTOR CARD"}</h3>
 <div className="badge-person"><img src={brand.portrait} alt="Chirag Wadhwa"/><div><small>NAME</small><b>{brand.founder.toUpperCase()}</b><small>ROLE</small><span>CONTENT STRATEGIST //<br/>{hiring ? "CREATIVE PRODUCER" : "VIDEO EDITOR"}</span></div></div>
 <div className="id-line"><span>FOCUS</span><b>SHORT-FORM CONTENT</b></div><div className="id-line"><span>SPECIALITY</span><b>{hiring ? "AI PRODUCTION" : "PODCASTS & SHORT-FORM"}</b></div><div className="id-line"><span>LOCATION</span><b>{brand.location.toUpperCase()}</b></div>
 <div className="barcode"/><div className="badge-contact">{hiring ? "STRATEGY // PRODUCTION" : "CONTENT STRATEGY // EDITING"}</div></div></div></div></div>;
}
export default function ScenePresentation({brand, projects, hiring}: SceneProps){
 const links = hiring ? hiringLinks : studioLinks;
 const mobileLinks = [...links, ...(hiring ? [["about","about"],["contact","contact"]] : [["contacts","contacts"]])];
 const contactHref = hiring ? "#contact" : "#inquiry";
 const contactLabel = hiring ? "get in touch" : "discuss a project";
 const wrap=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),mast=useRef<HTMLHeadingElement>(null);
 const [heroVisible,setHeroVisible]=useState(true),[active,setActive]=useState(false),[menu,setMenu]=useState(false);
 const [warm,setWarm]=useState(false);
 useEffect(() => animateScene(wrap.current!, stage.current!, mast.current!, setHeroVisible, setActive, () => setWarm(true)), []);
 function navigate(){setMenu(false)}
 return <section className="sequence" ref={wrap} id="top" aria-label="Studio and portfolio"><div id="portfolio" className="portfolio-anchor"/><div className="stage" ref={stage}>
 <Entrance/><div className="light"/><div className="grain"/>
 <header><div className="nav-desktop left">{links.map(([label,id]) => <a key={id} href={"#"+id}>{label}</a>)}</div>
 <button type="button" className="mobile-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-links">{menu?<X size={15}/>:<Menu size={15}/>} menu</button>
 <div className="topmark" aria-hidden="true">{brand.name}</div>
 <div className="nav-desktop right"><a href={hiring ? "#about" : "#contacts"}>{hiring ? "about" : "contacts"}</a><a href={contactHref}>{contactLabel} <ArrowUpRight size={13}/></a></div><a className="mobile-discuss" href={contactHref}>{contactLabel} <ArrowUpRight size={13}/></a>
 {menu&&<nav id="mobile-links">{mobileLinks.map(([label,id])=><a key={id} href={"#"+id} onClick={navigate}>{label}</a>)}</nav>}</header>
 <div className="mast" inert={!heroVisible}><h1 ref={mast}>{brand.name}</h1></div>
 <div className="script-wrap" inert={!heroVisible}><div className="script">{hiring ? "content strategist & ai creative" : "content strategist & video editor"}</div></div>
 <div className="tagline" inert={!heroVisible}><span className="tagrule"/><p>Focus is the<br/><i>new Currency.</i></p></div>
 <div className="desk"><img src={brand.desk} srcSet="/assets/hero/desk-512.webp 512w, /assets/hero/desk-960.webp 960w, /assets/hero/desk.webp 1752w" sizes="(max-width:680px) 63vw, 46vw" width="1752" height="897" alt="Vintage office desk with a telephone, folders and a coffee mug" fetchPriority="high"/></div>
 <div className="person"><div className="portrait-art"><div className="portrait-idle">
   <img className="portrait-body" src="/assets/hero/portrait-1030.webp" srcSet="/assets/hero/portrait-640.webp 640w, /assets/hero/portrait-1030.webp 1030w" sizes="(max-width:680px) min(44svh,77vw), 59svh" alt="Chirag Wadhwa holding a telephone receiver and a silver laptop" width="1030" height="1527" fetchPriority="high"/>
   <img className="held-laptop" src="/assets/hero/held-laptop.webp" width="538" height="378" alt=""/>
 </div></div></div>
 <svg className="phone-cord" aria-hidden="true"><path fill="none" stroke="#161c16" strokeWidth="3.2" strokeLinecap="round"/></svg>
 <Badge brand={brand} hiring={hiring}/>
 <Portfolio warm={warm} active={active} projects={projects} name={brand.name}/>
 <div className="rail"><span className="scene-index"><i/> <b>{active?"02":"01"}</b><span>/ 02</span><strong>{active?"Portfolio":"Studio"}</strong></span>
 {hiring ? <a className="enter" href="#campaigns"><ArrowDown size={14}/> {active ? "SELECTED CAMPAIGNS" : "SKIP THE ANIMATION"}</a> : active?<a className="enter" href="#clients"><ArrowDown size={14}/> CLIENT EXPERIENCE</a>:<a className="enter" href="#portfolio"><ArrowDown size={14}/> SCROLL INTO THE WORK</a>}
 <span className="locale">{hiring ? "OPEN TO FULL-TIME ROLES" : "AVAILABLE WORLDWIDE"}</span></div></div></section>
}
function Portfolio({active, warm, projects, name}:{active:boolean; warm:boolean; projects:Project[]; name:string}){
 const [guide,setGuide]=useState(false);
 const closeGuide=useCallback(()=>setGuide(false),[]);
 const guideShown=useRef(false);
 const pinchDistance=useRef(0);
 const [idx,setIdx]=useState(0),[loaded,setLoaded]=useState(false),[changing,setChanging]=useState(false),[failure,setFailure]=useState(false),[playing,setPlaying]=useState(false),[mute,setMute]=useState(false),[time,setTime]=useState(0),[duration,setDuration]=useState(0),[expanded,setExpanded]=useState(false),[behind,setBehind]=useState(false);
 const media=useRef<HTMLVideoElement>(null),large=useRef<HTMLDialogElement>(null),bigVideo=useRef<HTMLVideoElement>(null),swipe=useRef({x:0,y:0}),suppressClick=useRef(false),switchTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 const project=projects[idx];
 const pausedByViewer=useRef(false);
 useEffect(()=>{
  if(active&&!guideShown.current){const timer=setTimeout(()=>{guideShown.current=true;setGuide(true)},100);return()=>clearTimeout(timer)}
 },[active]);
 const mounted = warm || active;
 useEffect(()=>{const v=media.current;if(!v)return;if(active&&loaded&&!changing&&!expanded&&!behind&&!pausedByViewer.current)void v.play().catch(()=>{});else v.pause()},[active,loaded,changing,expanded,behind]);
 useEffect(()=>()=>clearTimeout(switchTimer.current),[]);
 useEffect(()=>{
  if(!expanded)return;
  const previous=document.body.style.overflow;
  document.body.style.overflow="hidden";
  function visibility(){if(document.hidden)bigVideo.current?.pause()}
  document.addEventListener("visibilitychange",visibility);
  return()=>{document.body.style.overflow=previous;document.removeEventListener("visibilitychange",visibility)};
 },[expanded]);
 function change(delta:number){
  if(changing||expanded||idx+delta<0||idx+delta>=projects.length)return;
  setGuide(false);setBehind(false);setChanging(true);pausedByViewer.current=false;media.current?.pause();switchTimer.current=setTimeout(()=>{setLoaded(false);setFailure(false);setTime(0);setDuration(0);setPlaying(false);setIdx(idx+delta);setChanging(false)},240);
 }
 useEffect(()=>{
  function keys(e:KeyboardEvent){if(e.key==="Escape"&&behind){setBehind(false);return}if(!active||expanded||behind||e.altKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement)?.tagName))return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();change(e.key==="ArrowRight"?1:-1)}}
  window.addEventListener("keydown",keys);return()=>window.removeEventListener("keydown",keys);
 });
 useEffect(()=>{
  if(!active||expanded||behind)return;
  const stage=media.current?.closest(".stage");
  if(!stage)return;
  let multiTouch=false;
  function start(event:Event){
   const e=event as TouchEvent,t=e.touches[0];
   multiTouch=e.touches.length>1;
   swipe.current={x:t.clientX,y:t.clientY};suppressClick.current=false;
   if(e.touches.length===2&&(e.target as HTMLElement).closest(".expand-hit")){
    pinchDistance.current=Math.hypot(t.clientX-e.touches[1].clientX,t.clientY-e.touches[1].clientY);
   }
  }
  function move(event:Event){
   const e=event as TouchEvent;
   if(e.touches.length!==2||!pinchDistance.current)return;
   e.preventDefault();
   const distance=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
   if(distance/pinchDistance.current>1.18){pinchDistance.current=0;setGuide(false);enlarge()}
  }
  function end(event:Event){
   const e=event as TouchEvent;pinchDistance.current=0;
   if(multiTouch){suppressClick.current=true;return}
   if((e.target as HTMLElement)?.closest("input, .player-bar, .edit-nav,header,.gesture-guide"))return;
   const dx=e.changedTouches[0].clientX-swipe.current.x,dy=e.changedTouches[0].clientY-swipe.current.y;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick.current=true;setGuide(false);change(dx<0?1:-1)}
  }
  function cancel(){pinchDistance.current=0;multiTouch=true}
  stage.addEventListener("touchstart",start,{passive:true});stage.addEventListener("touchmove",move,{passive:false});stage.addEventListener("touchend",end,{passive:true});stage.addEventListener("touchcancel",cancel);
  return()=>{stage.removeEventListener("touchstart",start);stage.removeEventListener("touchmove",move);stage.removeEventListener("touchend",end);stage.removeEventListener("touchcancel",cancel)};
 },[active,expanded,behind,idx,changing,mounted]);
 function togglePlay(){if(suppressClick.current){suppressClick.current=false;return}const v=media.current;if(!active||!v)return;setGuide(false);pausedByViewer.current=!v.paused;if(v.paused)void v.play().catch(()=>{});else v.pause()}
 function enlarge(){if(suppressClick.current){suppressClick.current=false;return}if(!active)return;setGuide(false);media.current?.pause();setExpanded(true);large.current?.showModal();}
 function closeLarge(){const big=bigVideo.current,v=media.current;if(big&&v){v.currentTime=big.currentTime;setMute(big.muted);pausedByViewer.current=big.paused;big.pause()}setExpanded(false)}
 const panelStyle={"--poster":'url("'+project.poster+'")'} as CSSProperties;
 return <><div className="laptop-space" inert={!active}><div className="laptop" style={panelStyle}>
 <div className="device-rig"><div className="lid"><div className="lid-back"/><div className="lid-front"><div className="webcam"/><div className="screen">
 {mounted&&<div className={'player '+(changing||!loaded?' waiting':'')}><div className="film-haze"/>
 <video key={project.id} ref={media} preload="metadata" playsInline muted={mute} poster={project.poster} src={project.video} aria-label={project.title}
 onLoadedMetadata={e=>{setDuration(e.currentTarget.duration);setLoaded(true)}} onCanPlay={()=>setLoaded(true)} onPlay={()=>{window.dispatchEvent(new Event("portfolio-video-play"));setPlaying(true)}} onPause={()=>{window.dispatchEvent(new Event("portfolio-video-stop"));setPlaying(false)}} onEnded={()=>{window.dispatchEvent(new Event("portfolio-video-stop"));setPlaying(false)}} onTimeUpdate={e=>setTime(e.currentTarget.currentTime)} onError={()=>{setFailure(true);setLoaded(false)}}/>
 <button className="expand-hit" aria-label={playing?"Pause video":"Play video"} onClick={togglePlay}/>
 <div className="player-bar"><button aria-label={playing?"Pause":"Play"} onClick={togglePlay}>{playing?<Pause/>:<Play/>}</button>
 <button type="button" aria-label={mute?"Unmute":"Mute"} aria-pressed={mute} onClick={()=>setMute(!mute)}>{mute?<VolumeX/>:<Volume2/>}</button><span>{clock(time)}</span>
 <input type="range" aria-label="Video progress" min="0" max={duration||1} step=".1" value={time} onChange={e=>{if(media.current)media.current.currentTime=Number(e.target.value)}}/>
 <span>{clock(duration)}</span><button aria-label="Replay" onClick={()=>{if(media.current){pausedByViewer.current=false;media.current.currentTime=0;media.current.play().catch(()=>{})}}}><RotateCcw/></button><button aria-label="Enlarge video" onClick={enlarge}><Maximize/></button></div></div>}
 {mounted&&(!loaded||failure)&&<div className="load-state" role="status">{failure?<button onClick={()=>{setFailure(false);media.current?.load()}}>Retry video</button>:"Loading edit…"}</div>}</div></div></div>
 <div className="deck"><div className="keyboard"><div className="keys"/><div className="trackpad"/></div><div className="base-bottom"/><div className="port-side"/><div className="far-side"/><div className="lip"/><div className="hinge-edge"/></div></div>
 <div className="float-shadow"/></div></div>
 <div className="project-ui" inert={!active}>
 {active&&guide&&<GestureGuide onClose={closeGuide}/>}
 <button className="gesture-help" onClick={()=>setGuide(true)}>How to watch</button>
 <div className={'project-info '+(changing?'out':'')} aria-live="polite"><small>Selected work</small><h2>{project.title}</h2><p>{project.description}</p><b>{pad(idx+1)} / {pad(projects.length)}</b></div>
 <div className={'project-card '+(changing?'out':'')}><span>PORTFOLIO SAMPLE</span><h3>{project.category}</h3><small>{project.techniques.join(" // ")}</small><strong>{name}</strong><button type="button" className="behind-trigger" onClick={()=>{setGuide(false);setBehind(true)}}>Behind the edit ↗</button></div>
 <div className="edit-nav"><button disabled={idx===0||changing} onClick={()=>change(-1)}><i><ArrowLeft/></i>previous edit</button><button disabled={idx===projects.length-1||changing} onClick={()=>change(1)}>next edit<i><ArrowRight/></i></button></div></div>
 {active&&behind&&<EditNotebook project={project} index={idx} onClose={()=>setBehind(false)} onSeek={second=>{if(media.current)media.current.currentTime=second;pausedByViewer.current=false;setBehind(false)}}/>}
 <dialog aria-label="Enlarged portfolio video" ref={large} onClose={closeLarge} className="enlarged"><div><strong>{project.title}</strong><button aria-label="Close enlarged player" onClick={()=>large.current?.close()}><X/></button></div>
 {expanded&&<ZoomVideo video={bigVideo} project={project} muted={mute} startTime={media.current?.currentTime??0}/> }</dialog></>;
}
