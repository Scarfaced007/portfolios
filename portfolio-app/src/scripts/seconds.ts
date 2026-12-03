/**
 * Scroll-scrubbed "two seconds" timeline.
 *
 * The section is 260vh tall; the sticky inner column holds still while the
 * scroll distance maps 1:1 onto the clock. Everything is derived from one
 * number (progress 0..1), so there is no animation state to get out of sync.
 *
 * Deliberately not an autoplay video: the visitor sets the pace, it can be
 * scrolled past in a second, and reduced-motion users get the final state
 * immediately rather than a frozen first frame.
 */

const section = document.querySelector<HTMLElement>("[data-seconds]");
const bar = document.querySelector<HTMLElement>("[data-seconds-bar]");
const clock = document.querySelector<HTMLElement>("[data-seconds-clock]");
const caption = document.querySelector<HTMLElement>("[data-seconds-caption]");
const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-stage-layer]"));
const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));

const TOTAL_SECONDS = 2;

/** Each beat: where it starts in the two seconds, and what it says. */
const BEATS = [
  {
    layer: "calm",
    at: 0,
    caption: "Nominal. The vehicle is doing what the map expects.",
  },
  {
    layer: "fault",
    at: 0.4,
    caption: "Something disagrees with the map. The control system already knows — the operator doesn't.",
  },
  {
    layer: "alert",
    at: 0.9,
    caption: "The alert I designed takes the screen. One colour, one word, one action: acknowledge.",
  },
  {
    layer: "safe",
    at: 1.6,
    caption: "Stopped and acknowledged. Two seconds, and nobody had to read a menu.",
  },
] as const;

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (section && clock) {
  let activeBeat = -1;

  /** Paint one frame for a progress value in 0..1 (no rAF: scroll-driven). */
  const paint = (progress: number) => {
    const t = progress * TOTAL_SECONDS;

    clock.innerHTML = `${t.toFixed(2)}<span class="text-[color:var(--color-onblack-faint)]">s</span>`;
    if (bar) bar.style.transform = `scaleX(${progress})`;

    // highest beat we've passed
    let beat = 0;
    for (let i = 0; i < BEATS.length; i += 1) {
      if (t >= BEATS[i]!.at) beat = i;
    }

    if (beat !== activeBeat) {
      activeBeat = beat;
      const target = BEATS[beat]!;
      for (const layer of layers) {
        layer.style.opacity = layer.dataset.stageLayer === target.layer ? "1" : "0";
      }
      for (const step of steps) {
        step.dataset.on = String(Number(step.dataset.step) <= beat);
      }
      if (caption) caption.textContent = target.caption;
    }
  };

  if (reduced) {
    // No scrub: show the resolved state, which is the useful one.
    paint(1);
    section.classList.add("is-static");
  } else {
    let queued = false;

    const measure = () => {
      queued = false;
      const rect = section.getBoundingClientRect();
      // Progress through the section's scrollable distance, 0 at the moment
      // its top hits the viewport top, 1 when its bottom does.
      const span = rect.height - window.innerHeight;
      if (span <= 0) {
        paint(rect.top <= 0 ? 1 : 0);
        return;
      }
      const progress = Math.min(Math.max(-rect.top / span, 0), 1);
      paint(progress);
    };

    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };

    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue, { passive: true });
    measure();
  }
}

export {};
