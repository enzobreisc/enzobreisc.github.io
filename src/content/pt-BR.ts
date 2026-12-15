import type { SiteContent } from './types';

export const portuguese: SiteContent = {
    meta: {
        title: 'Enzo Breischatt · Desenvolvedor full stack',
        description:
            'Aplicações web e desktop com Laravel, Next.js, React e TypeScript. Projetos, experiência e contato.',
        jobTitle: 'Desenvolvedor full stack',
        socialImage: {
            path: '/social-pt-br.png',
            alt: 'Enzo Breischatt, desenvolvedor full stack, e telas dos projetos releia e lance a lance',
        },
    },
    navigation: {
        sectionsLabel: 'Seções',
        languageLabel: 'Idioma',
        sections: {
            releia: 'releia',
            'lance-a-lance': 'lance a lance',
            about: 'sobre',
            experience: 'experiência',
            contact: 'contato',
        },
    },
    intro: {
        headline:
            'Aplicações web e desktop com Laravel, Next.js, React e TypeScript: APIs, autenticação, pagamentos e bancos SQL.',
        focus: 'Full stack · Laravel',
        school: 'Univali · Ciência da Computação',
    },
    projects: {
        sourceCode: 'Código',
        commits: 'commits',
        since: 'desde',
        releia: {
            shortcut: 'App para Mac de leitura',
            claim: 'Seu histórico de leitura, como um mapa de calor.',
            kind: 'App para Mac',
            summary:
                'App para Mac que transforma os livros físicos que você lê em dados, tudo local e offline.',
            highlights: [
                'Cadastro por ISBN ou título, com três fontes de dados, reserva e cache.',
                'Estante com prateleiras livres, arrastando os livros para elas, e escaneamento de lombadas a partir de foto com correção de perspectiva.',
                'Registro da página em que você parou direto na tela inicial, com cronômetro opcional, ou pela barra de menus.',
                'PWA no celular com o mesmo banco do Mac via Tailscale, e widget na tela bloqueada.',
                'Mapa de calor, resumo do ano e sugestões explicadas.',
                'Assistente em chat sobre toda a biblioteca, com modelo local (Ollama): lê livros, notas e estatísticas e só altera dados depois da sua confirmação.',
            ],
            screenshotAlts: {
                primary: 'Tela inicial do releia',
                secondary: 'Estatísticas do releia',
            },
            openProject: 'Abrir demo',
            story: 'Eu sentia falta de acompanhar todos os livros que tinha de um jeito prático. Juntei a catalogação a um sistema de notas e estatísticas.',
        },
        'lance-a-lance': {
            shortcut: 'Análise de xadrez no navegador',
            claim: 'Onde as suas partidas escapam.',
            kind: 'Web',
            note: 'Stockfish no navegador · sem servidor',
            summary:
                'Analisador de partidas de xadrez que mostra onde a vantagem escapou, rodando inteiro no navegador.',
            highlights: [
                'Importa do Lichess, do Chess.com ou de um arquivo PGN.',
                'Resultado de cada abertura, por cor e por variante.',
                'Gráfico de vantagem, linhas da engine e precisão de cada lado.',
                'Sem cadastro: partidas e análises ficam no seu navegador.',
            ],
            screenshotAlts: {
                primary: 'Análise de uma partida no lance a lance',
                secondary: 'Aberturas no lance a lance',
            },
            openProject: 'Abrir site',
            story: 'Analisar as próprias partidas, entender aberturas e outros pontos é complicado nas plataformas de xadrez disponíveis. O projeto é novo e ainda vai ganhar novas áreas.',
        },
    },
    about: {
        title: 'Sobre',
        degree: 'Bacharelado em Ciência da Computação',
        university: 'Universidade do Vale do Itajaí (Univali)',
        studyPeriod: '2026 – 2030 (previsão)',
        statement:
            'Comecei a programar na adolescência, para resolver problemas de matemática. Criei o releia e o lance a lance em áreas pelas quais tenho carinho desde pequeno, resolvendo problemas de cada uma delas.',
        workTitle: 'No trabalho',
        work: 'Gosto de manter o ambiente organizado: testes, operação e dados em ordem, CI/CD e atenção ao desempenho.',
    },
    experience: {
        title: 'Experiência profissional',
        period: 'fev 2026 – atual',
        role: 'Desenvolvedor Full Stack',
        company: 'SaaS Radiológico, plataforma de laudos radiológicos com IA',
        summary: 'Meu trabalho atual, desde fevereiro de 2026, da interface ao banco de dados.',
        areas: [
            {
                title: 'Editor de laudos',
                description:
                    'Desenvolvi o editor com ditado por voz e geração com IA para a plataforma.',
            },
            {
                title: 'APIs e banco de dados',
                description:
                    'Criei as APIs em Next.js usadas pela web e pelo app mobile e modelei o banco em PostgreSQL com Supabase.',
            },
            {
                title: 'Integrações',
                description:
                    'Integrei pagamentos com Asaas, e-mails automáticos com Resend e fluxos de IA com n8n.',
            },
            {
                title: 'Contas e administração',
                description:
                    'Construí o painel administrativo, com gestão de usuários, planos e leads, além do login com Google, do controle de uso por plano e das notificações.',
            },
            {
                title: 'Segurança e qualidade',
                description:
                    'Reforcei a segurança com controle de acesso (RLS), medidas ligadas à LGPD e testes automatizados no CI.',
            },
        ],
    },
    technologies: {
        title: 'Tecnologias',
        claim: 'Do banco de dados à janela do app.',
        groups: {
            frontEnd: 'Front-end',
            backEnd: 'Back-end',
            data: 'Dados',
            desktop: 'Desktop',
            tools: 'Ferramentas e outras',
        },
    },
    contact: {
        title: 'Contato',
        openGithub: 'Abrir GitHub',
        sendEmail: 'Enviar e-mail',
    },
};
