export type Locale = 'pt-BR' | 'en';

export type ProjectId = 'releia' | 'lance-a-lance';

export type SectionId = ProjectId | 'about' | 'experience' | 'contact';

export interface ProjectCopy {
    shortcut: string;
    claim: string;
    kind: string;
    summary: string;
    highlights: string[];
    screenshotAlts: {
        primary: string;
        secondary: string;
    };
    openProject: string;
    story: string;
}

export interface SiteContent {
    meta: {
        title: string;
        description: string;
        jobTitle: string;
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
    projects: {
        sourceCode: string;
        commits: string;
        since: string;
        releia: ProjectCopy;
        'lance-a-lance': ProjectCopy & { note: string };
    };
    about: {
        title: string;
        degree: string;
        university: string;
        studyPeriod: string;
        statement: string;
        workTitle: string;
        work: string;
    };
    experience: {
        title: string;
        period: string;
        role: string;
        company: string;
        summary: string;
        areas: {
            title: string;
            description: string;
        }[];
    };
    technologies: {
        title: string;
        claim: string;
        groups: {
            frontEnd: string;
            backEnd: string;
            data: string;
            desktop: string;
            tools: string;
        };
    };
    contact: {
        title: string;
        openGithub: string;
        sendEmail: string;
    };
}
