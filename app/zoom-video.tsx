"use client";
import {useRef,useState,type RefObject} from "react";
import type {Project} from "../src/data/studio";
export default function ZoomVideo({video,project,muted,startTime}:{video:RefObject<HTMLVideoElement|null>;project:Project;muted:boolean;startTime:number}){
 const [progress,setProgress]=useState(0),[duration,setDuration]=useState(0),[playing,setPlaying]=useState(true),[silent,setSilent]=useState(muted);
 const [scale,setScale]=useState(1),[offset,setOffset]=useState({x:0,y:0});
 const touch=useRef({distance:0,scale:1,x:0,y:0,ox:0,oy:0});
 const bounds=useRef<HTMLDivElement>(null);
 function reset(){setScale(1);setOffset({x:0,y:0})}
 return <><div ref={bounds} className="zoom-surface" onTouchStart={e=>{
  const a=e.touches[0];touch.current={distance:e.touches.length===2?Math.hypot(a.clientX-e.touches[1].clientX,a.clientY-e.touches[1].clientY):0,scale,x:a.clientX,y:a.clientY,ox:offset.x,oy:offset.y};
 }} onTouchMove={e=>{
  const a=e.touches[0],state=touch.current;
  if(e.touches.length===2&&state.distance){const d=Math.hypot(a.clientX-e.touches[1].clientX,a.clientY-e.touches[1].clientY);const next=Math.max(1,Math.min(3,state.scale*d/state.distance));setScale(next);setOffset({x:0,y:0})}
  else if(e.touches.length===1&&scale>1&&bounds.current){const b=bounds.current.getBoundingClientRect(),mx=b.width*(scale-1)/2,my=b.height*(scale-1)/2;setOffset({x:Math.max(-mx,Math.min(mx,state.ox+a.clientX-state.x)),y:Math.max(-my,Math.min(my,state.oy+a.clientY-state.y))})}
 }}>
 <video ref={video} src={project.video} poster={project.poster} muted={silent} onPlay={()=>{window.dispatchEvent(new Event("portfolio-video-play"));setPlaying(true)}} onPause={()=>{window.dispatchEvent(new Event("portfolio-video-stop"));setPlaying(false)}} onEnded={()=>{window.dispatchEvent(new Event("portfolio-video-stop"));setPlaying(false)}} onTimeUpdate={e=>setProgress(e.currentTarget.currentTime)} playsInline autoPlay style={{transform:`translate(${offset.x}px,${offset.y}px) scale(${scale})`}} onLoadedMetadata={e=>{e.currentTarget.currentTime=startTime;setDuration(e.currentTarget.duration)}}/>
 </div><div className="zoom-controls"><button onClick={()=>{const v=video.current;if(v){if(v.paused)void v.play().catch(()=>{});else v.pause()}}}>{playing?"Pause":"Play"}</button><button onClick={()=>setSilent(!silent)}>{silent?"Unmute":"Mute"}</button><button onClick={()=>{if(video.current)void video.current.requestFullscreen?.().catch(()=>{})}}>Full screen</button><button onClick={reset}>Reset zoom</button></div><label className="zoom-label">Progress<input aria-label="Enlarged video progress" type="range" min="0" max={duration||1} step=".1" value={progress} onChange={e=>{if(video.current)video.current.currentTime=Number(e.target.value)}}/></label><label className="zoom-label">Zoom<input aria-label="Zoom video" type="range" min="1" max="3" step=".05" value={scale} onChange={e=>{setScale(Number(e.target.value));setOffset({x:0,y:0})}}/></label></>
}
