import type  { ExperienceItem } from '../types/portfolio'

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-robosoft',
    role: 'Senior Software Engineer',
    company: 'Robosoft Technologies',
    projectHighlight: 'GBlack Mobility Platform (Admin & Partner Portals)',
    duration: 'Feb 2026 – Present',
    location: 'Mangaluru / India',
    achievements: [
      'Developed enterprise web applications for the GBlack mobility platform using React.js, TypeScript, Tailwind CSS, and REST APIs across Admin and Partner portals.',
      'Built end-to-end trip management, ticketing, issue escalation, guest/pilot workflows, and notification systems handling ~100 trips/day with dynamic search, filters, and validation.',
      'Implemented key enterprise integrations including Google Maps for live tracking, Razorpay for payments, Twilio for communication, WebSockets, and Firebase FCM for push notifications.',
      'Contributed to shared component libraries and optimized data-fetching patterns, cutting initial page load times by 35%.',
      'Leveraged Cursor and GitHub Copilot for code analysis, refactoring, code reviews, and automated unit-test generation.'
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'REST APIs',
      'Google Maps',
      'Razorpay',
      'Twilio',
      'WebSocket',
      'Firebase FCM',
      'Cursor',
      'GitHub Copilot'
    ]
  },
  {
    id: 'exp-prutech',
    role: 'Next.js Developer',
    company: 'PruTech Solutions India Pvt Ltd (Client: John Deere)',
    projectHighlight: 'ExpertConnect Platform',
    duration: 'Aug 2024 – Nov 2025',
    location: 'India',
    achievements: [
      'Developed and enhanced the ExpertConnect platform using React.js, Next.js, and TypeScript, delivering robust frontend solutions.',
      'Built reusable React components and resolved critical UI issues (multi-select dropdown behavior, navigation state retention), reducing production defects by 20%.',
      'Implemented and led WebdriverIO automation testing with GitHub Actions integration, increasing test coverage and deployment reliability.',
      'Collaborated directly with global clients for requirement discussions, technical walkthroughs, and Agile sprint planning.'
    ],
    technologies: [
      'React.js',
      'Next.js',
      'TypeScript',
      'WebdriverIO',
      'GitHub Actions',
      'CI/CD',
      'Jira'
    ]
  },
  {
    id: 'exp-impelsys',
    role: 'React.js Developer',
    company: 'Impelsys Private Limited',
    projectHighlight: "Marky's & Rex Projects",
    duration: 'May 2023 – Aug 2024',
    location: 'India',
    achievements: [
      "Led frontend development for Marky's and Rex projects using React.js, focusing on modular component architecture and clean state management.",
      'Integrated REST APIs to support dynamic data-driven workflows and publishing automation.',
      'Improved Core Web Vitals, accessibility, and visual consistency, enhancing user experience across primary product interfaces.'
    ],
    technologies: ['React.js', 'JavaScript (ES6+)', 'REST APIs', 'Core Web Vitals', 'Lighthouse', 'SCSS']
  },
  {
    id: 'exp-codecraft',
    role: 'Software Developer (Frontend)',
    company: 'CodeCraft Technologies Private Limited',
    projectHighlight: 'iGoalZERO Platform',
    duration: 'Mar 2020 – May 2023',
    location: 'India',
    achievements: [
      'Developed a dynamic, configurable design system for the iGoalZERO platform, enabling consistent theming and reusable UI components across multi-module enterprise SaaS applications.',
      'Coordinated sprint planning, effort estimation, and timeline management with cross-functional managers and stakeholders.'
    ],
    technologies: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS', 'Agile']
  }
];