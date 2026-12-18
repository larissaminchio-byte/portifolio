import contabilizaiNewsImg from './assets/contabilizai-news-page.png'
import smartcenterCoverImg from './assets/smartcenter-cover.png'
import moneyboxHeroImg from './assets/moneybox/hero.jpg'

// ─── Type System ─────────────────────────────────────────────────────────────

export interface Objective {
  number: string
  title: string
  description: string
}

export interface Insight {
  title: string
  description: string
  evidence?: string
}

export interface Learning {
  number: string
  title: string
  description: string
}

export interface ResearchOption {
  label: string
  color: string
  percent?: string
}

export interface ResearchQuestion {
  question: string
  options: ResearchOption[]
  note?: string
}

export interface QuantResearch {
  method: string
  duration?: string
  questions: ResearchQuestion[]
}

export interface QualResearch {
  method: string
  objective?: string
  description: string
  findings: string[]
}

export interface GeneralResearchMethod {
  type: string
  description: string
  details: string[]
}

export interface PersonaData {
  name: string
  age?: string
  description: string
  quote?: string
  needs: string[]
  painPoints: string[]
  goals: string[]
  opportunities?: string[]
}

export interface JourneyStage {
  label: string
  action: string
  thought?: string
  emotionType: 'positive' | 'neutral' | 'negative'
  pain?: string
  opportunity?: string
}

export interface StyleColor {
  name: string
  hex: string
}

export interface StyleTypography {
  name: string
  family: string
  weights?: string[]
  sample?: string
}

export interface StyleGuide {
  colors: StyleColor[]
  typography: StyleTypography[]
  description?: string
}

export interface DesignSystem {
  description: string
  colors?: StyleColor[]
  typography?: StyleTypography[]
  components?: string[]
}

export interface DesignDecision {
  decision: string
  why: string
  impact: string
}

export interface ProductSection {
  id: string
  navLabel: string
  title: string
  description: string
  notes?: string[]
}

export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  category: string
  categorySlug: 'ux-ui' | 'product' | 'social'
  tag: string
  heroImage: string
  role: string[]
  tools: string[]
  period: string
  deliverables: string[]
  context: string
  // Discovery
  problem?: string
  problemDetail?: string
  objectives?: Objective[]
  myRole?: string[]
  process?: string[]
  // Research
  quantResearch?: QuantResearch
  qualResearch?: QualResearch
  generalResearch?: GeneralResearchMethod[]
  insights?: Insight[]
  persona?: PersonaData
  journeyMap?: { stages: JourneyStage[] }
  // Design
  wireframesDescription?: string
  styleGuide?: StyleGuide
  designSystem?: DesignSystem
  designDecisions?: DesignDecision[]
  productSections?: ProductSection[]
  // Result
  resultText: string
  resultHighlight: string
  learnings: Learning[]
  nextSteps?: string[]
}

// ─── Case Data ────────────────────────────────────────────────────────────────

export const cases: CaseStudy[] = [
  // ── MONEYBOX ──────────────────────────────────────────────────────────────
  {
    slug: 'moneybox',
    title: 'Moneybox App',
    subtitle: 'Uma solução de gerenciamento de compras no cartão de crédito',
    category: 'UX/UI Design',
    categorySlug: 'ux-ui',
    tag: 'UX/UI Design',
    heroImage: moneyboxHeroImg,
    role: ['UX Research', 'UX Design', 'UI Design', 'Prototipação'],
    tools: ['Figma', 'Google Forms'],
    period: '2024',
    deliverables: [
      'Pesquisa quantitativa',
      'Pesquisa qualitativa',
      'Matriz CSD',
      'Persona',
      'Mapa de jornada',
      'Wireframes',
      'Design System',
      'Protótipo de alta fidelidade',
    ],
    context:
      'O Moneybox nasceu da percepção de que grande parte dos brasileiros tem dificuldade em controlar seus gastos no cartão de crédito — uma ferramenta amplamente utilizada, mas pouco gerenciada. O projeto buscou criar uma solução mobile que simplificasse essa gestão e ajudasse os usuários a atingir suas metas financeiras.',
    problem:
      '"53% dos brasileiros conseguem se manter por menos de 3 meses caso percam a renda."',
    problemDetail:
      'Os usuários não tinham clareza sobre seus gastos no cartão de crédito e não conseguiam atingir metas financeiras. A falta de visibilidade em tempo real gerava dívidas inesperadas, ansiedade e frustração — e as soluções existentes eram complexas ou pouco engajadoras.',
    objectives: [
      { number: '01', title: 'Simplificar', description: 'Reduzir a complexidade de visualizar e controlar os gastos no cartão de crédito de forma intuitiva' },
      { number: '02', title: 'Engajar', description: 'Criar uma experiência que mantenha o usuário ativo na gestão das suas finanças ao longo do mês' },
      { number: '03', title: 'Educar', description: 'Ajudar o usuário a entender seu comportamento financeiro e tomar melhores decisões de compra' },
      { number: '04', title: 'Metas', description: 'Transformar metas financeiras abstratas em objetivos alcançáveis, mensuráveis e motivadores' },
    ],
    myRole: ['UX Research', 'UX Design', 'UI Design', 'Prototipação', 'Testes de Usabilidade'],
    process: ['Discovery', 'Pesquisa', 'Definição', 'Ideação', 'Design', 'Validação'],
    quantResearch: {
      method: 'Google Forms',
      questions: [
        {
          question: 'Qual o principal uso do seu cartão de crédito?',
          options: [
            { label: 'Lojas online', color: '#10C8BA', percent: '70,6%' },
            { label: 'Lojas físicas', color: '#3F6FD0', percent: '29,4%' },
          ],
        },
        {
          question: 'Com que frequência você verifica o extrato do seu cartão de crédito para acompanhar suas compras?',
          options: [
            { label: 'Sempre', color: '#3F6FD0', percent: '52,9%' },
            { label: 'Às vezes', color: '#10C8BA', percent: '35,3%' },
            { label: 'Raramente', color: '#75D6E8', percent: '11,8%' },
            { label: 'Nunca', color: '#A600A8', percent: '0%' },
          ],
        },
        {
          question: 'Com que frequência você utiliza seu cartão de crédito para fazer compras?',
          options: [
            { label: 'Algumas vezes na semana', color: '#10C8BA', percent: '52,9%' },
            { label: 'Às vezes no mês', color: '#75D6E8', percent: '29,4%' },
            { label: 'Todos os dias', color: '#3F6FD0', percent: '11,8%' },
            { label: 'Raramente', color: '#149FC1', percent: '5,9%' },
            { label: 'Nunca', color: '#A600A8', percent: '0%' },
          ],
        },
        {
          question: 'Você costuma pagar suas faturas de cartão de crédito em atraso?',
          options: [
            { label: 'Nunca', color: '#149FC1', percent: '52,9%' },
            { label: 'Às vezes', color: '#10C8BA', percent: '17,6%' },
            { label: 'Sempre', color: '#3F6FD0', percent: '11,8%' },
            { label: 'Raramente', color: '#75D6E8', percent: '17,6%' },
            { label: 'Não se aplica', color: '#A600A8', percent: '0%' },
          ],
        },
      ],
    },
    qualResearch: {
      method: 'Entrevista de profundidade e diário de estudo',
      objective: 'Entender os sentimentos e dificuldades dos usuários ao gerenciar compras no cartão de crédito e manter uma vida financeira mais equilibrada.',
      description: 'A investigação abordou frequência de uso, preocupações ao utilizar o cartão, principais categorias de gastos, compras por impulso e formas de controle.',
      findings: [
        '"Eu não tenho nenhuma forma de controle das minhas compras." — Raiane',
        '"Sites que guardam os meus dados de cartão facilitam as minhas compras por impulso." — Sarah',
      ],
    },
    insights: [
      {
        title: 'Uso concentrado em lojas online',
        description: '70,6% das pessoas participantes apontaram as lojas online como principal uso do cartão de crédito.',
        evidence: 'Questionário — Google Forms',
      },
      {
        title: 'Verificação fragmentada e inconsistente',
        description: 'Os usuários verificam seus gastos de formas diferentes e não centralizadas: pelo app do banco, pela fatura, por SMS ou por notificações — sem uma visão unificada.',
        evidence: 'Pesquisa quantitativa',
      },
      {
        title: 'Invisibilidade dos gastos como gatilho de dívida',
        description: 'A falta de clareza em tempo real sobre o valor gasto no cartão é o principal fator de dívidas inesperadas ao final do mês.',
        evidence: 'Pesquisa qualitativa — redes sociais',
      },
    ],
    persona: {
      name: 'Ana Alice',
      age: '30 anos',
      description: 'Casada e trabalhando em casa, tenta ter algum controle sobre as despesas e tem motivação para guardar dinheiro.',
      quote: '"Meu dinheiro não parece render, nunca tenho certeza de quanto vai vir na fatura do cartão..."',
      needs: [
        'Visibilidade clara dos gastos em tempo real',
        'Alertas antes de ultrapassar o limite planejado',
        'Forma simples de definir e acompanhar metas financeiras',
      ],
      painPoints: [
        'Perde o controle dos gastos acumulados ao longo do mês',
        'Se surpreende com o valor da fatura ao fechamento',
        'Não consegue poupar por falta de organização financeira',
      ],
      goals: [
        'Controlar os gastos mensais no cartão de crédito',
        'Alcançar metas financeiras específicas',
        'Criar hábitos financeiros mais saudáveis e consistentes',
      ],
      opportunities: [
        'Notificações em tempo real a cada compra realizada',
        'Resumo visual dos gastos por categoria',
        'Simulador de impacto financeiro das formas de pagamento',
      ],
    },
    journeyMap: {
      stages: [
        {
          label: 'Pesquisa',
          action: 'Pesquisa opções de cartão de crédito e seus benefícios',
          thought: 'Qual cartão tem as melhores condições para mim?',
          emotionType: 'neutral',
          pain: 'Dificuldade em comparar taxas, limites e benefícios entre diferentes opções',
          opportunity: '[Inserir oportunidade identificada para esta etapa]',
        },
        {
          label: 'Negociação',
          action: 'Solicita o cartão, aguarda aprovação e recebe o limite',
          thought: 'Espero que meu limite seja suficiente para o que preciso',
          emotionType: 'neutral',
          pain: '[Inserir dor identificada nesta etapa da jornada]',
          opportunity: '[Inserir oportunidade de design para esta etapa]',
        },
        {
          label: 'Pagamento',
          action: 'Utiliza o cartão para realizar compras ao longo do mês',
          thought: 'Preciso me lembrar de quanto já gastei',
          emotionType: 'positive',
          pain: 'Perde o controle dos gastos acumulados ao longo do período',
          opportunity: 'Notificações e resumo em tempo real a cada transação realizada',
        },
        {
          label: 'Fatura',
          action: 'Recebe a fatura e verifica os gastos do mês',
          thought: 'Não acredito que gastei tudo isso!',
          emotionType: 'negative',
          pain: 'Surpresa com o valor total — não acompanhou os gastos durante o mês',
          opportunity: 'Dashboard com resumo mensal e alertas antes do fechamento da fatura',
        },
        {
          label: 'Vencimento',
          action: 'Decide como pagar: total, mínimo ou parcelado',
          thought: 'Se pagar só o mínimo, vou acumular juros...',
          emotionType: 'negative',
          pain: 'Decisão difícil sem visibilidade do impacto financeiro de cada opção',
          opportunity: 'Simulador de impacto financeiro para cada forma de pagamento disponível',
        },
      ],
    },
    wireframesDescription: 'Os wireframes foram desenvolvidos para explorar os principais fluxos do aplicativo antes da definição visual — priorizando a hierarquia de informação e a lógica de navegação entre as telas.',
    designSystem: {
      description: 'O sistema visual reúne componentes, estados, ícones, navegação, formulários, cartões e animações para manter consistência entre os fluxos do aplicativo.',
      colors: [
        { name: 'Azul principal', hex: '#1354BE' },
        { name: 'Azul escuro', hex: '#002A6E' },
        { name: 'Azul ação', hex: '#0061FF' },
        { name: 'Cinza azulado', hex: '#52637D' },
        { name: 'Fundo claro', hex: '#F2F7FF' },
        { name: 'Branco', hex: '#FFFFFF' },
      ],
      typography: [
        { name: 'Headings', family: 'SF Pro Text', sample: 'Controle suas contas e invista nos seus sonhos' },
        { name: 'Interface', family: 'SF Pro Text', sample: 'Receitas, despesas, cartões e categorias' },
      ],
      components: [
        'Botões e estados de interação',
        'Cabeçalhos e navegação inferior',
        'Campos de formulário',
        'Cartões de crédito e categorias',
        'Ícones, divisores e feedbacks',
      ],
    },
    resultText: 'Entrega de um protótipo de alta fidelidade de um aplicativo mobile que simplifica o controle de gastos no cartão de crédito. O Moneybox organiza despesas de forma visual e clara, permite criar metas financeiras e envia lembretes no momento certo — transformando o gerenciamento financeiro em um hábito simples e acessível.',
    resultHighlight: 'Protótipo navegável com fluxos completos de onboarding, login, gestão de despesas e definição de metas financeiras.',
    learnings: [
      { number: '01', title: 'Pesquisa guia o design', description: 'A Matriz CSD ajudou a estruturar hipóteses antes de ir a campo, evitando suposições e direcionando o foco para o que realmente importava.' },
      { number: '02', title: 'Simplicidade é difícil', description: 'Reduzir a complexidade de informações financeiras exigiu muito mais iteração do que o esperado — cada elemento retirado foi uma decisão consciente.' },
      { number: '03', title: 'Validação precoce economiza tempo', description: 'Testar wireframes com usuários antes do design visual evitou retrabalho significativo e revelou problemas invisíveis na análise interna.' },
      { number: '04', title: 'O usuário define o problema real', description: 'As pesquisas revelaram que o problema central não era "controlar gastos" — era "entender para onde o dinheiro foi antes que a fatura chegasse".' },
    ],
    nextSteps: [
      'Expandir o app para incluir outros tipos de despesas além do cartão de crédito',
      'Implementar integrações com bancos via Open Banking',
      'Criar módulo educativo sobre finanças pessoais e comportamento financeiro',
    ],
  },

  // ── ITALIANROOTS ──────────────────────────────────────────────────────────
  {
    slug: 'italianroots',
    title: 'ItalianRoots',
    subtitle: 'Facilite o seu processo de Cidadania Italiana',
    category: 'UX/UI Design · Product Design',
    categorySlug: 'ux-ui',
    tag: 'UX/UI Design',
    heroImage: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1400&h=700&fit=crop&auto=format',
    role: ['UI Design', 'Product Design', 'User Research', 'Prototipação'],
    tools: ['Figma'],
    period: 'Jul 2025',
    deliverables: [
      'Guia de Estilo completo',
      'Componentes de UI',
      'Fluxo de onboarding',
      'Telas de documentos, login e perfil',
      'Protótipo de alta fidelidade',
    ],
    context: 'O ItalianRoots é um aplicativo que tem como objetivo ajudar o usuário a organizar toda a sua documentação e etapas para o processo de Cidadania Italiana. O processo é burocrático, complexo e pode durar anos — sem uma ferramenta adequada, muitos solicitantes se perdem na documentação e nos prazos.',
    styleGuide: {
      description: 'Identidade visual construída com Montserrat como família tipográfica principal, em uma paleta de verde escuro e amarelo que transmite confiança, organização e a identidade italiana.',
      colors: [
        { name: 'Verde Escuro', hex: '#1B5E20' },
        { name: 'Verde', hex: '#2E7D32' },
        { name: 'Amarelo', hex: '#F9A825' },
        { name: 'Preto', hex: '#0D0D0D' },
        { name: 'Branco', hex: '#FAFAFA' },
        { name: 'Cinza', hex: '#9E9E9E' },
      ],
      typography: [
        { name: 'Head H1', family: 'Montserrat', weights: ['60 Bold'], sample: 'Cidadania Italiana' },
        { name: 'Head H2', family: 'Montserrat', weights: ['50 Bold'], sample: 'Organize sua documentação' },
        { name: 'Head H3', family: 'Montserrat', weights: ['40 Bold'], sample: 'Suas etapas' },
        { name: 'Subhead', family: 'Montserrat', weights: ['30 Bold'], sample: 'Documentos pendentes' },
        { name: 'Body', family: 'Montserrat', weights: ['Regular', 'Medium'], sample: 'Acompanhe cada etapa do processo' },
      ],
    },
    productSections: [
      {
        id: 'onboarding',
        navLabel: 'Onboarding',
        title: 'Onboarding',
        description: 'O onboarding apresenta o aplicativo ao usuário por meio de 4 telas de boas-vindas sequenciais, cada uma destacando um benefício diferente do ItalianRoots. O objetivo é contextualizar o usuário sobre o valor do app antes de criar sua conta.',
        notes: [
          'Tela 1: Apresentação geral do app e proposta de valor principal',
          'Tela 2: [Inserir descrição da segunda tela de onboarding]',
          'Tela 3: [Inserir descrição da terceira tela de onboarding]',
          'Tela 4: [Inserir descrição da quarta tela de onboarding]',
        ],
      },
      {
        id: 'documentos',
        navLabel: 'Documentos',
        title: 'Documentos',
        description: 'A seção de documentos permite ao usuário acessar e organizar toda a documentação necessária para o processo de cidadania. A escolha de cores e destaques foi planejada para tornar a experiência mais intuitiva e melhorar a compreensão das informações.',
        notes: [
          'Hierarquia visual clara entre documentos pendentes e concluídos',
          'Sistema de cores para indicar o status de cada documento',
          '[Inserir outros aspectos relevantes da seção de documentos]',
        ],
      },
      {
        id: 'login',
        navLabel: 'Login',
        title: 'Login',
        description: 'A tela de login foi projetada de forma simples e prática para facilitar o acesso do usuário. Seguindo um estilo minimalista e focado na usabilidade, o design prioriza clareza e eficiência.',
        notes: [
          'Campos de e-mail e senha com validação em tempo real',
          'Opção de criar uma nova conta diretamente da tela de login',
          'Estilo minimalista priorizando a clareza e a facilidade de uso',
        ],
      },
      {
        id: 'perfil',
        navLabel: 'Perfil',
        title: 'Perfil',
        description: 'Assim como a tela de login, o perfil foi projetado com um estilo clássico e de fácil acesso ao usuário. A estrutura segue uma hierarquia visual bem definida para aprimorar tanto a usabilidade quanto a estética.',
        notes: [
          'Organização clara das informações pessoais do usuário',
          'Navegação intuitiva entre as seções do perfil',
          'Hierarquia visual que facilita o escaneamento e a edição de dados',
        ],
      },
    ],
    resultText: 'Entrega de um aplicativo mobile com fluxo de onboarding intuitivo, gestão centralizada de documentos, acompanhamento visual das etapas do processo e perfil do usuário — tornando o processo de cidadania italiana mais acessível, organizado e menos estressante.',
    resultHighlight: 'Aplicativo mobile completo com Design System em identidade verde/escura e tipografia Montserrat.',
    learnings: [
      { number: '01', title: 'Contexto é tudo', description: 'Entender a jornada burocrática completa antes de projetar foi essencial — sem esse contexto, as telas resolveriam o problema errado.' },
      { number: '02', title: 'Design como redutor de ansiedade', description: 'O papel do design aqui foi principalmente reduzir a ansiedade do usuário — clareza visual e comunicação de progresso foram mais importantes do que estética.' },
      { number: '03', title: 'Complexidade oculta emerge na pesquisa', description: 'Processos burocráticos escondem ramificações que só aparecem durante a pesquisa aprofundada — planejar para a exceção foi tão importante quanto planejar para o fluxo principal.' },
    ],
    nextSteps: [
      'Implementar notificações de prazo para documentos pendentes',
      'Adicionar módulo de comunicação com cartórios e consulados',
      'Integrar consulta de status de processos em cartórios italianos',
    ],
  },

  // ── POWERFIT ──────────────────────────────────────────────────────────────
  {
    slug: 'powerfit',
    title: 'Powerfit',
    subtitle: 'Redesign do e-commerce de equipamentos fitness',
    category: 'UX/UI Design',
    categorySlug: 'ux-ui',
    tag: 'UX/UI Design',
    heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&h=700&fit=crop&auto=format',
    role: ['UX Design', 'UI Design', 'Redesign', 'Design System'],
    tools: ['Figma'],
    period: 'Set 2025',
    deliverables: [
      'Wireframes em papel e digital',
      'Design System atualizado',
      'Redesign das páginas principais',
      'Banners e peças promocionais',
      'Protótipo navegável',
    ],
    context: 'E-commerce de equipamentos fitness profissionais. O site existente apresentava problemas de usabilidade, arquitetura de informação confusa e identidade visual desatualizada. O redesign buscou preservar os pontos-chave e melhorar significativamente a usabilidade e a arquitetura de informações.',
    problem: '"O site da Powerfit tinha uma arquitetura de informação confusa e uma identidade visual desatualizada que prejudicavam a experiência de compra e as conversões."',
    problemDetail: 'A estrutura de navegação anterior dificultava a descoberta de produtos, os elementos visuais não comunicavam os valores da marca de forma eficaz e o fluxo de compra tinha etapas que aumentavam a taxa de abandono de carrinho.',
    objectives: [
      { number: '01', title: 'Reorganizar', description: 'Reestruturar a arquitetura de informação para facilitar a navegação e a descoberta de produtos' },
      { number: '02', title: 'Modernizar', description: 'Atualizar a identidade visual mantendo os elementos já reconhecidos pela marca Powerfit' },
      { number: '03', title: 'Converter', description: 'Melhorar os pontos de conversão e simplificar a jornada de compra do início ao checkout' },
    ],
    myRole: ['UX Design', 'UI Design', 'Redesign', 'Design System'],
    process: ['Análise', 'Wireframes', 'Design System', 'Redesign', 'Revisão'],
    wireframesDescription: 'O processo de wireframe incluiu sketches em papel para exploração rápida de layouts, seguidos de wireframes digitais para validação da estrutura e hierarquia das páginas principais do e-commerce.',
    designSystem: {
      description: 'Design system construído para suportar um e-commerce de alto volume de equipamentos fitness — com foco em clareza visual, hierarquia de produto e conversão. A identidade dark/green comunica força e profissionalismo.',
      colors: [
        { name: 'Preto', hex: '#0D0D0D' },
        { name: 'Verde', hex: '#00C853' },
        { name: 'Branco', hex: '#FFFFFF' },
        { name: 'Cinza escuro', hex: '#1A1A1A' },
        { name: 'Cinza médio', hex: '#6B6B6B' },
      ],
      typography: [
        { name: 'Display', family: 'Roboto', sample: 'Equipamentos fitness profissionais' },
        { name: 'Heading', family: 'Roboto', sample: 'Principais categorias' },
        { name: 'Body', family: 'Roboto', sample: 'Qualidade que você pode confiar' },
      ],
      components: [
        'Header com navegação por categorias',
        'Hero banner com CTA',
        'Card de produto com preço e variação',
        'Card de categoria',
        'Banner promocional',
        'Botão de CTA (primário e secundário)',
        'Footer institucional',
      ],
    },
    resultText: 'Redesign completo do e-commerce Powerfit com nova arquitetura de informação, Design System dark/green atualizado e interfaces de alta fidelidade para as principais páginas — home, categorias, produtos, banners promocionais e conteúdo institucional.',
    resultHighlight: 'Redesign das páginas de home, categorias, produtos e banners com novo Design System dark/green.',
    learnings: [
      { number: '01', title: 'Redesign ≠ repaginar', description: 'Redesenhar exige compreender primeiro o que funciona e o que não funciona — o objetivo nunca foi só "deixar mais bonito", mas resolver problemas reais de usabilidade.' },
      { number: '02', title: 'Papel ainda funciona', description: 'Wireframes em papel agilizaram a exploração de layouts sem a tentação de resolver detalhes visuais prematuramente — uma ferramenta simples, mas eficaz.' },
      { number: '03', title: 'Sistema antes da tela', description: 'Definir o Design System antes das telas finais garantiu consistência visual em todo o projeto e reduziu significativamente o retrabalho.' },
    ],
    nextSteps: [
      'Implementar e testar o novo fluxo de checkout com usuários reais',
      'Desenvolver versão mobile responsiva do redesign',
      'Criar componentes avançados de busca e filtro de produtos',
    ],
  },

  // ── CONTABILIZAI NEWS ─────────────────────────────────────────────────────
  {
    slug: 'contabilizai-news',
    title: 'Contabilizai News',
    subtitle: 'Design de um portal de notícias financeiras orientado à descoberta de conteúdo',
    category: 'UX/UI Design · Design Editorial',
    categorySlug: 'ux-ui',
    tag: 'UX/UI Design',
    heroImage: contabilizaiNewsImg,
    role: ['UX Design', 'UI Design', 'Arquitetura da Informação', 'Design Editorial'],
    tools: ['Figma'],
    period: '2025',
    deliverables: [
      'Arquitetura da informação',
      'Segmentação de públicos',
      'Hierarquia editorial',
      'Sistema visual',
      'Componentes de conteúdo',
      'Página inicial responsiva',
      'Protótipo de alta fidelidade',
      'Plano de validação',
    ],
    context:
      'O Contabilizai News é um portal voltado a profissionais, empresas e leitores interessados em mercado financeiro, crédito, economia, tributação, contabilidade, agronegócio, negócios e tecnologia. O projeto buscou transformar uma grande variedade de conteúdos em uma experiência editorial clara, escaneável e capaz de estimular a navegação contínua.',
    problem:
      '"Como apresentar muitas notícias, com prioridades e temas diferentes, sem sobrecarregar o leitor ou transformar a página inicial em uma coleção de cards indistinguíveis?"',
    problemDetail:
      'Sem uma hierarquia clara, o leitor pode ter dificuldade para identificar o que é prioritário, encontrar assuntos específicos e decidir qual conteúdo acessar primeiro. O desafio foi equilibrar densidade de informação, clareza visual, identidade financeira e múltiplos caminhos de descoberta.',
    objectives: [
      {
        number: '01',
        title: 'Priorizar',
        description: 'Facilitar a identificação das notícias de maior relevância por meio de uma hierarquia editorial evidente.',
      },
      {
        number: '02',
        title: 'Organizar',
        description: 'Estruturar categorias compreensíveis para públicos com interesses financeiros e profissionais distintos.',
      },
      {
        number: '03',
        title: 'Escanear',
        description: 'Permitir que o leitor localize informações e compare chamadas sem precisar ler todos os textos.',
      },
      {
        number: '04',
        title: 'Explorar',
        description: 'Criar caminhos de navegação por destaque, recência, categoria, tema e popularidade.',
      },
      {
        number: '05',
        title: 'Consistência',
        description: 'Estabelecer uma identidade visual editorial coerente com o universo financeiro e corporativo.',
      },
      {
        number: '06',
        title: 'Relacionar',
        description: 'Incorporar a newsletter como oportunidade clara e contextual de continuidade da relação com o público.',
      },
    ],
    myRole: ['UX Design', 'UI Design', 'Arquitetura da Informação', 'Design Editorial'],
    process: ['Diagnóstico', 'Públicos', 'Arquitetura editorial', 'Hierarquia visual', 'UI Design', 'Validação proposta'],
    qualResearch: {
      method: 'Análise de públicos e benchmark editorial',
      objective: 'Compreender diferentes intenções de leitura e padrões de organização usados em portais com alta densidade de conteúdo.',
      description:
        'A etapa de descoberta organizou seis perfis representativos em quatro grupos de audiência. A análise orientou categorias, níveis de destaque, linguagem das chamadas e diferentes pontos de entrada para o conteúdo.',
      findings: [
        'Decisores e especialistas priorizam credibilidade, rapidez e fontes confiáveis.',
        'Empresários buscam compreender riscos, mudanças e oportunidades para seus negócios.',
        'Investidores valorizam clareza para interpretar economia e mercado financeiro.',
        'Públicos setoriais precisam conectar notícias econômicas aos impactos em sua atividade.',
        'Leitores em formação preferem explicações acessíveis, resumos visuais e oportunidades de aprendizado.',
      ],
    },
    insights: [
      {
        title: 'Uma home, várias intenções',
        description:
          'A página inicial precisava atender quem busca a principal notícia, quem acompanha atualizações e quem chega com interesse temático específico.',
        evidence: 'Síntese dos perfis de público',
      },
      {
        title: 'Relevância não é recência',
        description:
          'Notícias prioritárias e publicações recentes respondem a necessidades diferentes e, por isso, não deveriam competir na mesma lista.',
        evidence: 'Análise editorial',
      },
      {
        title: 'Previsibilidade acelera a leitura',
        description:
          'Cards com categoria, título, data e descrição em posições recorrentes reduzem o esforço de comparação entre conteúdos.',
        evidence: 'Benchmark de portais',
      },
      {
        title: 'Categoria é também navegação',
        description:
          'A taxonomia funciona melhor quando reaparece em pontos estratégicos, permitindo entrada pelo menu, filtros e blocos temáticos.',
        evidence: 'Arquitetura da informação',
      },
    ],
    designSystem: {
      description:
        'O sistema visual combina títulos editoriais, textos auxiliares objetivos, roxo como acento de marca e superfícies claras para sustentar uma página densa sem perder legibilidade. Os componentes foram desenhados para manter consistência mesmo em diferentes níveis de destaque.',
      colors: [
        { name: 'Roxo editorial', hex: '#2600C8' },
        { name: 'Roxo de apoio', hex: '#5B2BE0' },
        { name: 'Azul noturno', hex: '#090719' },
        { name: 'Branco', hex: '#FFFFFF' },
        { name: 'Cinza de fundo', hex: '#F5F5F7' },
      ],
      typography: [
        { name: 'Títulos editoriais', family: 'Serif', sample: 'Informação que ajuda você a tomar melhores decisões.' },
        { name: 'Interface e leitura', family: 'Sans-serif', sample: 'Mercado, crédito, economia e negócios.' },
      ],
      components: [
        'Cabeçalho com categorias e busca',
        'Card principal e chamadas secundárias',
        'Etiquetas de categoria',
        'Filtros temáticos',
        'Card editorial padronizado',
        'Bloco temático Mercado em Foco',
        'Listas de notícias por categoria',
        'Ranking de mais lidas',
        'Formulário de newsletter',
      ],
    },
    designDecisions: [
      {
        decision: 'Hierarquia visual com uma notícia principal e chamadas secundárias',
        why:
          'Nem todas as notícias têm a mesma prioridade. A variação de escala permite reconhecer rapidamente o conteúdo em evidência sem ocultar outros assuntos relevantes.',
        impact:
          'O primeiro bloco comunica prioridade editorial, melhora a escaneabilidade e aproveita o espaço com mais expressividade do que uma grade uniforme.',
      },
      {
        decision: 'Categorias presentes no menu e próximas ao conteúdo',
        why:
          'Leitores de um portal financeiro têm interesses específicos e precisam escolher caminhos por assunto sem depender apenas dos destaques.',
        impact:
          'A repetição controlada da taxonomia oferece acesso por reconhecimento e reduz a necessidade de memorizar onde cada tema está localizado.',
      },
      {
        decision: 'Separação entre conteúdos em alta e últimas notícias',
        why:
          'Relevância editorial e recência são critérios diferentes. Misturá-los dificultaria a compreensão do motivo pelo qual cada notícia está sendo apresentada.',
        impact:
          'A interface atende tanto a descoberta de assuntos importantes quanto o acompanhamento sequencial das publicações recentes.',
      },
      {
        decision: 'Cards editoriais com estrutura previsível',
        why:
          'Imagem, categoria, título, data e descrição aparecem em uma ordem recorrente para acelerar o reconhecimento e apoiar a decisão de clique.',
        impact:
          'Mesmo com variações de tamanho, os conteúdos permanecem comparáveis e a leitura da página ganha ritmo consistente.',
      },
      {
        decision: 'Área temática Mercado em Foco com alto contraste',
        why:
          'O tema central do portal precisava de um território editorial próprio, capaz de reunir análise principal e notícias relacionadas.',
        impact:
          'O fundo roxo delimita o bloco, reforça a identidade da marca e cria uma pausa visual no fluxo de superfícies claras.',
      },
      {
        decision: 'Distribuição progressiva de notícias por categoria',
        why:
          'Blocos de Mercado de Capitais, Tributário e Crédito evitam uma lista única e extensa, mantendo diferentes interesses acessíveis na home.',
        impact:
          'O leitor pode iniciar uma exploração temática sem abandonar a página e avançar para listagens completas somente quando desejar.',
      },
      {
        decision: 'Ranking numerado de notícias mais lidas',
        why:
          'A numeração diferencia a seção e oferece um atalho visual para conteúdos que despertam maior interesse entre os leitores.',
        impact:
          'A lista reduz o esforço de descoberta, desde que sua ordenação futura seja alimentada por dados reais de leitura.',
      },
      {
        decision: 'Newsletter posicionada após a experiência editorial',
        why:
          'A proposta de relacionamento ganha mais contexto depois que o leitor já teve contato com a variedade e a qualidade do conteúdo.',
        impact:
          'Título, benefício, poucos campos e ação explícita criam um ponto de conversão claro sem interromper a descoberta inicial.',
      },
      {
        decision: 'Sistema visual financeiro com acento roxo',
        why:
          'A combinação de tipografia editorial, etiquetas, superfícies claras e roxo recorrente precisava gerar personalidade sem competir com as notícias.',
        impact:
          'A interface mantém legibilidade em alta densidade e constrói uma identidade reconhecível entre navegação, conteúdo e conversão.',
      },
    ],
    resultText:
      'A solução organiza a página inicial em uma sequência editorial que combina navegação global, destaques, conteúdos em alta, filtros, últimas notícias, seção temática, listas por categoria, ranking de leitura e newsletter. O resultado é um protótipo de alta fidelidade que transforma uma grande quantidade de informação em caminhos de descoberta mais claros.',
    resultHighlight:
      'Home editorial de alta fidelidade com hierarquia de conteúdo, taxonomia temática, seis perfis de público e hipóteses de negócio documentadas.',
    learnings: [
      {
        number: '01',
        title: 'Uma home é uma experiência de descoberta',
        description:
          'A página inicial de um portal não deve apenas acumular publicações; ela precisa comunicar prioridades e oferecer caminhos adequados a intenções diferentes.',
      },
      {
        number: '02',
        title: 'Hierarquia reduz esforço',
        description:
          'Escala, contraste e agrupamento ajudam o leitor a decidir onde começar sem exigir a leitura completa de todas as chamadas.',
      },
      {
        number: '03',
        title: 'Consistência sustenta densidade',
        description:
          'Estruturas previsíveis de cards e etiquetas tornam uma interface densa mais fácil de percorrer e compreender.',
      },
      {
        number: '04',
        title: 'Hipóteses precisam de evidência',
        description:
          'Destaques, rankings e newsletter podem apoiar objetivos de negócio, mas seu impacto só pode ser afirmado após testes e acompanhamento de dados.',
      },
    ],
    nextSteps: [
      'Realizar testes de usabilidade com tarefas de busca por tributação, crédito, recência e popularidade.',
      'Validar contraste, navegação por teclado, textos alternativos e estrutura semântica com uma auditoria de acessibilidade.',
      'Adaptar a hierarquia editorial para telas menores sem perder a percepção de prioridade entre as notícias.',
      'Acompanhar cliques nos destaques, uso dos filtros, profundidade de navegação e conversão da newsletter.',
      'Validar a busca e a qualidade dos resultados para termos financeiros e categorias editoriais.',
      'Executar testes A/B de chamadas e formulário somente após alcançar volume de tráfego suficiente.',
    ],
  },

  // ── SMARTCENTER ───────────────────────────────────────────────────────────
  {
    slug: 'smartcenter',
    title: 'SmartCenter',
    subtitle: 'Como traduzir uma plataforma operacional complexa em uma landing page simples, clara e orientada à conversão',
    category: 'UX/UI Design · Product Design',
    categorySlug: 'ux-ui',
    tag: 'UX/UI Design',
    heroImage: smartcenterCoverImg,
    role: ['UX Design', 'UI Design', 'Arquitetura da Informação', 'Design System'],
    tools: ['Figma'],
    period: '2026',
    deliverables: [
      'Desk research',
      'Arquitetura da informação',
      'Wireframe',
      'Design system',
      'Landing page em alta fidelidade',
      'Versões light e dark',
      'Estudos responsivos',
    ],
    context:
      'A SmartCenter é uma plataforma que centraliza gestão de tickets, planos, controle financeiro, monitoramento de infraestrutura e recursos de inteligência artificial em um só lugar. O projeto consistiu em criar uma landing page capaz de traduzir esse produto técnico em uma experiência simples, clara e fácil de navegar.',
    problem:
      '"Como apresentar um produto técnico de forma clara e organizada, facilitando o entendimento e incentivando a adoção?"',
    problemDetail:
      'No cenário atual, usuários frequentemente precisam acessar ferramentas diferentes ou depender do suporte para realizar tarefas simples. Essa fragmentação gera fricção, perda de tempo e menor autonomia. A landing page precisava comunicar centralização, eficiência e controle sem aumentar a complexidade percebida.',
    objectives: [
      {
        number: '01',
        title: 'Comunicar',
        description: 'Apresentar com clareza o valor da SmartCenter e responder rapidamente o que é, para quem serve e qual benefício oferece.',
      },
      {
        number: '02',
        title: 'Organizar',
        description: 'Transformar informações técnicas e funcionalidades complexas em uma narrativa progressiva e compreensível.',
      },
      {
        number: '03',
        title: 'Demonstrar',
        description: 'Facilitar a compreensão do produto mostrando benefícios, telas reais e uma visão simplificada do funcionamento.',
      },
      {
        number: '04',
        title: 'Converter',
        description: 'Conduzir novos usuários ao contato comercial sem dificultar o acesso de clientes que já utilizam a plataforma.',
      },
      {
        number: '05',
        title: 'Simplificar',
        description: 'Criar uma interface eficiente, responsiva e previsível para reduzir dúvidas e aumentar a autonomia.',
      },
    ],
    myRole: ['UX Design', 'UI Design', 'Arquitetura da Informação', 'Design System'],
    process: [
      'Entendimento do produto',
      'Identificação dos usuários',
      'Tradução de funcionalidades',
      'Arquitetura da informação',
      'Wireframe',
      'UI responsiva',
      'Documentação',
    ],
    qualResearch: {
      method: 'Desk research e análise do produto',
      objective: 'Compreender quem usa a plataforma, quais tarefas precisam centralizar e como comunicar valor sem exigir conhecimento técnico.',
      description:
        'A investigação reuniu materiais do produto e informações sobre três grupos de usuários. A síntese orientou a linguagem, a ordem das seções e os benefícios apresentados na landing page.',
      findings: [
        'Analistas e gestores de TI precisam monitorar operações e acompanhar a gestão técnica.',
        'Times financeiro e administrativo lidam com pagamentos, planos e controle financeiro.',
        'Gestores precisam de uma visão geral confiável e de mais autonomia para resolver demandas do dia a dia.',
        'Todos os grupos valorizam praticidade, centralização e redução da dependência de suporte.',
      ],
    },
    insights: [
      {
        title: 'A complexidade pertence ao sistema, não à comunicação',
        description:
          'A landing page deveria traduzir funcionalidades em benefícios reconhecíveis, evitando que a linguagem técnica se tornasse uma barreira de entrada.',
        evidence: 'Análise do produto',
      },
      {
        title: 'Novos usuários e clientes atuais têm objetivos diferentes',
        description:
          'Quem avalia a plataforma precisa falar com um especialista; quem já é cliente precisa localizar o acesso sem competir com o CTA comercial.',
        evidence: 'Arquitetura de navegação',
      },
      {
        title: 'Mostrar o produto aumenta a confiança',
        description:
          'Intercalar argumentos com telas reais ajuda o visitante a visualizar o uso, compreender o escopo e reduzir incertezas sobre a solução.',
        evidence: 'Benchmark e hierarquia de conteúdo',
      },
      {
        title: 'Uma narrativa progressiva reduz objeções',
        description:
          'A sequência proposta de valor, benefícios, funcionalidades, funcionamento e CTA acompanha as perguntas naturais de avaliação de um produto B2B.',
        evidence: 'Arquitetura da informação',
      },
    ],
    designSystem: {
      description:
        'O sistema visual foi estruturado para comunicar confiança, controle e tecnologia. A base clara favorece leitura e apresentação das telas do produto, enquanto azuis profundos organizam hierarquia, ações e momentos de maior contraste. A mesma estrutura também foi explorada em tema escuro.',
      colors: [
        { name: 'Primária', hex: '#204294' },
        { name: 'Secundária', hex: '#2C5BB5' },
        { name: 'Escura', hex: '#162E66' },
        { name: 'Branco', hex: '#FFFFFF' },
        { name: 'Texto principal', hex: '#111827' },
        { name: 'Texto secundário', hex: '#6B7280' },
        { name: 'Borda', hex: '#E5E7EB' },
        { name: 'Fundo', hex: '#F8FAFC' },
      ],
      typography: [
        { name: 'Títulos', family: 'Inter', weights: ['600', '700'], sample: 'Centralize a gestão da sua operação em um só lugar' },
        { name: 'Interface e leitura', family: 'Inter', weights: ['400', '500'], sample: 'Mais organização, mais autonomia e menos esforço no dia a dia.' },
      ],
      components: [
        'Navbar com navegação e ações para dois públicos',
        'Hero com proposta de valor e CTA',
        'Cards de benefícios',
        'Blocos alternados de funcionalidade',
        'Indicador de processo em três passos',
        'CTA de encerramento',
        'Footer institucional e de contato',
      ],
    },
    designDecisions: [
      {
        decision: 'Navbar simples com ações distintas para novos usuários e clientes',
        why:
          'Benefícios, funcionalidades e como funciona organizam a exploração. “Falar com especialista” é a ação principal, enquanto “Entrar” atende quem já usa o produto.',
        impact:
          'A separação reduz opções concorrentes, facilita a abordagem comercial e mantém o acesso à plataforma imediatamente reconhecível.',
      },
      {
        decision: 'Hero direto com proposta de valor, explicação e demonstração',
        why:
          'A combinação responde rapidamente o que é o produto, para quem ele serve e qual benefício entrega. As formas abstratas reforçam tecnologia sem competir com a mensagem.',
        impact:
          'O visitante compreende a proposta antes de rolar a página e encontra uma ação clara para avançar na avaliação.',
      },
      {
        decision: 'Benefícios resumidos em três cards',
        why:
          '“Tudo em um só lugar”, “Mais autonomia” e “Visibilidade completa” sintetizam a proposta. A regra de três, os ícones e os textos curtos favorecem memorização e escaneabilidade.',
        impact:
          'O valor do produto pode ser entendido sem esforço logo após o hero, mantendo ritmo e clareza na página.',
      },
      {
        decision: 'Funcionalidades apresentadas com alternância entre texto e produto',
        why:
          'A alternância reduz a monotonia visual e associa cada argumento a uma evidência concreta da interface, como dashboard, plano e inteligência artificial.',
        impact:
          'A presença de telas reais aumenta a credibilidade e ajuda o usuário a visualizar como a plataforma funciona na prática.',
      },
      {
        decision: 'Funcionamento simplificado em três passos',
        why:
          'Apresentar acesso, gestão e resolução em uma sequência curta reduz a complexidade percebida e demonstra facilidade de adoção.',
        impact:
          'A seção responde à objeção “isso parece complicado” antes da chamada final de conversão.',
      },
      {
        decision: 'CTA final em bloco escuro e contrastante',
        why:
          'O contraste cria um novo ponto de atenção no encerramento da jornada e repete a ação de agendar uma demonstração no momento de maior contexto.',
        impact:
          'A repetição consistente reforça a decisão sem introduzir uma ação nova ou competir com a proposta principal.',
      },
      {
        decision: 'Footer organizado por solução, setor, conteúdo e serviço',
        why:
          'Links institucionais, canais de contato e informações de suporte precisam ser encontrados com rapidez e previsibilidade em um produto B2B.',
        impact:
          'A organização aumenta credibilidade, apoia diferentes intenções de navegação e facilita o contato imediato.',
      },
    ],
    resultText:
      'O projeto resultou em uma landing page B2B completa, com arquitetura narrativa progressiva, proposta de valor objetiva, benefícios escaneáveis, demonstração das funcionalidades e pontos de conversão consistentes. A solução foi desenvolvida em alta fidelidade, explorada em temas claro e escuro e documentada para desktop, tablet e mobile.',
    resultHighlight:
      'Landing page responsiva em alta fidelidade, com versões light e dark, sistema visual documentado e decisões de UX conectadas à conversão.',
    learnings: [
      {
        number: '01',
        title: 'Traduzir é mais importante do que simplificar demais',
        description:
          'Produtos técnicos não precisam esconder sua complexidade, mas devem apresentá-la em uma linguagem ligada aos objetivos e benefícios dos usuários.',
      },
      {
        number: '02',
        title: 'Arquitetura prepara a conversão',
        description:
          'O CTA funciona melhor quando aparece depois de uma sequência que esclarece valor, reduz dúvidas e mostra evidências concretas do produto.',
      },
      {
        number: '03',
        title: 'Telas reais constroem confiança',
        description:
          'Em produtos B2B, demonstrar o funcionamento ajuda a transformar promessas abstratas em uma solução mais tangível e confiável.',
      },
      {
        number: '04',
        title: 'Responsividade começa na hierarquia',
        description:
          'Adaptar a landing page exige preservar a ordem de leitura e a prioridade das ações, não apenas reorganizar colunas para telas menores.',
      },
    ],
    nextSteps: [
      'Realizar testes de usabilidade com analistas de TI, profissionais financeiros e gestores.',
      'Validar a compreensão da proposta de valor e das funcionalidades antes do contato comercial.',
      'Instrumentar cliques em “Agendar demonstração”, “Falar com especialista” e “Entrar”.',
      'Avaliar contraste, navegação por teclado, foco visível e leitura por tecnologias assistivas.',
      'Executar testes A/B do hero e dos CTAs após obter volume de tráfego suficiente.',
    ],
  },
]

export const getCaseBySlug = (slug: string): CaseStudy | undefined =>
  cases.find(c => c.slug === slug)

export const getRelatedCases = (slug: string): CaseStudy[] =>
  cases.filter(c => c.slug !== slug).slice(0, 2)
