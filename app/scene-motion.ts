import { measureLaptop, turnLaptop } from "./laptop-motion";

function between(x: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (x - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function animateScene(host: HTMLElement, view: HTMLElement, title: HTMLElement,
  visible: (v: boolean) => void, active: (v: boolean) => void, warm: () => void) {
  const person = view.querySelector<HTMLElement>(".person")!;
  const desk = view.querySelector<HTMLElement>(".desk")!;
  const laptop = view.querySelector<HTMLElement>(".laptop")!;
  const rig = view.querySelector<HTMLElement>(".device-rig")!;
  const cord = view.querySelector<SVGPathElement>(".phone-cord path")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0, disposed = false, dirty = true, last = -1, warmed = false;
  let start = 0, travel = 1, height = 0, pointerX = 0, pointerY = 0;
  let isActive = false, heroVisible = true;
  let pose: ReturnType<typeof measureLaptop>;
  let px = 0, py = 0, pw = 0, ph = 0, dx = 0, dy = 0, dw = 0, dh = 0;

  function measure() {
    const s = view.getBoundingClientRect(), h = host.getBoundingClientRect();
    const a = person.getBoundingClientRect(), b = desk.getBoundingClientRect();
    start = h.top + window.scrollY;
    height = s.height;
    travel = Math.max(1, h.height - height);
    pose = measureLaptop(view, person, laptop);
    px = a.left - s.left; py = a.top - s.top; pw = a.width; ph = a.height;
    dx = b.left - s.left; dy = b.top - s.top; dw = b.width; dh = b.height;
    title.style.setProperty("--fit", String(Math.min(1, title.parentElement!.clientWidth / Math.max(1, title.scrollWidth))));
    dirty = false;
  }

  function draw() {
    frame = 0;
    if (disposed) return;
    if (dirty) { measure(); last = -1; }
    const y = window.scrollY - start;
    const p = Math.min(1, Math.max(0, y / travel));
    const watching = p >= .965 && y < travel + height * .38 && !document.hidden;
    if (watching !== isActive) { isActive = watching; active(watching); }
    if (!warmed && p >= .64 && y <= travel + height * .38) { warmed = true; warm(); }
    if (p === last) return;
    last = p;
    const moving = !reduced.matches;
    const blend = between(p, .05, .135);
    const turn = moving ? between(p, .128, .88) : 1;
    const fade = between(p, .16, .425);
    const cam = moving ? between(p, .135, .62) : 0;
    const tx = -cam * pw * .62, ty = cam * ph * .06;
    const deskX = -cam * dw * .86, deskY = cam * dh * .25;
    if (fade === 1 && !view.hasAttribute("data-portrait-away")) view.setAttribute("data-portrait-away", "");
    else if (fade < 1 && view.hasAttribute("data-portrait-away")) view.removeAttribute("data-portrait-away");
    const st = view.style;
    st.setProperty("--title-exit", String(between(p, 0, .32)));
    st.setProperty("--cam", String(cam));
    st.setProperty("--person-out", String(fade));
    st.setProperty("--handoff", String(moving ? blend : between(p, .36, .57)));
    st.setProperty("--screen-on", String(between(p, .80, .965)));
    st.setProperty("--body-x", tx + "px"); st.setProperty("--body-y", ty + "px");
    st.setProperty("--desk-x", deskX + "px"); st.setProperty("--desk-y", deskY + "px");
    st.setProperty("--mx", String(pointerX)); st.setProperty("--my", String(pointerY));
    turnLaptop(rig, pose, turn);
    if (p < .425) {
      const x = px + tx, y = py + ph * .78 + ty;
      const ex = dx + dw * .90 + deskX, ey = dy + dh * .33 + deskY;
      cord.setAttribute("d", `M ${x} ${y} C ${x - 18} ${y + 38}, ${ex + 32} ${ey + 35}, ${ex} ${ey}`);
    }
    if (heroVisible !== (p < .22)) { heroVisible = p < .22; visible(heroVisible); }
  }
  function schedule() { if (!disposed && !frame) frame = requestAnimationFrame(draw); }
  function resize() { dirty = true; schedule(); }
  function mouse(e: PointerEvent) {
    if (e.pointerType !== "mouse" || reduced.matches || last > .13) return;
    pointerX = e.clientX / window.innerWidth - .5; pointerY = e.clientY / height - .5;
    last = -1; schedule();
  }
  const obs = new ResizeObserver(resize);
  [host, view, person, desk, laptop].forEach(el => obs.observe(el));
  document.fonts?.ready.then(resize);
  window.addEventListener("scroll", schedule, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  view.addEventListener("pointermove", mouse, { passive: true });
  reduced.addEventListener("change", resize);
  draw();
  return () => {
    disposed = true; cancelAnimationFrame(frame); obs.disconnect();
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("visibilitychange", schedule);
    view.removeEventListener("pointermove", mouse);
    reduced.removeEventListener("change", resize);
  };
}
