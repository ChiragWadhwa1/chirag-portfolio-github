// Positions are measured in the source portrait's 1030 × 1527 coordinate system.
// The hinge is the pivot for both the sampled back and the live screen.
const portraitWidth = 1030;
const hinge = { x: 847, y: 815 };
const modelWidth = 480;
const initialYaw = -Math.acos(-249 / modelWidth);

export function measureLaptop(stage: HTMLElement, portrait: HTMLElement, target: HTMLElement) {
  const frame = stage.getBoundingClientRect();
  const photo = portrait.getBoundingClientRect();
  const player = target.getBoundingClientRect();
  const unit = photo.width / portraitWidth;
  return {
    dx: photo.left + hinge.x * unit - (player.left + player.width / 2),
    dy: photo.top + hinge.y * unit - player.bottom,
    scale: modelWidth * unit / player.width,
    lift: Math.min(frame.height * .075, 58),
  };
}

export function turnLaptop(rig: HTMLElement, pose: ReturnType<typeof measureLaptop>, t: number) {
  const rest = 1 - t;
  const yaw = initialYaw * rest;
  const scale = pose.scale + (1 - pose.scale) * t;
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  // The portrait is slightly rolled and sees more of the port edge than the deck.
  // Release that skew as the camera settles into the original player framing.
  const values = [
    cos * scale, .1 * rest * scale, -sin * scale, 0,
    -.173 * rest * scale, scale, 0, 0,
    sin * scale, (-.022 * rest + .102 * t) * scale, cos * scale, 0,
    pose.dx * rest, pose.dy * rest - Math.sin(Math.PI * t) * pose.lift, 0, 1,
  ];
  rig.style.setProperty("--rim", (2.8 - 1.8 * t) + "cqw");
  rig.style.transform = 'matrix3d(' + values.join(',') + ')';
}
