export const brand = {
  name: "CHIRAG WADHWA", founder: "Chirag Wadhwa", role: "Short-form content strategist // Video editor",
  tagline: "Focus is the new Currency.", email: "chirag@hypmedia.co.in", location: "Worldwide",
  bookingUrl: "", socialLinks: [] as { label: string, url: string }[],
  portrait: "/assets/hero/id.webp", hero: "/assets/hero/director-hairline.webp", desk: "/assets/hero/desk.webp",
  categories: ["Podcast editing", "Short-form content", "Personal brand content", "Motion graphics"]
};
export const services = [
  ["Podcast clipping & moment selection", "Send me your full episode. I identify promising moments, select hooks and shape them into standalone clips that preserve the meaning of the conversation."],
  ["Short-form content strategy", "Audience and brand alignment, clip themes, hooks, content structure and platform-specific packaging. Available as part of a short-form partnership."],
  ["Reels & YouTube Shorts editing", "Vertical videos with intentional pacing, captions, motion graphics, B-roll and sound design, adapted to your brand and audience."],
  ["Content repurposing & distribution planning", "Turn a single recording into a series of distinct short-form assets, with recommendations on titles, formats and distribution opportunities."],
  ["Long-form video editing", "Full episodes and YouTube videos with clean dialogue, purposeful cuts and a consistent visual identity."],
  ["Motion graphics & animation", "Custom typography, visual explanations and compositing that make an idea easier to follow."],
  ["Ongoing content partnership", "A recurring workflow for creators and podcast production teams, from sourcing moments to delivering finished clips and refining them with shared performance feedback."]
].map(([name, description]) => ({ name, description, enabled: true }));
export const clients = [
 {id:"azhar",name:"Azhar Iqubal",category:"Podcast clipping / Personal brand",image:"/assets/clients/azhar.webp",contribution:"I repurposed Azhar’s podcast appearances into **short clips ahead of Shark Tank**.",objective:"The editorial question was which moments would make sense to a **business-minded viewer** encountering him for the first time.",tags:["Podcast clipping","Repurposing","Personal branding"]},
 {id:"riya",name:"Riya Upreti",category:"Content distribution / Amplification",image:"/assets/clients/riya.webp",contribution:"I placed Riya’s educational content on relevant **feature pages and clipping channels**.",objective:"I matched the subject of each piece to **audiences already looking for that kind of advice**.",tags:["Distribution","Feature pages","Audience discovery"]},
 {id:"kal-ke-krorepati",name:"Kal Ke Krorepati",category:"JioHotstar series / Show marketing",image:"/assets/clients/kal-ke-krorepati.webp",contribution:"For Favcy Venture Builders, I worked on **promotional shorts, trailers and registration campaigns** for this entrepreneurial reality show.",objective:"A pitch highlight needed enough context for a new viewer to care about the founder. A registration post needed a **clear next step** for a prospective participant. Those were different briefs, even when they came from the same episode.",tags:["Show marketing","Content campaigns","Social clips"]},
 {id:"chakaachak",name:"Chakaachak",category:"Creator marketing / Branded content",image:"/assets/clients/chakaachak.webp",contribution:"I worked with **lifestyle creators** on concepts for cleaning products used in **everyday routines**.",objective:"The product needed **a natural role** in each creator’s day, with a use the audience could recognise on screen.",tags:["Creative concepts","Creator campaigns","Brand storytelling"]}
];
export const volumes = ["1–4 videos", "5–12 videos", "13–30 videos", "31+ videos", "Still planning"];
export const budgets = ["Under $1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000+", "Let’s discuss"];
export type Project = { id: string; title: string; category: string; description: string; video: string; poster: string; aspectRatio: string; techniques: string[]; insight: string; creator?: string; verifiedResults?: string; year?: number };
const insights = [
 "Give spoken numbers visual scale so the viewer can understand the magnitude without stopping to calculate.",
 "Establish who is speaking quickly, then return to the conversation before the introduction slows the story.",
 "Turn an abstract observation into a concrete visual metaphor with graphics that reinforce the speaker’s point.",
 "Keep the central question and answer connected; use illustration to clarify rather than distract.",
 "Maintain the conversation’s human context while making the remote interview readable on a vertical screen.",
 "Use framing and reaction shots to emphasize the conversational beat without changing its meaning.",
 "Organize a complex disagreement around a single question, using visual structure to help the audience follow.",
 "Make each price and product comparison easy to follow visually while preserving the dialogue."
];
const cuts = [
  ["steven-1","Inside the numbers","Motion graphics","Animated headcounts and revenue graphics give the spoken numbers a visual scale.","Data animation / Pacing"],
  ["alex-2","The paid growth turning point","Podcast editing","A portrait cutaway introduces the speaker before the edit returns to the full exchange.","B-roll / Speaker framing"],
  ["steven-2","Founder energy","Motion graphics","An observation about founder energy becomes a visual story through kinetic type, an animated gauge and a battery graphic.","Kinetic type / Sound design"],
  ["katy-1","The Prime Day conversation","Personal brand content","A remote interview edited for a phone screen. Picture-in-picture framing keeps the listener present during the exchange.","Remote interview / Captions"],
  ["alex-1","Learning on the go","Podcast editing","A two-person conversation cut around a single question, with illustrated inserts that carry the answer.","Illustration / Dialogue editing"],
  ["steven-3","The repeat customer","Podcast editing","A founder connects early apparel decisions with replenishment and lifetime value.","Dialogue editing / Captions"],
  ["alex-3","Where founders disagree","Short-form content","A question about hiring becomes a compact narrative, punctuated by hand-drawn diagrams and editorial typography.","Illustration / Typography"],
  ["katy-2","The price breakdown","Short-form content","Product and price inserts sit above the conversation so the viewer can follow the comparison as it unfolds.","Split screen / Product inserts"]
];
export const projects: Project[] = cuts.map(([id,title,category,description,techniques],i)=>({id,title,category,description,insight:insights[i],techniques:techniques.split(" / "),video:'/assets/videos/'+id+'.mp4',poster:'/assets/posters/'+id+'.webp',aspectRatio:'9:16'}));
