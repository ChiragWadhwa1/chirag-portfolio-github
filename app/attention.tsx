"use client";
import { useEffect, useRef, useState } from "react";
const stages = [
  ["Discover", "Find the moment worth hearing.", "I listen for the point where an ordinary detail turns into a question the audience would ask."],
  ["Select", "Not every good conversation makes good content.", "This passage has a mistake, a consequence and a decision. It can stand on its own outside the episode."],
  ["Structure", "Give the viewer a reason to stay.", "Move the surprising outcome to the front. Then give the viewer just enough context to understand how it happened."],
  ["Craft", "Make every creative decision serve the story.", "Let the order slip do the explaining. Emphasise the word that changes the meaning and leave a beat for the reveal."],
  ["Distribute", "Create for the feed, not just the timeline.", "Keep the story intact while adapting the cover, searchable title and opening caption to the place people find it."]
];
const lines = [
  ["02:08", "We put the wrong sample in twelve orders."],
  ["02:16", "Nine customers wrote back asking for it."],
  ["02:23", "So we put that sample into production."],
  ["02:30", "Our bestseller began as a packing mistake."]
];
export function Wave({select = false}:{select?: boolean}) {
  return <div className={'sound-wave '+(select?'isolated':'')} aria-hidden="true">{Array.from({length:92},(_,i)=><i key={i} style={{height:(9+Math.abs(Math.sin(i*1.64)*Math.cos(i*.23))*88)+'%'}}/>)}</div>;
}
function OrderSlip(){
  return <div className="order-slip"><span>DISPATCH RECORD</span><b>Sample / 012</b><div>Ordered <s>Original</s></div><div>Packed <strong>Prototype</strong></div></div>;
}
function Timeline({stage}:{stage:number}){
  const mode=stage<2?"source":stage===2?"assembly":stage===3?"picture":"delivery";
  return <div className="edit-console" data-mode={mode}>
    <div className="console-title"><span>ANATOMY OF ATTENTION</span><span>0{stage+1} / 05</span></div>
    <div className="console-sheet" key={stage}>
      <div className="console-meta"><span>{["Source recording","Marked passage","Paper edit","Picture lock","Feed packaging"][stage]}</span><span>Illustrative session</span></div>
      {stage<2 ? <><div className="readout">{stage===0?"18:42":"00:26"}<small>{stage===0?"EPISODE LENGTH":"IN → OUT"}</small></div>
      <div className="audio-region"><div className="ruler"><span>{stage===0?"00:00":"02:08"}</span><span>{stage===0?"09:21":"02:21"}</span><span>{stage===0?"18:42":"02:34"}</span></div><Wave select={stage===1}/><div className={'range-mark range-'+stage}/></div>
      <div className="markers">{(stage===0?["Origin story","Packing error","First launch"]:["02:08  IN","PACKING ERROR","02:34  OUT"]).map(x=><span key={x}>{x}</span>)}</div>
      <div className="transcript">{(stage===0?[["00:42","We started with three shelves."],lines[0],["09:14","The first launch was different."]]:lines.slice(0,3)).map(([t,s],i)=><div key={t} className={i===1?'marked':''}><time>{t}</time><span>{s}</span></div>)}</div></>:
      stage===2?<><h3>A new opening.</h3><div className="paper-cut">{[3,0,1,2].map((n,i)=><div key={n} style={{animationDelay:i*65+'ms'}}><b>{["Hook","Context","Buildup","Payoff"][i]}</b><time>{lines[n][0]}</time><span>{lines[n][1]}</span></div>)}</div></>:
      stage===3?<div className="craft-proof"><div className="vertical-print"><i>THE PACKING ROOM</i><OrderSlip/><p>Our bestseller began as a <em>packing mistake.</em></p></div><div className="mix-tracks"><small>9:16 / ROUGH MIX</small><b>V2</b><span>Order slip</span><b>V1</b><span>Speaker</span><b>T1</b><span>Captions</span><b>A1</b><span>Voice</span><Wave select/></div></div>:
      <><div className="export-title">One story.<br/><em>Three ways in.</em></div><div className="export-list">{[["Reels","Cover line","The packing mistake"],["Shorts","Search title","How a sample became our bestseller"],["TikTok","Opening caption","We shipped the wrong sample."]].map(([n,label,s])=><div key={n}><b>{n}</b><span><small>{label}</small>{s}</span></div>)}</div></>}
    </div><div className="console-foot">{stages.map(([s],i)=><span key={s} className={i<=stage?'lit':''}/>)}</div>
  </div>;
}
export default function Attention(){
  const list=useRef<HTMLOListElement>(null);
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const rows=Array.from(list.current!.children);
    let frame=0;
    function measure(){
      frame=0;
      let index=0;
      rows.forEach((row,i)=>{if(row.getBoundingClientRect().top<window.innerHeight*.61)index=i});
      setActive(index);
    }
    function update(){if(!frame)frame=requestAnimationFrame(measure)}
    update(); window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update)};
  },[]);
  return <section id="strategy" className="editorial anatomy"><div className="section-label">Anatomy of attention</div>
    <div className="strategy-heading"><h2>THE EDIT STARTS<br/><em>BEFORE THE TIMELINE.</em></h2><p>Before the first cut, there’s a more important decision. What deserves to become content?</p></div>
    <div className="assembly"><div className="monitor"><Timeline stage={active}/><nav aria-label="Jump to a creative stage">{stages.map(([s],i)=><a key={s} aria-current={active===i?"step":undefined} href={'#stage-'+i}>{s}</a>)}</nav></div>
    <ol ref={list} className="stage-list">{stages.map(([name,title,copy],i)=><li key={name} id={'stage-'+i} data-current={active===i}><small>0{i+1} / {name}</small><h3>{title}</h3><p>{copy}</p><div className="mobile-proof"><Timeline stage={i}/></div></li>)}</ol></div>
  </section>
}
