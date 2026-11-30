import type  { Project } from '../types/portfolio'

export const PROJECTS: Project[] = [
  {
    id: 'gblack-admin',
    title: 'GBlack Admin Portal',
    subtitle: 'Enterprise Mobility Dispatch, Escalations & Real-Time Operations',
    category: 'Enterprise Portals',
    featured: true,
    role: 'Senior Software Engineer • Robosoft Technologies',
    duration: 'Feb 2026 – Present',
    description:
      'Enterprise mobility administration portal built with React.js, TypeScript, Tailwind CSS, and REST APIs handling ~100 trips/day with end-to-end trip management, ticketing, issue escalation, guest/pilot workflows, and real-time notifications.',
    highlights: [
      'Built trip management, ticketing, issue escalation, guest/pilot workflows, and notification systems supporting ~100 trips/day with dynamic search, filters, and form validation.',
      'Integrated Google Maps for live vehicle tracking, Razorpay for payments, Twilio for communications, WebSockets, and Firebase FCM for push notifications.',
      'Contributed to shared component libraries and optimized data-fetching patterns, cutting initial page load times by 35%.'
    ],
    architectureNotes: [
      'Used Cursor and GitHub Copilot for code analysis, refactoring, code reviews, and automated unit-test generation.',
      'Combined WebSockets, Firebase FCM, and TanStack Query to synchronize live trip updates, escalations, and notifications without UI lag.',
      'Structured shared UI primitives and memoized selectors/components to keep high-filter operational views fast.'
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'REST APIs',
      'Google Maps',
      'Razorpay',
      'Twilio',
      'WebSocket',
      'Firebase FCM'
    ],
    mockupType: 'gblack-admin'
  },
  {
    id: 'gblack-partner',
    title: 'GBlack Partner Portal',
    subtitle: 'Partner Fleet Operations, Pilot Coordination & Live Tracking',
    category: 'Enterprise Portals',
    featured: true,
    role: 'Senior Software Engineer • Robosoft Technologies',
    duration: 'Feb 2026 – Present',
    description:
      'Partner-facing enterprise mobility web portal built with React.js, TypeScript, and Tailwind CSS for managing daily trip allocations (~100 trips/day), pilot/guest assignments, live route tracking, payment status, and instant alerts.',
    highlights: [
      'Delivered partner trip lifecycle, pilot/guest coordination, ticketing, and escalation flows with dynamic filtering and validation.',
      'Integrated Google Maps live tracking, Razorpay payment flows, Twilio communication, WebSockets, and Firebase FCM push alerts.',
      'Leveraged shared UI components and streamlined data fetching to achieve a 35% reduction in initial page load time.'
    ],
    architectureNotes: [
      'Shared reusable UI components across Admin and Partner portals to maintain consistent styling, validation, and accessibility.',
      'Paired real-time event listeners (WebSocket & FCM) with query invalidation and React.memo / useMemo performance optimizations.'
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Google Maps',
      'Razorpay',
      'Twilio',
      'Firebase FCM'
    ],
    mockupType: 'gblack-partner'
  },
  {
    id: 'john-deere-expertconnect',
    title: 'ExpertConnect Platform (Client: John Deere)',
    subtitle: 'Enterprise Support Workflows, UI Stability & Automated E2E Testing',
    category: 'Enterprise Portals',
    featured: true,
    role: 'Next.js Developer • PruTech Solutions India Pvt Ltd',
    duration: 'Aug 2024 – Nov 2025',
    description:
      'Developed and enhanced the ExpertConnect platform using React.js, Next.js, and TypeScript, delivering reliable frontend workflows, reusable components, and automated end-to-end testing in collaboration with global stakeholders.',
    highlights: [
      'Built reusable React components and resolved critical UI issues (multi-select dropdown behavior, navigation state retention), reducing production defects by 20%.',
      'Implemented and led WebdriverIO automation testing integrated with GitHub Actions to strengthen test coverage and release reliability.',
      'Collaborated directly with global clients for requirement discussions, technical walkthroughs, and Agile sprint planning.'
    ],
    architectureNotes: [
      'Fixed multi-select dropdown state synchronization and route/navigation state retention across Next.js views.',
      'Integrated WebdriverIO E2E suites into GitHub Actions CI/CD pipelines to catch regressions before deployment.'
    ],
    techStack: [
      'React.js',
      'Next.js',
      'TypeScript',
      'WebdriverIO',
      'GitHub Actions',
      'CI/CD',
      'Jira'
    ],
    mockupType: 'john-deere'
  },
  {
    id: 'markys-rex-platforms',
    title: "Marky's & Rex Platforms",
    subtitle: 'Modular React Architecture, Publishing Automation & Core Web Vitals',
    category: 'Performance & Design Systems',
    featured: false,
    role: 'React.js Developer • Impelsys Private Limited',
    duration: 'May 2023 – Aug 2024',
    description:
      "Led frontend development for Marky's and Rex projects using React.js, emphasizing modular component architecture, clean state management, REST API integration for publishing automation, and Core Web Vitals improvements.",
    highlights: [
      "Led frontend development for Marky's and Rex with modular React components and predictable state management.",
      'Integrated REST APIs to support dynamic data-driven workflows and content publishing automation.',
      'Improved Core Web Vitals, accessibility, and visual consistency across core product screens.'
    ],
    architectureNotes: [
      'Decoupled data-driven publishing workflows into reusable UI modules backed by clean state and API layers.',
      'Audited Lighthouse & Core Web Vitals metrics to refine rendering and layout stability.'
    ],
    techStack: [
      'React.js',
      'JavaScript (ES6+)',
      'REST APIs',
      'Core Web Vitals',
      'Lighthouse',
      'SCSS'
    ],
    githubUrl: 'https://github.com/dhanalakshmipoojary',
    mockupType: 'markys-rex'
  },
  {
    id: 'igoalzero-platform',
    title: 'iGoalZERO Configurable Design System',
    subtitle: 'Dynamic Theming & Reusable UI Across Multi-Module Enterprise SaaS',
    category: 'Performance & Design Systems',
    featured: false,
    role: 'Software Developer (Frontend) • CodeCraft Technologies Private Limited',
    duration: 'Mar 2020 – May 2023',
    description:
      'Developed a dynamic, configurable design system for the iGoalZERO platform, enabling consistent theming and reusable UI components across multi-module enterprise SaaS applications.',
    highlights: [
      'Engineered a configurable design system supporting dynamic theming and consistent UI components across SaaS modules.',
      'Coordinated sprint planning, effort estimation, and timeline management with cross-functional managers and stakeholders.'
    ],
    architectureNotes: [
      'Designed themeable component tokens and modular UI blocks adaptable across multiple enterprise modules.',
      'Aligned frontend estimates and delivery milestones closely with product and engineering stakeholders.'
    ],
    techStack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'Design System'],
    mockupType: 'igoalzero'
  }
];
