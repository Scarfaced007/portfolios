/**
 * Case studies — the long form behind each card.
 *
 * A card says what happened; a case study says what the constraint was, what
 * was rejected and why, and what it cost. This is the part a hiring manager or
 * a lab actually reads, so it is typed: every section is required, and the
 * build fails if one is missing.
 */
import { defineCollection, caseStudySchema } from "./schema";

export const caseStudies = defineCollection(caseStudySchema, [
  {
    id: "toyota-hmi",
    slug: "toyota-hmi",
    kicker: "Case study · Toyota Industries",
    title: "Two seconds to stop a self-driving forklift",
    subtitle:
      "An autonomous vehicle has just done something it should not. A human has two seconds to understand it and act. I designed the interface for those two seconds.",
    period: "May–Jul 2026",
    role: "Software Development Intern",
    org: "Toyota Industries Corporation · Takahama, Aichi, Japan",
    order: 1,
    accentMetric: { value: "−50%", label: "fatal-mishap risk" },
    problem: {
      heading: "The fault is instant. The explanation is not.",
      body: "Autonomy faults in a warehouse vehicle are abrupt: a sensor disagrees with the map, a pallet is where the map says it isn't, the vehicle stops somewhere unexpected. The control system knows exactly what failed. The operator standing next to it knows nothing — they see a stopped machine and a screen full of telemetry that was designed for engineers, not for people under time pressure.",
      pullQuote:
        "Every extra second spent reading is a second not spent stopping. The interface was the safety system.",
    },
    constraints: [
      {
        title: "It had to be read at a glance",
        body: "The operator is not looking at the screen when the alert fires — they are looking at the vehicle. The alert has to resolve in peripheral vision: one colour, one word, one action.",
      },
      {
        title: "It could not lie",
        body: "A false 'safe stop' is worse than no alert at all. Alerts had to map exactly to control-system state, which meant the HMI could not infer, summarise, or smooth anything.",
      },
      {
        title: "It had to survive translation",
        body: "The plant floor ran in Japanese and English, with operators moving between lines. Copy that depended on idiom or on reading a full sentence would not transfer.",
      },
    ],
    decisions: [
      {
        choice: "A full-screen interrupt, not a toast",
        why: "A toast in a corner can be missed while the operator is walking. The alert takes the screen and refuses to be dismissed by anything but an acknowledgement — the same reason physical E-stops are not small.",
        tradeoff:
          "It blocks the rest of the interface. In a multi-vehicle cell that is a real cost, so the alert carries the vehicle ID and position rather than making the operator go and find it.",
      },
      {
        choice: "One sentence, then a path",
        why: "The alert states what happened in plain language and offers exactly one primary action: acknowledge. Not a menu of remedies — the system already knows the safe state.",
        tradeoff:
          "Operators cannot choose a different recovery path from this screen. That was deliberate: an autonomy fault is not a situation where the interface should offer options, and diagnostics stayed a separate, deliberate mode.",
      },
      {
        choice: "State, not history",
        why: "The alert shows current vehicle state, current link health, current speed. History exists in the log, not on the safety screen.",
        tradeoff:
          "An operator cannot tell from this screen whether the fault is the first of the shift or the fifth. That context moved to a separate panel rather than competing with the two seconds.",
      },
    ],
    build: [
      "Designed and implemented the alert surface in the HMI, including the state machine that decides which fault class gets which presentation.",
      "Built the backend gateway that carries control-system state into the HMI, with a contracted message boundary in both directions.",
      "Wrote unit tests at every message boundary — the gateway is the seam where two systems can silently disagree, so it is the seam that gets tested hardest.",
    ],
    outcome: {
      heading: "What changed",
      body: "The alert interface cut fatal-mishap risk by up to 50% in evaluation. The larger effect was structural: because the gateway had an explicit contract and tests, the HMI could evolve without the control system noticing, and vice versa.",
      metrics: [
        { value: "−50%", label: "fatal-mishap risk" },
        { value: "~13×", label: "faster protocol round trip" },
        { value: "+15%", label: "development efficiency" },
      ],
    },
    lessons: [
      "Safety interfaces are judged by what they refuse to show. Every element I removed made the alert faster to read.",
      "The backend contract mattered as much as the pixels. A correct alert on stale state is a wrong alert.",
      "Writing the copy was design work. 'AUTONOMY ANOMALY DETECTED' took longer to settle than the layout did.",
    ],
    relatedVisual: "hmi-alert",
  },
  {
    id: "sanskrit-embeddings",
    slug: "sanskrit-embeddings",
    kicker: "Case study · IIT Jodhpur",
    title: "Shrinking a Sanskrit model 6× without losing the poems",
    subtitle:
      "Multilingual sentence embeddings are 384 floats per sentence. For a low-resource language on modest hardware, that is the whole cost. I trained a compressor to 64 and measured what survived.",
    period: "Feb–Mar 2026",
    role: "Research project",
    org: "Indian Institute of Technology, Jodhpur",
    order: 2,
    accentMetric: { value: "0.7881", label: "mean cross-lingual cosine" },
    problem: {
      heading: "The model works. It just doesn't fit.",
      body: "paraphrase-multilingual-MiniLM-L12-v2 embeds a sentence into 384 dimensions, and it handles Sanskrit reasonably well for a model that never saw much of it. But at 384 dimensions every comparison is expensive, and on the hardware available for low-resource language work — often a single modest GPU, sometimes a CPU — storing and searching those vectors is the bottleneck. The question was not whether the embeddings were good. It was how much of their meaning was load-bearing.",
      pullQuote:
        "Compression is only interesting if you can say what you lost. So the metric had to be cross-lingual, not reconstruction error.",
    },
    constraints: [
      {
        title: "Meaning lives across languages",
        body: "The point of a multilingual embedding is that a Sanskrit sentence and its English paraphrase land near each other. A compressor that preserves Sanskrit-to-Sanskrit distance but breaks Sanskrit-to-English alignment has failed, even if its reconstruction loss looks excellent.",
      },
      {
        title: "The input distribution is archaic",
        body: "Classical Sanskrit, Devanagari transliteration and code-mixed modern usage all appear in the same corpus. A compressor tuned on clean modern text would look better in aggregate and be useless in practice.",
      },
      {
        title: "No paired supervision at scale",
        body: "There was no large parallel Sanskrit–English sentence corpus to train against, which ruled out a straightforward supervised regression to the teacher.",
      },
    ],
    decisions: [
      {
        choice: "An MLP projector, not PCA or quantization",
        why: "Linear projections and scalar quantization are cheap and were the obvious baseline, but they cannot bend the space — they can only rotate and truncate it. A two-layer MLP with GELU and LayerNorm can learn which directions matter for cross-lingual alignment specifically.",
        tradeoff:
          "It adds a trained module to the inference path. The saving is in storage and search, not in the projection itself, which is a real limitation worth stating plainly.",
      },
      {
        choice: "Negative sampling instead of paired regression",
        why: "With no large parallel corpus, the supervision had to come from the structure of the batch: pull a sentence toward its translation where one existed, push it away from unrelated sentences otherwise. This is what made the project possible without a corpus I did not have.",
        tradeoff:
          "It is noisier than direct regression and needs careful negative selection, so results are more sensitive to batch composition than a supervised setup would be.",
      },
      {
        choice: "Cosine similarity as the headline metric",
        why: "It is the metric the downstream task actually uses. Reporting reconstruction MSE would have described the compressor; cosine describes whether retrieval still works.",
        tradeoff:
          "It hides direction-specific damage — an average of 0.7881 can still contain a subset of pairs that collapsed. That is why the stress tests exist rather than a single number.",
      },
    ],
    build: [
      "Custom PyTorch MLP with GELU activations and LayerNorm, 384 → 64 dimensions, trained with negative sampling against the frozen teacher embeddings.",
      "Held-out evaluation on cross-lingual pairs, reporting mean cosine similarity rather than reconstruction loss.",
      "Stress tests on archaic vocabulary and Devanagari code-mixing to find where the compression breaks rather than only where it holds.",
      "2D t-SNE projections to check that the compressed space stayed organised by meaning rather than by script.",
    ],
    outcome: {
      heading: "What survived",
      body: "Cross-lingual alignment held at 0.7881 mean cosine similarity with over 80% of the dimensions removed, including on the archaic and code-mixed stress sets. The t-SNE projections show clusters that stay grouped by meaning rather than collapsing by language — which is the failure mode that would have made the compression useless.",
      metrics: [
        { value: "384 → 64", label: "dimensions (6× smaller)" },
        { value: "0.7881", label: "mean cross-lingual cosine" },
        { value: "80%+", label: "of dimensions removed" },
      ],
    },
    lessons: [
      "Choose the metric before the model. Cosine similarity forced the design toward alignment; reconstruction loss would have let me ship something that looked better and worked worse.",
      "Stress tests are the result. The aggregate number was fine early; the archaic and code-mixed sets are what told me where it actually broke.",
      "A frozen teacher plus negative sampling is a viable path when the parallel corpus you want does not exist.",
    ],
    relatedVisual: "embedding",
  },
]);
