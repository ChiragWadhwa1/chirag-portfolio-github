import { FolderOpen, Scissors, AudioLines, FileCheck2 } from "lucide-react";

const steps = [
 {title:"Send the footage", detail:"Send your recordings and tell me who you want to reach.", Icon:FolderOpen},
 {title:"Find the moment", detail:"I listen for the line that makes the rest of the conversation worth hearing.", Icon:Scissors},
 {title:"Shape the edit", detail:"I cut around that moment, then build the captions, motion and sound.", Icon:AudioLines},
 {title:"Deliver the cut", detail:"You get the finished video sized for the platform where it will run.", Icon:FileCheck2},
];
export function Process(){
 return <section className="process editorial"><div className="section-label">Working process</div>
  <h2>FROM RAW FOOTAGE<br/>TO <em>READY TO POST.</em></h2>
  <ol>{steps.map(({title,detail,Icon})=><li key={title}><Icon aria-hidden="true" size={34} strokeWidth={1.4}/><h3>{title}</h3><p>{detail}</p></li>)}</ol>
 </section>;
}
const clients = [
 {name:"Azhar Iqubal", image:"azhar-iqubal", credit:"Podcast editing", work:"I cut short clips from Azhar’s podcast appearances ahead of Shark Tank."},
 {name:"Riya Upreti", image:"riya-upreti", credit:"Content distribution", work:"I placed Riya’s educational content on feature pages and clip channels to reach new viewers."},
 {name:"Kal Ke Krorepati", image:"kal-ke-krorepati", credit:"JioHotstar series", work:"I worked on the show’s social clips, trailer content and campaign for season registrations."},
 {name:"Chakaachak", image:"chakaachak", credit:"Creator campaigns", work:"I partnered with lifestyle creators to show how Chakaachak’s cleaning products fit into everyday routines."},
];

export function ClientWork(){
 return <section className="client-work editorial" aria-labelledby="client-work-heading">
  <h2 id="client-work-heading">MY <em>CLIENT WORK.</em></h2>
  <div className="client-grid">{clients.map(({name,image,credit,work})=>
   <article className="client-credit" key={image}>
    <div className={'client-image client-'+image}><img src={'/assets/clients/'+image+'.webp'} loading="lazy" alt=""/></div>
    <div className="client-copy"><h3>{name}</h3><small>{credit}</small><p>{work}</p></div>
   </article>
  )}</div>
 </section>;
}
