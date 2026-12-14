export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type JournalEntry = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  category: string;
  intro: string;
  content: JournalBlock[];
};
