import type { ComponentType } from "react";
import Frc8884KnightOwlsPage, {
  project as frc8884KnightOwls,
} from "./pages/frc-8884-knight-owls";
import ResearchPaperPage, { project as researchPaper } from "./pages/research-paper";
import TracientPage, { project as tracient } from "./pages/tracient";
import TtcTransitPage, { project as ttcTransit } from "./pages/ttc-transit";
import type { Project } from "./types";

export type { Project, WorkHistoryItem } from "./types";
export { default as ProjectCard } from "./ProjectCard";
export { workHistory } from "./workHistory";

export const projects: Project[] = [
  tracient,
  ttcTransit,
  researchPaper,
  frc8884KnightOwls,
];

export const projectPages: Record<string, ComponentType> = {
  [tracient.slug]: TracientPage,
  [ttcTransit.slug]: TtcTransitPage,
  [researchPaper.slug]: ResearchPaperPage,
  [frc8884KnightOwls.slug]: Frc8884KnightOwlsPage,
};
