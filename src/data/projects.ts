import type { Project } from "../types/portfolio";

export const PROJECTS: Project[] = [
  {
    id: "gblack-admin",
    title: "GBlack Admin Portal",
    subtitle:
      "Enterprise Mobility Dispatch, Live Map Tracking & Operations Console",
    category: "Enterprise Portals",
    featured: true,
    role: "Senior Software Engineer • Robosoft Technologies",
    duration: "Feb 2026 – Present",
    description:
      "Enterprise mobility administration portal built with React.js, TypeScript, Tailwind CSS, and REST APIs supporting daily dispatch operations across Live Trips (Map View & Table View), Scheduled/Past Trips, Pilot & Vehicle Management, Audit Management, Messages & Broadcast, and Issues & Escalation.",
    highlights: [
      "Built Live Trips Map & Table Views with status tabs (All Live, En Route, In Trip, Unreachable, Delayed, Route Deviation) and multi-criteria filtering (City, Ride Status, Pickup/Drop, Vehicle Category/Make/Type, Operational Risk, Trip Type, Partners, VIP).",
      "Integrated Google Maps for live pilot/vehicle location tracking, Razorpay for payments, Twilio for communications, WebSockets, and Firebase FCM for real-time notifications.",
      "Contributed to shared component libraries and optimized data-fetching patterns, cutting initial page load times by 35%.",
    ],
    challenges: [
      "Synchronizing high-frequency live location and trip status updates across map markers and filtered table views without triggering unnecessary re-renders.",
      "Maintaining consistent UI behavior and validation rules across multiple operational workflows and user roles.",
    ],
    architectureNotes: [
      "Used Cursor and GitHub Copilot for code analysis, refactoring, code reviews, and automated unit-test generation.",
      "Combined WebSockets, Firebase FCM, and TanStack Query to synchronize live trip updates, escalations, and notifications smoothly.",
      "Structured shared UI primitives and memoized selectors/components to keep multi-filter operational views responsive.",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Google Maps",
      "Razorpay",
      "Twilio",
      "WebSocket",
      "Firebase FCM",
    ],
    imageUrl: "src/assets/adminPortal.png",
    browserLabel: "admin.gblack/live-trips",
  },
  {
    id: "gblack-partner",
    title: "GBlack Partner Portal",
    subtitle:
      "Corporate Partner Booking, Credit Management & Live Trip Tracking",
    category: "Enterprise Portals",
    featured: true,
    role: "Senior Software Engineer • Robosoft Technologies",
    duration: "Feb 2026 – Present",
    description:
      "Partner-facing enterprise mobility web portal built with React.js, TypeScript, and Tailwind CSS enabling corporate partners to book trips, track active/scheduled/past rides, manage VIP lists, monitor available credit limits, handle payments, and raise issues.",
    highlights: [
      "Built Partner Overview dashboard with KPI cards (Active Rides, Scheduled Today, Available Credit limit tracking, Trips This Month) and live trip cards with real-time Track and Share Trip actions.",
      "Delivered end-to-end Book a Trip, Live/Scheduled/History views, VIP List, Payments (Razorpay), Users, Issues, and Concierge modules with dynamic search and validation.",
      "Leveraged shared UI components and streamlined data fetching to achieve a 35% reduction in initial page load time.",
    ],
    challenges: [
      "Designing clear self-service booking, credit visibility, and live ride tracking workflows for corporate partner users across desktop and mobile viewports.",
      "Sharing UI primitives between Admin and Partner portals while preserving distinct partner branding and permissions.",
    ],
    architectureNotes: [
      "Shared reusable UI components across Admin and Partner portals to maintain consistent styling, validation, and accessibility.",
      "Paired real-time event listeners (WebSocket & FCM) with query invalidation and React.memo / useMemo performance optimizations.",
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Google Maps",
      "Razorpay",
      "Twilio",
      "Firebase FCM",
    ],
    imageUrl: "src/assets/partnerPortal.png",
    browserLabel: "partner.gblack/overview",
  },
  {
    id: "john-deere-expertconnect",
    title: "ExpertConnect Platform (Client: John Deere)",
    subtitle:
      "Enterprise Support Workflows, UI Stability & Automated E2E Testing",
    category: "Enterprise Portals",
    featured: true,
    role: "Next.js Developer • PruTech Solutions India Pvt Ltd",
    duration: "Aug 2024 – Nov 2025",
    description:
      "Developed and enhanced the ExpertConnect platform using React.js, Next.js, and TypeScript, delivering reliable frontend workflows, reusable components, and automated end-to-end testing in collaboration with global stakeholders.",
    highlights: [
      "Built reusable React components and resolved critical UI issues (multi-select dropdown behavior, navigation state retention), reducing production defects by 20%.",
      "Implemented and led WebdriverIO automation testing integrated with GitHub Actions to strengthen test coverage and release reliability.",
      "Collaborated directly with global clients for requirement discussions, technical walkthroughs, and Agile sprint planning.",
    ],
    challenges: [
      "Resolving complex multi-select dropdown state synchronization and preserving user filter/navigation state across Next.js route transitions.",
      "Establishing reliable automated E2E regression checks within CI/CD pipelines for frequent global releases.",
    ],
    architectureNotes: [
      "Fixed multi-select dropdown state synchronization and route/navigation state retention across Next.js views.",
      "Integrated WebdriverIO E2E suites into GitHub Actions CI/CD pipelines to catch regressions before deployment.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "WebdriverIO",
      "GitHub Actions",
      "CI/CD",
      "Jira",
    ],
    liveUrl: "https://expertconnect.deere.com/",
  },
  {
    id: "markys-rex-platforms",
    title: "Marky's & Rex Platforms",
    subtitle:
      "Modular React Architecture, Publishing Automation & Core Web Vitals",
    category: "Performance & Design Systems",
    featured: false,
    role: "React.js Developer • Impelsys Private Limited",
    duration: "May 2023 – Aug 2024",
    description:
      "Led frontend development for Marky's and Rex projects using React.js, emphasizing modular component architecture, clean state management, REST API integration for publishing automation, and Core Web Vitals improvements.",
    highlights: [
      "Led frontend development for Marky's and Rex with modular React components and predictable state management.",
      "Integrated REST APIs to support dynamic data-driven workflows and content publishing automation.",
      "Improved Core Web Vitals, accessibility, and visual consistency across core product screens.",
    ],
    challenges: [
      "Structuring modular React components capable of handling dynamic publishing automation states while improving Lighthouse and Core Web Vitals scores.",
    ],
    architectureNotes: [
      "Decoupled data-driven publishing workflows into reusable UI modules backed by clean state and API layers.",
      "Audited Lighthouse & Core Web Vitals metrics to refine rendering and layout stability.",
    ],
    techStack: [
      "React.js",
      "JavaScript (ES6+)",
      "REST APIs",
      "Core Web Vitals",
      "Lighthouse",
      "SCSS",
    ],
    liveUrl: "https://markyscaviar.com/",
  },
  {
    id: "igoalzero-platform",
    title: "iGoalZERO Configurable Design System",
    subtitle:
      "Dynamic Theming & Reusable UI Across Multi-Module Enterprise SaaS",
    category: "Performance & Design Systems",
    featured: false,
    role: "Software Developer (Frontend) • CodeCraft Technologies Private Limited",
    duration: "Mar 2020 – May 2023",
    description:
      "Developed a dynamic, configurable design system for the iGoalZERO platform, enabling consistent theming and reusable UI components across multi-module enterprise SaaS applications.",
    highlights: [
      "Engineered a configurable design system supporting dynamic theming and consistent UI components across SaaS modules.",
      "Coordinated sprint planning, effort estimation, and timeline management with cross-functional managers and stakeholders.",
    ],
    challenges: [
      "Creating a flexible, configurable component library that supports distinct module themes without duplicating CSS or component logic.",
    ],
    architectureNotes: [
      "Designed themeable component tokens and modular UI blocks adaptable across multiple enterprise modules.",
      "Aligned frontend estimates and delivery milestones closely with product and engineering stakeholders.",
    ],
    techStack: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "SCSS",
      "Design System",
    ],
    liveUrl: "https://www.igoalzero.com/",
  },
];
