// ─────────────────────────────────────────────────────────────────────────────
//  CONTEÚDO DO SITE: FONTE ÚNICA DE VERDADE
//  Mudou de empresa, projeto ou contato? Edita AQUI. Os componentes só leem
//  daqui. Mantenha alinhado com o currículo e o LinkedIn.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Cayo Durães',
  firstName: 'Cayo',
  role: 'Software Engineer',
  location: 'Belo Horizonte, MG',
  email: 'cayoduraes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/cayo-duraes/',
  github: 'https://github.com/CayoDuraes',
};

export const nav = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
];

// ── Topo ─────────────────────────────────────────────────────────────────────
// Ícones: nomes da pasta do Devicon (cdn.jsdelivr.net/gh/devicons/devicon).
export const hero = {
  eyebrow: "I'm a Software Engineer",
  hello: 'Oi, eu sou o',
  title: 'Construo software e automações.',
  subtitle:
    'Sou desenvolvedor full stack e trabalho com Node.js, React e TypeScript. Gosto de pegar aquele processo que toma o dia do time e transformar em algo que roda sozinho. Uso inteligência artificial onde ela realmente ajuda, não onde só enfeita.',
  photo: '/cayo-hero.png',
  photoAlt: 'Foto de Cayo Durães',
  tech: [
    { name: 'TypeScript', icon: 'typescript/typescript-original' },
    { name: 'JavaScript', icon: 'javascript/javascript-original' },
    { name: 'React', icon: 'react/react-original' },
    { name: 'Node.js', icon: 'nodejs/nodejs-original' },
    { name: 'PostgreSQL', icon: 'postgresql/postgresql-original' },
    { name: 'Docker', icon: 'docker/docker-original' },
    { name: 'Git', icon: 'git/git-original' },
  ],
  code: [
    ['role', '"Software Engineer"'],
    ['stack', '["Node.js", "React", "TS"]'],
    ['foco', '"inteligência artificial"'],
    ['base', '"Belo Horizonte"'],
  ],
};

// ── Sobre + números ──────────────────────────────────────────────────────────
export const about = {
  title: 'Transformo processo manual em software que roda sozinho.',
  paragraphs: [
    'Sou formado em Engenharia de Software e comecei a carreira implantando ERP, no meio de nota fiscal e regra de negócio. Foi ali que peguei gosto por fazer um sistema conversar com o outro. De lá pra cá, passei a desenvolver as aplicações inteiras, do começo ao fim.',
    'Hoje desenvolvo uma plataforma que funciona como um time de desenvolvimento: recebe as demandas, executa e entrega. O que antes levava horas sai em minutos, e uma pessoa revisa tudo antes de ir para o ar.',
  ],
  stats: [
    { value: '3+', label: 'anos de experiência', icon: 'calendar' },
    { value: '500+', label: 'afiliados usando minhas ferramentas', icon: 'users' },
    { value: '50+', label: 'fluxos de integração criados', icon: 'flow' },
    { value: '4', label: 'projetos rodando em produção', icon: 'bolt' },
  ],
};

// ── Competências ─────────────────────────────────────────────────────────────
// Só ferramentas que o Cayo já usou de verdade (sem nível/porcentagem).
// devicon: caminho no CDN do Devicon. Sem devicon → ícone próprio de iconMap (icon).
// invert: logos pretos que somem no fundo escuro.
export const skills = [
  { name: 'TypeScript', devicon: 'typescript/typescript-original' },
  { name: 'JavaScript', devicon: 'javascript/javascript-original' },
  { name: 'Python', devicon: 'python/python-original' },
  { name: 'React', devicon: 'react/react-original' },
  { name: 'Next.js', devicon: 'nextjs/nextjs-original', invert: true },
  { name: 'Vite', devicon: 'vitejs/vitejs-original' },
  { name: 'Tailwind CSS', devicon: 'tailwindcss/tailwindcss-original' },
  { name: 'Node.js', devicon: 'nodejs/nodejs-original' },
  { name: 'NestJS', devicon: 'nestjs/nestjs-original' },
  { name: 'Fastify', devicon: 'fastify/fastify-original', invert: true },
  { name: 'FastAPI', devicon: 'fastapi/fastapi-original' },
  { name: 'Prisma ORM', devicon: 'prisma/prisma-original', invert: true },
  { name: 'PostgreSQL', devicon: 'postgresql/postgresql-original' },
  { name: 'SQL Server', devicon: 'microsoftsqlserver/microsoftsqlserver-original' },
  { name: 'SQLite', devicon: 'sqlite/sqlite-original' },
  { name: 'Docker', devicon: 'docker/docker-original' },
  { name: 'Nginx', devicon: 'nginx/nginx-original' },
  { name: 'Linux (VPS)', devicon: 'linux/linux-original' },
  { name: 'Git', devicon: 'git/git-original' },
  { name: 'GitHub Actions', devicon: 'githubactions/githubactions-original' },
  { name: 'Vercel', devicon: 'vercel/vercel-original', invert: true },
  { name: 'Cloudflare', devicon: 'cloudflare/cloudflare-original' },
  { name: 'n8n', devicon: 'n8n/n8n-original' },
  { name: 'Make', icon: 'flow' },
  { name: 'Power Automate', icon: 'flow' },
  { name: 'Puppeteer', devicon: 'puppeteer/puppeteer-original' },
  { name: 'Postman', devicon: 'postman/postman-original' },
  { name: 'APIs OpenAI e Anthropic', icon: 'spark' },
  { name: 'Claude Code e MCP', icon: 'spark' },
  { name: 'Agentes de IA', icon: 'spark' },
];

// ── Projetos ─────────────────────────────────────────────────────────────────
// image: arquivo em /public/work. Sem image → miniatura gerada no próprio card.
export const projects = [
  {
    title: 'Plataforma de Agentes de IA',
    tagline: 'Demandas de horas entregues em minutos',
    image: '/work/agentes-ia.jpg',
    description:
      'Agentes de IA recebem as demandas do time, executam e entregam com revisão humana: manuais versionados, travas de segurança, aprendizado supervisionado e custo de IA por execução.',
    result: 'Tempo médio por demanda caiu de 3h17 para 3 minutos, com 100% das entregas aprovadas de primeira.',
    tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'LLMs', 'Claude Code'],
    badge: 'em produção',
  },
  {
    title: 'Portal de Links para Afiliados',
    tagline: '20+ produtos, 500+ afiliados ativos',
    image: '/work/portal-afiliados.jpg',
    description:
      'Reúne os links de afiliado de três plataformas de venda em um só lugar. O afiliado encontra sozinho o link certo, sem precisar pedir ao time.',
    result: 'Autoatendimento usado por mais de 500 afiliados ativos.',
    tech: ['Node.js', 'JavaScript', 'Nginx', 'Linux'],
    badge: 'em produção',
  },
  {
    title: 'Campanhas de Votação por SMS',
    tagline: '20 a 30 mil disparos por campanha',
    image: '/work/sms-votacao-v2.jpg',
    description:
      'Integração com operadoras de SMS dos EUA: clientes votam no visual de novos produtos e recebem um link de desconto ao final.',
    result: 'Campanhas de 20 a 30 mil contatos montadas e disparadas em lote.',
    tech: ['Node.js', 'Fastify', 'PostgreSQL', 'Webhooks'],
    badge: 'em produção',
  },
  {
    title: 'Monitor de Compliance em Tempo Real',
    tagline: 'Alertas automáticos no Telegram',
    image: '/work/monitor-compliance.jpg',
    description:
      'Puppeteer orquestrado pelo n8n acompanha os avisos de compliance de uma plataforma de links de checkout.',
    result: 'Cada alerta chega pronto: o que corrigir e há quanto tempo o aviso está aberto.',
    tech: ['n8n', 'Puppeteer', 'Node.js', 'Telegram Bot API'],
    badge: 'em produção',
  },
  {
    title: 'Automação de Relacionamento Hospitalar',
    tagline: 'Seis fluxos que rodam sem ninguém tocar',
    thumb: { kicker: 'freela', big: '6 fluxos', small: 'autônomos, todo dia' },
    description:
      'Para a Casa de Saúde Santa Rita: liga os dados do hospital a comunicações segmentadas no RD Station, com 12 réguas no momento certo da jornada.',
    result: 'Base sincronizada todo dia e reativação automática de médicos inativos há 20+ dias.',
    tech: ['Make', 'Power Automate', 'RD Station', 'Webhooks'],
    badge: 'freela · 2025',
  },
  {
    title: 'Integrações Corporativas',
    tagline: 'Mais de 50 fluxos entre sistemas',
    thumb: { kicker: 'Onfly', big: '50+ fluxos', small: 'ERPs, bancos e cartões' },
    description:
      'Fluxos no n8n conectando a Onfly a ERPs (SAP, TOTVS, Senior, Sankhya, Omie), bancos e cartões corporativos.',
    result: 'Conciliação financeira e prestação de contas automáticas, com incidentes N2/N3 resolvidos dentro do SLA.',
    tech: ['n8n', 'JavaScript', 'APIs REST', 'Webhooks', 'SQL'],
    badge: 'Onfly · 2025-2026',
  },
];

// ── Experiência (mesmos cargos do LinkedIn e do currículo) ───────────────────
export const experience = [
  {
    period: 'mar 2026 – atual',
    role: 'Software Engineer',
    company: 'Grupo Fênix',
    location: 'Remoto',
    current: true,
    bullets: [
      'Criei e opero uma plataforma de agentes de IA com revisão humana: tempo médio por demanda de 3h17 para 3 min.',
      'Portal de links usado por 500+ afiliados e disparador de SMS para campanhas de 20 a 30 mil contatos.',
      'Automações em n8n com webhooks e APIs de pagamento para o mercado norte-americano.',
      'Funis de venda de alta conversão, da VSL às páginas de upsell e downsell.',
      'Ciclo completo: React, Node.js/Fastify, PostgreSQL/Prisma e deploy com CI/CD em VPS Linux.',
      'Infra web: domínios, DNS, SSL/HTTPS, Nginx e Cloudflare, resolvendo incidentes de produção com autonomia.',
    ],
  },
  {
    period: 'out 2025 – mar 2026',
    role: 'Integration Developer (n8n & JavaScript)',
    company: 'Onfly',
    location: 'Belo Horizonte, MG · Híbrido',
    bullets: [
      'Criei e sustentei mais de 50 fluxos no n8n, com JavaScript para manipulação de dados, integrando a Onfly a ERPs como SAP, TOTVS, Senior (G5, Sapiens, HCM), Sankhya e Omie.',
      'Integrações com cartões corporativos (Mastercard, Visa, Amex, Clara) e bancos (Itaú, Bradesco, Santander), automatizando a conciliação financeira.',
      'Integração com plataformas de mobilidade (Uber for Business e 99) para prestação de contas automática de deslocamentos.',
      'Incidentes N2/N3 em produção dentro do SLA, com troubleshooting de workflows, scripts, APIs e consultas SQL, via HubSpot e Jira.',
      'Ponte entre Suporte e Produto: reporte de bugs, sugestões de melhoria e acompanhamento de deploys.',
    ],
  },
  {
    period: 'fev 2024 – out 2025',
    role: 'Analista de Sistemas',
    company: 'Sisloc Softwares',
    location: 'Belo Horizonte, MG · Híbrido',
    bullets: [
      'Implantação e personalização do ERP por cliente, com notificações automáticas por e-mail e WhatsApp.',
      'Integrações bancárias (BB, Bradesco, Itaú, Inter, Sicoob, Sicredi, Santander) e automações.',
      'Documentos fiscais eletrônicos (NF-e, NFC-e, NFS-e, CT-e, MDF-e) e SPED.',
      'Templates em HTML, CSS e JavaScript e mais de 100 propostas comerciais com Jasper Reports.',
      'SQL para diagnóstico, correção e importação/exportação de dados, e validações pós-migração em servidores cloud.',
      'Criei a base de conhecimento interna do setor e dei treinamentos de Jasper Reports para estagiários, juniores e o time de Implantação.',
    ],
  },
  {
    period: 'mar 2023 – fev 2024',
    role: 'Estagiário',
    company: 'Sisloc Softwares',
    location: 'Belo Horizonte, MG · Híbrido',
    bullets: [
      'Implantação e configuração do ERP para clientes de locação de equipamentos para construção civil.',
      'Parametrização de regras de negócio e integrações bancárias.',
      'Layouts de documentos fiscais e checklists em HTML (NF-e, NFS-e, MDF-e, contratos).',
      'Suporte técnico direto ao cliente.',
    ],
  },
];

// ── Contato + formação ───────────────────────────────────────────────────────
export const contact = {
  eyebrow: 'Vamos conversar',
  title: 'Tem um produto pra construir ou um processo pra automatizar?',
  subtitle: 'Estou aberto a oportunidades como Software Engineer. Me chama que a gente conversa.',
};

export const education = {
  items: [
    { title: 'Bacharelado em Engenharia de Software', meta: 'UniCesumar · 2023 – 2026' },
    { title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', meta: 'UniCesumar · 2022 – 2024' },
  ],
  languages: 'Português nativo · Espanhol básico a intermediário · Inglês básico',
};
