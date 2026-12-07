"use client";
import {useEffect,useRef,useState} from "react";
import {Volume2,VolumeX} from "lucide-react";
export default function Entrance(){
 const audio=useRef<HTMLAudioElement>(null);
 const videoActive=useRef(false);
 const enabled=useRef(true);
 const [soundOn,setSoundOn]=useState(true);
 useEffect(()=>{
  const a=audio.current!;
  let pending=false,disposed=false;
  a.volume=.32;
  const events=["scroll","wheel","touchend","pointerdown","keydown"] as const;
  function remove(){events.forEach(event=>window.removeEventListener(event,play));}
  function pauseForVideo(){videoActive.current=true;a.pause()}
  function resumeAfterVideo(){videoActive.current=false;if(enabled.current&&!disposed)void a.play().catch(()=>{})}
  function play(event?:Event){
   if(pending||!enabled.current||disposed||(event?.target instanceof Element&&event.target.closest(".sound-toggle")))return;
   pending=true;
   void a.play().then(()=>{if(disposed||!enabled.current||videoActive.current)a.pause();else remove()}).catch(()=>{}).finally(()=>{pending=false});
  }
  events.forEach(event=>window.addEventListener(event,play,{passive:true}));
  window.addEventListener("portfolio-video-play",pauseForVideo);
  window.addEventListener("portfolio-video-stop",resumeAfterVideo);
  play();
  return()=>{disposed=true;remove();window.removeEventListener("portfolio-video-play",pauseForVideo);window.removeEventListener("portfolio-video-stop",resumeAfterVideo);a.pause()};
 },[]);
 function toggle(){
  const a=audio.current!;
  enabled.current=!enabled.current;setSoundOn(enabled.current);
  if(!enabled.current){a.pause();return}
  if(a.ended)a.currentTime=0;
  if(!videoActive.current)void a.play().catch(()=>{});
 }
 return <><audio ref={audio} src="/assets/audio/entrance.mp3" preload="auto"/><button type="button" className="sound-toggle" onClick={toggle} aria-pressed={soundOn} aria-label={soundOn?"Sound enabled. Mute entrance audio":"Sound disabled. Play entrance audio"}>{soundOn?<Volume2 size={15}/>:<VolumeX size={15}/>}<span>{soundOn?"sound on":"sound off"}</span></button></>;
}
