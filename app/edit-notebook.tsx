"use client";
import {useEffect,useRef} from "react";
import type {Project} from "../src/data/studio";
import {editNotes} from "../src/data/edit-notes";

export default function EditNotebook({project,index,onClose,onSeek}:{project:Project;index:number;onClose:()=>void;onSeek:(second:number)=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   const el=dialog.current!,trigger=document.activeElement as HTMLElement|null;
   const overflow=document.body.style.overflow;
   el.showModal();document.body.style.overflow="hidden";
   return ()=>{el.close();document.body.style.overflow=overflow;trigger?.focus({preventScroll:true})};
 },[]);
 const notes=editNotes[project.id];
 return <dialog className="notebook" ref={dialog} aria-labelledby="notebook-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===dialog.current)onClose()}}>
 <div className="notebook-inner"><div className="notebook-bar"><span>Behind the edit / 0{index+1}</span><button onClick={onClose} aria-label="Close behind the edit">Close ×</button></div><small>Portfolio sample / Editor’s working notes</small>
 <h2 id="notebook-title">{project.title}</h2><p className="notes-audience">{notes.audience}</p>
 <div className="note-beats">{notes.beats.map(beat=><article key={beat.second}><button onClick={()=>onSeek(beat.second)} aria-label={'Play from '+beat.second+' seconds'}><img src={'/assets/notes/'+project.id+'-'+beat.second+'.webp'} alt=""/><span>▶ 00:{String(beat.second).padStart(2,'0')}</span></button><div><h3>{beat.label}</h3><p>{beat.note}</p></div></article>)}</div>
 <div className="note-craft"><small>Picture &amp; sound</small><p>{notes.craft}</p></div></div></dialog>
}
