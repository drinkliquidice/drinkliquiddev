import type { WorkHistoryItem } from "./types";

export const workHistory: WorkHistoryItem[] = [
  {
    company: "Revolve Surgical",
    role: "Surgical Robotics Software Developer",
    multilineRole: true,
    date: "Present",
    description:
      "Developing software for surgical robotics working within physical AI, firmware, and PCB fabrication. Some projects included needle detection and VC demo displays.",
  },
  {
    company: "BotBrawl Canada",
    role: "Director of Outreach and Logistics",
    multilineRole: false,
    date: "Present",
    description:
      "Leading a team of volunteers to run the biggest combat robotics competitions in Canada. Responsibilities include event planning and AV setup + oversight.",
  },
  {
    company: "Forge Automation",
    role: "Software Engineering Intern",
    multilineRole: false,
    date: "Previous",
    description:
      "Developed software for CNC-automation and manufacturing systems. Some projects included 3D surface mapping and group ordering workflows.",
  },
];
