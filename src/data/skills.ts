import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        title: 'Frontend',
        iconName: 'code',
        accentColor: 'border-sky-500/30',
        skills: [
            'React.js',
            'Next.js',
            'JavaScript (ES6+)',
            'TypeScript',
            'HTML5',
            'CSS3',
            'Tailwind CSS',
            'SCSS'
        ]
    },
    {
        title: 'State & API Management',
        iconName: 'layers',
        accentColor: 'border-violet-500/30',
        skills: [
            'TanStack Query (React Query)',
            'Redux Toolkit',
            'Zustand',
            'REST APIs',
            'GraphQL',
            'WebSocket'
        ]
    },
    {
        title: 'Integrations & Real-Time',
        iconName: 'globe',
        accentColor: 'border-amber-500/30',
        skills: [
            'Google Maps',
            'Razorpay',
            'Twilio',
            'Firebase Cloud Messaging (FCM)'
        ]
    },
    {
        title: 'Testing & Performance',
        iconName: 'shield',
        accentColor: 'border-rose-500/30',
        skills: [
            'WebdriverIO',
            'Vitest',
            'Unit/E2E Testing',
            'Core Web Vitals',
            'Lighthouse',
            'React.memo',
            'useMemo'
        ]
    },
    {
        title: 'Developer Tools & DevOps',
        iconName: 'terminal',
        accentColor: 'border-cyan-500/30',
        skills: [
            'Cursor',
            'Kiro',
            'GitHub Copilot',
            'Git',
            'GitHub',
            'GitLab',
            'GitHub Actions',
            'CI/CD',
            'Jira',
            'SonarQube'
        ]
    },
    {
        title: 'Architecture & Delivery',
        iconName: 'cpu',
        accentColor: 'border-emerald-500/30',
        skills: [
            'Shared Design Systems',
            'Dynamic Filtering & Validation',
            'Agile Sprint Planning',
            'Cloud Computing (NPTEL)'
        ]
    }
];