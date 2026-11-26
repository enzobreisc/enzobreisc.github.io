export type Locale = 'pt-BR' | 'en';

export type SectionId = 'projects' | 'experience' | 'contact';

export interface ProjectCopy {
    name: string;
    summary: string;
}

export interface SiteContent {
    meta: {
        title: string;
        description: string;
        socialImage: {
            path: string;
            alt: string;
        };
    };
    navigation: {
        sectionsLabel: string;
        languageLabel: string;
        sections: Record<SectionId, string>;
    };
    intro: {
        headline: string;
        focus: string;
        school: string;
    };
    featured: {
        summary: string;
        highlights: string[];
        screenshotAlt: string;
        openDemo: string;
        sourceCode: string;
        commits: string;
        since: string;
    };
    otherProjects: {
        title: string;
        trilha: ProjectCopy;
        fuelPrices: ProjectCopy;
    };
    experience: {
        title: string;
        role: string;
        period: string;
        summary: string;
        highlights: string[];
    };
    technologies: {
        title: string;
        groups: {
            backEnd: string;
            frontEnd: string;
            desktop: string;
            tools: string;
        };
    };
    education: {
        title: string;
        degree: string;
        period: string;
    };
}
