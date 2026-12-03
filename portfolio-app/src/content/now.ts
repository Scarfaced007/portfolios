/**
 * The "Now" block.
 *
 * Keep it short, specific and dated. If it is more than a month old, update it
 * or delete the section — a stale "now" is worse than none. This file is the
 * single place to edit it.
 */
export const now = {
  /** Machine-readable date of the last edit. */
  updated: "2026-11-21",
  updatedLabel: "November 2026",
  headline:
    "Second year of the M.Tech at IIT Jodhpur, working on multilingual machine translation for Indic languages that the big models still handle badly.",
  items: [
    "Fine-tuning IndicTrans2 for English → Tamil, Gujarati and Hindi, measuring against the 320M baseline rather than against vibes.",
    "Testing whether FFN adapters with gating can add languages without the forgetting that plain LoRA caused.",
    "Running the experiments on the institute's DGX and A100 nodes, which is its own education in scheduling and patience.",
    "Reading: CIAT, DistilWhisper, SixT+ and Letz Translate — looking for a way to add a language without retraining everything.",
  ],
} as const;
