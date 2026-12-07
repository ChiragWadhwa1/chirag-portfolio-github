"use client";
import {useState} from "react";

const topics = [
  ["The hook","Earn the next three seconds.","An opening earns attention when it gives someone a specific question they want answered."],
  ["The story","Attention needs direction.","The viewer needs a thread to follow. Each line should make the next one feel necessary."],
  ["The visual language","Make the message impossible to miss.","In Alex’s hiring clip, red marks pick out the decision words. The diagram gives the viewer a second way to understand them."],
  ["The distribution","Great content deserves to travel.","Working with clipping channels taught me to think about the person seeing a speaker for the first time. Packaging supplies the context they’re missing."]
];
export default function FieldGuide(){
 const [active,setActive]=useState(0);
 return <section className="editorial field-guide"><div className="section-label">Attention is designed. Not accidental.</div><h2>WHAT MAKES SOMEONE<br/><em>STOP SCROLLING?</em></h2>
 <div className="field-spread"><div className="field-index" aria-label="Explore the field notes">{topics.map(([label],i)=><button key={label} aria-pressed={active===i} aria-controls="field-proof" onClick={()=>setActive(i)}><small>0{i+1}</small>{label}<span aria-hidden="true">↗</span></button>)}</div>
 <article id="field-proof" className="field-proof" key={active} aria-live="polite"><small>{active===2?"From the edit / Alex 03":"Illustrative example"}</small>
 {active===0?<div className="comparison"><del>“So, a little background on our first year…”</del><blockquote>“Our bestseller began as a <em>packing mistake.</em>”</blockquote></div>:
 active===1?<div className="story-strip">{[["01 / Context","Twelve wrong samples."],["02 / Tension","Nine unexpected replies."],["03 / Payoff","One new product."]].map(([s,l])=><div key={s}><small>{s}</small><b>{l}</b></div>)}</div>:
 active===2?<div className="visual-pair"><img src="/assets/notes/alex-3-12.webp" alt="A spotlight isolates the question about solving a problem with a process." loading="lazy"/><img src="/assets/notes/alex-3-18.webp" alt="A red infinity sign illustrates the need for permanent capacity." loading="lazy"/></div>:
 <div className="placement"><b>One clip about hiring</b><span>Founder feed <i>Lead with the decision.</i></span><span>Podcast channel <i>Lead with the guest’s perspective.</i></span></div>}
 <h3>{topics[active][1]}</h3><p>{topics[active][2]}</p></article></div></section>
}
