import ProjectDetail from "../ProjectDetail";
import type { Project } from "../types";

export const project: Project = {
  slug: "tracient",
  title: "Tracient",
  type: "Full-stack platform",
  year: "2026",
  description:
    "Attendance and asset tracking designed around the daily rhythm of a Kumon centre.",
  accent: "#da291c",
  line: "510",
  status: "In development",
  role: "Product design · Software engineering",
  overview:
    "Tracient replaces spreadsheets and lack of transparency with one clear operational view for instructors and centre staff.",
  story:
    "Tracient began because I realized that the Kumon center I used to attend and work at had no way of keeping track of the students who were present and the books which children could take home. Therefore, I wanted to create a platform which would allow instructors to track attendance and assets in one place, whilst also providing notifications to parents about the status of their children.",
  details: [
    "The platform brings attendance and asset tracking into one operational workspace. Staff can record arrivals quickly, see recent activity, and understand where an book was last checked out without moving between separate logs. It also provides the instructors and parents a clear view of student attendance and progress, while also providing a foundation for future reporting.",
    "Every interaction is designed around short, interruption-friendly workflows. Clear status labels, large action targets, and recoverable edits make the system usable during a rush, while the underlying records create a dependable foundation for future reporting and parent-facing updates.",
  ],
  challenge:
    "A busy learning centre needs to record student arrivals quickly, know which books are in circulation, and resolve missing items without slowing down instruction.",
  approach:
    "The product pairs a rapid attendance flow with a searchable asset register. Interfaces are designed for glanceability, short interactions, and the people who will use them between other tasks.",
  outcome:
    "The current system establishes a reliable source of truth for attendance and inventory while creating a foundation for reporting and parent-facing updates.",
  links: [{ title: "View on GitHub", url: "https://github.com" }],
  photos: [],
  facts: [
    ["Audience", "Kumon centre staff"],
    ["Focus", "Attendance + assets"],
    ["Stage", "Active build"],
  ],
};

export default function TracientPage() {
  return <ProjectDetail project={project} />;
}
