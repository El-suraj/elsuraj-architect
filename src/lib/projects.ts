export const categories = ["All", "Business systems", "AI & voice", "Web3", "Civic & data", "Web apps"] as const;
export type Category = typeof categories[number];
export type Project = {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  stage: string;
  summary: string;
  problem: string;
  built: string;
  evidence: string;
  workflow: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
};

const git = (repo: string) => `https://github.com/El-suraj/${repo}`;

export const projects: Project[] = [
  {
    id: "egypt-plugs", title: "Egypt Plugs", category: "Business systems", stage: "Logistics SaaS pilot", featured: true,
    summary: "A logistics dashboard that keeps shipments, invoices and reporting in sync.",
    problem: "Shipping staff need one record of what moved, what a customer owes, and what has actually been paid.",
    built: "I built React workflows for shipments, customers and invoices, then worked on financial reporting with role- and location-scoped views.",
    evidence: "Passed 18 of 18 local manual acceptance checks for reporting, covering partial payments, customer credits, reversals and scoped access.",
    workflow: ["Shipment intake", "Invoice & payment", "Reporting"], stack: ["React", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    id: "electricity-ticketing", title: "Electricity Ticketing", category: "Business systems", stage: "Working build", featured: true,
    summary: "A complaints desk that routes electricity issues to the right resolver and tracks what happens next.",
    problem: "Once a complaint is handed off, staff need to see who owns it and whether it is being resolved.",
    built: "I built ticket intake, resolver routing, role-based views, escalation tracking and notifications using Laravel and Inertia.",
    evidence: "The workflow ties ticket assignment and escalation history together so staff can follow the handoff.",
    workflow: ["Log complaint", "Route to resolver", "Track escalation"], stack: ["Laravel", "PostgreSQL", "React", "Inertia"], repo: git("electricity-ticketing"),
  },
  {
    id: "microtask", title: "Microtask Platform", category: "Business systems", stage: "Full-stack project", featured: true,
    summary: "A task marketplace with proof review and safeguards against crediting a wallet twice.",
    problem: "Two reviewers approving the same submission should never result in two credits for one task.",
    built: "I implemented the task submission and review flow, and put the approval and wallet credit in a Prisma transaction. Admin access was scoped by role and territory.",
    evidence: "The application links proof submission, review and wallet credit in one workflow with one credit per approved submission.",
    workflow: ["Submit proof", "Review task", "Credit wallet"], stack: ["Next.js", "Express", "Prisma", "PostgreSQL"], repo: git("Microtask-platform"),
  },
  {
    id: "interview-prep", title: "PrepWise · AI Interview Practice", category: "AI & voice", stage: "Voice application",
    summary: "A voice-first app for practicing interviews out loud.",
    problem: "Practicing from a list of questions doesn’t feel like answering in a real interview.",
    built: "The PrepWise app combines Next.js and Firebase with Vapi voice conversations for mock interviews.",
    evidence: "The project brings the prompt and spoken response into the same practice session.",
    workflow: ["Start a session", "Hear the question", "Answer aloud"], stack: ["Next.js", "Firebase", "Vapi"], repo: git("AI-Interview-Platform"),
  },
  {
    id: "trustpay", title: "TrustPay AI", category: "Web3", stage: "Hackathon prototype",
    summary: "Milestone-based escrow for freelance payments, built as a Solana prototype.",
    problem: "Clients and freelancers need a shared record of when funds are held and what triggers release.",
    built: "I contributed to the Rust smart contract work for a prototype that models funding, milestone approval and escrow release.",
    evidence: "Prototype work, not a claim of production payment volume or audited contracts.",
    workflow: ["Fund escrow", "Review milestone", "Release funds"], stack: ["Solana", "Rust", "Anchor", "React Native"], repo: git("TrustPay-"),
  },
  {
    id: "grooveli", title: "Grooveli", category: "AI & voice", stage: "Team project & experiments",
    summary: "Responsive product pages alongside experiments with speech systems.",
    problem: "The team needed a clear public site and a practical way to compare voice tooling.",
    built: "I translated designs into reusable Next.js components and refined the layout across devices. In the AI Lab I experimented with text-to-speech options.",
    evidence: "Public-facing frontend work and a separate repository for voice experiments.",
    workflow: ["Design reference", "Responsive components", "Voice experiments"], stack: ["Next.js", "TypeScript", "Tailwind CSS", "Text-to-speech"], repo: git("grooveli-ai-lab"),
  },
  {
    id: "veriflux", title: "Veriflux", category: "Web3", stage: "Blockchain project",
    summary: "A way to issue and verify credentials on the Internet Computer.",
    problem: "Someone checking a certificate needs a reliable way to confirm it was issued.",
    built: "I built the Motoko logic for issuing and verifying certificates and a React frontend for the verification workflow.",
    evidence: "The project combines the verification interface and the on-chain record.",
    workflow: ["Issue certificate", "Store verification record", "Check credential"], stack: ["Motoko", "Internet Computer", "React"], repo: git("Veriflux"),
  },
  {
    id: "election-results", title: "Election Results Visualizer", category: "Civic & data", stage: "Data visualization project",
    summary: "A Nigerian election map that can drill down from the national view to wards.",
    problem: "Flat result tables make it difficult to see how an election breaks down across places.",
    built: "I built the state, LGA and ward drill-down and party-color mapping, with data preparation from public documents and web sources.",
    evidence: "The map supports multiple election categories rather than treating the presidential result as the entire dataset.",
    workflow: ["Choose election", "Explore state & LGA", "Inspect ward"], stack: ["Laravel", "Python", "OCR"],
  },
  {
    id: "electopedia", title: "Electopedia", category: "Civic & data", stage: "Public project",
    summary: "A progressive web app that makes Nigerian election information easier to find.",
    problem: "Election dates, civic education and legal information can be scattered across different sources.",
    built: "The app puts election information and civic reading in one interface, designed to be usable on phones.",
    evidence: "The public repository documents the project’s civic education and legal transparency goals.",
    workflow: ["Find election information", "Read civic guides", "Explore legal context"], stack: ["JavaScript", "PWA"], repo: git("Electopedia-"), demo: "https://electopedia.vercel.app/",
  },
  {
    id: "connectsphere", title: "ConnectSphere", category: "Civic & data", stage: "Academic database portfolio",
    summary: "A database design study for social interactions, wallets and transactions.",
    problem: "A social product needs to support relationships, threaded comments and financial records as data grows.",
    built: "I modeled the social schema in PostgreSQL and MongoDB, evaluated indexes on a generated dataset, and explored partitioning and replica lag.",
    evidence: "An academic database project using simulated records, not a production social network.",
    workflow: ["Model relationships", "Generate data", "Compare queries"], stack: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    id: "egypt-shop", title: "Egypt Direct Shop", category: "Web apps", stage: "Public project",
    summary: "A customer-facing storefront, separate from the Egypt Plugs operations dashboard.",
    problem: "A storefront and an internal shipping dashboard serve different audiences.",
    built: "I built a separate web storefront for the catalog and shopping experience.",
    evidence: "The storefront source is linked below; this is not the internal shipments or invoicing product.",
    workflow: ["Enter storefront", "Browse products", "Inspect an item"], stack: ["TypeScript"], repo: git("egypt-direct-shop"), demo: "https://egypt-direct-shop.vercel.app/",
  },
  {
    id: "dctv-earn", title: "DCTV Earn", category: "Business systems", stage: "Backend work",
    summary: "REST APIs for task submissions, administrative reviews and wallets.",
    problem: "Submissions need a consistent path from user activity to review and account credit.",
    built: "I built and documented API endpoints for task submissions, administrative reviews and wallet workflows.",
    evidence: "The case study focuses on backend work; the repository is linked below.",
    workflow: ["Submit task", "Admin review", "Update wallet"], stack: ["REST APIs", "Node.js"], repo: git("dctvEarn-Backend"),
  },
  {
    id: "arbflow", title: "ArbFlow AI Dashboard", category: "Web3", stage: "Dashboard project",
    summary: "A dashboard concept for monitoring crypto-market spreads.",
    problem: "Comparing price differences across pairs is easier with one clear view.",
    built: "The dashboard presents an interface for comparing spreads and monitoring market activity.",
    evidence: "Shown as a dashboard, without claims about live trading returns, volume or execution latency.",
    workflow: ["Choose market pair", "Compare spreads", "Review activity"], stack: ["TypeScript"], repo: git("arbflow-ai-dashboard"),
  },
];

export const archive = [
  {
    "name": "Afritrade",
    "url": "https://github.com/El-suraj/Afritrade",
    "language": "TypeScript"
  },
  {
    "name": "Ai-music-Studio",
    "url": "https://github.com/El-suraj/Ai-music-Studio",
    "language": "TypeScript"
  },
  {
    "name": "blogging-api",
    "url": "https://github.com/El-suraj/blogging-api",
    "language": "JavaScript"
  },
  {
    "name": "Blogging-api2",
    "url": "https://github.com/El-suraj/Blogging-api2",
    "language": "JavaScript"
  },
  {
    "name": "Chirper",
    "url": "https://github.com/El-suraj/Chirper",
    "language": "PHP"
  },
  {
    "name": "Dctv-Africa-Elearning-",
    "url": "https://github.com/El-suraj/Dctv-Africa-Elearning-",
    "language": "JavaScript"
  },
  {
    "name": "Drum-kit-",
    "url": "https://github.com/El-suraj/Drum-kit-",
    "language": "JavaScript"
  },
  {
    "name": "FilmFusion",
    "url": "https://github.com/El-suraj/FilmFusion",
    "language": "JavaScript"
  },
  {
    "name": "github-portfolio",
    "url": "https://github.com/El-suraj/github-portfolio",
    "language": "JavaScript"
  },
  {
    "name": "github-repo-search",
    "url": "https://github.com/El-suraj/github-repo-search",
    "language": "JavaScript"
  },
  {
    "name": "maketting-dashboard",
    "url": "https://github.com/El-suraj/maketting-dashboard",
    "language": "TypeScript"
  },
  {
    "name": "Newsletter-Signup-Page",
    "url": "https://github.com/El-suraj/Newsletter-Signup-Page",
    "language": "HTML"
  },
  {
    "name": "Note-App",
    "url": "https://github.com/El-suraj/Note-App",
    "language": "JavaScript"
  },
  {
    "name": "Notes-app",
    "url": "https://github.com/El-suraj/Notes-app",
    "language": "JavaScript"
  },
  {
    "name": "SSDMA-Procurement-system",
    "url": "https://github.com/El-suraj/SSDMA-Procurement-system",
    "language": null
  },
  {
    "name": "story",
    "url": "https://github.com/El-suraj/story",
    "language": null
  },
  {
    "name": "video-editor",
    "url": "https://github.com/El-suraj/video-editor",
    "language": null
  }
];
