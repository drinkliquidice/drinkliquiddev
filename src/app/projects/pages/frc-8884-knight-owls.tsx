import ProjectDetail from "../ProjectDetail";
import type { Project } from "../types";

export const project: Project = {
  slug: "frc-8884-knight-owls",
  title: "Knight Owls",
  type: "Robotics leadership",
  year: "FRC 8884",
  description:
    "Building a high school robotics team from the ground up as a founding member, programming lead, and co-captain.",
  accent: "#da291c",
  line: "511",
  status: "Team project",
  role: "Founding member · Programming lead · Co-captain",
  overview:
    "Founded in 2022, Team #8884 Knight Owls is a high school robotics team competing in the FIRST Robotics Competition (FRC).",
  story:
    "Knight Owls is a team I helped build from the ground up. We started out with a small group of high-schoolers who barely knew what we were doing at the end of COVID and ended up winning awards, district events, and qualifying for the FIRST World Championship in my last year. ",
  details: [
    "As programming lead and co-captain, I helped establish the team’s software foundations while coordinating with mechanical, electrical, and drive-team members. The work included turning game strategy into robot behaviour, testing under tight timelines, and making technical decisions understandable across disciplines.",
    "Building the team also meant learning how to become a leader and ensuring a future once I graduated. I helped establish training programs, codebase practices, and a culture of collaboration and friendship that allows the team to continue to thrive after I left. The team has since qualified for the FIRST World Championship again since my graduation and I continue to support the team as a mentor.",
  ],
  challenge:
    "Building a robotics from the beginning was especially challenging because we refused help from mentorship, this meant that I had to learn everything from scratch not only enough for me to understand it, but also to teach it to other members. I also had to learn how to lead a team of people who were the same age as me without any prior experience.",
  approach:
    "As a founding member, programming lead, and co-captain, I helped shape the team while leading robot software development and coordinating closely with mechanical, electrical, and drive-team members. Learning every part of the team such as mechanical design and eletrical systems allowed me to better understand timelines and made collaboration more effective.",
  outcome:
    "Knight Owls grew into the best performing FRC team in the TDSB in my last year with its own technical practices and shared identity, giving students a place to develop engineering skills through hands-on competition.",
  links: [
    { title: "View on GitHub", url: "https://github.com" },
    { title: "View Knight Owls' website", url: "https://knightowls.ca"}
  ],
  photos: [],
  facts: [
    ["Team", "FRC 8884"],
    ["Focus", "Robot software"],
    ["Role", "Co-captain"],
  ],
};

export default function Frc8884KnightOwlsPage() {
  return <ProjectDetail project={project} />;
}
