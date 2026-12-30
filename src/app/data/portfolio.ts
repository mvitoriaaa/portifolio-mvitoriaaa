/**
 * Todo o conteúdo do site fica aqui.
 * Para atualizar o portfólio, edite este arquivo; os componentes só exibem.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Projeto {
  titulo: string;
  contexto: string;
  descricao: string;
  ferramentas: string[];
  links: Link[];
  /** `fundo` é a cor atrás da captura de tela. */
  imagem?: { src: string; alt: string; fundo: string };
}

/** O que um recrutador procura primeiro. */
export const resumo = [
  { titulo: 'Hoje', texto: 'Desenvolvedora Full Stack Jr. na Foxconn' },
  { titulo: 'Aberta a', texto: 'Freelas e colaborações em projetos' },
  { titulo: 'Principais ferramentas', texto: 'Angular, TypeScript, Java, Spring Boot e Python' },
  { titulo: 'Formação', texto: 'Ciências da Computação na Fametro, 6º período' },
];

/** Botões do filtro de projetos. Cada um precisa existir em `ferramentas` de algum projeto. */
export const filtros = ['Angular', 'TypeScript', 'Java', '.NET', 'Python', 'MySQL', 'Grafana'];

export const curriculo = 'curriculo-maria-vitoria.pdf';

export const contatos: Link[] = [
  { label: 'mariaap4recida00670@gmail.com', href: 'mailto:mariaap4recida00670@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maria-vit%C3%B3ria-aa68a4243/' },
  { label: 'GitHub', href: 'https://github.com/mvitoriaaa' },
];

/** Projetos com captura de tela aparecem grandes; os demais entram na lista. */
export const projetos: Projeto[] = [
  {
    titulo: 'Amazonas Refrilar',
    contexto: 'Freelancer',
    descricao:
      'Loja online para o setor de refrigeração: catálogo por categoria, busca, conta de cliente, carrinho e atendimento comercial.',
    ferramentas: ['Angular', 'TypeScript', 'Strapi', 'Bootstrap', 'SCSS'],
    links: [{ label: 'Abrir o site', href: 'https://amazonasrefrilar.vercel.app' }],
    imagem: {
      src: 'assets/projetos/amazonas-refrilar.webp',
      alt: 'Página inicial da loja Amazonas Refrilar, com busca, categorias e um gás refrigerante em destaque',
      fundo: '#33405a',
    },
  },
  {
    titulo: 'AquaSafe',
    contexto: 'Projeto em equipe, Inovatec 2026',
    descricao:
      'Monitoramento de mercúrio na água e apoio a decisões de saúde no Rio Negro. Tem mapa de risco, coleta pelo celular e painéis para cada perfil da equipe.',
    ferramentas: ['React', 'TypeScript', 'Node.js', 'MySQL', 'MapLibre'],
    links: [
      { label: 'Abrir o site', href: 'https://aquasafe-inovatec-2026-fametro.vercel.app' },
      { label: 'Ver o código', href: 'https://github.com/mdudocs/inovatech2026' },
    ],
    imagem: {
      src: 'assets/projetos/aquasafe.webp',
      alt: 'Página pública do AquaSafe com a situação da comunidade, a próxima visita e os avisos, em dados de exemplo',
      fundo: '#33483f',
    },
  },
  {
    titulo: 'Changeover',
    contexto: 'Foxconn, sistema interno',
    descricao:
      'Gestão do setup das linhas de montagem na troca de produto. Fiz telas e funcionalidades, e um painel que mostra o andamento em tempo real.',
    ferramentas: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'WebSocket', 'SQL Server'],
    links: [],
  },
  {
    titulo: 'Downtime',
    contexto: 'Foxconn, sistema interno',
    descricao: 'Controle das paradas de linha na produção. Desenvolvi componentes do design system usado nas telas.',
    ferramentas: ['Angular', '.NET'],
    links: [],
  },
  {
    titulo: 'SmartDots',
    contexto: 'Projeto acadêmico',
    descricao:
      'Dispositivo de baixo custo que ensina Braille por áudio e tato. Sou coautora do artigo científico.',
    ferramentas: ['Arduino'],
    links: [],
  },
  {
    titulo: 'Monitoramento de fumaça',
    contexto: 'Projeto acadêmico em equipe',
    descricao: 'Sistema orientado a eventos. Fui responsável pelos diagramas de arquitetura e de sequência.',
    ferramentas: ['Redis', 'Docker'],
    links: [],
  },
  {
    titulo: 'Reconhecimento de gestos',
    contexto: 'Visão computacional',
    descricao:
      'Reconhece seis gestos da mão pela webcam em tempo real e permite gravar amostras para treinar um classificador próprio.',
    ferramentas: ['Python', 'OpenCV', 'MediaPipe', 'scikit-learn'],
    links: [{ label: 'Ver o código', href: 'https://github.com/mvitoriaaa/Projeto_mapeamento_gesto' }],
  },
  {
    titulo: 'PriceHub',
    contexto: 'Em desenvolvimento',
    descricao:
      'Plataforma para comparar preços de várias lojas, acompanhar o histórico e receber alerta quando o produto chega ao valor desejado.',
    ferramentas: ['Java', 'Spring Boot', 'Angular', 'Python', 'Docker'],
    links: [{ label: 'Ver o código', href: 'https://github.com/mvitoriaaa/PriceHub' }],
  },
  {
    titulo: 'Monitoramento de energia',
    contexto: 'DigiBoard',
    descricao:
      'Dashboards do consumo elétrico de servidores em tempo real, com métricas e alertas críticos vindos do Zabbix.',
    ferramentas: ['Grafana', 'Zabbix'],
    links: [],
  },
];

export const experiencias = [
  {
    quando: 'jul/2026 até hoje',
    cargo: 'Desenvolvedora Full Stack Jr.',
    empresa: 'Foxconn',
    descricao:
      'Sistemas usados na produção industrial, com Angular, TypeScript, Java, Spring Boot e Python. Implementei atualização em tempo real via WebSocket, criei componentes do design system e contribuí com ajustes na transcrição de voz por IA, que permite ao operador registrar ocorrências falando.',
  },
  {
    quando: 'jul/2025 a mai/2026',
    cargo: 'Estagiária de TI',
    empresa: 'DigiBoard',
    descricao:
      'Criei um dashboard em Grafana para monitorar servidores. Acompanhei servidores, firewall e backups, atendi chamados pelo GLPI e documentei políticas de TI.',
  },
  {
    quando: 'jan/2026 a jun/2026',
    cargo: 'Desenvolvedora Web, freelancer',
    empresa: 'Amazonas Refrilar',
    descricao:
      'Loja online em Angular integrada ao Strapi e publicada na Vercel, com nota A+ no SecurityHeaders.com.',
  },
  {
    quando: 'jul/2025 a jan/2026',
    cargo: 'Desenvolvedora Web, freelancer',
    empresa: 'Sagatti',
    descricao:
      'Sistema de rastreamento veicular: painel web para acompanhamento de frotas, com cadastro, controle e relatórios, em JavaScript e MySQL.',
  },
  {
    quando: 'fev/2025 a jun/2025',
    cargo: 'Instrutora de Informática',
    empresa: 'Microlins',
    descricao: 'Ensinei informática básica e avançada, redes LAN e WAN e instalação de software.',
  },
];

/** Aparecem em letras grandes na seção Tecnologias. */
export const principais = ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Python', '.NET'];

export const ferramentas = [
  { area: 'Também programo com', itens: ['JavaScript', 'React', 'Node.js', 'Strapi', 'WebSocket', 'Keycloak', 'HTML', 'CSS', 'SCSS', 'Bootstrap', 'C', 'C++'] },
  { area: 'Banco de dados', itens: ['MySQL', 'PostgreSQL', 'SQL Server', 'MariaDB', 'DBeaver'] },
  { area: 'Infraestrutura', itens: ['Linux', 'Docker', 'Zabbix', 'Grafana', 'Vercel', 'Cloudflare'] },
  { area: 'Código e testes', itens: ['Git', 'GitLab', 'GitHub', 'Postman', 'Swagger', 'JetBrains'] },
  { area: 'Design e organização', itens: ['Figma', 'Jira', 'Trello'] },
];

export const formacoes = [
  {
    curso: 'Ciências da Computação',
    instituicao: 'Fametro, Manaus',
    situacao: '6º período, desde 2024. Formatura em 2028',
    logo: 'assets/logo-fametro.png',
  },
  {
    curso: 'Técnico em Informática',
    instituicao: 'Cetam',
    situacao: 'Concluído',
    logo: 'assets/logo-cetam.png',
  },
];

export const eventos = 'Participei da Inovatec e das Semanas Acadêmicas da Fametro.';
