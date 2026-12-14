import ProjectDetail from "../ProjectDetail";
import type { Project } from "../types";

export const project: Project = {
  slug: "ttc-transit",
  title: "TTC Transit Go",
  type: "Algorithmic transit companion",
  year: "2026",
  description:
    "A Toronto-first transit app that provides an understanding of the intracicies of the TTC to anyone no matter how often they use the system.",
  accent: "#ffcc33",
  line: "1",
  status: "In development",
  role: "Product design · Mobile development",
  overview:
    "A focused transit companion built specifically for Toronto residents, allowing users to obtain the best route information for their journeys while including real-time updates and disruptions.",
  story:
    "This project came to be from my friends' always saying it was easier to travel with me because I knew the TTC better than any navigation software did. Therefore, I decided to build an app which would plan routes with the same intricate knowledge of the TTC that I had, whilst also taking into account the real-time data I cannot easily access.",
  details: [
    "TTC Transit Go is a mobile-first experience that provides a transit-first view of a TTC trip to a destination, it takes into account the user's needs, the current service status, and the best route to take. The app is designed to be used by both frequent and infrequent TTC users, providing a clear understanding of the trip at hand.",
    "The interface borrows the TTC’s route colours and station language to reduce relearning, then adapts them for a compact digital experience. The goal is not to show every possible data point, but to make the right information legible before and during a trip.",
  ],
  challenge:
    "Service changes, transfers, surface routes, and arrival uncertainty can make even a familiar trip stressful. The most important information needs to appear at the right moment. As well, the app needs to be able to create the fastest route for a user, which means finding the best route possible with consideration for the current schedule.",
  approach:
    "By using a mixture of ML, RAPTOR, and other algorithms, I aim to create an app that can adapt to the user's needs and provide the fastest route possible, while also providing real-time updates and disruptions. The app will also provide a clear understanding of the trip at hand, with a focus on the user's needs and the current service status.",
  outcome:
    "The project is becoming a compact, rider-centred toolkit for planning a trip, understanding delays, and getting to your destination on time while moving through the system.",
  links: [],
  photos: [],
  facts: [
    ["Network", "TTC"],
    ["Focus", "Live trip clarity"],
    ["Stage", "Prototype"],
  ],
};

export default function TtcTransitPage() {
  return <ProjectDetail project={project} />;
}
