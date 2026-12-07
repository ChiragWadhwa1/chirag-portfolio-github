export function Storyboard() {
  return (
    <figure className="work-plate">
      <figcaption>Storyboard <span>Founder energy</span></figcaption>
      <div className="work-frames">
        {[0, 9, 15].map(second => (
          <div key={second}>
            <img src={`/assets/notes/steven-2-${second}.webp`} alt="" loading="lazy" />
            <time>00:{String(second).padStart(2, "0")}</time>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function SoundStudy() {
  return (
    <figure className="work-plate">
      <figcaption>Sound study <span>Founder energy</span></figcaption>
      <div className="work-wave">
        <div><span>00:00</span><span>00:01</span><span>00:02</span><span>00:03</span></div>
        <img loading="lazy" src="/assets/work/founder-energy-wave.png" alt="Audio waveform from the first three seconds of the reel" />
      </div>
    </figure>
  );
}

export function BriefFlow() {
  return (
    <figure className="work-plate">
      <figcaption>Research workflow <span>Brief preparation</span></figcaption>
      <ol className="work-flow">
        <li><b>Collect</b><small>Source notes</small></li>
        <li><b>Select</b><small>Story angle</small></li>
        <li><b>Queue</b><small>Creative brief</small></li>
      </ol>
    </figure>
  );
}

export function WebStudy() {
  return (
    <figure className="work-plate">
      <figcaption>Page composition <span>Portfolio study</span></figcaption>
      <div className="work-mini-window" aria-hidden="true">
        <div className="work-window-bar"><i /><i /><i /></div>
        <div className="work-mini-stage">
          <b>CHIRAG WADHWA</b>
          <img src="/assets/hero/director-hairline.webp" loading="lazy" alt="" />
        </div>
      </div>
    </figure>
  );
}
