"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowLeft,ArrowRight,X} from "lucide-react";
export default function GestureGuide({onClose}:{onClose:()=>void}){
 const [step,setStep]=useState(0);
 const close=useRef(onClose);
 useEffect(()=>{close.current=onClose},[onClose]);
 useEffect(()=>{const change=setInterval(()=>setStep(s=>(s+1)%3),2300);const done=setTimeout(()=>close.current(),6900);return()=>{clearInterval(change);clearTimeout(done)}},[]);
 return <aside className="gesture-guide" aria-label="Spread two fingers to enlarge. Swipe left for next, right for previous.">
 <button type="button" className="guide-close" aria-label="Dismiss hints" onClick={event=>{event.stopPropagation();onClose()}}><X size={14}/></button>
 <div className={"gesture-demo gesture-"+step} key={step} aria-hidden="true"><div className="demo-video"/><i className="finger one"/><i className="finger two"/>{step>0&&<span className="demo-arrow">{step===1?<ArrowLeft/>:<ArrowRight/>}</span>}</div></aside>;
}
