import Scene from "./scene";
import Contact from "./contact";
import { Wave } from "./attention";
import { brand, clients } from "../src/data/studio";

function Agency() {
  return (
    <section className="agency editorial">
      <div className="section-label">For podcast production agencies</div>
      <div className="agency-layout">
        <div>
          <h2>
            SEND ME THE EPISODE.
            <br />
            <em>NOT A LIST OF TIMESTAMPS.</em>
          </h2>
          <p>
            You send the long-form conversation and your client’s brand direction. I find the moments, write the hooks, and deliver a collection of shorts that sound like your client.
          </p>
          <a href="#inquiry" className="inline-cta">
            Let’s build your content pipeline ↗
          </a>
        </div>
        <figure className="agency-proof">
          <figcaption>Episode recording</figcaption>
          <Wave />
          <div className="agency-splice">Select moments → Shape stories → Edit</div>
          <div className="agency-outputs">
            {["alex-1-0", "alex-2-18", "alex-3-12"].map((id, i) => (
              <div key={id}>
                <img
                  src={"/assets/notes/" + id + ".webp"}
                  alt={"Sample vertical edit " + (i + 1)}
                  loading="lazy"
                />
                <small>CUT / 0{i + 1}</small>
              </div>
            ))}
          </div>
          <figcaption>Platform-ready shorts</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip" href="#clients">
        Skip the animation
      </a>
      <Scene />
      <section id="clients" className="clients editorial">
        <div className="section-label">Selected client experience</div>
        <div className="strategy-heading">
          <h2>
            EXPERIENCE
            <br />
            <em>BEYOND THE TIMELINE.</em>
          </h2>
          <p>
            Different audiences. Different objectives. One shared challenge: earning attention.
          </p>
        </div>
        <div className="case-spread">
          {clients.map((c, i) => (
            <article className={"case case-" + c.id} key={c.id}>
              <div className={"client-image client-" + c.id}>
                <img src={c.image} alt={c.name} loading="lazy" />
              </div>
              <div className="case-body">
                <small>
                  0{i + 1} / {c.category}
                </small>
                <h3>{c.name}</h3>
                <p>{c.contribution}</p>
                <p>{c.objective}</p>
                {c.id === "kal-ke-krorepati" && (
                  <div className="show-credit">
                    <span>
                      Commissioned by <b>Favcy Venture Builders</b>
                    </span>
                    <span>
                      Streaming platform <b>JioHotstar</b>
                    </span>
                  </div>
                )}
                <div className="case-tags">{c.tags.join("  /  ")}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Agency />
      <section id="studio" className="studio editorial">
        <div className="section-label">Chirag Wadhwa / About me</div>
        <div className="studio-grid">
          <div className="studio-lead-col">
            <h2>
              EDITOR BY SKILL.
              <br />
              <em>STRATEGIST BY MINDSET.</em>
            </h2>
            <figure className="studio-photo">
              <img
                src="/assets/hero/about-desk.webp"
                alt="Chirag Wadhwa working at his studio desk with his portfolio open on a laptop"
                loading="lazy"
              />
            </figure>
          </div>
          <div className="studio-copy">
            <p className="lead">Good edits start before I open the timeline.</p>
            <p>
              Podcast clipping taught me to hear the one sentence that can stand on its own. Before a single cut, I ask why a stranger would stop for it, and build the hook, pacing, and visuals around that answer.
            </p>
            <blockquote>
              I don’t just make content look better. I make it communicate better.
            </blockquote>
            <p className="signature">Chirag Wadhwa</p>
          </div>
        </div>
      </section>
      <Contact />
      <footer>
        <a href="#top" aria-label="Chirag Wadhwa, back to top">
          {brand.name}
        </a>
        <span>{brand.tagline}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
