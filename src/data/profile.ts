import type { ProjectId, SiteContent } from '../content/types';

export const profile = {
    name: 'Enzo Breischatt',
    handle: 'enzobreisc',
    city: 'Balneário Camboriú',
    email: 'enzobreischatt3@gmail.com',
    githubUrl: 'https://github.com/enzobreisc',
} as const;

interface Project {
    name: string;
    repository: string;
    siteUrl: string;
    startedAt: Date;
    stack: string;
}

export const projects: Record<ProjectId, Project> = {
    releia: {
        name: 'releia',
        repository: 'enzobreisc/releia',
        siteUrl: 'https://enzobreisc.github.io/releia/',
        startedAt: new Date('2026-10-15T12:00:00Z'),
        stack: 'Laravel, NativePHP, Inertia, React, TypeScript, SQLite',
    },
    'lance-a-lance': {
        name: 'lance a lance',
        repository: 'enzobreisc/lance-a-lance',
        siteUrl: 'https://enzobreisc.github.io/lance-a-lance/',
        startedAt: new Date('2026-11-26T12:00:00Z'),
        stack: 'TypeScript, React, Vite, Stockfish, chess.js, IndexedDB',
    },
};

export const projectIds = Object.keys(projects) as ProjectId[];

export const experienceStack =
    'Next.js, React, TypeScript, PostgreSQL, Supabase, Redis, Vercel, n8n';

export const technologies: Record<keyof SiteContent['technologies']['groups'], string> = {
    frontEnd: 'TypeScript, JavaScript, React, Next.js, Tailwind CSS, Vite',
    backEnd: 'Node.js, PHP, Laravel, REST APIs',
    data: 'PostgreSQL, Supabase (RLS), Redis, SQLite, MySQL',
    desktop: 'NativePHP, Electron',
    tools: 'Git, GitHub Actions, Vercel, Docker, Vitest, Pest, n8n, Linux, Figma, C++',
};
