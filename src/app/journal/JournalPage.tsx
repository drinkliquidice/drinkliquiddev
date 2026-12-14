import { useParams } from "react-router";
import NotFound from "../NotFound";
import { journalPages } from "./index";

export default function JournalPage() {
  const { postSlug } = useParams();
  const Page = postSlug ? journalPages[postSlug] : undefined;

  if (!Page) return <NotFound />;

  return <Page />;
}
