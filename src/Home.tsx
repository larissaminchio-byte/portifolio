import { useEffect, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandContours, PortfolioHeader, portfolioContact } from './PortfolioChrome'
import larissaProfile from './assets/larissa-profile.jpg'
import moneyboxCover from './assets/moneybox/hero.jpg'
import contabilizaiNewsImg from './assets/contabilizai-news-page.png'
import smartcenterCoverImg from './assets/smartcenter-cover.png'
import italianRootsArtwork from './assets/case2.png'
import powerfitArtwork from './assets/case3.png'

type Category = 'ux-ui' | 'social'
type ProjectFilter = 'all' | Category

interface Project {
  id: string
  slug?: string
  title: string
  description: string
  category: Category
  tag: string
  image: string
  imagePosition?: string
  crop?: CSSProperties
}

const projects: Project[] = [
  {
    id: 'moneybox',
    slug: 'moneybox',
    title: 'Moneybox App',
    description: 'App para gerenciar compras no cartão de crédito, da pesquisa ao protótipo navegável.',
    category: 'ux-ui',
    tag: 'UX/UI Design',
    image: moneyboxCover,
  },
  {
    id: 'smartcenter',
    slug: 'smartcenter',
    title: 'SmartCenter',
    description: 'Landing page que traduz uma plataforma operacional em uma experiência simples e clara.',
    category: 'ux-ui',
    tag: 'UX/UI Design',
    image: smartcenterCoverImg,
  },
  {
    id: 'contabilizai-news',
    slug: 'contabilizai-news',
    title: 'Contabilizai News',
    description: 'Portal de notícias financeiras com hierarquia editorial e diferentes caminhos de descoberta.',
    category: 'ux-ui',
    tag: 'UX/UI Design',
    image: contabilizaiNewsImg,
    imagePosition: 'top center',
  },
  {
    id: 'italianroots',
    slug: 'italianroots',
    title: 'ItalianRoots',
    description: 'Aplicativo para organizar documentos e acompanhar as etapas da cidadania italiana.',
    category: 'ux-ui',
    tag: 'UX/UI Design',
    image: italianRootsArtwork,
    crop: { position: 'absolute', width: '193.5%', maxWidth: 'none', left: '-46.8%', top: 0, transform: 'translateY(-8.3%)' },
  },
  {
    id: 'powerfit',
    slug: 'powerfit',
    title: 'Powerfit',
    description: 'Redesign de e-commerce fitness, com nova arquitetura de informação e Design System.',
    category: 'ux-ui',
    tag: 'Product Design',
    image: powerfitArtwork,
    crop: { position: 'absolute', width: '112%', maxWidth: 'none', left: '-6%', top: 0, transform: 'translateY(-6.9%)' },
  },
  {
    id: 'lumi-cure',
    title: 'Lumi Cure',
    description: 'Direção de arte, identidade visual e conteúdo para uma marca de acessórios de couro.',
    category: 'social',
    tag: 'Social Media Design',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&h=480&fit=crop&auto=format',
  },
  {
    id: 'bon-voyage',
    title: 'Bon Voyage',
    description: 'Campanha de pacotes de viagem com direção criativa e produção de conteúdo visual.',
    category: 'social',
    tag: 'Social Media Design',
    image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=700&h=480&fit=crop&auto=format',
  },
]

const filters: { label: string; value: ProjectFilter }[] = [
  { label: 'Todos', value: 'all' },
  { label: 'UX/UI Design', value: 'ux-ui' },
  { label: 'Social Media Design', value: 'social' },
]

const skills = [
  { area: 'UX/UI Design', detail: 'Interfaces, redesigns, wireframes e handoff' },
  { area: 'Pesquisa e Usabilidade', detail: 'Testes, análise heurística e benchmarks' },
  { area: 'Prototipação', detail: 'Protótipos de média e alta fidelidade no Figma' },
  { area: 'Design Systems', detail: 'Componentes, tokens e documentação' },
  { area: 'Comunicação Visual', detail: 'Social media, branding e edição gráfica' },
]

const tools = ['Figma', 'Maze', 'Notion', 'Miro', 'Claude', 'Canva', 'CapCut', 'ChatGPT']

const experience = [
  {
    period: 'Jul. 2025 – atual',
    title: 'Analista de UX Design e Marketing',
    organization: 'ContabilizaíBank',
    description: 'Atuo no discovery e na melhoria de sites e sistemas internos, com pesquisa, análise de usabilidade e responsividade, UX writing e prototipação no Figma. Também colaboro com desenvolvimento em SEO técnico e trabalho com conteúdo, WordPress e automações no RD Station.',
  },
  {
    period: 'Dez. 2024 – jul. 2025',
    title: 'Estágio em Design Gráfico',
    organization: 'Grupo Tastur',
    description: 'Criei peças digitais, vídeos e materiais de comunicação interna. Também planejei campanhas e programei publicações no Meta Business Suite.',
  },
  {
    period: '2024 – 2025',
    title: 'UX/UI Designer voluntária',
    organization: 'ONG União Solidária',
    description: 'Redesenhei o site institucional, criei um design system e trabalhei em melhorias de usabilidade.',
  },
  {
    period: '2023',
    title: 'Projetos de UX/UI',
    organization: 'ItalianRoots e Moneybox',
    description: 'Prototipei o ItalianRoots em parceria com um projeto de TCC. No Moneybox, conduzi pesquisa com usuários, criei personas, wireframes e protótipos e realizei testes de usabilidade.',
  },
]

const education = [
  { title: 'Pós-graduação em Neurociência, Consumo e Marketing', detail: 'PUCRS · 2026–2027' },
  { title: 'Pós-graduação em User Experience Design and Beyond', detail: 'PUCRS · 2025–2026' },
  { title: 'Extensão em UX, UI e Product Design', detail: 'Programa UX Unicórnio · 2023–2024' },
  { title: 'Bacharelado em Ciências Contábeis', detail: 'Universidade de Franca · 2019–2022' },
]

const photos = [
  { src: larissaProfile, alt: 'Retrato de Larissa Minchio', label: 'Larissa Minchio', note: 'UX/UI Designer', position: 'center' },
  { src: smartcenterCoverImg, alt: 'Capa da landing page SmartCenter', label: 'SmartCenter', note: 'UI Design', position: 'center' },
  { src: contabilizaiNewsImg, alt: 'Página inicial do Contabilizai News', label: 'Contabilizai News', note: 'Design editorial', position: 'top' },
]

const container = 'mx-auto w-full max-w-[1016px] px-5 sm:px-8'
const titleStyle = 'text-[clamp(2rem,4.5vw,2.625rem)] leading-[1.08] font-extrabold tracking-[-0.05em]'
const pill = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-bold motion-reduce:transition-none'
const primaryPill = `${pill} bg-brand-accent text-brand-night hover:bg-brand-hover`

function jumpTo(id: string) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView()
}

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 0c.7 5.9 4.1 9.3 10 10-5.9.7-9.3 4.1-10 10C9.3 14.1 5.9 10.7 0 10 5.9 9.3 9.3 5.9 10 0Z" />
    </svg>
  )
}

function Art({ src, alt, eager, position, crop }: {
  src: string
  alt: string
  eager?: boolean
  position?: string
  crop?: CSSProperties
}) {
  const [failed, setFailed] = useState(false)

  return failed ? (
    <div className="grid h-full place-content-center justify-items-center gap-2 bg-brand-raised px-4 text-center text-sm text-brand-ink">
      <Sparkle className="size-6 text-brand-accent" />
      Imagem indisponível
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={crop ? 'block' : 'block size-full object-cover'}
      style={crop ?? { objectPosition: position ?? 'center' }}
    />
  )
}

function PhotoStack() {
  const [index, setIndex] = useState(0)
  const photo = photos[index]

  return (
    <figure className="mx-auto w-full max-w-[296px] sm:max-w-[320px] md:justify-self-center">
      <button
        type="button"
        onClick={() => setIndex(current => (current + 1) % photos.length)}
        aria-label="Mostrar próxima imagem"
        className="group relative block w-full cursor-pointer rounded-md text-left"
      >
        <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-brand-accent/45 bg-brand-raised" />
        <span className="relative block rounded-lg bg-brand-paper p-2.5 pb-3 text-brand-night shadow-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1">
          <span className="relative block aspect-square overflow-hidden rounded-sm bg-brand-raised">
            <Art key={photo.src} src={photo.src} alt={photo.alt} position={photo.position} eager />
          </span>
          <span className="mt-2.5 flex flex-wrap items-baseline gap-x-2 px-1 text-sm leading-tight">
            <strong>{photo.label}</strong><span>{photo.note}</span>
          </span>
        </span>
      </button>
      <figcaption className="mt-4 flex items-center justify-end gap-2 text-sm text-brand-muted" aria-live="polite">
        <span>Selecione para trocar</span><span className="rounded-full bg-brand-raised px-2.5 py-1 text-xs font-bold tabular-nums text-brand-ink">{index + 1} / {photos.length}</span>
      </figcaption>
    </figure>
  )
}

function SkillStrip() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="flex min-h-12 items-stretch border-y border-brand-line bg-brand-panel text-brand-ink">
      <span className="sr-only">Áreas de atuação: {skills.map(skill => skill.area).join(', ')}.</span>
      <div aria-hidden="true" className="flex min-w-0 flex-1 items-center overflow-hidden">
        <div className="flex w-max motion-safe:animate-portfolio-strip" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          {[0, 1].map(copy => (
            <div key={copy} className="flex w-max min-w-[100vw] shrink-0 items-center justify-around">
              {skills.map(skill => (
                <span key={skill.area} className="inline-flex shrink-0 items-center gap-7 whitespace-nowrap px-4 text-[15px] font-extrabold sm:gap-10 sm:px-6 sm:text-lg">
                  {skill.area}
                  <span className="h-px w-5 bg-brand-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(current => !current)}
        aria-label={paused ? 'Retomar faixa de competências' : 'Pausar faixa de competências'}
        className="grid min-h-12 min-w-12 cursor-pointer place-items-center bg-brand-panel px-2 hover:bg-brand-raised motion-reduce:hidden"
      >
        <span className="grid size-8 place-items-center rounded-full border border-brand-line text-brand-accent">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-4">
            {paused ? <path d="M7 4.5 15 10l-8 5.5Z" /> : <path d="M6 5h3v10H6zm5 0h3v10h-3z" />}
          </svg>
        </span>
      </button>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-brand-line bg-brand-raised">
        <Art src={project.image} alt="" position={project.imagePosition} crop={project.crop} />
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 px-4 pt-4 pb-3">
        <span className="rounded-full bg-brand-raised px-2.5 py-0.5 text-xs font-bold text-brand-accent">{project.tag}</span>
        <h3 className="text-lg leading-tight font-extrabold tracking-[-0.03em]">{project.title}</h3>
        <p className="mb-1 text-sm leading-relaxed text-brand-muted">{project.description}</p>
        {project.slug ? (
          <span className="mt-auto pb-1 text-sm font-bold text-brand-accent group-hover:underline">
            Ver detalhes <span aria-hidden="true">→</span>
          </span>
        ) : (
          <span className="mt-auto pb-1 text-sm text-brand-muted">Case em breve</span>
        )}
      </div>
    </>
  )

  const card = 'flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-brand-panel'

  return (
    <article className="min-w-0">
      {project.slug ? (
        <Link to={`/case/${project.slug}`} aria-label={`Ver detalhes de ${project.title}`} className={`${card} group hover:border-brand-accent motion-safe:transition-colors`}>
          {content}
        </Link>
      ) : (
        <div className={card}>{content}</div>
      )}
    </article>
  )
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all')
  const { hash, key } = useLocation()
  const filteredProjects = projects.filter(project => activeFilter === 'all' || project.category === activeFilter)

  useEffect(() => {
    if (['#hero', '#sobre', '#projetos', '#contato'].includes(hash)) jumpTo(hash.slice(1))
  }, [hash, key])

  return (
    <div className="min-h-screen bg-brand-night font-sans text-brand-ink [&_:focus-visible]:outline-brand-accent">
      <PortfolioHeader />

      <main>
        <section id="hero" tabIndex={-1} aria-labelledby="home-title" className="relative isolate scroll-mt-14 overflow-clip bg-linear-to-bl from-brand-panel via-brand-night to-brand-night">
          <BrandContours />
          <div className={`${container} relative grid items-center gap-14 pt-14 pb-12 sm:pt-20 sm:pb-16 md:grid-cols-[1.2fr_0.8fr] md:gap-10 md:pb-18`}>
            <div>
              <p className="mb-3 text-base font-bold text-brand-accent">Olá, eu sou Larissa Minchio</p>
              <h1 id="home-title" className="mb-6 text-[clamp(3.8rem,8.3vw,6rem)] leading-[0.9] font-extrabold tracking-[-0.075em]">
                Larissa<br /><span className="text-brand-accent">Minchio</span>
              </h1>
              <p className="max-w-md text-lg leading-snug font-bold tracking-[-0.025em] sm:text-[23px]">
                Product Designer, UX/UI, com foco em interfaces, redesigns e prototipação no Figma, <span className="decoration-brand-accent/60 decoration-2 underline-offset-4 underline">unindo usabilidade, design systems e comunicação visual.</span>
              </p>
              <p className="mt-3 mb-6 max-w-md pr-[90px] text-sm leading-relaxed text-brand-muted sm:text-base">
                Com foco em interfaces, redesigns e prototipação no Figma.
              </p>
              <button type="button" onClick={() => jumpTo('contato')} className={primaryPill}>Vamos conversar <span aria-hidden="true">↗</span></button>
            </div>
            <PhotoStack />
          </div>
        </section>

        <SkillStrip />

        <section id="sobre" tabIndex={-1} aria-labelledby="about-title" className={`${container} grid scroll-mt-28 gap-10 py-15 md:grid-cols-2 md:gap-16 md:py-19`}>
          <div>
            <h2 id="about-title" className={titleStyle}>Sobre mim</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-muted">
              Trabalho com UX/UI e produtos digitais desde 2023. Na ContabilizaíBank, investigo como as pessoas usam sites e sistemas internos e transformo esses achados em melhorias de navegação, conteúdo e interface.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-brand-muted">
              Antes de migrar para o design, trabalhei com atendimento ao cliente e contabilidade. Essa combinação ajuda a fazer perguntas melhores: o que a pessoa precisa entender para seguir adiante e o que o negócio precisa tornar mais simples?
            </p>
            <h3 className="mt-7 mb-3 text-lg font-extrabold tracking-tight">Formação</h3>
            <ul className="space-y-3">
              {education.map(item => (
                <li key={item.title}>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="text-sm text-brand-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
            <details className="group mt-5">
              <summary className={`${pill} w-fit list-none border border-brand-line text-brand-ink hover:border-brand-accent hover:bg-brand-raised [&::-webkit-details-marker]:hidden`}>
                Competências e ferramentas <span aria-hidden="true" className="group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-4 space-y-2 text-sm text-brand-muted">
                {skills.map(skill => <li key={skill.area}><strong className="text-brand-ink">{skill.area}:</strong> {skill.detail}</li>)}
              </ul>
              <p className="mt-4 text-sm text-brand-muted">{tools.join(' · ')}</p>
            </details>
          </div>
          <div>
            <h3 className="mb-5 text-lg font-extrabold tracking-tight">Experiência profissional</h3>
            <ol className="ml-1.5 space-y-5 border-l border-brand-line pl-5">
              {experience.map(item => (
                <li key={item.title} className="relative before:absolute before:top-1 before:-left-[27px] before:size-3 before:rounded-full before:border-2 before:border-brand-accent before:bg-brand-night">
                  <p className="text-sm font-medium text-brand-muted">{item.period}</p>
                  <h4 className="text-base leading-tight font-bold">{item.title}</h4>
                  <p className="text-sm font-semibold text-brand-accent">{item.organization}</p>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projetos" tabIndex={-1} aria-labelledby="projects-title" className={`${container} scroll-mt-28 pt-5 pb-18 md:pt-10 md:pb-21`}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="projects-title" className={titleStyle}>Conheça meus projetos</h2>
            <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
              {filters.map(filter => (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={activeFilter === filter.value}
                  aria-controls="project-grid"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`${pill} border px-3.5 ${activeFilter === filter.value ? 'border-brand-accent bg-brand-accent text-brand-night' : 'border-brand-line bg-brand-panel text-brand-ink hover:border-brand-accent'}`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="sr-only">{filteredProjects.length} projetos exibidos.</p>
          <div id="project-grid" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section id="contato" tabIndex={-1} aria-labelledby="contact-title" className="scroll-mt-28 border-y border-brand-line bg-brand-panel">
          <div className={`${container} py-14 sm:py-16`}>
            <h2 id="contact-title" className={titleStyle}>Tem um projeto em mente? Vamos conversar!</h2>
            <p className="mt-3 text-base font-semibold text-brand-muted">Aberta a oportunidades profissionais e projetos de UX/UI.</p>
            <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
              <a href={portfolioContact.linkedin} target="_blank" rel="noreferrer" className="flex min-h-14 items-center gap-3 rounded-xl border border-brand-line bg-brand-night px-4 py-2.5 text-sm hover:border-brand-accent motion-reduce:transition-none">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6 shrink-0 text-brand-accent">
                  <path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3 9h4v12H3zm7 0h4v1.7a4.4 4.4 0 0 1 8 2.6V21h-4v-7a2 2 0 0 0-4 0v7h-4z" />
                </svg>
                <span><strong className="block">LinkedIn</strong><span className="text-brand-muted">Larissa Minchio</span></span>
                <span aria-hidden="true" className="ml-auto text-brand-accent">↗</span>
              </a>
              <a href={`mailto:${portfolioContact.email}`} className="flex min-h-14 items-center gap-3 rounded-xl bg-brand-accent px-4 py-2.5 text-sm text-brand-night hover:bg-brand-hover motion-reduce:transition-none">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <span className="min-w-0"><strong className="block">Enviar e-mail</strong><span className="block wrap-anywhere">{portfolioContact.email}</span></span>
                <span aria-hidden="true" className="ml-auto">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-night">
        <div className={`${container} flex flex-wrap items-center justify-between gap-x-5 py-3 text-sm text-brand-muted`}>
          <p>© {new Date().getFullYear()} Larissa Minchio</p>
          <button type="button" onClick={() => jumpTo('hero')} className="min-h-11 cursor-pointer font-semibold hover:text-white">Voltar ao topo <span aria-hidden="true">↑</span></button>
        </div>
      </footer>
    </div>
  )
}
