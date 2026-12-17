import type { Metadata } from "next";
import CaseCopy from "../case-copy";
import Scene from "../scene";
import { projects } from "../../src/data/studio";
import WorkReels from "./work-reels";
import { Storyboard, SoundStudy, BriefFlow, WebStudy } from "./workflow-visuals";
import "./work.css";

const title = "Chirag Wadhwa | AI-Native Content Strategist & Creative Producer";
const description = "Selected campaigns, short-form storytelling and AI production workflows from 3+ years of hands-on client work.";
export const metadata: Metadata = {
  metadataBase: new URL("https://chiragwadhwa.co"),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { type: "website", url: "/work", title, description, images: ["/assets/hero/id.webp"] },
  twitter: { card: "summary", title, description, images: ["/assets/hero/id.webp"] },
};

const campaigns = [
  {
    name: "Azhar Iqubal", credit: "Founder, Inshorts", image: "azhar",
    story: "I **clipped Azhar’s interviews ahead of Shark Tank**, choosing moments that introduced his point of view to new viewers. I carried that angle into **digital PR and influencer campaigns**.",
  },
  {
    name: "Kal Ke Krorepati", credit: "Favcy Venture Builders · JioHotstar", image: "kal-ke-krorepati",
    story: "I turned **founder pitches** from the national startup reality series into **shorts for startup and entertainment pages**, and coordinated digital PR and media outreach around the show.",
  },
  {
    name: "Riya Upreti", credit: "Founder, FOBET", image: "riya",
    story: "I worked with creators to **distribute Riya’s educational content**. Each short opened on **one audience question** and held the answer together as it travelled across feature pages.",
  },
  {
    name: "Chakaachak", credit: "Pittie Group", image: "chakaachak",
    story: "I ran **influencer campaigns for Chakaachak**, matching cleaning products with lifestyle creators. Each brief centred on **one everyday task** the creator could demonstrate at home.",
  },
];

const workflows = [
  { Visual: Storyboard, heading: "AI Video & Avatars", copy: "I test visual hooks and avatar-led concepts in HeyGen, then finish the timing, motion and colour in Premiere Pro, After Effects and DaVinci Resolve." },
  { Visual: SoundStudy, heading: "AI Voice & Soundscapes", copy: "I use ElevenLabs to isolate dialogue, produce studio-grade voiceovers and design sound cues that give a reveal or a pause its weight." },
  { Visual: BriefFlow, heading: "Content & Growth Automation", copy: "I use n8n and Lindy AI to collect research, organise promising angles and move briefs into a repeatable production queue." },
  { Visual: WebStudy, heading: "AI-Assisted Web & Visual Prototyping", copy: "I build and test visual concepts directly in the browser. This portfolio is one of them, from the portrait behind the masthead to the reel player inside the laptop." },
];

const reelNotes: Record<string, string> = {
  "steven-1": "Watch the headcount shrink before the founder speaks. The viewer feels the cost before hearing the numbers.",
  "alex-2": "The opening puts $700K on screen. Once the viewer knows the scale, a quick portrait cutaway introduces the person behind the decision.",
  "steven-2": "The interviewer leaves a thought unfinished. When the founder talks about recharging, a battery graphic gives that feeling a shape.",
};
const selectedProjects = projects.slice(0, 3);
const reels = selectedProjects.map(({ id, title, video, poster, description }) => ({
  id, title, video, poster, note: reelNotes[id] ?? description,
}));

export default function WorkPage() {
  return (
    <main className="hiring-portfolio">
      <a className="skip" href="#campaigns">Skip the animation</a>
      <Scene hiring />

      <section className="clients editorial" id="campaigns" tabIndex={-1}>
        <div className="section-label">AI-Native Content Strategist &amp; Creative Producer</div>
        <div className="strategy-heading">
          <h2>SELECTED<br /><em>CAMPAIGNS.</em></h2>
          <div className="work-intro">
            <p>I was among the first in India to turn social clipping into a repeatable system. Across 3+ years of hands-on client work, I’ve chosen the moment, shaped the hook and found the audience for it.</p>
            <a className="inline-cta" href="#selected-reels">Watch selected reels ↓</a>
          </div>
        </div>
        <div className="work-cases">
          {campaigns.map(({ name, credit, image, story }) => (
            <article className="case" key={image}>
              <div className={"client-image client-" + image}>
                <img src={"/assets/clients/" + image + (image === "chakaachak" ? ".png" : ".webp")} alt="" loading="lazy" />
              </div>
              <div className="case-body">
                <small>{credit}</small>
                <h3>{name}</h3>
                <p className="work-case-story"><CaseCopy text={story}/></p>
                <details className="work-case-details">
                  <summary aria-label={`Campaign details for ${name}`}>Campaign details</summary>
                  <p><CaseCopy text={story}/></p>
                </details>
              </div>
            </article>
          ))}
        </div>
        <WorkReels reels={reels} />
      </section>

      <section className="agency editorial" id="ai-workflows">
        <div className="section-label">Creative production</div>
        <h2>AI-NATIVE<br /><em>WORKFLOWS.</em></h2>
        <div className="work-pillars">
          {workflows.map(({ heading, copy, Visual }) => (
            <article className="strategy-card" key={heading}>
              <Visual />
              <h3>{heading}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="clients editorial" id="about">
        <div className="section-label">About me</div>
        <div className="studio-grid">
          <div className="work-bio-heading">
            <h2>I STARTED<br /><em>ON CAMERA.</em></h2>
            <figure className="work-portrait">
              <img src="/assets/hero/id.webp" alt="Portrait of Chirag Wadhwa" loading="lazy" width="280" height="325" />
              <figcaption>Chirag Wadhwa</figcaption>
            </figure>
          </div>
          <div className="studio-copy">
            <p>I started making on-camera videos for FirstWall (Dainik Bhaskar) while I was still in school. Reading a line aloud taught me which words I could cut and still sound like myself.</p>
            <p>When social clipping was still new in India, I started pulling moments from longer conversations. A founder could spend an hour telling a story. My job was to find the sentence that made someone want to hear the rest.</p>
            <p>Today I bring that ear to campaign briefs. I use AI to try a few openings, hear a voiceover against the cut, and get a working idea in front of a team quickly.</p>
            <blockquote>“Before I make a clip, I ask why a stranger would stay.”</blockquote>
          </div>
        </div>
      </section>

      <section className="contact editorial" id="contact">
        <div className="section-label">Full-time opportunities</div>
        <div className="studio-grid">
          <h2>LET’S TALK<br /><em>CONTENT.</em></h2>
          <div className="work-contact">
            <p>Hiring for content strategy, creative production or a founder’s office content role? Reach me directly.</p>
            <a href="mailto:chiragwadhwa37@gmail.com">chiragwadhwa37@gmail.com</a>
            <a href="tel:+919306661780">+91-9306661780</a>
          </div>
        </div>
      </section>

      <footer><small>© {new Date().getUTCFullYear()} Chirag Wadhwa</small><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
