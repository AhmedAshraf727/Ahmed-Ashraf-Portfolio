export type Link = { label: string; href: string };

export type FigureName = 'pacip' | 'rag' | 'scores' | 'matrix' | 'report';

export type Media = { src: string; alt: string; caption: string };

export type Project = {
  slug: string;
  title: string;
  /** One sentence for cards, search and meta descriptions. */
  summary: string;
  role: string;
  context: string;
  period?: string;
  stack: string[];
  figure: FigureName;
  problem: string;
  solution: string;
  contributions: string[];
  /** Stages of the system, in the order data moves through them. */
  architecture: { name: string; detail: string }[];
  decisions: { title: string; text: string }[];
  results?: string[];
  limits?: string[];
  media?: Media[];
  links: Link[];
};

export type SmallProject = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  stack: string[];
  links: Link[];
};

export type Role = {
  id: string;
  title: string;
  org: string;
  /** YYYY-MM. Leave `end` out for a current role. */
  start: string;
  end?: string;
  mode?: string;
  kind: 'work' | 'training' | 'study';
  points: string[];
  stack?: string[];
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** YYYY-MM, or YYYY when the month is not recorded. */
  date: string;
  href?: string;
  /** Main certificates are shown large; the rest go in the shorter list. */
  main?: boolean;
};

export type SkillGroup = {
  name: string;
  skills: { name: string; usedIn: string[] }[];
};
