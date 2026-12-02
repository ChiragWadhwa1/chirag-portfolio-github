"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  Menu,
  X,
} from "lucide-react";
import PhoneCord from "./phone-cord";
import Entrance from "./entrance";
import GestureGuide from "./gesture-guide";
import ZoomVideo from "./zoom-video";
import { brand, projects } from "../src/data/studio";

const pad = (n: number) => String(n).padStart(2, "0");
const fraction = (x: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (x - a) / (b - a)));
const ease = (x: number) => x * x * (3 - 2 * x);
const clock = (v: number) => Math.floor(v / 60) + ":" + pad(Math.floor(v % 60));

function Badge() {
  const frame = useRef<HTMLDivElement>(null);
  return (
    <div className="badge-drop">
      <div
        className="badge-swing"
        ref={frame}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" && e.buttons === 1) {
            const r = e.currentTarget.getBoundingClientRect();
            frame.current?.style.setProperty(
              "--tilt",
              Math.max(-12, Math.min(12, (r.left + r.width / 2 - e.clientX) * 0.12)) +
                "deg"
            );
          }
        }}
        onPointerUp={() => frame.current?.style.removeProperty("--tilt")}
        onPointerLeave={() => frame.current?.style.removeProperty("--tilt")}
      >
        <div className="strap" />
        <div className="clasp" />
        <div className="holder">
          <div className="badge-slot" />
          <div className="badge-paper">
            <div className="badge-top">
              <strong>{brand.name}</strong>
              <span>CREATIVE ID</span>
            </div>
            <h3>
              CREATIVE
              <br />
              DIRECTOR CARD
            </h3>
            <div className="badge-person">
              <img src={brand.portrait} alt="Chirag Wadhwa" />
              <div>
                <small>NAME</small>
                <b>{brand.founder.toUpperCase()}</b>
                <small>ROLE</small>
                <span>
                  VIDEO EDITOR //
                  <br />
                  MOTION DESIGNER
                </span>
              </div>
            </div>
            <div className="id-line">
              <span>FOCUS</span>
              <b>VIDEO EDITING</b>
            </div>
            <div className="id-line">
              <span>SPECIALITY</span>
              <b>PODCASTS &amp; SHORT-FORM</b>
            </div>
            <div className="id-line">
              <span>LOCATION</span>
              <b>{brand.location.toUpperCase()}</b>
            </div>
            <div className="barcode" />
            <div className="badge-contact">VIDEO EDITING // MOTION DESIGN</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Scene() {
  const wrap = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    word = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(false),
    [menu, setMenu] = useState(false);

  useEffect(() => {
    const host = wrap.current!,
      view = stage.current!,
      title = word.current!,
      rm = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const r = host.getBoundingClientRect(),
        h = view.offsetHeight;
      const p = fraction(-r.top, 0, r.height - h);
      const exit = ease(fraction(p, 0, 0.32)),
        camera = ease(fraction(p, 0.08, 0.79)),
        turn = ease(fraction(p, 0.35, 0.9)),
        screen = ease(fraction(p, 0.87, 0.985));
      const st = view.style;
      view
        .querySelector("feDisplacementMap")
        ?.setAttribute("scale", String(rm.matches ? 0 : ease(fraction(p, 0.05, 0.28)) * 0.055));
      st.setProperty("--title-exit", String(exit));
      st.setProperty("--cam", String(rm.matches ? 0 : camera));
      st.setProperty("--person-out", String(ease(fraction(p, 0.27, 0.6))));
      st.setProperty("--device-in", String(ease(fraction(p, 0.33, 0.55))));
      st.setProperty("--turn", String(rm.matches ? 1 : turn));
      st.setProperty("--screen-on", String(screen));
      setActive(p >= 0.965 && r.bottom > h * 0.62 && document.visibilityState === "visible");
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      title.style.setProperty("--fit", String((view.clientWidth * 0.952) / title.offsetWidth));
      schedule();
    }

    function mouse(e: PointerEvent) {
      if (rm.matches || e.pointerType !== "mouse") return;
      const b = view.getBoundingClientRect();
      view.style.setProperty("--mx", String(e.clientX / b.width - 0.5));
      view.style.setProperty("--my", String((e.clientY - b.top) / b.height - 0.5));
    }

    const obs = new ResizeObserver(measure);
    obs.observe(view);
    obs.observe(title);
    document.fonts.ready.then(measure);
    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    view.addEventListener("pointermove", mouse);
    rm.addEventListener("change", schedule);
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      view.removeEventListener("pointermove", mouse);
      rm.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function navigate() {
    setMenu(false);
  }

  return (
    <section className="sequence" ref={wrap} id="top" aria-label="Studio and portfolio">
      <div id="portfolio" className="portfolio-anchor" />
      <div className="stage" ref={stage}>
        <Entrance />
        <div className="light" />
        <div className="grain" />
        <header>
          <div className="nav-desktop left">
            <a href="#studio">about me</a>
            <a href="#portfolio">portfolio</a>
          </div>
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="mobile-links"
          >
            {menu ? <X size={15} /> : <Menu size={15} />} menu
          </button>
          <div className="topmark" aria-hidden="true">
            {brand.name}
          </div>
          <div className="nav-desktop right">
            <a href="#contacts">contacts</a>
            <a href="#inquiry">
              discuss a project <ArrowUpRight size={13} />
            </a>
          </div>
          <a className="mobile-discuss" href="#inquiry">
            discuss a project <ArrowUpRight size={13} />
          </a>
          {menu && (
            <nav id="mobile-links">
              {[
                ["about me", "studio"],
                ["portfolio", "portfolio"],
                ["contacts", "contacts"],
              ].map(([label, id]) => (
                <a key={id} href={"#" + id} onClick={navigate}>
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>
        <div className="mast">
          <h1 ref={word}>{brand.name}</h1>
        </div>
        <div className="script-wrap">
          <div className="script">video editor &amp; motion designer</div>
        </div>
        <div className="tagline">
          <span className="tagrule" />
          <p>
            Focus is the
            <br />
            <i>new Currency.</i>
          </p>
        </div>
        <div className="desk">
          <img
            src={brand.desk}
            alt="Vintage office desk with a telephone, folders and a coffee mug"
            fetchPriority="high"
          />
        </div>
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <defs>
            <filter
              id="portrait-nod"
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
              primitiveUnits="objectBoundingBox"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                x="0"
                y="0"
                width="1"
                height="1"
                preserveAspectRatio="none"
                href={
                  "data:image/svg+xml," +
                  encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" width="1030" height="1527"><defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="rgb(128,0,128)"/><stop offset=".27" stop-color="rgb(128,128,128)"/><stop offset="1" stop-color="rgb(128,128,128)"/></linearGradient></defs><rect width="1030" height="1527" fill="url(#g)"/></svg>'
                  )
                }
                result="nod-map"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="nod-map"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
        <div className="person">
          <img
            className="portrait-natural"
            src={brand.hero}
            alt="Chirag Wadhwa holding a telephone receiver and a silver laptop"
            fetchPriority="high"
          />
        </div>
        <PhoneCord />
        <Badge />
        <Portfolio active={active} />
        <div className="rail">
          <span className="scene-index">
            <i /> <b>{active ? "02" : "01"}</b>
            <span>/ 02</span>
            <strong>{active ? "Portfolio" : "Studio"}</strong>
          </span>
          {active ? (
            <a className="enter" href="#studio">
              <ArrowDown size={14} /> ABOUT ME
            </a>
          ) : (
            <a className="enter" href="#portfolio">
              <ArrowDown size={14} /> SCROLL INTO THE WORK
            </a>
          )}
          <span className="locale">AVAILABLE WORLDWIDE</span>
        </div>
      </div>
    </section>
  );
}

function Portfolio({ active }: { active: boolean }) {
  const [guide, setGuide] = useState(false);
  const guideShown = useRef(false);
  const pinchDistance = useRef(0);
  const blobCache = useRef>(new Map());
  const [idx, setIdx] = useState(0),
    [activeSrc, setActiveSrc] = useState(() => projects[0].video),
    [loaded, setLoaded] = useState(false),
    [changing, setChanging] = useState(false),
    [failure, setFailure] = useState(false),
    [mounted, setMounted] = useState(false),
    [playing, setPlaying] = useState(false),
    [mute, setMute] = useState(false),
    [time, setTime] = useState(0),
    [duration, setDuration] = useState(0),
    [expanded, setExpanded] = useState(false);

  const media = useRef<HTMLVideoElement>(null),
    large = useRef<HTMLDialogElement>(null),
    bigVideo = useRef<HTMLVideoElement>(null),
    swipe = useRef({ x: 0, y: 0 }),
    suppressClick = useRef(false),
    switchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const project = projects[idx];

  // Clean up created blob URLs on unmount
  useEffect(() => {
    const cache = blobCache.current;
    return () => {
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, []);

  // Preload the first video while the visitor is still on the hero section
  useEffect(() => {
    if (mounted) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    const firstUrl = projects[0]?.video;
    if (!firstUrl || blobCache.current.has(firstUrl)) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(firstUrl, { signal: controller.signal });
        if (!res.ok) return;
        const blob = await res.blob();
        if (!controller.signal.aborted && !blobCache.current.has(firstUrl)) {
          blobCache.current.set(firstUrl, URL.createObjectURL(blob));
        }
      } catch {
        // Ignore abort/network errors; video will stream directly
      }
    }, 1200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [mounted]);

  useEffect(() => {
    if (active && !guideShown.current) {
      guideShown.current = true;
      setGuide(true);
    }
  }, [active]);

  useEffect(() => {
    if (active && !mounted) {
      setActiveSrc(blobCache.current.get(projects[idx].video) ?? projects[idx].video);
      setMounted(true);
    }
  }, [active, mounted, idx]);

  useEffect(() => {
    const v = media.current;
    if (v && v.readyState >= 3) {
      setLoaded(true);
    }
  }, [idx, activeSrc, mounted]);

  useEffect(() => {
    const v = media.current;
    if (!v) return;
    if (active && loaded && !changing && !expanded && !guide) {
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, loaded, changing, expanded, guide]);

  useEffect(() => () => clearTimeout(switchTimer.current), []);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function visibility() {
      if (document.hidden) bigVideo.current?.pause();
    }
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [expanded]);

  function change(delta: number) {
    if (changing || expanded || idx + delta < 0 || idx + delta >= projects.length) return;
    const nextIdx = idx + delta;
    setGuide(false);
    setChanging(true);
    media.current?.pause();
    switchTimer.current = setTimeout(() => {
      setLoaded(false);
      setFailure(false);
      setTime(0);
      setDuration(0);
      setMute(false);
      setActiveSrc(blobCache.current.get(projects[nextIdx].video) ?? projects[nextIdx].video);
      setIdx(nextIdx);
      setChanging(false);
    }, 240);
  }

  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        !active ||
        expanded ||
        e.altKey ||
        e.ctrlKey ||
        /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement)?.tagName)
      ) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        change(e.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });

  // Sequentially preload the next two edits (and previous edit) into memory
  useEffect(() => {
    if (!active || !loaded) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;

    const queue = [idx + 1, idx + 2, idx - 1]
      .filter((i) => i >= 0 && i < projects.length)
      .map((i) => projects[i].video)
      .filter((url) => !blobCache.current.has(url));

    if (!queue.length) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      for (const url of queue) {
        if (controller.signal.aborted || blobCache.current.has(url)) continue;
        try {
          const res = await fetch(url, { signal: controller.signal });
          if (!res.ok) continue;
          const blob = await res.blob();
          if (!controller.signal.aborted && !blobCache.current.has(url)) {
            blobCache.current.set(url, URL.createObjectURL(blob));
          }
        } catch {
          if (controller.signal.aborted) break;
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [idx, active, loaded]);

  useEffect(() => {
    if (!active || expanded) return;
    const stage = media.current?.closest(".stage");
    if (!stage) return;
    let multiTouch = false;

    function start(event: Event) {
      const e = event as TouchEvent,
        t = e.touches[0];
      multiTouch = e.touches.length > 1;
      swipe.current = { x: t.clientX, y: t.clientY };
      suppressClick.current = false;
      if (e.touches.length === 2 && (e.target as HTMLElement).closest(".expand-hit")) {
        pinchDistance.current = Math.hypot(
          t.clientX - e.touches[1].clientX,
          t.clientY - e.touches[1].clientY
        );
      }
    }

    function move(event: Event) {
      const e = event as TouchEvent;
      if (e.touches.length !== 2 || !pinchDistance.current) return;
      e.preventDefault();
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      if (distance / pinchDistance.current > 1.18) {
        pinchDistance.current = 0;
        setGuide(false);
        enlarge();
      }
    }

    function end(event: Event) {
      const e = event as TouchEvent;
      pinchDistance.current = 0;
      if (multiTouch) {
        suppressClick.current = true;
        return;
      }
      if ((e.target as HTMLElement)?.closest("input, .player-bar, .edit-nav,header,.gesture-guide")) {
        return;
      }
      const dx = e.changedTouches[0].clientX - swipe.current.x,
        dy = e.changedTouches[0].clientY - swipe.current.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        suppressClick.current = true;
        setGuide(false);
        change(dx < 0 ? 1 : -1);
      }
    }

    function cancel() {
      pinchDistance.current = 0;
      multiTouch = true;
    }

    stage.addEventListener("touchstart", start, { passive: true });
    stage.addEventListener("touchmove", move, { passive: false });
    stage.addEventListener("touchend", end, { passive: true });
    stage.addEventListener("touchcancel", cancel);
    return () => {
      stage.removeEventListener("touchstart", start);
      stage.removeEventListener("touchmove", move);
      stage.removeEventListener("touchend", end);
      stage.removeEventListener("touchcancel", cancel);
    };
  }, [active, expanded, idx, changing, mounted]);

  function enlarge() {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!active) return;
    setGuide(false);
    media.current?.pause();
    setExpanded(true);
    large.current?.showModal();
  }

  function closeLarge() {
    const big = bigVideo.current,
      v = media.current;
    if (big && v) {
      v.currentTime = big.currentTime;
      setMute(big.muted);
      big.pause();
    }
    setExpanded(false);
  }

  const panelStyle = { "--poster": 'url("' + project.poster + '")' } as CSSProperties;

  return (
    <>
      <div className="laptop-space" inert={!active}>
        <div className="laptop" style={panelStyle}>
          <div className="lid">
            <div className="lid-back" />
            <div className="lid-front">
              <div className="webcam" />
              <div className="screen">
                {mounted && (
                  <div className={"player " + (changing || !loaded ? " waiting" : "")}>
                    <div className="film-haze" />
                    <video
                      key={project.id}
                      ref={media}
                      preload="auto"
                      playsInline
                      muted={mute}
                      poster={project.poster}
                      src={activeSrc}
                      aria-label={project.title}
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                      onCanPlay={() => setLoaded(true)}
                      onPlay={() => {
                        window.dispatchEvent(new Event("portfolio-video-play"));
                        setPlaying(true);
                      }}
                      onPause={() => {
                        window.dispatchEvent(new Event("portfolio-video-stop"));
                        setPlaying(false);
                      }}
                      onEnded={() => {
                        window.dispatchEvent(new Event("portfolio-video-stop"));
                        setPlaying(false);
                      }}
                      onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                      onError={() => {
                        setFailure(true);
                        setLoaded(false);
                      }}
                    />
                    <button
                      className="expand-hit"
                      aria-label="Open enlarged player"
                      onClick={enlarge}
                    />
                    <div className="player-bar">
                      <button
                        aria-label={playing ? "Pause" : "Play"}
                        onClick={() => {
                          const v = media.current;
                          if (v) {
                            if (v.paused) v.play().catch(() => {});
                            else v.pause();
                          }
                        }}
                      >
                        {playing ? <Pause /> : <Play />}
                      </button>
                      <button
                        type="button"
                        aria-label={mute ? "Unmute" : "Mute"}
                        aria-pressed={mute}
                        onClick={() => setMute(!mute)}
                      >
                        {mute ? <VolumeX /> : <Volume2 />}
                      </button>
                      <span>{clock(time)}</span>
                      <input
                        type="range"
                        aria-label="Video progress"
                        min="0"
                        max={duration || 1}
                        step=".1"
                        value={time}
                        onChange={(e) => {
                          if (media.current) media.current.currentTime = Number(e.target.value);
                        }}
                      />
                      <span>{clock(duration)}</span>
                      <button
                        aria-label="Replay"
                        onClick={() => {
                          if (media.current) {
                            media.current.currentTime = 0;
                            media.current.play().catch(() => {});
                          }
                        }}
                      >
                        <RotateCcw />
                      </button>
                      <button aria-label="Enlarge video" onClick={enlarge}>
                        <Maximize />
                      </button>
                    </div>
                  </div>
                )}
                {mounted && (!loaded || failure) && (
                  <div className="load-state" role="status">
                    {failure ? (
                      <button
                        onClick={() => {
                          setFailure(false);
                          if (activeSrc.startsWith("blob:")) {
                            setActiveSrc(project.video);
                          } else {
                            media.current?.load();
                          }
                        }}
                      >
                        Retry video
                      </button>
                    ) : (
                      "Loading edit…"
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="keyboard">
            <div className="keys" />
            <div className="trackpad" />
          </div>
          <div className="lip" />
          <div className="float-shadow" />
        </div>
      </div>
      <div className="project-ui" inert={!active}>
        {active && guide && <GestureGuide onClose={() => setGuide(false)} />}
        <button className="gesture-help" onClick={() => setGuide(true)}>
          How to watch
        </button>
        <div className={"project-info " + (changing ? "out" : "")} aria-live="polite">
          <small>Selected work</small>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <b>
            {pad(idx + 1)} / {pad(projects.length)}
          </b>
        </div>
        <div className={"project-card " + (changing ? "out" : "")}>
          <span>PORTFOLIO SAMPLE</span>
          <h3>{project.category}</h3>
          <small>{project.techniques.join(" // ")}</small>
          <strong>{brand.name}</strong>
        </div>
        <div className="edit-nav">
          <button disabled={idx === 0 || changing} onClick={() => change(-1)}>
            <i>
              <ArrowLeft />
            </i>
            previous edit
          </button>
          <button disabled={idx === projects.length - 1 || changing} onClick={() => change(1)}>
            next edit
            <i>
              <ArrowRight />
            </i>
          </button>
        </div>
      </div>
      <dialog ref={large} onClose={closeLarge} className="enlarged">
        <div>
          <strong>{project.title}</strong>
          <button aria-label="Close enlarged player" onClick={() => large.current?.close()}>
            <X />
          </button>
        </div>
        {expanded && (
          <ZoomVideo
            video={bigVideo}
            project={{ ...project, video: activeSrc }}
            muted={mute}
            startTime={media.current?.currentTime ?? 0}
          />
        )}
      </dialog>
    </>
  );
}
