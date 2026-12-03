/**
 * Notes — short written pieces about decisions, not tutorials.
 *
 * Body is structured blocks rather than markdown: type-safe, no parser, and it
 * cannot silently render broken HTML. Every note is dated, because an
 * undated technical opinion ages badly.
 */
import { defineCollection, noteSchema } from "./schema";

export const notes = defineCollection(noteSchema, [
  {
    slug: "choosing-the-metric",
    title: "Choose the metric before the model",
    date: "2026-03-02",
    dateLabel: "March 2026",
    readingTime: "3 min",
    summary:
      "On the Sanskrit embedding compression, the most consequential decision was not the architecture. It was deciding that cosine similarity would be the number that mattered.",
    tags: ["Research", "Evaluation"],
    relatedCases: ["sanskrit-embeddings"],
    body: [
      {
        type: "p",
        text: "The obvious way to train a compressor is to minimise reconstruction error: take a 384-dimensional embedding, project it to 64, project it back, and push the output toward the input. It is easy to implement, it converges reliably, and the loss curve looks great.",
      },
      {
        type: "p",
        text: "It is also the wrong objective for this problem, and it took me a while to see why.",
      },
      { type: "h2", text: "Reconstruction is not retrieval" },
      {
        type: "p",
        text: "A multilingual embedding is only useful because a Sanskrit sentence and its English paraphrase land near each other. The task downstream is comparison, not restoration. A compressor can have excellent reconstruction error and still destroy the cross-lingual structure, because the dimensions that carry the alignment signal are a small part of the total variance — and reconstruction error happily spends them.",
      },
      {
        type: "quote",
        text: "If your metric describes the model rather than the task, a good score tells you nothing.",
      },
      {
        type: "p",
        text: "So the metric came first: mean cosine similarity across held-out cross-lingual pairs. That choice then forced the design. Reconstruction would have let me use a linear projection. Cosine on cross-lingual pairs requires bending the space, which is why the compressor is a two-layer MLP with GELU and LayerNorm rather than a PCA.",
      },
      { type: "h2", text: "What the metric could not see" },
      {
        type: "p",
        text: "An average is a summary, and 0.7881 would have been a comfortable lie on its own. Averages hide subsets that collapsed. The stress tests came from that suspicion, not from a checklist: archaic vocabulary and Devanagari code-mixing, because those are the inputs where a compressor trained on modern text would quietly fail.",
      },
      {
        type: "p",
        text: "The same logic applies to evaluation generally. A single aggregate number is a claim about a distribution; if you have not looked at the tails, you have a claim about a distribution you have not seen.",
      },
      {
        type: "p",
        text: "Practical version: write down the number you will report before you write the training loop. If you cannot state it in one sentence, the experiment is not designed yet.",
      },
    ],
  },
  {
    slug: "what-thirteen-times-does-not-tell-you",
    title: "What “13× faster” doesn’t tell you",
    date: "2026-06-14",
    dateLabel: "June 2026",
    readingTime: "4 min",
    summary:
      "Moving a warehouse control system from REST to NATS removed most of the latency. It also moved every failure mode, and that part isn't in the headline number.",
    tags: ["Systems", "Backend"],
    relatedCases: ["toyota-hmi"],
    body: [
      {
        type: "p",
        text: "The migration looked simple from the outside: same payloads, same consumers, a transport swap. The measured result was around 13× faster on round trip. But a mean round-trip improvement is a statement about the happy path, and the interesting work was in everything the happy path excludes.",
      },
      { type: "h2", text: "Request/response gives you things for free" },
      {
        type: "p",
        text: "REST is request/response, which means the caller learns something the moment the call returns: it worked, or it did not, and roughly how long it took. Timing, failure and ordering are all implied by the shape of the call. None of that is free in a message bus.",
      },
      {
        type: "ul",
        items: [
          "Ordering: two messages about the same vehicle can now arrive out of order, so the consumer has to reason about sequence rather than assume it.",
          "Backpressure: a slow consumer accumulates a queue instead of applying a delay to the caller. The symptom moves from 'slow' to 'stale', which is harder to notice.",
          "Delivery: at-least-once means the handler must be idempotent, or the system must be able to prove it doesn't need to be.",
        ],
      },
      {
        type: "quote",
        text: "Latency is what you measure. Semantics are what you actually changed.",
      },
      { type: "h2", text: "Stale state is a safety problem here" },
      {
        type: "p",
        text: "In a warehouse control system, a message that arrives late is not a performance issue — it is a picture of the world that is wrong. That is why the gateway between the HMI and vehicle control had an explicit contract and unit tests at every message boundary. The tests were not about coverage; they were about making the two sides agree on what a message means, including when it is duplicated or late.",
      },
      {
        type: "p",
        text: "If I were doing it again, I would write the ordering and idempotency contract before writing the publisher. The migration was mechanical; deciding what the system guarantees was the actual work, and I did that part in the middle instead of the beginning.",
      },
    ],
  },
  {
    slug: "tests-at-the-seam",
    title: "Write tests at the seam, not for the badge",
    date: "2026-09-20",
    dateLabel: "September 2026",
    readingTime: "3 min",
    summary:
      "Coverage percentage measures how much code you executed. It says nothing about whether two systems agree, which is where failures actually live.",
    tags: ["Testing", "Practice"],
    relatedCases: ["toyota-hmi"],
    body: [
      {
        type: "p",
        text: "A coverage number answers a narrow question: did this line run during the test suite? That is a useful signal for finding dead code. It is a poor signal for finding the bugs that matter, because the bugs that matter usually live between two components, where each side is individually correct.",
      },
      { type: "h2", text: "The seam is where correctness is decided" },
      {
        type: "p",
        text: "The gateway between the HMI and vehicle control is a good example. Both sides can be internally consistent and still disagree about whether a field is nullable, whether an ack is required, or what happens when a message arrives twice. No amount of testing inside either component catches that. Only a test that crosses the boundary does.",
      },
      {
        type: "ul",
        items: [
          "Test the contract, not the implementation: what the message means, not the function that builds it.",
          "Test the failure at the boundary: duplicated delivery, out-of-order arrival, an empty payload.",
          "Put the assertion on the consumer's understanding. If the test only checks what the producer sent, it is testing the wrong side.",
        ],
      },
      {
        type: "quote",
        text: "Two correct components can still be wrong together. That is the only failure mode worth building a test suite around.",
      },
      {
        type: "p",
        text: "Same principle on the frontend. When I rebuilt the Happypot interfaces, the tests that earned their keep were the ones that checked what a component promised to the page around it — that the handler fired, that the state landed — not the ones that re-asserted the markup I had just written.",
      },
      {
        type: "p",
        text: "A test that restates the implementation will break when the implementation changes and pass when the behaviour is wrong. That is worse than no test, because it costs maintenance and buys false confidence.",
      },
    ],
  },
]);
