// resources/scripts/blocks/striveAdopters.js
// One bar, played once when it comes into view:
// 1. purple fills the whole bar: "nearly 1,800 tried a solution" (June 2026);
// 2. the purple springs back to the share that kept using a solution, overshooting a little;
// 3. as it lands it squashes slightly, two rings spread from it, and "850+" pops in.

const ADOPTER_SHARE = 857 / 1758; // exact share sets where the fill lands; readers see rounded labels
const TIMING = {fillIn: 500, hold: 1100, retract: 1500, ripple: 1100}; // ms

const clamp = (v) => Math.min(1, Math.max(0, v));
const easeOut = (p) => 1 - Math.pow(1 - p, 3);
const easeOutBack = (p) => 1 + 2.9 * Math.pow(p - 1, 3) + 1.9 * Math.pow(p - 1, 2);
// Damped spring from 0 to 1: dips past the target once, then settles
const spring = (p) => (p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(2.4 * Math.PI * p));
const pulse = (p) => (p <= 0 || p >= 1 ? 0 : Math.sin(Math.PI * p));

export default () => ({
  share: ADOPTER_SHARE * 100,
  front: ADOPTER_SHARE * 100, // fill width in percent of the bar
  squash: 0,
  ripple: 1, // 0 to 1 while the rings spread; 1 means done
  triedOpacity: 0,
  keptOpacity: 1,
  keptScale: 1,

  init() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return; // final state as set above
    this.front = 0;
    this.keptOpacity = 0;
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer.disconnect();
      this.play();
    }, {threshold: 0.6});
    this.observer.observe(this.$refs.bar);
  },

  destroy() {
    if (this.observer) this.observer.disconnect();
    cancelAnimationFrame(this.frame);
  },

  play() {
    const start = performance.now();
    const retractStart = TIMING.fillIn + TIMING.hold;
    const end = retractStart + TIMING.retract + TIMING.ripple;
    const tick = (now) => {
      const t = now - start;
      if (t < retractStart) {
        // Fill the whole bar, then hold on "nearly 1,800 tried"
        this.front = 100 * easeOut(clamp(t / TIMING.fillIn));
        this.triedOpacity = easeOut(clamp((t - 150) / 400));
      } else {
        const p = clamp((t - retractStart) / TIMING.retract);
        this.front = 100 - (100 - this.share) * spring(p);
        this.triedOpacity = 1 - clamp(p / 0.25);
        // Landing: squash, rings, and the new figure pops in
        const land = clamp((p - 0.3) / 0.45);
        this.squash = pulse(land);
        this.ripple = clamp((t - retractStart - TIMING.retract * 0.35) / TIMING.ripple);
        const pop = clamp((p - 0.3) / 0.5);
        this.keptOpacity = clamp(pop * 1.6);
        this.keptScale = 0.8 + 0.2 * easeOutBack(pop);
      }
      if (t < end) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  },

  // Two rings, the second trailing the first
  ring(offset) {
    const r = clamp((this.ripple - offset) / (1 - offset));
    const visible = this.ripple > offset && this.ripple < 1;
    return `width:${this.share}%;transform:scale(${1 + 0.1 * r});opacity:${visible ? 0.7 * (1 - r) : 0}`;
  },
});
