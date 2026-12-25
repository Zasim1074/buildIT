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
  { label: "Work", href: "#work" }, { label: "Services", href: "#services" },
  { label: "About", href: "/about" }, { label: "Contact us", href: "#contact" },
];

export const hero = {
  label: "Websites · Digital products · Software",
  description: "Websites, SaaS products and custom software that help your business reach more customers, work smarter and grow.",
  primaryCta: "Discuss your project", secondaryCta: "View our work",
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
  relatedProjectSlugs: ["trackhire"],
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
    relatedProjectSlugs: ["trackhire"],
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
    relatedProjectSlugs: ["trackhire", "llm-reliability-lab"],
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
  { title:"You work with the founders", description:"We handle discovery, technical decisions, delivery and communication ourselves, so nothing gets lost in between." },
  { title:"Business before technology", description:"We start with the result your business needs, then choose the simplest technical approach that can deliver it." },
  { title:"Built to change", description:"Clear structure and documented decisions make your product easier to extend after the first release." },
  { title:"Honest delivery", description:"You see the trade-offs, risks and progress as we go. If we don’t know something yet, we say so." },
];

export const industries = [
  { name:"Hospitality", need:"Booking journeys, operational tools and high-trust digital experiences." },
  { name:"Recruitment", need:"Candidate workflows, hiring operations and structured decision support." },
  { name:"Professional services", need:"Lead generation, client portals and internal delivery systems." },
];

export const projects: Project[] = [
  {
    slug: "hotel-sanwariya", title: "Hotel Sanwariya", type: "Hospitality website", status: "Client project",
    summary: "A website for a hotel in Indore that shows every room with its price and sends booking requests straight to the hotel’s WhatsApp.",
    role: "Design and development",
    problem: "Guests need to see the rooms, know the price and reach the hotel without hunting through booking sites.",
    decisions: [
      { title: "Bookings arrive on WhatsApp", body: "The guest picks a room, dates and number of people. The site turns that into a ready-written WhatsApp message to the hotel. There is no booking dashboard to learn or maintain.", picture: { src: "/projects/hotel-sanwariya/booking.webp", alt: "Booking form asking for name, phone, room type, guests and dates", width: 894, height: 941 } },
      { title: "Every room has a price", body: "Single, double and triple rooms, with and without AC, are shown side by side with a photo and a nightly rate. Guests can compare before they call.", picture: { src: "/projects/hotel-sanwariya/rooms.webp", alt: "Six hotel rooms shown with photos and nightly prices", width: 1320, height: 1000 } },
      { title: "Ready for local search", body: "Hotel details such as address, price range and check-in times are published in the format search engines read, with links to maps and the hotel’s listings on Agoda, OYO and MakeMyTrip." },
    ],
    architecture: "A Next.js and TypeScript website. Room types, prices and contact numbers live in one file, so an update happens in one place.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/hotel-sanwariya.webp", imageAlt: "Hotel Sanwariya website preview", imageWidth: 1424, imageHeight: 890,
    tour: {
      desktop: { src: "/projects/hotel-sanwariya/page.webp", alt: "Hotel Sanwariya homepage on a computer", width: 1440, height: 3700 },
      phone: { src: "/projects/hotel-sanwariya/phone.webp", alt: "Hotel Sanwariya homepage on a phone", width: 600, height: 5400 },
    },
    liveUrl: "https://sanwariyahotel.com/",
  },
  {
    // No live link: the hosted copy cannot reach its API yet.
    slug: "trackhire", title: "TrackHire", type: "Hiring platform", status: "Independent project",
    summary: "One platform where candidates find and track jobs, and recruiters publish roles, review applicants and schedule interviews.",
    role: "Product design, frontend and backend",
    problem: "Candidates rarely know where an application stands, and recruiters lose track of applicants across inboxes and spreadsheets.",
    decisions: [
      { title: "A résumé match that explains itself", body: "Candidates see which skills match a role, which are missing and how to improve. The score is labelled as an estimate, not a hiring decision.", picture: { src: "/projects/trackhire/match.webp", alt: "TrackHire job page with a résumé match score, skills found and skills to strengthen", width: 1425, height: 1040 } },
      { title: "One application, seen from both sides", body: "Candidates save jobs, apply with a chosen résumé and follow each status change. Recruiters work from the same record to review applicants, schedule interviews and leave feedback." },
      { title: "Résumés stay private", body: "Files are kept out of public reach. Each upload is checked for type, size and real file contents, and every download checks that the person is allowed to see it." },
    ],
    architecture: "A React interface on a FastAPI and PostgreSQL backend, with role and company permissions. Automated tests cover both the interface and the API.",
    technologies: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy"],
    note: "TrackHire is our own product. The companies, jobs and people shown are demo data.",
    image: "/projects/trackhire-jobs.webp", imageAlt: "TrackHire job search interface", imageWidth: 1425, imageHeight: 890,
    tour: {
      desktop: { src: "/projects/trackhire/page.webp", alt: "TrackHire job search on a computer", width: 1425, height: 2900 },
      phone: { src: "/projects/trackhire/phone.webp", alt: "TrackHire job details on a phone", width: 360, height: 1900 },
    },
  },
  {
    slug: "blue-ribbon-bakery", title: "Blue Ribbon Bakery", type: "Bakery storefront", status: "Client project",
    summary: "A storefront for a neighbourhood bakery in Old Delhi, built around browsing cakes and ordering a custom one.",
    role: "Design and development",
    problem: "Choosing a cake is visual, and ordering a custom one takes a long back-and-forth. Both should be easy on a phone.",
    decisions: [
      { title: "Shop by occasion or by name", body: "Cakes, pastries and bakery items sit behind clear tabs. Filters and search narrow the cakes by birthday, anniversary or style, with prices visible throughout.", picture: { src: "/projects/blue-ribbon-bakery/shop.webp", alt: "Bakery menu with category tabs, filters and priced cakes", width: 1440, height: 900 } },
      { title: "A custom order in one form", body: "Occasion, delivery date, size, tiers and flavour are asked once, in order, so the bakery has what it needs to reply.", picture: { src: "/projects/blue-ribbon-bakery/custom.webp", alt: "Custom cake order form with three steps explained above it", width: 1440, height: 900 } },
    ],
    architecture: "A Next.js storefront. The catalogue and bakery details live in one file, separate from the design.",
    technologies: ["Next.js", "React", "Responsive design"],
    note: "Online ordering is still in demo mode: it prepares a WhatsApp message to the bakery and takes no payment. The customer reviews on the site are sample text.",
    image: "/projects/blue-ribbon-bakery/home.webp", imageAlt: "Blue Ribbon Bakery storefront homepage", imageWidth: 1440, imageHeight: 900,
    tour: {
      desktop: { src: "/projects/blue-ribbon-bakery/page.webp", alt: "Blue Ribbon Bakery homepage on a computer", width: 1440, height: 1500 },
      phone: { src: "/projects/blue-ribbon-bakery/phone.webp", alt: "Blue Ribbon Bakery homepage on a phone", width: 600, height: 1298 },
    },
    liveUrl: "https://blue-ribbon-bakery.vercel.app/",
  },
  {
    slug: "llm-reliability-lab", title: "LLM Reliability Lab", type: "AI engineering workspace", status: "Independent project",
    summary: "A workspace for testing an AI feature before customers rely on it: answer quality, bias, cost and prompt attacks.",
    role: "Product design, frontend and backend",
    problem: "An AI feature can look right in a demo and still fail with real users. Teams need a repeatable way to check it.",
    decisions: [
      { title: "Attack it before someone else does", body: "A set of prompt-injection tests runs against the detection rules and shows what was blocked, which rule caught it and what slipped through.", picture: { src: "/projects/llm-reliability-lab/security.webp", alt: "Security test results listing blocked and allowed prompts with the matching rule", width: 1130, height: 560 } },
      { title: "Measure what caching saves", body: "Benchmarks report hits, misses and lookup time, and keep measured numbers apart from estimated savings.", picture: { src: "/projects/llm-reliability-lab/cache.webp", alt: "Cache benchmark results with hits, misses and lookup times", width: 1130, height: 640 } },
      { title: "Clear about its limits", body: "Demo scores are labelled as demo scores, and each result says what it does not prove. Every run is saved, so changes can be compared." },
    ],
    architecture: "A Next.js interface on a Python and FastAPI service, using SQLite locally and PostgreSQL when hosted.",
    technologies: ["Next.js", "Python", "FastAPI", "SQLAlchemy"],
    note: "This is an engineering project that runs locally. The screens show runs with its built-in demo provider.",
    image: "/projects/llm-reliability-lab/page.webp", imageAlt: "LLM Reliability Lab interface", imageWidth: 1440, imageHeight: 900,
    tour: { desktop: { src: "/projects/llm-reliability-lab/page.webp", alt: "LLM Reliability Lab overview with saved test runs", width: 1440, height: 900 } },
  },
];

export const founders = [
  { id:"jaseem", initials:"JQ", name:"Jaseem Quraishi", role:"Co-Founder & Technical Lead", email:"jaseem1quraishi@gmail.com", linkedin:"https://www.linkedin.com/in/jaseem-quraishi/", phone:"+91 9555917856", whatsapp:"919555917856", description:"Leads the technical work from early architecture to production: frontend, backend, AI integration and deployment." },
  { id:"dhruv", initials:"DMV", name:"Dhruv Moses Vats", role:"Co-Founder & Business Development Lead", email:"dhruvmoses15@gmail.com", linkedin:"https://www.linkedin.com/in/dhruvmoses/", phone:"+91 9555985754", whatsapp:"919555985754", description:"Leads client discovery, then keeps scope, decisions and next steps clear all the way through delivery." },
] as const;

/** What we do in each step, what it needs from the client and what the client has after it. */
export const processSteps = [
  { title: "Discover", copy: "We learn how your business works, who will use this and what goes wrong today.", need: "the problem, in your own words", get: "a shared view of what has to change" },
  { title: "Define", copy: "We agree what to build first, what can wait and how we will know it is done.", need: "a yes to the plan", get: "the scope, timing and cost" },
  { title: "Design", copy: "You see how it will look and work before we build it, while changes are still easy.", need: "your honest reaction", get: "a design you can look at and change" },
  { title: "Build", copy: "We build it in small parts and show you each one, so you can steer.", need: "quick feedback on each part", get: "working parts, one after the other" },
  { title: "Validate", copy: "We test that it works, that everyone can use it, that it is fast and that odd cases are handled.", need: "a try with your own team", get: "a tested product" },
  { title: "Launch & support", copy: "We release it carefully, write down how it works and stay available after launch.", need: "the go-ahead", get: "a live, documented product" },
];

/** The points where work stops until the client agrees, and what each yes starts. */
export const approvals = [
  { title: "The plan", copy: "What we build, when it is ready and what it costs. No work begins before this.", then: "Yes to the plan. We start the design." },
  { title: "The design", copy: "How it looks and works. You can still change it easily, because nothing is built yet.", then: "Yes to the design. We start to build." },
  { title: "The launch", copy: "The finished product, tested by us and tried by your own team.", then: "Yes to the launch. It goes live." },
];

export const faqs = [
  { question:"What kinds of projects are a good fit?", answer:"Projects where software has a clear business job: generating demand, improving an operation, launching a product or adding a well-defined AI capability." },
  { question:"Who will we work with?", answer:"Directly with the two founders. Technical decisions stay with Jaseem; discovery, communication and coordination stay with Dhruv." },
  { question:"Can you work with an existing product?", answer:"Yes. We can audit an existing codebase, stabilize it and improve it incrementally when a full rebuild is not justified." },
  { question:"How much will it cost, and how long will it take?", answer:"It depends on the scope, so we don’t publish a price list. We agree the scope, timing and cost with you before any work begins." },
  { question:"What happens after launch?", answer:"We release carefully, document the system and stay available for support after launch." },
  { question:"How do engagements begin?", answer:"With a focused conversation about the business problem, users, current systems, constraints and desired outcome. We then recommend a practical next step." },
];

export const nextSteps = ["Tell us the problem", "A founder replies", "We talk it through", "We agree scope, timing and cost"];

export const inquiry = {
  heading:"Let’s build the right thing, properly.",
  description:"Tell us what needs to change. We’ll respond with candid questions and a practical next step.",
};

export const homeContent = {
  intro: { eyebrow: "A small studio for big ideas", title: "Made with care. Built to work.", description: "From the first conversation to the final handover, we turn your business needs into a digital experience people want to use." },
  services: { eyebrow: "What we do", title: "The right tools for what comes next.", description: "Whether you are starting fresh or improving what you have, we begin with the problem and build around your goals." },
  work: { eyebrow: "Selected work", title: "Ideas, made real.", description: "A selection of client work and independent projects. Each is clearly labelled." },
  process: { eyebrow: "How we work", title: "A clear path from idea to launch.", description: "Direct communication, thoughtful decisions and a scope you can understand." },
  budget: { eyebrow: "Working together", title: "A good fit starts with a conversation.", description: "We work with growing businesses to define a suitable scope. Timing and costs are agreed before work begins." },
} as const;



export const homeServices = [
  { title: "Business websites & landing pages", description: "A clear, thoughtful website that helps people understand your business and get in touch.", detail: "Responsive design · enquiries · SEO basics", href: "/services/business-websites" },
  { title: "Redesigns & improvements", description: "Improve an existing website, keeping what works and addressing what holds it back.", detail: "Design updates · usability · performance", href: "/services/redesigns" },
] as const;

export const homeServiceDetails: Service[] = [
  { ...legacyServices[0], slug: "business-websites", title: "Business websites & landing pages", shortTitle: "Business websites", benefit: "Help people understand your business and get in touch.", summary: homeServices[0].description },
  { ...legacyServices[0], slug: "redesigns", relatedProjectSlugs: [], title: "Redesigns & improvements", shortTitle: "Redesigns", benefit: "Keep what works and fix what holds your site back.", summary: homeServices[1].description, audience: "Businesses looking to improve an existing website.", value: "A clearer, more effective website that builds on what already works.", problems: ["Outdated design and unclear messaging", "Difficult navigation or poor mobile experience", "Slow or hard-to-maintain pages"], deliverables: ["Existing website review", "Design and usability improvements", "Responsive implementation and validation"], deliverySteps: ["Review the current website", "Agree on priorities and scope", "Design and implement improvements", "Validate the updated experience"] },
];

export const services: Service[] = [saasService, ...homeServiceDetails, ...legacyServices.filter(service => ["custom-software", "mobile-applications", "api-backend-development"].includes(service.slug))];
export const allServices: Service[] = [...services, ...legacyServices.filter(service => !services.some(current => current.slug === service.slug))];
