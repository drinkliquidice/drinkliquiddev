import { useParams } from "react-router";
import NotFound from "../NotFound";
import { projectPages } from "./index";

export default function ProjectPage() {
  const { projectSlug } = useParams();
  const Page = projectSlug ? projectPages[projectSlug] : undefined;

  if (!Page) return <NotFound />;

  return <Page />;
}
