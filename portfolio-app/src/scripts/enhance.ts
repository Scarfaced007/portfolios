/**
 * Progressive enhancement, one file, no framework.
 * Every feature here is opt-in: the page is complete and readable
 * with this script blocked.
 */

declare global {
  interface Window {
    __enhanced?: boolean;
  }
}

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- reveal on scroll ---------- */
function initReveal() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!nodes.length) return;

  if (!("IntersectionObserver" in window) || prefersReduced) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  nodes.forEach((n) => io.observe(n));

  // Safety net: never leave content invisible if the observer misfires.
  window.setTimeout(() => nodes.forEach((n) => n.classList.add("is-visible")), 2600);
}

/* ---------- count-up metrics ---------- */
function initCounters() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-count-to]");
  if (!nodes.length || prefersReduced) return;

  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.countTo ?? "0");
    const decimals = Number(el.dataset.decimals ?? "0");
    const prefix = el.dataset.prefix ?? "";
    const suffix = el.dataset.suffix ?? "";
    const final = `${prefix}${to.toFixed(decimals)}${suffix}`;
    const duration = 1400;

    // A paused tab or a throttled rAF must never leave a number at zero:
    // whatever happens to the animation, the true value lands.
    window.setTimeout(() => {
      el.textContent = final;
    }, duration + 250);

    let start: number | null = null;
    const frame = (now: number) => {
      if (start === null) start = now;
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${prefix}${(to * eased).toFixed(decimals)}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = final;
    };
    requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        run(entry.target as HTMLElement);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  nodes.forEach((n) => io.observe(n));
}

/* ---------- read progress ---------- */
function initProgress() {
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  if (!bar) return;
  let queued = false;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? doc.scrollTop / max : 0})`;
    queued = false;
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue, { passive: true });
  update();
}

/* ---------- tabs (WAI-ARIA authoring practices) ---------- */
function initTabs() {
  const groups = document.querySelectorAll<HTMLElement>("[data-tabs]");

  for (const group of groups) {
    const tablist = group.querySelector<HTMLElement>('[role="tablist"]');
    if (!tablist) continue;
    const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = tabs.map((tab) => {
      const id = tab.getAttribute("aria-controls");
      return id ? document.getElementById(id) : null;
    });
    if (!tabs.length) continue;

    const select = (index: number, focus = true) => {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[i]?.toggleAttribute("hidden", !selected);
      });
      if (focus) tabs[index]?.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      tab.addEventListener("keydown", (event) => {
        const last = tabs.length - 1;
        const keys: Record<string, number> = {
          ArrowRight: i === last ? 0 : i + 1,
          ArrowLeft: i === 0 ? last : i - 1,
          Home: 0,
          End: last,
        };
        const next = keys[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(next);
      });
    });

    // Normalise initial state so only the selected panel is visible.
    const initial = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    select(initial < 0 ? 0 : initial, false);
  }
}

/* ---------- mobile nav disclosure ---------- */
function initDisclosure() {
  const menus = document.querySelectorAll<HTMLDetailsElement>("header details");
  if (!menus.length) return;

  // Native <details> is keyboard- and screen-reader-operable on its own; we
  // only add the behaviours users expect from a menu: close on navigation,
  // close on Escape, close on outside click.
  for (const menu of menus) {
    menu.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => menu.removeAttribute("open")),
    );
    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        menu.removeAttribute("open");
        menu.querySelector("summary")?.focus();
      }
    });
    document.addEventListener("pointerdown", (event) => {
      if (!menu.open) return;
      if (!menu.contains(event.target as Node)) menu.removeAttribute("open");
    });
  }
}

/* ---------- table of contents (case studies) ---------- */
function initToc() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const targets = links
    .map((link) => document.getElementById(link.dataset.tocLink ?? ""))
    .filter((el): el is HTMLElement => Boolean(el));
  if (!targets.length) return;

  const setCurrent = (id: string) => {
    for (const link of links) {
      const on = link.dataset.tocLink === id;
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };

  // rootMargin biases the "current" section to whatever is just under the
  // header, which is what a reader is actually looking at.
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setCurrent(visible.target.id);
    },
    { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
  );

  targets.forEach((t) => io.observe(t));
  setCurrent(targets[0]!.id);
}

/* ---------- before/after drag comparison ---------- */
function initCompare() {
  const root = document.querySelector<HTMLElement>("[data-compare]");
  const slider = root?.querySelector<HTMLInputElement>('input[type="range"]');
  if (!root || !slider) return;

  const apply = () => root.style.setProperty("--pos", `${slider.value}%`);
  slider.addEventListener("input", apply);
  apply();
}

/* ---------- go ---------- */
function boot(): void {
  window.__enhanced = true;
  initReveal();
  initCounters();
  initProgress();
  initTabs();
  initDisclosure();
  initToc();
  initCompare();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}

export {};
