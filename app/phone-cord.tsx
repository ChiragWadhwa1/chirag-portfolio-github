"use client";
import {useEffect,useRef} from "react";
export default function PhoneCord(){
 const svg=useRef<SVGSVGElement>(null),path=useRef<SVGPathElement>(null);
 useEffect(()=>{
  let frame=0;
  const host=svg.current!.closest(".stage")!;
  const person=host.querySelector(".person img")!,desk=host.querySelector(".desk img")!;
  function draw(){
   const h=host.getBoundingClientRect(),a=person.getBoundingClientRect(),b=desk.getBoundingClientRect();
   const x=a.left-h.left,y=a.top-h.top+a.height*.78;
   const tx=b.left-h.left+b.width*.90,ty=b.top-h.top+b.height*.33;
   path.current?.setAttribute("d",`M ${x} ${y} C ${x-18} ${y+38}, ${tx+32} ${ty+35}, ${tx} ${ty}`);
   frame=requestAnimationFrame(draw);
  }
  draw();return()=>cancelAnimationFrame(frame);
 },[]);
 return <svg ref={svg} className="phone-cord" aria-hidden="true"><path ref={path} fill="none" stroke="#161c16" strokeWidth="3.2" strokeLinecap="round"/></svg>;
}
