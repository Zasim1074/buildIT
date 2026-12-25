import { seoConfig } from "@/config/seo";
import type { ServiceSlug } from "@/types";

type SeoEntry = { title: string; description: string };

export const pageSeo = {
  home: {
    title: "Web & Software Development Studio",
    description: seoConfig.defaultDescription,
  },
  services: {
    title: "Website & Software Development Services",
    description: "Explore Build IT's SaaS, website, custom software, mobile and backend engineering services for businesses in India.",
  },
  work: {
    title: "Selected Web & Software Projects",
    description: "See how Build IT designed and built a hotel website, a hiring platform, a bakery storefront and an AI testing workspace.",
  },
  process: {
    title: "How We Work, Step by Step",
    description: "The six steps Build IT takes from your problem to a live product: what we do in each one and what we need from you.",
  },
  about: {
    title: "About Our Technology Studio",
    description: "Meet the two-person founding team behind Build IT and learn how we approach product design, software engineering and delivery.",
  },
  contact: {
    title: "Discuss Your Software Project",
    description: "Tell Build IT about your website, custom software, or mobile application project and receive a practical next step from the founding team.",
  },
} satisfies Record<"home" | "services" | "work" | "process" | "about" | "contact", SeoEntry>;

export const serviceSeo = {
  "saas-development": {
    title: "SaaS Product Development",
    description: "Take a SaaS idea from first scope to a live product, with customer accounts, subscription billing, dashboards and the backend behind them.",
  },
  "business-websites": { title: "Business Websites & Landing Pages", description: "Business websites and landing pages designed to connect with customers." },
  "redesigns": { title: "Website Redesigns & Improvements", description: "Improve an existing website with focused design, usability and performance updates." },
  "website-development": {
    title: "Website Development Services",
    description: "Plan and build a fast, accessible business website that explains your offer clearly and gives visitors a straightforward next step.",
  },
  "custom-software": {
    title: "Custom Software Development",
    description: "Replace spreadsheet-heavy or disconnected workflows with maintainable custom software shaped around the way your business operates.",
  },
  "web-applications": {
    title: "Custom Web Application Development",
    description: "Design and build responsive portals, dashboards and customer-facing web applications around real user workflows and business needs.",
  },
  "mobile-applications": {
    title: "Mobile App Development",
    description: "Plan and build focused iOS and Android applications for customer or operational workflows, with API integration and release support.",
  },
  "api-backend-development": {
    title: "API & Backend Development",
    description: "Build dependable APIs, integrations and backend services with clear data models, secure access and maintainable interfaces.",
  },
  "maintenance-deployment": {
    title: "Website Maintenance & Deployment",
    description: "Keep business websites and software dependable with planned updates, deployment support, performance checks and technical maintenance.",
  },
} satisfies Record<ServiceSlug, SeoEntry>;
