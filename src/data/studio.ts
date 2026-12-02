export const brand = {
  name: "CHIRAG WADHWA", founder: "Chirag Wadhwa", role: "Video editor // Motion designer",
  tagline: "Focus is the new Currency.", email: "chiragwadhwa39@gmail.com", location: "Worldwide",
  bookingUrl: "", socialLinks: [] as { label: string, url: string }[],
  portrait: "/assets/hero/id.webp", hero: "/assets/hero/director-refined.webp", desk: "/assets/hero/desk.webp",
  categories: ["Podcast editing", "Short-form content", "Personal brand content", "Motion graphics"]
};
export const services = [
  ["Podcast short-form editing", "I find the moment a conversation clicks and build a complete clip around it, with a clear hook and a reason to stay."],
  ["Reels & YouTube Shorts", "Vertical edits with deliberate pacing, readable captions and motion graphics shaped for a small screen."],
  ["Long-form video editing", "Full episodes and YouTube videos with clean dialogue, purposeful cuts and a consistent visual identity."],
  ["Motion graphics & animation", "Custom typography, visual explanations and compositing that make an idea easier to follow."],
  ["Content repurposing", "A sequence of standalone videos from a single conversation, each with its own opening and payoff."],
  ["Dedicated editing partnership", "Ongoing editing support for creators and podcast production teams with a regular release schedule."]
].map(([name, description]) => ({ name, description, enabled: true }));
export const volumes = ["1–4 videos", "5–12 videos", "13–30 videos", "31+ videos", "Still planning"];
export const budgets = ["Under $1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000+", "Let’s discuss"];
export type Project = { id: string; title: string; category: string; description: string; video: string; poster: string; aspectRatio: string; techniques: string[]; creator?: string; verifiedResults?: string; year?: number };
const cuts = [
  ["steven-1","Inside the numbers","Motion graphics","Animated headcounts and revenue graphics give the spoken numbers a visual scale.","Data animation / Pacing"],
  ["alex-2","A founder’s introduction","Podcast editing","A portrait cutaway introduces the speaker before the edit returns to the full exchange.","B-roll / Speaker framing"],
  ["steven-2","Founder energy","Motion graphics","An observation about founder energy becomes a visual story through kinetic type, an animated gauge and a battery graphic.","Kinetic type / Sound design"],
  ["alex-1","Learning on the go","Podcast editing","A two-person conversation cut around a single question, with illustrated inserts that carry the answer.","Illustration / Dialogue editing"],
  ["katy-1","The Prime Day conversation","Personal brand content","A remote interview edited for a phone screen. Picture-in-picture framing keeps the listener present during the exchange.","Remote interview / Captions"],
  ["steven-3","The unexpected answer","Podcast editing","An interview excerpt built from reaction shots, shifts in framing and expressive captions.","Dialogue editing / Captions"],
  ["alex-3","Where founders disagree","Short-form content","A question about hiring becomes a compact narrative, punctuated by hand-drawn diagrams and editorial typography.","Illustration / Typography"],
  ["katy-2","The price breakdown","Short-form content","Product and price inserts sit above the conversation so the viewer can follow the comparison as it unfolds.","Split screen / Product inserts"]
];
export const projects: Project[] = cuts.map(([id,title,category,description,techniques])=>({id,title,category,description,techniques:techniques.split(" / "),video:'/assets/videos/'+id+'.mp4',poster:'/assets/posters/'+id+'.webp',aspectRatio:'9:16'}));
