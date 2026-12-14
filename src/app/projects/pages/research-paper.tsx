import ProjectDetail from "../ProjectDetail";
import type { Project } from "../types";

export const project: Project = {
  slug: "research-paper",
  title: "Surface Code QEC",
  type: "Academic research",
  year: "2026",
  description:
    "A research paper on learned edge prices for surface-code matching—soft log-odds handoff and full graph coverage before FastBlossom.",
  accent: "#007a33",
  line: "2",
  status: "Research in progress",
  role: "Research · Analysis · Writing",
  overview:
    "An ICML-bound technical investigation into how a neural pre-decoder should talk to a matcher: continuous log-odds edge prices across the full matching graph, not hard flips on a handful of cardinal edges.",
  story:
    "Fault-tolerant quantum computing depends on catching errors faster than they accumulate. Surface codes turn that problem into matching on a graph of syndrome defects, but the prices on those edges are usually static priors or crude 0/1 flips from a neural net. I wanted to ask a narrower question: if the network already estimates fault probabilities, how much accuracy do we leave on the table by throwing that confidence away—or by only updating a subset of the edges the matcher can use?",
  details: [
    "The pipeline is a neural pre-decoder followed by minimum-weight perfect matching (FastBlossom). Instead of thresholding predictions into binary flips, soft handoff sends signed log-odds weights to the matcher so uncertain guesses stay cheap to undo and confident ones stay expensive. Separately, covering all 22 edge families—including the diagonal space-time “hook” edges that mid-cycle CNOT faults create—matters: restricting updates to the usual 4-channel cardinal subset leaves nearly half the graph stuck at static priors.",
    "On same-graph controls at circuit-level noise p = 0.006, full soft pricing cuts logical errors sharply relative to static baselines and to NVIDIA Accurate with a hard remainder. At larger held-out distances (d = 25, 29), five-seed cohort means beat correlated PyMatching, iteratively reweighted matching, Belief-Matching, and the released NVIDIA Fast and Accurate soft/hard variants. The write-up also tracks where the statistical claims are strong and where they stay cautious.",
  ],
  challenge:
    "The major blockage to practical quantum computers is instability: qubits decohere and gates introduce faults faster than naive correction can keep up. Surface-code decoding has to turn noisy syndrome alarms into reliable logical decisions under that pressure—and small mistakes in how neural predictions are priced into the matcher become logical failures at scale.",
  approach:
    "Hold the matching graph fixed and isolate two mechanisms: soft log-odds handoff versus hard 0/1 thresholding, and full 22-channel edge-price coverage versus 4-channel cardinal restriction. Evaluate with paired same-shot controls and large-distance comparator benchmarks against classical and learned baselines.",
  outcome:
    "Early results show that soft pricing and full-graph coverage both reduce logical errors on controlled surface-code benchmarks, including favourable comparisons to strong matching and NVIDIA Ising baselines at large distances. The paper is in active development toward ICML submission.",
  links: [{ title: "View on GitHub", url: "https://github.com" }],
  photos: [],
  facts: [
    ["Topic", "Surface-code matching"],
    ["Focus", "Learned edge prices"],
    ["Stage", "Writing"],
  ],
};

export default function ResearchPaperPage() {
  return <ProjectDetail project={project} />;
}
