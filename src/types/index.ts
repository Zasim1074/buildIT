export type ServiceSlug =
  | "saas-development"
  | "business-websites"
  | "redesigns"
  | "website-development"
  | "custom-software"
  | "web-applications"
  | "mobile-applications"
  | "api-backend-development"
  | "maintenance-deployment";

export type ProjectSlug = "blue-ribbon-bakery" | "hotel-sanwariya" | "trackhire" | "llm-reliability-lab";

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  /** One line for the homepage card: up to about 32 characters. */
  benefit: string;
  summary: string;
  audience: string;
  value: string;
  problems: string[];
  deliverables: string[];
  deliverySteps: string[];
  relatedProjectSlugs: ProjectSlug[];
  faqs: ServiceFaq[];
};

export type Picture = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: ProjectSlug;
  title: string;
  type: string;
  status: "Client project" | "Independent project";
  summary: string;
  /** What Build IT did. */
  role: string;
  problem: string;
  /** What was built and why, each checked against the project's own code. */
  decisions: { title: string; body: string; picture?: Picture }[];
  architecture: string;
  technologies: string[];
  /** What a reader should know about the limits of this project. */
  note?: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Whole-page captures that scroll inside the case study. */
  tour: { desktop: Picture; phone?: Picture };
  liveUrl?: string;
};
