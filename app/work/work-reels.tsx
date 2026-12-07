"use client";
import { useEffect, useRef, useState } from "react";

type Reel = { id: string; title: string; video: string; poster: string; note: string };

export default function WorkReels({ reels }: { reels: Reel[] }) {
  const [index, setIndex] = useState(0);
  const player = useRef<HTMLVideoElement>(null);
  const reel = reels[index];

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [index]);

  function signal(play: boolean) {
    window.dispatchEvent(new Event(play ? "portfolio-video-play" : "portfolio-video-stop"));
  }

  return (
    <section className="work-reels" id="selected-reels" aria-labelledby="reel-title">
      <div>
        <div className="section-label">Short-form portfolio samples</div>
        <h3 id="reel-title">Inside the cut.</h3>
        <p>Three ways to hold attention. Pick a reel to see the choice behind it.</p>
        <div className="reel-choices" aria-label="Choose a reel" role="group">
          {reels.map((item, i) => (
            <button type="button" key={item.id} aria-pressed={index === i} onClick={() => {
              if (i !== index) {
                player.current?.pause();
                setIndex(i);
              }
            }}>
              <img src={item.poster} width="40" height="54" loading="lazy" alt="" />
              {item.title}
            </button>
          ))}
        </div>
      </div>
      <figure aria-live="polite">
        <video ref={player} key={reel.id} controls playsInline preload="metadata" poster={reel.poster}
          src={reel.video} aria-label={reel.title} onPlay={() => signal(true)}
          onPause={() => signal(false)} onEnded={() => signal(false)} />
        <figcaption>{reel.note}</figcaption>
      </figure>
    </section>
  );
}
