import type { SiteContent } from '../content/types';

export const profile = {
    name: 'Enzo Breischatt',
    handle: 'enzobreisc',
    city: 'Balneário Camboriú',
    email: 'enzobreischatt3@gmail.com',
    githubUrl: 'https://github.com/enzobreisc',
} as const;

export const releia = {
    name: 'releia',
    repository: 'enzobreisc/releia',
    demoUrl: 'https://enzobreisc.github.io/releia/',
    startedAt: new Date('2026-10-15T12:00:00Z'),
    stack: 'Laravel, NativePHP, Inertia, React, TypeScript, SQLite',
} as const;

export const trilha = {
    repository: 'enzobreisc/trilha',
    stack: 'Laravel, NativePHP, React',
} as const;

export const fuelPrices = {
    repository: 'enzobreisc/preconabomba',
    stack: 'Python, Astro',
} as const;

export const experienceStack = 'Next.js, React, TypeScript, Supabase (PostgreSQL), Redis, Vercel';

export const technologies: Record<keyof SiteContent['technologies']['groups'], string> = {
    backEnd: 'Laravel, PHP, MySQL, PostgreSQL, SQLite, Supabase, Docker',
    frontEnd: 'React, Next.js, TypeScript, JavaScript, Tailwind, Vite',
    desktop: 'NativePHP, Electron',
    tools: 'Git, GitHub, Linux, Vercel, Figma, C++',
};
