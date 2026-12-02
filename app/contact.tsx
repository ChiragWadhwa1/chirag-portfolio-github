"use client";
import { useState, type FormEvent } from "react";
import { brand, services, volumes, budgets } from "../src/data/studio";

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
   <div className="section-label">Contacts</div><h2>LET’S MAKE SOMETHING<br/><em>WORTH WATCHING.</em></h2>
   <div className="contact-grid"><div><p>Looking for a creative editing partner for your podcast, YouTube channel or personal brand? Tell me what you’re working on.</p>
   {chiragwadhwa39@gmail.com&&<><a className="email-link" href={'mailto:'+chiragwadhwa39@gmail.com}>Email me</a><small>{chiragwadhwa39@gmail.com}</small></>}{brand.bookingUrl&&<a href={brand.bookingUrl}>Book a discovery call</a>}{brand.socialLinks.map(s=><a key={s.url} href={s.url}>{s.label}</a>)}</div>
   <form id="inquiry" onSubmit={submit}><h3>Discuss a project</h3>
   <label>Name<input name="name" required maxLength={120} autoComplete="name"/></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
   <label>Creator or company <span>(optional)</span><input name="company" maxLength={180} autoComplete="organization"/></label><label>Website or social link <span>(optional)</span><input name="website" type="url" maxLength={500} placeholder="https://"/></label>
   <label className="wide">Type of editing<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.filter(s=>s.enabled).map(s=><option key={s.name}>{s.name}</option>)}</select></label>
   <label>Monthly video volume<select name="volume" required defaultValue=""><option value="" disabled>Select volume</option>{volumes.map(v=><option key={v}>{v}</option>)}</select></label>
   <label>Monthly budget (USD)<select name="budget" required defaultValue=""><option value="" disabled>Select budget</option>{budgets.map(b=><option key={b}>{b}</option>)}</select></label>
   <label className="wide">Project details<textarea name="details" rows={3} required maxLength={4000}/></label>
   <button className="submit" disabled={state==="sending"}>{state==="sending"?"Sending brief…":"Send project brief"}</button><output aria-live="polite">{message}</output></form></div>
 </section>;
}
