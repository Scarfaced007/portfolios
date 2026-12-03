/**
 * /uses — what I actually work with.
 *
 * Every entry here is something I use on real work, not a wishlist. Where a
 * claim is about the cluster I run on, the spec is the institutional one, so
 * it is checkable rather than aspirational.
 */
export const usesIntro =
  "The short version: a Windows machine for writing code, a Linux cluster for running it, and a small number of tools I have used long enough to have opinions about.";

export const usesGroups = [
  {
    title: "Daily machine",
    note: "Where the editing, the browser and the reading happen.",
    items: [
      { label: "OS", value: "Windows 11, with WSL when a tool insists on POSIX" },
      { label: "Editor", value: "VS Code, plus the terminal for anything that touches a cluster" },
      { label: "Shell", value: "bash — git-bash locally, real bash over SSH" },
      { label: "Browser", value: "Chrome, mostly for DevTools rather than for browsing" },
    ],
  },
  {
    title: "Where the models actually run",
    note: "This is the part that matters for research work, and the part most portfolios leave out.",
    items: [
      {
        label: "Cluster",
        value: "IIT Jodhpur HPC — SLURM, accessed over SSH",
      },
      {
        label: "DGX nodes",
        value: "A100 40 GB. Fast, contended, and often drained — scheduling around it is half the job.",
      },
      {
        label: "fat nodes",
        value: "A30 cards on nodes cn21–cn27 — the workhorse queue, where most of my training runs land.",
      },
      {
        label: "Two-GPU limit",
        value: "Login nodes have no GPU, and two GPU jobs per user on the fat partition — so experiments are designed in pairs, not in sweeps.",
      },
    ],
  },
  {
    title: "ML / research",
    note: "Everything below is in the CV because it has shipped something.",
    items: [
      { label: "Core", value: "PyTorch, Hugging Face Transformers, sentence-transformers" },
      { label: "Adjacent", value: "NumPy, Pandas, scikit-learn, OpenCV" },
      { label: "Analysis", value: "t-SNE for embedding structure, sacrebleu for translation quality" },
      { label: "Languages", value: "Python first; C++ when something needs to be fast" },
    ],
  },
  {
    title: "Web",
    note: "This site is built with the same tools I would use for a product.",
    items: [
      { label: "Current", value: "Astro, TypeScript, Tailwind CSS, vanilla JS islands" },
      { label: "Product work", value: "React, Bootstrap, Node.js, FastAPI" },
      { label: "Testing", value: "Vitest / Jest — written at seams, not for coverage numbers" },
      { label: "Data", value: "PostgreSQL, MySQL, and NATS when the transport is the bottleneck" },
    ],
  },
  {
    title: "3D / immersive",
    note: "The M.Tech is AR/VR; this is the toolkit from it.",
    items: [
      { label: "Engine", value: "Unity with C#" },
      { label: "Modelling", value: "Blender, AutoCAD" },
      { label: "2D", value: "Krita for texture and sprite work" },
      { label: "Not used here", value: "three.js — I removed it from this site deliberately" },
    ],
  },
  {
    title: "How I work",
    note: "Less tooling, more method.",
    items: [
      { label: "Metrics first", value: "Choose the metric before the model, so the result cannot flatter the method" },
      { label: "Tests at seams", value: "Test where two systems disagree, not where code is easy to test" },
      { label: "Reproducible", value: "Pinned environments, seeded runs, and the exact command in the note" },
      { label: "Written down", value: "If a decision is not written with its trade-off, it will be relitigated" },
    ],
  },
] as const;
