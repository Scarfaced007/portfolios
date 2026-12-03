import { defineCollection, experienceSchema, researchSchema, metricSchema } from "./schema";

/**
 * Career history. Each role carries its own narrative "hook" plus tabbed
 * detail panels — the tabs keep a dense internship from being a wall of text.
 */
export const experience = defineCollection(experienceSchema, [
  {
    id: "toyota",
    role: "Software Development Intern",
    company: "Toyota Industries Corporation",
    location: "Takahama, Aichi, Japan",
    period: "May–Jul 2026",
    order: 1,
    hook: "Anomalous autonomous vehicles give an operator seconds, not menus. I built what they see in those seconds.",
    caseSlug: "toyota-hmi",
    tabs: [
      {
        label: "Safety alerts",
        body: "Designed the safety-critical popup alerts that surface an autonomy fault to a human operator — one glance, one decision, one clear path to a safe stop. The interface cut fatal-mishap risk by up to 50%.",
        tags: ["HMI design", "Unit testing", "Autonomous vehicles"],
        visual: "hmi-alert",
      },
      {
        label: "Gateway",
        body: "Built the backend gateway bridging the HMI to core vehicle control — a single contract between two systems that must never disagree, backed by unit tests on every message boundary.",
        tags: ["Backend", "Contracts", "Unit testing"],
        visual: "gateway",
      },
      {
        label: "NATS migration",
        body: "Led the WCS release migration from a legacy REST architecture to low-latency NATS. Same payloads, ~13× faster round trip, strict coding standards, +15% development efficiency.",
        tags: ["NATS", "REST", "Messaging"],
        visual: "latency",
      },
    ],
  },
  {
    id: "happypot",
    role: "Front-End Development Intern",
    company: "Happypot Garden Pvt. Ltd.",
    location: "Jhansi, India",
    period: "Sep–Nov 2023",
    order: 2,
    hook: "A small business with a site that leaked users. I rebuilt the interfaces behind real tests, and the numbers moved.",
    tabs: [
      {
        label: "Rebuild",
        body: "Rebuilt the product interfaces in ReactJS + Bootstrap with full unit-test coverage. Result: +20% engagement, −25% UI bugs, +15% team velocity through streamlined workflows.",
        tags: ["ReactJS", "Bootstrap", "Vitest / Jest"],
        visual: "ui-mock",
      },
    ],
  },
]);

export const research = defineCollection(researchSchema, [
  {
    id: "embedding-compression",
    title: "Sanskrit–English Embedding Compression",
    org: "IIT Jodhpur",
    period: "Feb–Mar 2026",
    order: 1,
    hook: "We shrank a Sanskrit model 6× — without losing the poems.",
    caseSlug: "sanskrit-embeddings",
    body: "A custom PyTorch MLP with GELU activations and LayerNorm compresses paraphrase-multilingual-MiniLM-L12-v2 from 384 to 64 dimensions via negative sampling. Cross-lingual alignment held at 0.7881 average cosine similarity despite 80%+ compression, stress-tested on archaic vocabulary and Devanagari code-mixing, visualised with 2D t-SNE.",
    tags: ["PyTorch", "NLP", "Transformers", "t-SNE"],
    visual: "embedding",
    links: [],
  },
  {
    id: "deepfake-detection",
    title: "Deepfake Detection Tool",
    org: "Independent",
    period: "2023–2024",
    order: 2,
    hook: "Telling synthetic faces from real ones, frame by frame.",
    body: "A deep-learning detector that classifies AI-synthesised media across image and video inputs.",
    tags: ["Python", "Computer vision", "Deep learning"],
    visual: "deepfake",
    links: [
      { label: "Video repo", href: "https://github.com/Scarfaced007/Deepfake-Video-Detection" },
      { label: "Image repo", href: "https://github.com/Scarfaced007/Deepfake-Image-Detection" },
    ],
  },
]);

/** Hero metrics — outcomes only. No GPA, no problem counts. */
export const heroMetrics = Object.freeze([
  metricSchema.parse({
    value: "−50%",
    countTo: 50,
    prefix: "−",
    suffix: "%",
    label: "Fatal-mishap risk · Toyota HMI",
  }),
  metricSchema.parse({
    value: "6×",
    countTo: 6,
    suffix: "×",
    label: "Smaller NLP model, meaning intact",
  }),
  metricSchema.parse({
    value: "13×",
    countTo: 13,
    suffix: "×",
    label: "Faster protocol · REST → NATS",
  }),
  metricSchema.parse({
    value: "+20%",
    countTo: 20,
    prefix: "+",
    suffix: "%",
    label: "User engagement · shipped UI",
  }),
]);
