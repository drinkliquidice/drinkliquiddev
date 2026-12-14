export type ProjectPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectLink = {
  title: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  description: string;
  accent: string;
  line: string;
  status: string;
  role: string;
  overview: string;
  story: string;
  details: string[];
  challenge: string;
  approach: string;
  outcome: string;
  links: ProjectLink[];
  photos: ProjectPhoto[];
  facts: [string, string][];
};

export type WorkHistoryItem = {
  company: string;
  role: string;
  multilineRole?: boolean;
  date: string;
  description: string;
};
