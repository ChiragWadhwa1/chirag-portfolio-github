"use client";
import {useEffect,useRef} from "react";
export default function PhoneCord(){
 const svg=useRef<SVGSVGElement>(null),path=useRef<SVGPathElement>(null);
 useEffect(()=>{
  const host=svg.current!.closest(".stage")!;
  const person=host.querySelector(".person img")!,desk=host.querySelector(".desk img")!;
  let frame=0;
  function draw(){
   frame=0;
   const h=host.getBoundingClientRect();
   if(h.bottom<=0||h.top>=innerHeight)return;
   const a=person.getBoundingClientRect(),b=desk.getBoundingClientRect();
   const x=a.left-h.left,y=a.top-h.top+a.height*.78;
   const tx=b.left-h.left+b.width*.90,ty=b.top-h.top+b.height*.33;
   path.current?.setAttribute("d",`M ${x} ${y} C ${x-18} ${y+38}, ${tx+32} ${ty+35}, ${tx} ${ty}`);
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw)}
  const observer=new ResizeObserver(queue);
  [host,person,desk].forEach(el=>observer.observe(el));
  window.addEventListener("scroll",queue,{passive:true});queue();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",queue)};
 },[]);
 return <svg ref={svg} className="phone-cord" aria-hidden="true"><path ref={path} fill="none" stroke="#161c16" strokeWidth="3.2" strokeLinecap="round"/></svg>;
}
