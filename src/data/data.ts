import type { Project, Service } from "@/types";
import { seoConfig } from "@/config/seo";

export const site = {
  name: seoConfig.shortName,
  displayName: seoConfig.siteName,
  pronunciation: "Build it",
  legalName: seoConfig.legalName,
  url: seoConfig.siteUrl,
  location: { city: "Delhi", region: "Delhi", country: "India" },
  description: seoConfig.organization.description,
  tagline: seoConfig.tagline,
};

export const brand = {
  concept: "Sharp, modern and technical—built to feel like a premium software engineering company.",
  logo: { symbol: "Geometric B", wordmark: "Build IT", clearSpace: "One symbol width" },
  colorRatio: { signalRed: 60, electricBlue: 30, warmWhite: 10 },
  colors: {
    warmWhite: "#F2F0EA",
    electricBlue: "#315CFF",
    signalRed: "#F04432",
    midnight: "#07080B",
    surface: "#0E1118",
  },
} as const;

export const navigation = [
  { label: "Services", href: "#services" }, { label: "Work", href: "#work" },
  { label: "About", href: "#about" }, { label: "Contact us", href: "#contact" },
];

export const hero = {
  eyebrow: "Build IT · Delhi, India",
  heading: "You imagine it.",
  headingEmphasis: "We build IT.",
  description: "Websites, SaaS products and custom software that help your business reach more customers, work smarter and grow.",
  primaryCta: "Discuss your product", secondaryCta: "View our work",
};

export const about = "Build IT is a two-founder studio creating websites, digital products and software. We work closely with you from the first conversation to the final handover. We listen first, make every detail count and build for the real world.";

const saasService: Service = {
  slug: "saas-development",
  title: "SaaS Product Development",
  shortTitle: "SaaS products",
  benefit: "Take a SaaS idea from first scope to a live product.",
  summary: "We take a SaaS idea from first scope to a live product: accounts, billing, dashboards and the backend behind them.",
  audience: "Founders and teams turning a product idea into software customers can sign up for.",
  value: "A focused first release that customers can sign in to and pay for, on a base you can extend.",
  problems: ["An idea with no clear first release"],
  deliverables: ["Product scope and MVP plan", "Sign-in, roles and customer accounts", "Subscription billing setup", "Admin dashboard", "Deployment and support"],
  deliverySteps: ["Agree the users, the core job and the first release", "Design the product flows and data model", "Build accounts, billing and the core product in increments", "Launch, document and support the live product"],
  relatedProjectSlugs: [],
  faqs: [],
};

const legacyServices: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    benefit: "A fast, credible site that explains your offer.",
    summary: "Fast, distinctive marketing websites built to clarify your offer and turn attention into qualified conversations.",
    audience: "Businesses whose current website no longer reflects the quality of their work.",
    value: "A credible, fast digital presence designed to create trust and support measurable demand.",
    problems: ["Unclear positioning and weak conversion paths", "Slow, inaccessible or difficult-to-manage websites", "A visual presence that undermines trust"],
    deliverables: ["Content and information architecture", "Responsive interface design and development", "Technical SEO, analytics and production deployment"],
    deliverySteps: ["Clarify audience, offer and conversion goals", "Plan page structure and content priorities", "Design and build the responsive site", "Validate accessibility, performance and launch readiness"],
    relatedProjectSlugs: ["hotel-sanwariya", "blue-ribbon-bakery"],
    faqs: [
      { question: "Can you improve an existing website instead of replacing it?", answer: "Yes. We can review the current site and recommend focused improvements when they are a better fit than a rebuild." },
      { question: "What do you need before website development begins?", answer: "We start by understanding your audience, offer, content, integrations and the action visitors should take. The scope can then be shaped around what is known and what still needs discovery." },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom software",
    benefit: "Replace spreadsheets and repeat work with one system.",
    summary: "Purpose-built business software for operations that cannot be solved well by a generic subscription tool.",
    audience: "Growing teams whose processes have become constrained by spreadsheets, manual handoffs or inflexible software.",
    value: "A maintainable system shaped around your operation, reducing repetitive work and giving the business greater control.",
    problems: ["Core workflows split across disconnected tools", "Important operational knowledge living in spreadsheets", "Off-the-shelf software forcing inefficient processes"],
    deliverables: ["Workflow discovery and product specification", "System architecture and interface design", "Full-stack implementation, testing and deployment"],
    deliverySteps: ["Map the workflow, users and constraints", "Define product scope, data and system boundaries", "Build and validate in focused increments", "Prepare deployment and document the system"],
    relatedProjectSlugs: [],
    faqs: [
      { question: "When is custom software worth considering?", answer: "It is worth evaluating when important workflows are held back by disconnected tools or repeated manual work. Discovery should compare a custom build with process changes and integrations before committing." },
      { question: "Do requirements need to be fully documented before a project starts?", answer: "No. We can begin by mapping the current workflow, users and constraints, then turn the findings into a clear scope and delivery plan." },
    ],
  },
  {
    slug: "web-applications",
    title: "Web Application Development",
    shortTitle: "Web applications",
    benefit: "Dashboards and portals shaped around how people work.",
    summary: "Dashboards, portals and customer-facing products shaped around the way people actually work.",
    audience: "Teams launching a digital product or modernizing an important browser-based workflow.",
    value: "A responsive, secure product foundation that can evolve as users and business requirements change.",
    problems: ["Manual workflows and repeated data entry", "Disconnected systems and limited visibility", "Products that cannot adapt to the business"],
    deliverables: ["Product discovery and technical architecture", "Accessible, responsive product interfaces", "Secure backend, testing and deployment"],
    deliverySteps: ["Understand users, workflows and product constraints", "Define the first useful release and technical architecture", "Build the interface, application logic and integrations", "Test core journeys and prepare a maintainable release"],
    relatedProjectSlugs: [],
    faqs: [
      { question: "Can you help define the first version of a web application?", answer: "Yes. We can prioritize the users, workflows and capabilities that belong in an initial release, then document what should follow." },
      { question: "Can a web application connect to existing business systems?", answer: "Integration needs are part of discovery and architecture. The approach depends on the systems, available interfaces and data access requirements." },
    ],
  },
  {
    slug: "mobile-applications",
    title: "Mobile Application Development",
    shortTitle: "Mobile apps",
    benefit: "One app for iOS and Android, built for daily use.",
    summary: "Focused iOS and Android experiences built for reliability in real-world use.",
    audience: "Businesses that need customer or operational workflows available on mobile.",
    value: "One coherent cross-platform experience with a codebase designed for efficient iteration and support.",
    problems: ["Fragmented cross-device journeys", "Field workflows tied to a desktop", "Duplicate native development effort"],
    deliverables: ["Product flows and interface system", "Cross-platform application development", "API integration, testing and release support"],
    deliverySteps: ["Define mobile users, tasks and platform requirements", "Plan product flows and shared interface foundations", "Build the application and connect required APIs", "Test on target devices and prepare store releases"],
    relatedProjectSlugs: [],
    faqs: [
      { question: "Can one mobile app support both iOS and Android?", answer: "A cross-platform approach can support both platforms from a shared codebase when the product requirements and device capabilities make that a suitable choice." },
      { question: "Do you have a published mobile app case study?", answer: "There is no directly relevant mobile app case study published in the current portfolio. We will discuss fit and scope transparently before recommending an approach." },
    ],
  },
  {
    slug: "api-backend-development",
    title: "Backend & API Engineering",
    shortTitle: "Backend systems",
    benefit: "A dependable core for integrations and new features.",
    summary: "Dependable APIs and data systems that give customer-facing products a strong technical core.",
    audience: "Product teams modernizing brittle services or building a new platform foundation.",
    value: "A stable technical core that makes integrations, new product channels and future development safer.",
    problems: ["Unreliable integrations and slow endpoints", "Inconsistent data and unclear service boundaries", "Scaling and deployment constraints"],
    deliverables: ["API and data model design", "Authentication, testing and documentation", "Containerized deployment and monitoring"],
    deliverySteps: ["Map consumers, integrations and data ownership", "Design contracts, authentication and data models", "Implement APIs with validation and automated tests", "Document, deploy and monitor the service"],
    relatedProjectSlugs: [],
    faqs: [
      { question: "Can you integrate an API with systems we already use?", answer: "Yes, when the existing system exposes a suitable interface and the required access is available. Integration constraints are reviewed during discovery." },
      { question: "Can you improve a backend without replacing the whole product?", answer: "Yes. The current system can be assessed first, then improved in focused steps where that is safer and more practical than a rewrite." },
    ],
  },
  {
    slug: "maintenance-deployment",
    title: "Maintenance & Deployment",
    shortTitle: "Care & deployment",
    benefit: "Steady releases and technical care after launch.",
    summary: "Ongoing technical care for software that the business cannot afford to neglect.",
    audience: "Teams that need dependable releases and accountable technical ownership after launch.",
    value: "Continuity after launch, fewer release surprises and a technical partner who already understands the system.",
    problems: ["Risky releases and neglected dependencies", "Unclear ownership when incidents happen", "Performance and reliability drift"],
    deliverables: ["Deployment pipeline and environment review", "Updates, monitoring and issue response", "Planned performance and security improvements"],
    deliverySteps: ["Review the application, dependencies and release process", "Prioritize reliability, performance and maintenance risks", "Apply and validate changes through controlled releases", "Document follow-up work and support needs"],
    relatedProjectSlugs: ["hotel-sanwariya"],
    faqs: [
      { question: "Can you take over a website built by another team?", answer: "Yes. We start with a code and deployment review to understand the current system, its risks and what should be stabilized first." },
      { question: "What does ongoing website maintenance include?", answer: "The scope can include dependency updates, deployment support, performance checks and planned reliability improvements based on the needs of the system." },
    ],
  },
];

export const businessValues = [
  { title:"Direct senior ownership", description:"The founders stay close to discovery, technical decisions, delivery and communication. Context does not disappear into account-management layers." },
  { title:"Business before technology", description:"We begin with the operational or commercial outcome, then choose the smallest credible technical approach that can deliver it." },
  { title:"Engineered for change", description:"Clear architecture, typed interfaces and documented decisions make the product easier to extend after the first release." },
  { title:"Honest delivery", description:"Trade-offs, risks and progress stay visible. We do not manufacture certainty, metrics or theatre where evidence is still developing." },
];

export const industries = [
  { name:"Hospitality", need:"Booking journeys, operational tools and high-trust digital experiences." },
  { name:"Recruitment", need:"Candidate workflows, hiring operations and structured decision support." },
  { name:"Professional services", need:"Lead generation, client portals and internal delivery systems." },
];

export const projects: Project[] = [
  {
    slug: "trackhire", title: "TrackHire", type: "Hiring platform", status: "Independent project",
    summary: "A hiring platform connecting candidate applications with recruiter workflows.",
    mobileSummary: "A hiring platform for applicants and recruiters.",
    problem: "Candidates and recruiters need clear ways to manage applications and hiring activity.",
    challenge: "Bring candidate and recruiter workflows together in one application.",
    solution: "A platform for finding jobs, tracking applications and managing applicants and interviews.",
    architecture: "A React frontend backed by a FastAPI and PostgreSQL API.",
    features: ["Candidate and recruiter workflows", "Application and interview tracking", "Role-based access"],
    implementation: ["Job discovery and application tracking", "Recruiter tools for jobs and applicants", "Private resume access and authentication"],
    technologies: ["React", "FastAPI", "PostgreSQL"], theme: "ember",
    image: "/projects/trackhire-jobs.webp", imageAlt: "TrackHire job search interface", imageWidth: 1425, imageHeight: 890, liveUrl: "https://track-hire-jq.vercel.app/",
  },
  {
    slug: "llm-reliability-lab", title: "LLM Reliability Lab", type: "AI engineering workspace", status: "Independent project",
    summary: "A local-first workspace for investigating the reliability of LLM applications.",
    mobileSummary: "Tools for testing LLM reliability.",
    problem: "Teams need ways to explore model behavior, performance and adversarial inputs.",
    challenge: "Bring evaluation and diagnostic tools into one accessible workspace.",
    solution: "A workspace for cache benchmarks, model evaluation, bias diagnostics and prompt-injection tests.",
    architecture: "A Next.js interface with a Python and FastAPI backend.",
    features: ["Cache benchmarks", "Model evaluation", "Prompt-injection diagnostics"],
    implementation: ["Experiment history and reports", "Clearly labelled demo evaluation scores", "Pattern-based prompt-injection tests"],
    technologies: ["Next.js", "Python", "FastAPI"], theme: "cyan",
    image: "/projects/llm-lab.webp", imageAlt: "LLM Reliability Lab interface", imageWidth: 1440, imageHeight: 1000,
  },
  {
    slug: "blue-ribbon-bakery", title: "Blue Ribbon Bakery", type: "Bakery storefront", status: "Concept study",
    summary: "A custom-cake-led storefront concept for a neighborhood bakery.",
    mobileSummary: "A storefront concept for custom cakes.",
    problem: "A bakery needs a welcoming digital storefront that makes its cakes and custom orders easy to explore.",
    challenge: "Translate the warmth of a local bakery into a clear shopping and enquiry experience.",
    solution: "A responsive storefront concept with a cake catalogue, product details, a cart and a custom cake enquiry flow.",
    architecture: "A Next.js storefront with reusable components and a central catalogue.",
    features: ["Cake catalogue and product details", "Shopping cart and simulated checkout", "Custom cake enquiry experience"],
    implementation: ["Responsive storefront and product browsing", "Interactive cart with simulated checkout", "Custom cake enquiry flow"],
    technologies: ["Next.js", "React", "Responsive design"], theme: "gold",
    image: "/projects/blue-ribbon-bakery.webp", imageAlt: "Blue Ribbon Bakery storefront concept imagery", imageWidth: 1600, imageHeight: 882,
  },
  {
    slug: "hotel-sanwariya",
    title: "Hotel Sanwariya",
    type: "Hospitality website",
    status: "Client project",
    summary: "A clear, responsive hotel website designed to present the property, rooms and guest essentials while making booking enquiries easy to start.",
    mobileSummary: "A hotel website for browsing rooms and making enquiries.",
    problem: "Prospective guests need a trustworthy way to understand the stay, compare room options and contact the hotel without relying on fragmented listing information.",
    challenge: "Bring atmosphere, practical details and a direct enquiry path together in a fast experience that works well on mobile.",
    solution: "A focused hospitality website with structured room information, property highlights, location context and prominent booking actions.",
    architecture: "A responsive Next.js website with structured property content and direct booking enquiry paths.",
    features: ["Room and property information", "Responsive accommodation and amenity pages", "Direct booking and contact actions"],
    implementation: ["Responsive, mobile-first accommodation and amenity pages", "Clear booking and contact paths across the visitor journey", "Structured content and technical SEO foundations"],
    technologies: ["Next.js", "React", "TypeScript", "SEO"],
    theme: "gold",
    image: "/projects/hotel-sanwariya.webp",
    imageAlt: "Hotel Sanwariya website preview",
    imageWidth: 1424,
    imageHeight: 890,
    liveUrl: "https://sanwariyahotel.com/",
  },
];

export const founders = [
  { id:"jaseem", initials:"JQ", name:"Jaseem Quraishi", role:"Co-Founder & Technical Lead", email:"jaseem1quraishi@gmail.com", linkedin:"https://www.linkedin.com/in/jaseem-quraishi/", phone:"+91 9555917856", whatsapp:"919555917856", description:"Jaseem leads technical direction from early architecture through production. His work spans frontend and backend engineering, AI integration, deployment and technical quality, with an emphasis on maintainable systems and clear engineering trade-offs." },
  { id:"dhruv", initials:"DMV", name:"Dhruv Moses Vats", role:"Co-Founder & Business Development Lead", email:"dhruvmoses15@gmail.com", linkedin:"https://www.linkedin.com/in/dhruvmoses/", phone:"+91 9555985754", whatsapp:"919555985754", description:"Dhruv leads business development and client discovery, helping clarify goals, users and constraints before work begins. He coordinates requirements and communication through delivery so scope, decisions and next steps stay clear." },
] as const;

export const processSteps = [
  ["Discover","Understand the business, users, constraints and why this matters now."],
  ["Define","Turn the opportunity into scope, priorities and a shared definition of done."],
  ["Design","Shape the experience and technical direction before expensive decisions harden."],
  ["Build","Deliver in focused increments with visible progress and direct feedback."],
  ["Validate","Test behavior, accessibility, performance and the edge cases that carry risk."],
  ["Launch & support","Release carefully, document the system and stay available after launch."],
];

export const faqs = [
  { question:"What kinds of projects are a good fit?", answer:"Projects where software has a clear business job: generating demand, improving an operation, launching a product or adding a well-defined AI capability." },
  { question:"Who will we work with?", answer:"Directly with the two founders. Technical decisions stay with Jaseem; discovery, communication and coordination stay with Dhruv." },
  { question:"Can you work with an existing product?", answer:"Yes. We can audit an existing codebase, stabilize it and improve it incrementally when a full rebuild is not justified." },
  { question:"How do engagements begin?", answer:"With a focused conversation about the business problem, users, current systems, constraints and desired outcome. We then recommend a practical next step." },
];

export const inquiry = {
  heading:"Let’s build the right thing, properly.",
  description:"Tell us what needs to change. We’ll respond with candid questions and a practical next step.",
};

export const homeContent = {
  intro: { eyebrow: "A small studio for big ideas", title: "Made with care. Built to work.", description: "From the first conversation to the final handover, we turn your business needs into a digital experience people want to use." },
  services: { eyebrow: "What we do", title: "The right tools for what comes next.", description: "Whether you are starting fresh or improving what you have, we begin with the problem and build around your goals." },
  work: { eyebrow: "Selected work", title: "Ideas, made real.", description: "A selection of client work, independent projects and concepts. Each is clearly labelled." },
  process: { eyebrow: "How we work", title: "A clear path from idea to launch.", description: "Direct communication, thoughtful decisions and a scope you can understand." },
  budget: { eyebrow: "Working together", title: "A good fit starts with a conversation.", description: "We work with growing businesses to define a suitable scope. Timing and costs are agreed before work begins." },
} as const;



export const homeServices = [
  { title: "Business websites & landing pages", description: "A clear, thoughtful website that helps people understand your business and get in touch.", detail: "Responsive design · enquiries · SEO basics", href: "/services/business-websites" },
  { title: "Redesigns & improvements", description: "Improve an existing website, keeping what works and addressing what holds it back.", detail: "Design updates · usability · performance", href: "/services/redesigns" },
] as const;

export const homeServiceDetails: Service[] = [
  { ...legacyServices[0], slug: "business-websites", title: "Business websites & landing pages", shortTitle: "Business websites", benefit: "Help people understand your business and get in touch.", summary: homeServices[0].description },
  { ...legacyServices[0], slug: "redesigns", title: "Redesigns & improvements", shortTitle: "Redesigns", benefit: "Keep what works and fix what holds your site back.", summary: homeServices[1].description, audience: "Businesses looking to improve an existing website.", value: "A clearer, more effective website that builds on what already works.", problems: ["Outdated design and unclear messaging", "Difficult navigation or poor mobile experience", "Slow or hard-to-maintain pages"], deliverables: ["Existing website review", "Design and usability improvements", "Responsive implementation and validation"], deliverySteps: ["Review the current website", "Agree on priorities and scope", "Design and implement improvements", "Validate the updated experience"] },
];

export const services: Service[] = [saasService, ...homeServiceDetails, ...legacyServices.filter(service => ["website-development", "custom-software", "mobile-applications", "api-backend-development"].includes(service.slug))];
export const allServices: Service[] = [...services, ...legacyServices.filter(service => !services.some(current => current.slug === service.slug))];
