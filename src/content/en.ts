import type { SiteContent } from './types';

export const english: SiteContent = {
    meta: {
        title: 'Enzo Breischatt · Full stack developer',
        description:
            'Web and desktop applications with Laravel, Next.js, React and TypeScript. Projects, experience and contact.',
        jobTitle: 'Full stack developer',
        socialImage: {
            path: '/social-en.png',
            alt: 'Enzo Breischatt, full stack developer, and screens of the releia and lance a lance projects',
        },
    },
    navigation: {
        sectionsLabel: 'Sections',
        languageLabel: 'Language',
        sections: {
            releia: 'releia',
            'lance-a-lance': 'lance a lance',
            about: 'about',
            experience: 'experience',
            contact: 'contact',
        },
    },
    intro: {
        headline:
            'Web and desktop applications with Laravel, Next.js, React and TypeScript: APIs, authentication, payments and SQL databases.',
        focus: 'Full stack · Laravel',
        school: 'Univali · Computer Science',
    },
    projects: {
        sourceCode: 'Source',
        commits: 'commits',
        since: 'since',
        releia: {
            shortcut: 'Reading app for Mac',
            claim: 'Your reading history, as a heatmap.',
            kind: 'Mac app',
            summary:
                'A Mac app that turns the physical books you read into data, all local and offline.',
            highlights: [
                'Books added by ISBN or title, with three data sources, fallback and cache.',
                'Bookcase with free shelves, filled by dragging books onto them, and spine scanning from a shelf photo with perspective correction.',
                'Record the page you stopped on straight from the home screen, with an optional timer, or from the menu bar.',
                'Phone PWA sharing the Mac database over Tailscale, plus a lock screen widget.',
                'Heatmap, yearly recap and suggestions that explain why.',
                'Assistant chat over the whole library on a local model (Ollama): it reads books, notes and stats, and changes data only after you confirm.',
            ],
            screenshotAlts: { primary: 'releia home screen', secondary: 'releia statistics' },
            openProject: 'Open demo',
            story: 'I missed a practical way to keep track of all the books I had. I joined cataloging with a system of notes and statistics.',
        },
        'lance-a-lance': {
            shortcut: 'Chess analysis in the browser',
            claim: 'Where your games slip away.',
            kind: 'Web',
            note: 'Stockfish in the browser · no server',
            summary:
                'A chess game analyzer that shows where the advantage slipped away, running entirely in the browser.',
            highlights: [
                'Imports from Lichess, Chess.com or a PGN file.',
                'Results for each opening, by color and by variation.',
                'Advantage chart, engine lines and accuracy for each side.',
                'No sign-up: games and analyses stay in your browser.',
            ],
            screenshotAlts: {
                primary: 'A game analysis in lance a lance',
                secondary: 'Openings in lance a lance',
            },
            openProject: 'Open site',
            story: 'Analyzing your own games, understanding openings and other points is complicated on the chess platforms available. The project is new and will still gain new areas.',
        },
    },
    about: {
        title: 'About',
        degree: 'BSc in Computer Science',
        university: 'Universidade do Vale do Itajaí (Univali)',
        studyPeriod: '2026 – 2030 (expected)',
        statement:
            'I started programming as a teenager, to solve math problems. I built releia and lance a lance in areas I have cared about since I was a kid, solving problems in each of them.',
        workTitle: 'At work',
        work: 'I like to keep the environment organized: tests, operations and data in order, CI/CD and attention to performance.',
    },
    experience: {
        title: 'Professional experience',
        period: 'Feb 2026 – present',
        role: 'Full Stack Developer',
        company: 'Radiology SaaS, an AI-assisted radiology reporting platform',
        summary: 'My current job, since February 2026, from the interface to the database.',
        areas: [
            {
                title: 'Report editor',
                description: 'I built the platform editor, with voice dictation and AI generation.',
            },
            {
                title: 'APIs and database',
                description:
                    'I created the Next.js APIs used by the web and mobile apps and modeled the PostgreSQL database with Supabase.',
            },
            {
                title: 'Integrations',
                description:
                    'I integrated payments with Asaas, automated emails with Resend and AI flows with n8n.',
            },
            {
                title: 'Accounts and administration',
                description:
                    'I built the admin panel, managing users, plans and leads, as well as Google sign-in, plan-based usage limits and notifications.',
            },
            {
                title: 'Security and quality',
                description:
                    'I strengthened security with access control (RLS), measures related to the LGPD data protection law and automated tests in CI.',
            },
        ],
    },
    technologies: {
        title: 'Technologies',
        claim: 'From the database to the app window.',
        groups: {
            frontEnd: 'Front end',
            backEnd: 'Back end',
            data: 'Data',
            desktop: 'Desktop',
            tools: 'Tools and others',
        },
    },
    contact: {
        title: 'Contact',
        openGithub: 'Open GitHub',
        sendEmail: 'Send email',
    },
};
