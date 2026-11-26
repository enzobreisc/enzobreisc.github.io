import type { SiteContent } from './types';

export const portuguese: SiteContent = {
    meta: {
        title: 'Enzo Breischatt · Desenvolvedor full stack',
        description:
            'Aplicações web e desktop com Laravel, Next.js, React e TypeScript. Projetos, experiência e contato.',
        socialImage: {
            path: '/social-pt-br.png',
            alt: 'Enzo Breischatt, desenvolvedor full stack, e a tela inicial do app releia',
        },
    },
    navigation: {
        sectionsLabel: 'Seções',
        languageLabel: 'Idioma',
        sections: { projects: 'projetos', experience: 'experiência', contact: 'contato' },
    },
    intro: {
        headline:
            'Aplicações web e desktop com Laravel, Next.js, React e TypeScript: APIs, autenticação, pagamentos e bancos SQL.',
        focus: 'Full stack · Laravel',
        school: 'Univali · Ciência da Computação',
    },
    featured: {
        summary:
            'App para Mac que transforma os livros físicos que você lê em dados, tudo local e offline.',
        highlights: [
            'Cadastro por ISBN ou título, com estantes, etiquetas e fila de leitura.',
            'Sessões, progresso e trechos marcados, direto da barra de menus.',
            'PWA no celular com o mesmo banco do Mac via Tailscale, e widget na tela bloqueada.',
            'Mapa de calor, resumo do ano e sugestões com o motivo.',
        ],
        screenshotAlt: 'Tela inicial do releia',
        openDemo: 'Abrir demo',
        sourceCode: 'Código',
        commits: 'commits',
        since: 'desde',
    },
    otherProjects: {
        title: 'outros projetos',
        trilha: {
            name: 'trilha',
            summary:
                'App desktop para seguir um roteiro de estudos por tópicos, com registro de sessões e revisões em 7 e 30 dias.',
        },
        fuelPrices: {
            name: 'Preço na Bomba',
            summary:
                'Onde o combustível é mais barato no Brasil. ETL semanal e painel com dados da ANP. Em construção.',
        },
    },
    experience: {
        title: 'experiência',
        role: 'SaaS Radiológico · Desenvolvedor Full Stack',
        period: 'fev 2026 – atual',
        summary: 'Plataforma de laudos radiológicos com IA.',
        highlights: [
            'Editor de laudos com geração assistida por IA e ditado por voz.',
            'Autenticação, login com Google e controle de uso por plano.',
            'Painel administrativo, notificações e e-mails automáticos.',
            'Verificações no CI, testes e revisão de controle de acesso.',
        ],
    },
    technologies: {
        title: 'tecnologias',
        groups: {
            backEnd: 'Back-end',
            frontEnd: 'Front-end',
            desktop: 'Desktop',
            tools: 'Ferramentas e outras',
        },
    },
    education: {
        title: 'formação',
        degree: 'Bacharelado em Ciência da Computação, Universidade do Vale do Itajaí (Univali)',
        period: '2026 – 2030 (previsão)',
    },
};
