"use client";
import {useEffect} from "react";
import {ArrowLeft,ArrowRight,Expand,X} from "lucide-react";
export default function GestureGuide({onClose}:{onClose:()=>void}){
 useEffect(()=>{
  const timer=window.setTimeout(onClose,2000);
  return ()=>window.clearTimeout(timer);
 },[onClose]);
 return <aside className="gesture-guide" aria-label="Swipe for previous or next. Spread two fingers to enlarge.">
  <div className="hint-symbols" aria-hidden="true"><ArrowLeft/><Expand/><ArrowRight/></div>
  <button type="button" className="guide-close" aria-label="Dismiss hints" onClick={onClose}><X size={14}/></button>
 </aside>;
}
