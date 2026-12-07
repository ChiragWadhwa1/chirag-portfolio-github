"use client";
import { useState, type FormEvent } from "react";
import { brand } from "../src/data/studio";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "f8dbad9b-a410-4a3a-b43d-a8ceb9849b2a";

export default function Contact() {
 const [state,setState]=useState("idle"),[message,setMessage]=useState("");
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault(); const form=e.currentTarget; if(state==="sending")return;
  setState("sending");setMessage("");
  try {
    const payload = Object.fromEntries(new FormData(form));
    const response=await fetch(WEB3FORMS_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...payload,access_key:WEB3FORMS_ACCESS_KEY,subject:"New portfolio inquiry for Chirag Wadhwa",from_name:"Chirag Wadhwa portfolio"})});
    const result=await response.json() as {success?: boolean;message?: string};
    if(!response.ok||!result.success)throw new Error(result.message||"Please try again in a moment.");
    setState("success");setMessage("Your project brief has been received. Thank you!");form.reset();
  }catch(error){setState("error");setMessage(error instanceof Error?error.message:"Could not send your brief. Please try again.");}
 }
 return <section id="contacts" className="contact editorial">
   <div className="section-label">Start a conversation</div><h2>YOUR NEXT GREAT CLIP<br/><em>IS ALREADY IN THE CONVERSATION.</em></h2>
   <div className="contact-grid"><div><p>Let’s find it, shape it and make it worth watching.</p><p className="contact-note">If you’re a podcaster, creator, personal brand or production agency, tell me what you’re recording and who you’d like to reach.</p>
   {brand.email&&<><a className="email-link" href={'mailto:'+brand.email}>Send me an email ↗</a><small>{brand.email}</small></>}{brand.bookingUrl&&<a href={brand.bookingUrl}>Book a discovery call</a>}{brand.socialLinks.map(s=><a key={s.url} href={s.url}>{s.label}</a>)}</div>
   <form id="inquiry" onSubmit={submit}><h3>Tell me about your project.</h3>
   <label>Name<input name="name" required maxLength={120} autoComplete="name"/></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
   <label>Brand or agency (optional)<input name="company" maxLength={180} autoComplete="organization"/></label><label>Reference link (optional)<input name="website" type="url" maxLength={500} placeholder="https://"/></label>
   <label className="wide">Project type (optional)<select name="service" defaultValue=""><option value="">Choose a project type</option>{["Podcast clipping and repurposing","Short-form video editing","Content strategy","Long-term creative partnership","Other"].map(s=><option key={s}>{s}</option>)}</select></label>
   <label className="wide">What are you working on?<textarea name="details" rows={3} required maxLength={4000}/></label>
   <button className="submit" disabled={state==="sending"}>{state==="sending"?"Sending…":"Let’s work together ↗"}</button><output aria-live="polite">{message}</output></form></div>
 </section>;
}
