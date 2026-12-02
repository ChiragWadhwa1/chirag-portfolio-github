import Scene from "./scene";
import Contact from "./contact";
import { brand, services } from "../src/data/studio";
export default function Home() {
 return <main><a className="skip" href="#studio">Skip the animation</a><Scene/>
 <section id="studio" className="studio editorial"><div className="section-label">About me</div><div className="studio-grid"><h2>GOOD CONTENT<br/>DESERVES <em>BETTER<br/>EDITING.</em></h2><div className="studio-copy"><p className="lead">I turn conversations into content people can’t scroll past.</p><p>I’m Chirag Wadhwa, a video editor and motion designer. I help podcasters, creators and personal brands transform raw footage into compelling content that keeps audiences watching.</p><p>I combine storytelling, motion design, intentional pacing and platform-native editing to make every second count.</p><small>Working with creators worldwide.</small></div></div>
 </section><section id="services" className="services editorial"><div className="section-label">Services</div><div className="service-grid"><h2>YOU RECORD.<br/>I HANDLE<br/><em>THE REST.</em></h2><div>{services.filter(s=>s.enabled).map((s,i)=><details key={s.name}><summary><span>{String(i+1).padStart(2,"0")}</span>{s.name}<b aria-hidden="true">+</b></summary><p>{s.description}</p></details>)}</div></div></section>
 <section className="process editorial"><div className="section-label">Working process</div><h2>FROM RAW FOOTAGE<br/>TO <em>READY TO POST.</em></h2><ol>{["Send me your footage.","I identify the strongest moments and creative direction.","I edit, animate and refine your content.","You receive polished, platform-ready videos."].map((v,i)=><li key={v}><small>0{i+1}</small>{v}</li>)}</ol></section>
 <Contact/><footer><a href="#top" aria-label="CHIRAG WADHWA, back to top">{brand.name}</a><span>{brand.tagline}</span><a href="#top">Back to top ↑</a></footer></main>;
}
