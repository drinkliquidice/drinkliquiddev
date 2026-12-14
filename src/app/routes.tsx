import { createBrowserRouter } from "react-router";
import About from "./About";
import Home from "./Home";
import Journal from "./Journal";
import JournalPage from "./journal/JournalPage";
import Layout from "./Layout";
import NotFound from "./NotFound";
import ProjectPage from "./projects/ProjectPage";
import Work from "./Work";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "work", Component: Work },
      { path: "work/:projectSlug", Component: ProjectPage },
      { path: "journal", Component: Journal },
      { path: "journal/:postSlug", Component: JournalPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
