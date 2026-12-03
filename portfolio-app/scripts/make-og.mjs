/**
 * Generate one OG image per page so shared links show the right title.
 *
 * Portable: all paths derive from import.meta.url, no absolute machine paths.
 * Run with:  node scripts/make-og.mjs
 * Requires Chrome/Edge installed (auto-detected); falls back to CHROME_PATH.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const outDir = path.join(root, "public", "og");
const template = path.join(here, "og-template.html");

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to a Chromium binary.");
  process.exit(1);
}

/** Cards are data, so a new note/case automatically gets its own image. */
const cards = [
  {
    file: "home.png",
    q: {
      kicker: "SHASHANK KUMAR GAUTAM · IIT JODHPUR",
      title: "Interfaces that answer in two seconds.",
      accent: "answer in two seconds.",
      sub: "Safety-critical HMI at Toyota Industries · multilingual AI at IIT Jodhpur",
      tag: "PORTFOLIO",
    },
  },
  {
    file: "uses.png",
    q: { kicker: "USES · NOVEMBER 2026", title: "What I work with.", sub: "Windows workstation · IIT Jodhpur HPC · PyTorch · Astro", tag: "USES" },
  },
  {
    file: "notes.png",
    q: { kicker: "NOTES", title: "What I got wrong, written down.", sub: "Short pieces on evaluation, systems and testing", tag: "NOTES" },
  },
  {
    file: "note-choosing-the-metric.png",
    q: { kicker: "NOTE · MARCH 2026", title: "Choose the metric before the model", sub: "Why cosine similarity beat reconstruction loss", tag: "RESEARCH" },
  },
  {
    file: "note-what-thirteen-times-does-not-tell-you.png",
    q: { kicker: "NOTE · JUNE 2026", title: "What “13× faster” doesn’t tell you", sub: "Ordering, backpressure and delivery semantics", tag: "SYSTEMS" },
  },
  {
    file: "note-tests-at-the-seam.png",
    q: { kicker: "NOTE · SEPTEMBER 2026", title: "Write tests at the seam, not for the badge", sub: "Coverage measures execution, not agreement", tag: "TESTING" },
  },
  {
    file: "case-toyota-hmi.png",
    q: { kicker: "CASE STUDY · TOYOTA INDUSTRIES", title: "Two seconds to stop a self-driving forklift", sub: "One constraint → three decisions → −50% mishap risk", tag: "CASE STUDY" },
  },
  {
    file: "case-sanskrit-embeddings.png",
    q: { kicker: "CASE STUDY · IIT JODHPUR", title: "Shrinking a Sanskrit model 6× without losing the poems", sub: "384 → 64 dimensions · 0.7881 mean cosine", tag: "CASE STUDY" },
  },
];

mkdirSync(outDir, { recursive: true });
const url = pathToFileURL(template).href;

for (const card of cards) {
  const query = new URLSearchParams(card.q).toString();
  const dest = path.join(outDir, card.file);
  const res = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      "--virtual-time-budget=3000",
      `--screenshot=${dest}`,
      `${url}?${query}`,
    ],
    { encoding: "utf8", timeout: 30000 },
  );
  if (res.status !== 0) {
    console.error(`FAILED ${card.file}:`, (res.stderr || "").slice(-300));
    process.exitCode = 1;
  } else {
    console.log("wrote", card.file);
  }
}
