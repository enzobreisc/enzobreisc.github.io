import type { SiteContent } from './types';

export const english: SiteContent = {
    meta: {
        title: 'Enzo Breischatt · Full stack developer',
        description:
            'Web and desktop applications with Laravel, Next.js, React and TypeScript. Projects, experience and contact.',
        socialImage: {
            path: '/social-en.png',
            alt: 'Enzo Breischatt, full stack developer, and the home screen of the releia app',
        },
    },
    navigation: {
        sectionsLabel: 'Sections',
        languageLabel: 'Language',
        sections: { projects: 'projects', experience: 'experience', contact: 'contact' },
    },
    intro: {
        headline:
            'Web and desktop applications with Laravel, Next.js, React and TypeScript: APIs, authentication, payments and SQL databases.',
        focus: 'Full stack · Laravel',
        school: 'Univali · Computer Science',
    },
    featured: {
        summary:
            'A Mac app that turns the physical books you read into data, all local and offline.',
        highlights: [
            'Books added by ISBN or title, with shelves, tags and a reading queue.',
            'Sessions, progress and highlights, straight from the menu bar.',
            'Phone PWA sharing the Mac database over Tailscale, plus a lock screen widget.',
            'Heatmap, yearly recap and suggestions that explain why.',
        ],
        screenshotAlt: 'releia home screen',
        openDemo: 'Open demo',
        sourceCode: 'Source',
        commits: 'commits',
        since: 'since',
    },
    otherProjects: {
        title: 'other projects',
        trilha: {
            name: 'trilha',
            summary:
                'Desktop app to follow a study roadmap topic by topic, with session logs and reviews after 7 and 30 days.',
        },
        fuelPrices: {
            name: 'Preço na Bomba',
            summary:
                'Where fuel is cheapest in Brazil. Weekly ETL and a dashboard over open data from ANP, the national fuel agency. In progress.',
        },
    },
    experience: {
        title: 'experience',
        role: 'Radiology SaaS · Full Stack Developer',
        period: 'Feb 2026 – present',
        summary: 'AI-assisted radiology reporting platform.',
        highlights: [
            'Report editor with AI-assisted generation and voice dictation.',
            'Authentication, Google sign-in and plan-based usage limits.',
            'Admin panel, notifications and automated emails.',
            'CI checks, tests and access control reviews.',
        ],
    },
    technologies: {
        title: 'technologies',
        groups: {
            backEnd: 'Back end',
            frontEnd: 'Front end',
            desktop: 'Desktop',
            tools: 'Tools and others',
        },
    },
    education: {
        title: 'education',
        degree: 'BSc in Computer Science, Universidade do Vale do Itajaí (Univali)',
        period: '2026 – 2030 (expected)',
    },
};
