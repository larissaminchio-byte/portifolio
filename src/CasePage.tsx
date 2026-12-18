import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  getCaseBySlug,
  getRelatedCases,
  type CaseStudy,
  type JourneyStage,
  type ProductSection,
  type DesignDecision,
  type StyleGuide,
  type DesignSystem,
  type PersonaData,
  type Insight,
  type Objective,
  type Learning,
  type QuantResearch,
  type QualResearch,
} from './caseData'
import { BrandContours, PortfolioHeader, portfolioContact } from './PortfolioChrome'

import moneyboxImg from './assets/case5.png'
import italianrootsImg from './assets/case2.png'
import powerfitImg from './assets/case3.png'
import smartcenterLightImg from './assets/smartcenter-light.png'
import smartcenterDarkImg from './assets/smartcenter-dark.png'
import smartcenterStyleGuideImg from './assets/smartcenter-style-guide.png'
import smartcenterSpacingImg from './assets/smartcenter-spacing.png'
import smartcenterResponsiveImg from './assets/smartcenter-responsive.png'
import contabilizaiNewsImg from './assets/contabilizai-news-page.png'
import ricardoPersonaImg from './assets/contabilizai-persona-ricardo.png'
import marianaPersonaImg from './assets/contabilizai-persona-mariana.png'
import andrePersonaImg from './assets/contabilizai-persona-andre.png'
import camilaPersonaImg from './assets/contabilizai-persona-camila.png'
import fernandoPersonaImg from './assets/contabilizai-persona-fernando.png'
import lucasPersonaImg from './assets/contabilizai-persona-lucas.png'
import moneyboxResearchImg from './assets/moneybox/research.webp'
import moneyboxPersonaImg from './assets/moneybox/persona.webp'
import moneyboxJourneyImg from './assets/moneybox/journey.webp'
import moneyboxWireframesImg from './assets/moneybox/wireframes.webp'
import moneyboxDesignSystemImg from './assets/moneybox/design-system.webp'
import moneyboxUsabilityImg from './assets/moneybox/usability.webp'

const screenshots: Record<string, string> = {
  moneybox: moneyboxImg,
  italianroots: italianrootsImg,
  powerfit: powerfitImg,
  smartcenter: smartcenterLightImg,
  'contabilizai-news': contabilizaiNewsImg,
}

interface VisualArtifact {
  title: string
  description: string
  src: string
  alt: string
  scroll?: boolean
}

const visualArtifacts: Record<string, VisualArtifact[]> = {
  smartcenter: [
    {
      title: 'Versão dark',
      description: 'Exploração visual em tema escuro, preservando a mesma hierarquia, narrativa e pontos de conversão.',
      src: smartcenterDarkImg,
      alt: 'Landing page SmartCenter em versão dark',
      scroll: true,
    },
    {
      title: 'Guia de estilo',
      description: 'Paleta, cores semânticas, bordas e níveis de sombra utilizados na interface.',
      src: smartcenterStyleGuideImg,
      alt: 'Guia de estilo com cores, bordas e sombras do SmartCenter',
    },
    {
      title: 'Escala de espaçamento',
      description: 'Escala base de spacing para manter ritmo e consistência entre seções e componentes.',
      src: smartcenterSpacingImg,
      alt: 'Escala de espaçamento do SmartCenter',
    },
    {
      title: 'Estudos responsivos',
      description: 'Aplicação da grade e adaptação da navegação para desktop, tablet e mobile.',
      src: smartcenterResponsiveImg,
      alt: 'Estudos responsivos da landing page SmartCenter',
    },
  ],
}

const personaGalleries: Record<string, { src: string; alt: string }[]> = {
  'contabilizai-news': [
    { src: ricardoPersonaImg, alt: 'Persona Ricardo, decisor estratégico do público prioritário' },
    { src: marianaPersonaImg, alt: 'Persona Mariana, especialista tributária do público prioritário' },
    { src: andrePersonaImg, alt: 'Persona André, empresário pragmático do público de expansão' },
    { src: camilaPersonaImg, alt: 'Persona Camila, investidora informada do público de expansão' },
    { src: fernandoPersonaImg, alt: 'Persona Fernando, gestor de agronegócio do público setorial' },
    { src: lucasPersonaImg, alt: 'Persona Lucas, estudante de Economia do público de formação' },
  ],
}

// ─── Design tokens ────────────────────────────────────────────────────────────
const BG = { off: 'var(--color-brand-paper)', white: '#FFFFFF', dark: 'var(--color-brand-night)', card: 'var(--color-brand-panel)' }
const C = {
  accent: 'var(--color-brand-wine)',
  accentLight: '#F2E3EE',
  accentOnDark: 'var(--color-brand-accent)',
  muted: '#655968',
  mutedOnDark: 'var(--color-brand-muted)',
  border: 'var(--color-brand-paper-line)',
}
const F = { display: "'DM Serif Display', serif", sans: "'Inter', sans-serif" }

// ─── Primitive helpers ────────────────────────────────────────────────────────
function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p style={{
      fontFamily: F.sans, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em',
      textTransform: 'uppercase', color: light ? C.accentOnDark : C.accent,
      margin: '0 0 12px',
    }}>
      {children}
    </p>
  )
}

function SectionTitle({ children, light = false, italic = false }: { children: string; light?: boolean; italic?: boolean }) {
  return (
    <h2 style={{
      fontFamily: F.display, fontSize: 'clamp(32px, 5vw, 52px)', fontStyle: italic ? 'italic' : 'normal',
      fontWeight: 400, lineHeight: 1.15, margin: '0 0 24px',
      color: light ? '#FFFFFF' : BG.dark,
    }}>
      {children}
    </h2>
  )
}

function Placeholder({ label }: { label: string }) {
  return (
    <span style={{
      display: 'inline-block', fontFamily: F.sans, fontSize: 12, fontWeight: 500,
      color: C.accent, background: C.accentLight, border: `1px dashed ${C.accent}`,
      borderRadius: 4, padding: '2px 8px', cursor: 'text',
    }}>
      {label}
    </span>
  )
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  id, bg = 'white', children, style,
}: {
  id: string; bg?: 'white' | 'off' | 'dark'; children: React.ReactNode; style?: React.CSSProperties
}) {
  const backgrounds = { white: BG.white, off: BG.off, dark: BG.dark }
  return (
    <section id={id} tabIndex={-1} className={`scroll-mt-28 ${bg === 'dark' ? 'text-brand-ink [&_:focus-visible]:outline-brand-accent' : 'text-brand-night'}`} style={{ background: backgrounds[bg], borderTop: `1px solid ${bg === 'dark' ? 'var(--color-brand-line)' : C.border}`, padding: 'clamp(56px, 7vw, 96px) 0', ...style }}>
      <div className="mx-auto w-full max-w-[1016px] px-5 sm:px-8">
        {children}
      </div>
    </section>
  )
}

// ─── Individual sections ──────────────────────────────────────────────────────

function OverviewSection({ c }: { c: CaseStudy }) {
  const meta = [
    { label: 'Projeto', value: c.title },
    { label: 'Tipo', value: c.category },
    { label: 'Meu papel', value: (c.role ?? []).join(', ') },
    { label: 'Ferramentas', value: (c.tools ?? []).join(', ') },
    { label: 'Período', value: c.period },
    { label: 'Entregáveis', value: (c.deliverables ?? []).join(', ') },
  ]
  return (
    <Section id="overview" bg="off">
      <Eyebrow>Project Overview</Eyebrow>
      <SectionTitle>Visão geral</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 1, background: C.border, border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden' }}>
        {meta.map(({ label, value }) => (
          <div key={label} style={{ background: BG.white, padding: '20px 24px' }}>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, margin: '0 0 6px' }}>{label}</p>
            <p style={{ fontFamily: F.sans, fontSize: 14, fontWeight: 500, color: BG.dark, margin: 0, lineHeight: 1.5 }}>{value}</p>
          </div>
        ))}
      </div>
      {c.context && (
        <div style={{ marginTop: 40, maxWidth: 680 }}>
          <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, margin: '0 0 12px' }}>Contexto</p>
          <p style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 1.7, color: '#3A3A3A', margin: 0 }}>{c.context}</p>
        </div>
      )}
    </Section>
  )
}

function ProblemaSection({ problem, problemDetail }: { problem: string; problemDetail?: string }) {
  return (
    <Section id="problema" bg="dark">
      <Eyebrow light>O problema</Eyebrow>
      <blockquote style={{ fontFamily: F.display, fontSize: 'clamp(26px, 4vw, 42px)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.3, color: '#FFFFFF', margin: '0 0 32px', padding: 0, maxWidth: 800 }}>
        {problem}
      </blockquote>
      {problemDetail && (
        <p style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 1.75, color: 'rgba(255,255,255,0.65)', maxWidth: 640, margin: 0 }}>
          {problemDetail}
        </p>
      )}
    </Section>
  )
}

function ObjetivosSection({ objectives }: { objectives: Objective[] }) {
  return (
    <Section id="objetivos" bg="white">
      <Eyebrow>Objetivos</Eyebrow>
      <SectionTitle>O que buscávamos alcançar</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
        {objectives.map(obj => (
          <div key={obj.number} style={{ background: BG.off, borderRadius: 12, padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontFamily: F.display, fontSize: 36, fontStyle: 'italic', color: C.accent, lineHeight: 1 }}>{obj.number}</span>
            <p style={{ fontFamily: F.sans, fontSize: 15, fontWeight: 600, color: BG.dark, margin: 0 }}>{obj.title}</p>
            <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.65, color: C.muted, margin: 0 }}>{obj.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProcessoSection({ process }: { process: string[] }) {
  return (
    <Section id="processo" bg="off">
      <Eyebrow>Metodologia</Eyebrow>
      <SectionTitle>Processo</SectionTitle>
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0 }}>
        {process.map((step, i) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ background: BG.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: '10px 20px', fontFamily: F.sans, fontSize: 13, fontWeight: 600, color: BG.dark, whiteSpace: 'nowrap' }}>
              {step}
            </div>
            {i < process.length - 1 && (
              <div style={{ width: 32, height: 1, background: C.border, flexShrink: 0 }} />
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

function ArtifactBoard({ src, alt }: { src: string; alt: string }) {
  return (
    <figure style={{ margin: '48px 0 0', borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}`, background: BG.white }}>
      <img src={src} alt={alt} style={{ display: 'block', width: '100%', height: 'auto' }} loading="lazy" />
    </figure>
  )
}

function QuantResearchSection({ quantResearch, artifact }: { quantResearch: QuantResearch; artifact?: string }) {
  return (
    <Section id="pesq-quant" bg="white">
      <Eyebrow>Research</Eyebrow>
      <SectionTitle>Pesquisa quantitativa</SectionTitle>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
        <div style={{ background: BG.off, borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Método</span>
          <span style={{ fontFamily: F.sans, fontSize: 13, color: BG.dark, fontWeight: 500 }}>{quantResearch.method}</span>
        </div>
        {quantResearch.duration && (
          <div style={{ background: BG.off, borderRadius: 8, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Duração</span>
            <span style={{ fontFamily: F.sans, fontSize: 13, color: BG.dark, fontWeight: 500 }}>{quantResearch.duration}</span>
          </div>
        )}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
        {(quantResearch.questions ?? []).map((q, i) => (
          <div key={i} style={{ background: BG.off, borderRadius: 12, padding: 28 }}>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, color: C.muted, margin: '0 0 14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Pergunta {String(i + 1).padStart(2, '0')}
            </p>
            <p style={{ fontFamily: F.sans, fontSize: 15, fontWeight: 600, color: BG.dark, margin: '0 0 20px', lineHeight: 1.5 }}>
              {q.question}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(q.options ?? []).map(opt => (
                <div key={opt.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: opt.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: F.sans, fontSize: 14, color: BG.dark, flex: 1 }}>{opt.label}</span>
                  {opt.percent ? (
                    <span style={{ fontFamily: F.sans, fontSize: 12, fontWeight: 700, color: C.accent }}>{opt.percent}</span>
                  ) : (
                    <Placeholder label="[x%]" />
                  )}
                </div>
              ))}
            </div>
            {q.note && (
              <p style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, margin: '16px 0 0', fontStyle: 'italic' }}>{q.note}</p>
            )}
          </div>
        ))}
      </div>
      {artifact && <ArtifactBoard src={artifact} alt="Gráficos e resultados da pesquisa quantitativa do Moneybox" />}
    </Section>
  )
}

function QualResearchSection({ qualResearch }: { qualResearch: QualResearch }) {
  return (
    <Section id="pesq-qual" bg="off">
      <Eyebrow>Research</Eyebrow>
      <SectionTitle>Pesquisa qualitativa</SectionTitle>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: C.muted, margin: '0 0 6px' }}>Método</p>
            <p style={{ fontFamily: F.sans, fontSize: 16, fontWeight: 600, color: BG.dark, margin: 0 }}>{qualResearch.method}</p>
          </div>
          {qualResearch.objective && (
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: C.muted, margin: '0 0 6px' }}>Objetivo</p>
              <p style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 1.65, color: '#3A3A3A', margin: 0 }}>{qualResearch.objective}</p>
            </div>
          )}
          <p style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 1.7, color: '#3A3A3A', margin: 0 }}>{qualResearch.description}</p>
        </div>
        <div>
          <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: C.muted, margin: '0 0 16px' }}>Principais descobertas</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(qualResearch.findings ?? []).map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, padding: '16px 20px', background: BG.white, borderRadius: 10, borderLeft: `3px solid ${C.accent}` }}>
                <span style={{ fontFamily: F.display, fontSize: 18, fontStyle: 'italic', color: C.accent, flexShrink: 0, lineHeight: 1.2 }}>{String(i + 1).padStart(2, '0')}</span>
                <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.6, color: BG.dark, margin: 0 }}>{f}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function InsightsSection({ insights }: { insights: Insight[] }) {
  return (
    <Section id="insights" bg="dark">
      <Eyebrow light>Research</Eyebrow>
      <SectionTitle light>Principais insights</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
        {insights.map((ins, i) => (
          <div key={i} style={{ background: BG.card, borderRadius: 12, padding: '28px 28px 28px 0', display: 'flex', gap: 0, overflow: 'hidden' }}>
            <div style={{ width: 3, background: C.accentOnDark, flexShrink: 0, borderRadius: '0 2px 2px 0', marginRight: 24 }} />
            <div style={{ flex: 1, paddingRight: 20 }}>
              <p style={{ fontFamily: F.sans, fontSize: 15, fontWeight: 700, color: '#FFFFFF', margin: '0 0 10px', lineHeight: 1.4 }}>{ins.title}</p>
              <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.65, color: C.mutedOnDark, margin: '0 0 14px' }}>{ins.description}</p>
              {ins.evidence && (
                <p style={{ fontFamily: F.sans, fontSize: 14, fontWeight: 600, color: C.accentOnDark, margin: 0 }}>{ins.evidence}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function PersonaSection({ persona, artifact }: { persona: PersonaData; artifact?: string }) {
  return (
    <Section id="persona" bg="off">
      <Eyebrow>Research</Eyebrow>
      <SectionTitle>Persona</SectionTitle>
      <div style={{ background: BG.white, borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}` }}>
        <div className="grid md:grid-cols-[minmax(180px,1fr)_minmax(0,2.7fr)]">
          <div style={{ background: BG.dark, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <div className="flex size-[72px] items-center justify-center rounded-full border border-brand-line bg-brand-raised">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="rgba(255,255,255,0.5)"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <div>
              <p style={{ fontFamily: F.display, fontSize: 20, color: '#FFFFFF', margin: '0 0 4px' }}>{persona.name}</p>
              {persona.age && <p style={{ fontFamily: F.sans, fontSize: 13, color: 'rgba(255,255,255,0.5)', margin: 0 }}>{persona.age}</p>}
            </div>
            {persona.quote && (
              <blockquote style={{ fontFamily: F.display, fontSize: 14, fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.6 }}>
                {persona.quote}
              </blockquote>
            )}
          </div>
          <div style={{ padding: 36 }}>
            <p style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 1.7, color: '#3A3A3A', margin: '0 0 28px' }}>{persona.description}</p>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { label: 'Necessidades', items: persona.needs, color: '#059669' },
                { label: 'Dores', items: persona.painPoints, color: '#DC2626' },
                { label: 'Objetivos', items: persona.goals, color: C.accent },
              ].map(group => (
                <div key={group.label}>
                  <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: group.color, margin: '0 0 10px' }}>{group.label}</p>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {(group.items ?? []).map((item, i) => (
                      <li key={i} style={{ fontFamily: F.sans, fontSize: 13, lineHeight: 1.55, color: '#3A3A3A', display: 'flex', gap: 8 }}>
                        <span style={{ color: group.color, flexShrink: 0 }}>·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {persona.opportunities && (
              <div style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
                <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: C.muted, margin: '0 0 10px' }}>Oportunidades</p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {persona.opportunities.map((op, i) => (
                    <li key={i} style={{ fontFamily: F.sans, fontSize: 13, color: C.accent, background: C.accentLight, borderRadius: 6, padding: '4px 12px' }}>{op}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      {artifact && <ArtifactBoard src={artifact} alt="Pesquisa qualitativa e persona Ana Alice do Moneybox" />}
    </Section>
  )
}

function PersonaGallerySection({ items }: { items: { src: string; alt: string }[] }) {
  return (
    <Section id="perfis" bg="off">
      <Eyebrow>Research</Eyebrow>
      <SectionTitle>Perfis de público</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 720, margin: '0 0 40px' }}>
        A audiência foi organizada em quatro grupos — prioritário, expansão, setorial e formação — para representar diferentes motivações, repertórios e expectativas de leitura.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        {items.map(item => (
          <figure key={item.alt} style={{ margin: 0, borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}`, background: BG.white }}>
            <img src={item.src} alt={item.alt} style={{ display: 'block', width: '100%', height: 'auto' }} loading="lazy" />
          </figure>
        ))}
      </div>
    </Section>
  )
}

function JornadaSection({ stages, artifact }: { stages: JourneyStage[]; artifact?: string }) {
  const emotionEmoji: Record<string, string> = { positive: '😊', neutral: '😐', negative: '😞' }
  const rows: { label: string; key: keyof JourneyStage }[] = [
    { label: 'Ação', key: 'action' },
    { label: 'Pensamento', key: 'thought' },
    { label: 'Emoção', key: 'emotionType' },
    { label: 'Dor', key: 'pain' },
    { label: 'Oportunidade', key: 'opportunity' },
  ]
  return (
    <Section id="jornada" bg="white">
      <Eyebrow>Research</Eyebrow>
      <SectionTitle>Mapa da jornada</SectionTitle>
      {artifact ? (
        <ArtifactBoard src={artifact} alt="Mapa da jornada do usuário Moneybox" />
      ) : <><div style={{ overflowX: 'auto', borderRadius: 12, border: `1px solid ${C.border}` }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
          <thead>
            <tr>
              <th style={{ padding: '14px 18px', background: BG.dark, fontFamily: F.sans, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', textAlign: 'left', width: 110 }}>Etapa</th>
              {(stages ?? []).map(s => (
                <th key={s.label} style={{ padding: '14px 18px', background: BG.dark, fontFamily: F.display, fontSize: 17, fontWeight: 400, color: '#FFFFFF', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.08)' }}>{s.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={row.key} style={{ background: ri % 2 === 0 ? BG.white : BG.off }}>
                <td style={{ padding: '13px 18px', fontFamily: F.sans, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.muted, borderTop: `1px solid ${C.border}` }}>
                  {row.label}
                </td>
                {(stages ?? []).map(stage => {
                  const val = stage[row.key]
                  return (
                    <td key={stage.label} style={{ padding: '13px 18px', fontFamily: F.sans, fontSize: 13, lineHeight: 1.5, color: '#3A3A3A', textAlign: 'center', borderTop: `1px solid ${C.border}`, borderLeft: `1px solid ${C.border}`, verticalAlign: 'top' }}>
                      {row.key === 'emotionType' ? (
                        <span style={{ fontSize: 20 }}>{emotionEmoji[val as string]}</span>
                      ) : val ? (
                        <span>{val as string}</span>
                      ) : (
                        <Placeholder label="[Inserir]" />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        {[['😊', '#059669', 'Positivo'], ['😐', '#D97706', 'Neutro'], ['😞', '#DC2626', 'Negativo']].map(([emoji, color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 15 }}>{emoji}</span>
            <span style={{ fontFamily: F.sans, fontSize: 12, color, fontWeight: 600 }}>{label}</span>
          </div>
        ))}
      </div>
      </>}
    </Section>
  )
}

function WireframesSection({ description, artifact }: { description: string; artifact?: string }) {
  return (
    <Section id="wireframes" bg="off">
      <Eyebrow>Design</Eyebrow>
      <SectionTitle>Wireframes</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 640, margin: '0 0 40px' }}>{description}</p>
      {artifact ? <ArtifactBoard src={artifact} alt="Wireframes e fluxos iniciais do Moneybox" /> : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {['Fluxo principal', 'Tela de home', 'Tela de detalhe', 'Tela de configurações'].map(label => (
          <div key={label} style={{ background: BG.white, border: `1.5px dashed ${C.border}`, borderRadius: 12, padding: '36px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 160 }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke={C.muted} strokeWidth="1.5"/><path d="M9 9h6M9 13h4" stroke={C.muted} strokeWidth="1.5" strokeLinecap="round"/></svg>
            <span style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 500, color: C.muted, textAlign: 'center' }}>{label}</span>
            <Placeholder label="[Adicionar imagem]" />
          </div>
        ))}
      </div>}
    </Section>
  )
}

function StyleGuideSection({ styleGuide }: { styleGuide: StyleGuide }) {
  return (
    <Section id="guia-estilo" bg="white">
      <Eyebrow>Identidade Visual</Eyebrow>
      <SectionTitle>Guia de estilo</SectionTitle>
      {styleGuide.description && (
        <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 640, margin: '0 0 48px' }}>{styleGuide.description}</p>
      )}
      <div className="grid gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted, margin: '0 0 20px' }}>Cores</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(styleGuide.colors ?? []).map(color => (
              <div key={color.name} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: color.hex, border: `1px solid ${C.border}`, flexShrink: 0 }} />
                <div>
                  <p style={{ fontFamily: F.sans, fontSize: 14, fontWeight: 600, color: BG.dark, margin: '0 0 2px' }}>{color.name}</p>
                  <p style={{ fontFamily: 'monospace', fontSize: 13, color: C.muted, margin: 0 }}>{color.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted, margin: '0 0 20px' }}>Tipografia</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {(styleGuide.typography ?? []).map(typo => (
              <div key={typo.name} style={{ paddingBottom: 20, borderBottom: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
                  <span style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.muted }}>{typo.name}</span>
                  {typo.weights && <span style={{ fontFamily: F.sans, fontSize: 11, color: C.accent }}>{typo.weights.join(' · ')}</span>}
                </div>
                {typo.sample && (
                  <p style={{ fontFamily: `'${typo.family}', sans-serif`, fontSize: 20, color: BG.dark, margin: 0, lineHeight: 1.3 }}>{typo.sample}</p>
                )}
                <p style={{ fontFamily: F.sans, fontSize: 12, color: C.muted, margin: '4px 0 0' }}>{typo.family}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

function DesignSystemSection({ designSystem, artifact }: { designSystem: DesignSystem; artifact?: string }) {
  return (
    <Section id="design-system" bg="off">
      <Eyebrow>Design System</Eyebrow>
      <SectionTitle>Sistema de design</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 640, margin: '0 0 48px' }}>{designSystem.description}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40 }}>
        {designSystem.colors && designSystem.colors.length > 0 && (
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted, margin: '0 0 16px' }}>Cores</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {designSystem.colors.map(color => (
                <div key={color.name} style={{ textAlign: 'center' }}>
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: color.hex, border: `1px solid ${C.border}`, marginBottom: 6 }} />
                  <p style={{ fontFamily: F.sans, fontSize: 11, color: C.muted, margin: 0 }}>{color.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {designSystem.typography && designSystem.typography.length > 0 && (
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted, margin: '0 0 16px' }}>Tipografia</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {designSystem.typography.map(typo => (
                <div key={typo.name}>
                  <p style={{ fontFamily: F.sans, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: C.muted, margin: '0 0 4px' }}>{typo.name} — {typo.family}</p>
                  {typo.sample && <p style={{ fontFamily: F.sans, fontSize: 15, color: BG.dark, margin: 0, lineHeight: 1.4 }}>{typo.sample}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
        {designSystem.components && designSystem.components.length > 0 && (
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted, margin: '0 0 16px' }}>Componentes</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {designSystem.components.map((comp, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.sans, fontSize: 14, color: BG.dark }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.accent, flexShrink: 0 }} />
                  {comp}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {artifact && <ArtifactBoard src={artifact} alt="Componentes, guia de estilo e grid do Moneybox" />}
    </Section>
  )
}

function UsabilitySection({ artifact }: { artifact: string }) {
  return (
    <Section id="validacao" bg="white">
      <Eyebrow>Validação</Eyebrow>
      <SectionTitle>Teste de usabilidade</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 700, margin: 0 }}>
        O teste remoto foi conduzido pela plataforma Maze com 40 respostas. Foram avaliadas tarefas de vincular a fatura, acessar gastos por categoria e visualizar a soma de todas as contas.
      </p>
      <ArtifactBoard src={artifact} alt="Resultados do teste de usabilidade do Moneybox" />
    </Section>
  )
}

function UIDesignSection({ slug }: { slug: string }) {
  const img = screenshots[slug]
  return (
    <Section id="ui-design" bg="dark">
      <Eyebrow light>UI Design</Eyebrow>
      <SectionTitle light>Interfaces finais</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 15, color: 'rgba(255,255,255,0.55)', margin: '0 0 32px' }}>Documentação completa do projeto. Role para ver as interfaces.</p>
      {img ? (
        <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', maxHeight: 720, overflowY: 'auto' }}>
          <img src={img} alt="Documentação completa do projeto" style={{ display: 'block', width: '100%' }} loading="lazy" />
        </div>
      ) : (
        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, border: '1.5px dashed rgba(255,255,255,0.15)' }}>
          <Placeholder label="[Adicionar imagens das interfaces finais]" />
        </div>
      )}
    </Section>
  )
}

function VisualArtifactsSection({ items }: { items: VisualArtifact[] }) {
  return (
    <Section id="documentacao" bg="off">
      <Eyebrow>Documentação visual</Eyebrow>
      <SectionTitle>Sistema em aplicação</SectionTitle>
      <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: '#3A3A3A', maxWidth: 700, margin: '0 0 40px' }}>
        A solução foi documentada em diferentes temas e escalas para verificar consistência visual, comportamento responsivo e reaproveitamento dos fundamentos do sistema.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24, alignItems: 'start' }}>
        {items.map(item => (
          <article key={item.title} style={{ background: BG.white, border: `1px solid ${C.border}`, borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '24px 24px 20px' }}>
              <p style={{ fontFamily: F.display, fontSize: 22, color: BG.dark, margin: '0 0 8px' }}>{item.title}</p>
              <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.6, color: C.muted, margin: 0 }}>{item.description}</p>
            </div>
            <div style={{ borderTop: `1px solid ${C.border}`, maxHeight: item.scroll ? 680 : 'none', overflowY: item.scroll ? 'auto' : 'visible', background: BG.off }}>
              <img src={item.src} alt={item.alt} style={{ display: 'block', width: '100%', height: 'auto' }} loading="lazy" />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

function SmartcenterFramerCase({ c }: { c: CaseStudy }) {
  const mainImage = screenshots[c.slug]
  const artifacts = visualArtifacts[c.slug] ?? []

  return (
    <>
      <style>{`
        @media (max-width: 760px) {
          .framer-two-col { grid-template-columns: 1fr !important; }
          .framer-goals { grid-template-columns: 1fr !important; }
          .framer-artifacts { grid-template-columns: 1fr !important; }
          .framer-decision { grid-template-columns: 1fr !important; gap: 14px !important; }
        }
      `}</style>

      <Section id="overview" bg="off" style={{ padding: 'clamp(72px, 10vw, 144px) 0' }}>
        <Eyebrow>Case overview</Eyebrow>
        <h2 style={{ fontFamily: F.display, fontSize: 'clamp(44px, 7vw, 76px)', fontWeight: 400, lineHeight: 1.08, color: BG.dark, maxWidth: 900, margin: '0 0 32px' }}>
          Um produto complexo, explicado de forma simples.
        </h2>
        <p style={{ fontFamily: F.sans, fontSize: 'clamp(19px, 2.2vw, 24px)', lineHeight: 1.65, color: '#3A3A3A', maxWidth: 820, margin: '0 0 64px' }}>
          {c.context}
        </p>
        <div className="framer-goals" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
          {(c.objectives ?? []).map(objective => (
            <div key={objective.number} style={{ padding: '28px 20px 32px 0' }}>
              <span style={{ fontFamily: F.display, fontSize: 22, color: C.accent }}>{objective.number}</span>
              <p style={{ fontFamily: F.sans, fontSize: 18, fontWeight: 700, color: BG.dark, margin: '14px 0 8px' }}>{objective.title}</p>
              <p style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 1.6, color: C.muted, margin: 0 }}>{objective.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="estrategia" bg="white" style={{ padding: 'clamp(72px, 10vw, 144px) 0' }}>
        <Eyebrow>Estratégia</Eyebrow>
        <h2 style={{ fontFamily: F.display, fontSize: 'clamp(42px, 6vw, 68px)', fontWeight: 400, lineHeight: 1.1, color: BG.dark, maxWidth: 760, margin: '0 0 56px' }}>
          Clareza antes da conversão.
        </h2>
        <div className="framer-two-col" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 'clamp(48px, 8vw, 100px)' }}>
          <div>
            <p style={{ fontFamily: F.display, fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.3, color: BG.dark, margin: '0 0 24px' }}>{c.problem}</p>
            <p style={{ fontFamily: F.sans, fontSize: 19, lineHeight: 1.75, color: '#3A3A3A', margin: 0 }}>{c.problemDetail}</p>
          </div>
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.accent, margin: '0 0 20px' }}>Quem precisava entender</p>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {(c.qualResearch?.findings ?? []).map((finding, index) => (
                <p key={finding} style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 1.65, color: BG.dark, margin: 0, padding: '18px 0', borderTop: `1px solid ${C.border}` }}>
                  <span style={{ color: C.accent, marginRight: 12 }}>{String(index + 1).padStart(2, '0')}</span>
                  {finding}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 80 }}>
          <p style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.muted, margin: '0 0 20px' }}>Processo</p>
          <p style={{ fontFamily: F.display, fontSize: 'clamp(24px, 3.5vw, 38px)', lineHeight: 1.55, color: BG.dark, margin: 0 }}>
            {(c.process ?? []).join('  →  ')}
          </p>
        </div>
      </Section>

      <Section id="solucao" bg="dark" style={{ padding: 'clamp(72px, 10vw, 144px) 0' }}>
        <Eyebrow light>Solução visual</Eyebrow>
        <h2 style={{ fontFamily: F.display, fontSize: 'clamp(44px, 7vw, 76px)', fontWeight: 400, lineHeight: 1.08, color: '#FFFFFF', maxWidth: 820, margin: '0 0 24px' }}>
          Uma landing page que mostra antes de prometer.
        </h2>
        <p style={{ fontFamily: F.sans, fontSize: 20, lineHeight: 1.7, color: 'rgba(255,255,255,0.68)', maxWidth: 720, margin: '0 0 48px' }}>
          A narrativa avança da proposta de valor para benefícios, telas reais, funcionamento e conversão. Role dentro da interface para explorar a página completa.
        </p>
        {mainImage && (
          <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', maxHeight: 820, overflowY: 'auto', background: '#FFFFFF' }}>
            <img src={mainImage} alt="Landing page completa do SmartCenter" style={{ display: 'block', width: '100%' }} loading="lazy" />
          </div>
        )}
        <div className="framer-artifacts" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, marginTop: 72 }}>
          {artifacts.map(item => (
            <figure key={item.title} style={{ margin: 0 }}>
              <div style={{ borderRadius: 14, overflow: 'hidden', maxHeight: item.scroll ? 560 : 460, overflowY: item.scroll ? 'auto' : 'hidden', background: '#FFFFFF' }}>
                <img src={item.src} alt={item.alt} style={{ display: 'block', width: '100%', height: 'auto' }} loading="lazy" />
              </div>
              <figcaption style={{ paddingTop: 18 }}>
                <p style={{ fontFamily: F.display, fontSize: 26, color: '#FFFFFF', margin: '0 0 8px' }}>{item.title}</p>
                <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.6, color: 'rgba(255,255,255,0.58)', margin: 0 }}>{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="decisoes" bg="off" style={{ padding: 'clamp(72px, 10vw, 144px) 0' }}>
        <Eyebrow>Design rationale</Eyebrow>
        <h2 style={{ fontFamily: F.display, fontSize: 'clamp(44px, 7vw, 76px)', fontWeight: 400, lineHeight: 1.08, color: BG.dark, maxWidth: 800, margin: '0 0 64px' }}>
          Decisões conectadas à experiência e ao negócio.
        </h2>
        <div style={{ borderTop: `1px solid ${C.border}` }}>
          {(c.designDecisions ?? []).map((decision, index) => (
            <div className="framer-decision" key={decision.decision} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr', gap: 40, padding: '36px 0', borderBottom: `1px solid ${C.border}` }}>
              <span style={{ fontFamily: F.display, fontSize: 28, color: C.accent }}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <p style={{ fontFamily: F.sans, fontSize: 21, fontWeight: 700, lineHeight: 1.4, color: BG.dark, margin: '0 0 14px' }}>{decision.decision}</p>
                <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: C.muted, margin: 0 }}>{decision.why}</p>
              </div>
              <p style={{ fontFamily: F.sans, fontSize: 17, lineHeight: 1.75, color: '#3A3A3A', margin: 0 }}>{decision.impact}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="resultado" bg="white" style={{ padding: 'clamp(72px, 10vw, 144px) 0' }}>
        <Eyebrow>Resultado & aprendizados</Eyebrow>
        <h2 style={{ fontFamily: F.display, fontSize: 'clamp(44px, 7vw, 76px)', fontWeight: 400, lineHeight: 1.08, color: BG.dark, maxWidth: 820, margin: '0 0 32px' }}>
          Um sistema mais fácil de compreender, avaliar e adotar.
        </h2>
        <p style={{ fontFamily: F.sans, fontSize: 'clamp(19px, 2.2vw, 23px)', lineHeight: 1.7, color: '#3A3A3A', maxWidth: 820, margin: '0 0 72px' }}>{c.resultText}</p>
        <div className="framer-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(48px, 8vw, 100px)' }}>
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.accent, margin: '0 0 20px' }}>Principais aprendizados</p>
            {(c.learnings ?? []).map(learning => (
              <div key={learning.number} style={{ padding: '20px 0', borderTop: `1px solid ${C.border}` }}>
                <p style={{ fontFamily: F.sans, fontSize: 19, fontWeight: 700, color: BG.dark, margin: '0 0 8px' }}>{learning.title}</p>
                <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.7, color: C.muted, margin: 0 }}>{learning.description}</p>
              </div>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: F.sans, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.accent, margin: '0 0 20px' }}>Próximos passos</p>
            {(c.nextSteps ?? []).map((step, index) => (
              <p key={step} style={{ fontFamily: F.sans, fontSize: 18, lineHeight: 1.65, color: BG.dark, margin: 0, padding: '20px 0', borderTop: `1px solid ${C.border}` }}>
                <span style={{ color: C.accent, marginRight: 12 }}>{String(index + 1).padStart(2, '0')}</span>
                {step}
              </p>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}

function DecisoesSection({ decisions }: { decisions: DesignDecision[] }) {
  return (
    <Section id="decisoes" bg="off">
      <Eyebrow>Design</Eyebrow>
      <SectionTitle>Decisões de design</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {decisions.map((d, i) => (
          <div key={i} style={{ background: BG.white, borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}` }}>
            <div style={{ background: BG.dark, padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontFamily: F.display, fontSize: 20, fontStyle: 'italic', color: C.accentOnDark }}>{String(i + 1).padStart(2, '0')}</span>
              <p style={{ fontFamily: F.sans, fontSize: 16, fontWeight: 700, color: '#FFFFFF', margin: 0, lineHeight: 1.4 }}>{d.decision}</p>
            </div>
            <div className="grid sm:grid-cols-2">
              <div style={{ padding: '24px 28px', borderRight: `1px solid ${C.border}` }}>
                <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.accent, margin: '0 0 10px' }}>Por quê?</p>
                <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.65, color: '#3A3A3A', margin: 0 }}>{d.why}</p>
              </div>
              <div style={{ padding: '24px 28px' }}>
                <p style={{ fontFamily: F.sans, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#059669', margin: '0 0 10px' }}>Impacto</p>
                <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.65, color: '#3A3A3A', margin: 0 }}>{d.impact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProductSectionView({ ps, bg }: { ps: ProductSection; bg: 'white' | 'off' }) {
  return (
    <Section id={ps.id} bg={bg}>
      <Eyebrow>UI Design</Eyebrow>
      <SectionTitle>{ps.title}</SectionTitle>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <p style={{ fontFamily: F.sans, fontSize: 16, lineHeight: 1.75, color: '#3A3A3A', margin: '0 0 28px' }}>{ps.description}</p>
          {ps.notes && ps.notes.length > 0 && (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {ps.notes.map((note, i) => (
                <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 16px', background: bg === 'white' ? BG.off : BG.white, borderRadius: 8 }}>
                  <span style={{ fontFamily: F.display, fontSize: 14, fontStyle: 'italic', color: C.accent, flexShrink: 0, marginTop: 2 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.55, color: '#3A3A3A' }}>{note}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div style={{ background: bg === 'white' ? BG.off : BG.white, border: `1.5px dashed ${C.border}`, borderRadius: 16, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, minHeight: 240 }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none"><rect x="5" y="2" width="14" height="20" rx="2" stroke={C.muted} strokeWidth="1.5"/><path d="M9 18h6" stroke={C.muted} strokeWidth="1.5" strokeLinecap="round"/></svg>
          <Placeholder label="[Adicionar mockup da tela]" />
          <p style={{ fontFamily: F.sans, fontSize: 13, color: C.muted, margin: 0, textAlign: 'center' }}>{ps.title}</p>
        </div>
      </div>
    </Section>
  )
}

function ResultadoSection({ c }: { c: CaseStudy }) {
  return (
    <Section id="resultado" bg="dark">
      <Eyebrow light>Resultado</Eyebrow>
      <SectionTitle light italic>Resultado</SectionTitle>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-16">
        <p className="text-base leading-relaxed text-brand-muted md:text-lg">{c.resultText}</p>
        <div className="rounded-2xl border border-brand-line bg-brand-panel p-6 md:p-8">
          <p className="mb-3 text-sm font-bold text-brand-accent">Entrega principal</p>
          <p style={{ fontFamily: F.display, fontSize: 22, color: '#FFFFFF', margin: 0, lineHeight: 1.4 }}>{c.resultHighlight}</p>
        </div>
      </div>
    </Section>
  )
}

function AprendizadosSection({ learnings }: { learnings: Learning[] }) {
  return (
    <Section id="aprendizados" bg="white">
      <Eyebrow>Reflexão</Eyebrow>
      <SectionTitle>O que aprendi</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {learnings.map(l => (
          <div key={l.number} style={{ background: BG.off, borderRadius: 12, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontFamily: F.display, fontSize: 32, fontStyle: 'italic', color: C.accent, lineHeight: 1 }}>{l.number}</span>
            <p style={{ fontFamily: F.sans, fontSize: 15, fontWeight: 700, color: BG.dark, margin: 0, lineHeight: 1.3 }}>{l.title}</p>
            <p style={{ fontFamily: F.sans, fontSize: 14, lineHeight: 1.65, color: C.muted, margin: 0 }}>{l.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function ProximosPassosSection({ steps }: { steps: string[] }) {
  return (
    <Section id="proximos-passos" bg="off">
      <Eyebrow>Futuro</Eyebrow>
      <SectionTitle>Próximos passos</SectionTitle>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 640 }}>
        {steps.map((s, i) => (
          <li key={i} style={{ display: 'flex', gap: 20, alignItems: 'flex-start', padding: '16px 22px', background: BG.white, borderRadius: 10, border: `1px solid ${C.border}` }}>
            <span style={{ fontFamily: F.display, fontSize: 18, fontStyle: 'italic', color: C.accent, flexShrink: 0, lineHeight: 1.2 }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontFamily: F.sans, fontSize: 15, lineHeight: 1.6, color: BG.dark }}>{s}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

// ─── Related card ─────────────────────────────────────────────────────────────
function CaseCover({ c }: { c: CaseStudy }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className="grid size-full place-items-center bg-brand-raised px-4 text-center text-sm text-brand-ink">Prévia indisponível</span>
  ) : (
    <img
      src={c.heroImage}
      alt={`Capa do projeto ${c.title}`}
      onError={() => setFailed(true)}
      className={`size-full object-cover ${c.slug === 'contabilizai-news' ? 'object-top' : 'object-center'}`}
    />
  )
}

function RelatedCard({ c }: { c: CaseStudy }) {
  return (
    <Link to={`/case/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-brand-panel text-brand-ink hover:border-brand-accent">
        <div className="aspect-[16/8] overflow-hidden border-b border-brand-line bg-brand-raised">
          <CaseCover c={c} />
        </div>
        <div className="flex flex-1 flex-col items-start gap-2 p-5">
          <span className="rounded-full bg-brand-raised px-2.5 py-0.5 text-xs font-bold text-brand-accent">{c.tag}</span>
          <h3 className="text-lg font-bold">{c.title}</h3>
          <p className="mb-2 text-sm leading-relaxed text-brand-muted">{c.subtitle}</p>
          <span className="mt-auto text-sm font-bold text-brand-accent group-hover:underline">Ver detalhes <span aria-hidden="true">→</span></span>
        </div>
    </Link>
  )
}

// ─── Internal nav ─────────────────────────────────────────────────────────────
interface NavItem { id: string; label: string }

function InternalNav({ sections, activeId }: { sections: NavItem[]; activeId: string }) {
  return (
    <nav aria-label="Seções do case" className="sticky top-14 z-40 border-b border-brand-line bg-brand-panel text-brand-ink [&_:focus-visible]:outline-brand-accent">
      <div className="mx-auto flex max-w-[1016px] items-center gap-1 overflow-x-auto px-5 sm:px-8">
        {(sections ?? []).map(s => (
          <button
            key={s.id}
            type="button"
            aria-current={activeId === s.id ? 'location' : undefined}
            onClick={() => {
              const section = document.getElementById(s.id)
              section?.focus({ preventScroll: true })
              section?.scrollIntoView({ block: 'start' })
            }}
            className={`min-h-11 shrink-0 cursor-pointer border-b-2 px-3 text-sm whitespace-nowrap hover:text-brand-accent focus-visible:outline-offset-[-3px] ${activeId === s.id ? 'border-brand-accent font-bold text-brand-accent' : 'border-transparent text-brand-muted'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CasePage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [activeId, setActiveId] = useState('overview')
  const observerRef = useRef<IntersectionObserver | null>(null)

  const caseData = getCaseBySlug(slug || '')
  const related = getRelatedCases(slug || '')

  const navItems: NavItem[] = caseData?.slug === 'smartcenter'
    ? [
        { id: 'overview', label: 'Overview' },
        { id: 'estrategia', label: 'Estratégia' },
        { id: 'solucao', label: 'Solução' },
        { id: 'decisoes', label: 'Decisões' },
        { id: 'resultado', label: 'Resultado' },
      ]
    : [
        { id: 'overview', label: 'Overview' },
        ...(caseData?.problem ? [{ id: 'problema', label: 'Problema' }] : []),
        ...(caseData?.objectives?.length ? [{ id: 'objetivos', label: 'Objetivos' }] : []),
        ...(caseData?.process?.length ? [{ id: 'processo', label: 'Processo' }] : []),
        ...(caseData?.quantResearch ? [{ id: 'pesq-quant', label: 'Pesquisa Quant.' }] : []),
        ...(caseData?.qualResearch ? [{ id: 'pesq-qual', label: 'Pesquisa Qual.' }] : []),
        ...(caseData?.insights?.length ? [{ id: 'insights', label: 'Insights' }] : []),
        ...(caseData?.persona ? [{ id: 'persona', label: 'Persona' }] : []),
        ...(caseData && (personaGalleries[caseData.slug]?.length ?? 0) > 0 ? [{ id: 'perfis', label: 'Públicos' }] : []),
        ...(caseData?.journeyMap ? [{ id: 'jornada', label: 'Jornada' }] : []),
        ...(caseData?.wireframesDescription ? [{ id: 'wireframes', label: 'Wireframes' }] : []),
        ...(caseData?.styleGuide ? [{ id: 'guia-estilo', label: 'Guia de Estilo' }] : []),
        ...(caseData?.designSystem ? [{ id: 'design-system', label: 'Design System' }] : []),
        ...(caseData?.slug === 'moneybox' ? [{ id: 'validacao', label: 'Validação' }] : []),
        { id: 'ui-design', label: 'UI Design' },
        ...(caseData && (visualArtifacts[caseData.slug]?.length ?? 0) > 0 ? [{ id: 'documentacao', label: 'Documentação' }] : []),
        ...(caseData?.designDecisions?.length ? [{ id: 'decisoes', label: 'Decisões' }] : []),
        ...(caseData?.productSections?.map(ps => ({ id: ps.id, label: ps.navLabel })) ?? []),
        { id: 'resultado', label: 'Resultado' },
        { id: 'aprendizados', label: 'Aprendizados' },
        ...(caseData?.nextSteps?.length ? [{ id: 'proximos-passos', label: 'Próximos Passos' }] : []),
      ]

  useEffect(() => {
    if (!caseData) { navigate('/'); return }
    window.scrollTo({ top: 0, behavior: 'instant' })
    setActiveId('overview')
  }, [slug])

  useEffect(() => {
    observerRef.current?.disconnect()
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-10% 0px -80% 0px' }
    )
    navItems.forEach(item => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    observerRef.current = observer
    return () => observer.disconnect()
  }, [navItems.map(n => n.id).join(',')])

  if (!caseData) return null

  const productBgs: ('white' | 'off')[] = ['white', 'off', 'white', 'off']

  return (
    <div className="min-h-screen bg-brand-paper font-sans text-brand-night">
      <PortfolioHeader />

      {/* Hero */}
      <section aria-labelledby="case-title" className="relative isolate overflow-clip bg-linear-to-bl from-brand-panel via-brand-night to-brand-night text-brand-ink [&_:focus-visible]:outline-brand-accent">
        <BrandContours />
        <div className="relative mx-auto w-full max-w-[1016px] px-5 pt-5 pb-10 sm:px-8 md:pt-7 md:pb-16">
          <Link to="/#projetos" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-accent hover:underline">
            <span aria-hidden="true">←</span> Voltar para projetos
          </Link>
          <div className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
            <div className="min-w-0">
              <p className="mb-3 text-sm font-bold tracking-[0.12em] text-brand-accent uppercase">{caseData.tag} <span aria-hidden="true">/</span> {caseData.period}</p>
              <h1 id="case-title" className="mb-4 text-[clamp(2.5rem,6vw,4.4rem)] leading-[0.98] font-extrabold tracking-[-0.06em] break-words">{caseData.title}</h1>
              <p className="mb-5 max-w-lg text-base leading-relaxed text-brand-muted sm:text-lg">{caseData.subtitle}</p>
              <ul aria-label="Papéis no projeto" className="flex flex-wrap gap-2">
                {(caseData.role ?? []).map(role => (
                  <li key={role} className="rounded-full border border-brand-line bg-brand-panel px-3 py-1 text-xs font-semibold text-brand-ink">{role}</li>
                ))}
              </ul>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-brand-line bg-brand-raised p-2">
              <div className="size-full overflow-hidden rounded-lg">
                <CaseCover key={caseData.slug} c={caseData} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <InternalNav sections={navItems} activeId={activeId} />

      {caseData.slug === 'smartcenter' ? (
        <SmartcenterFramerCase c={caseData} />
      ) : (
        <>
          <OverviewSection c={caseData} />
          {caseData.problem && <ProblemaSection problem={caseData.problem} problemDetail={caseData.problemDetail} />}
          {caseData.objectives && caseData.objectives.length > 0 && <ObjetivosSection objectives={caseData.objectives} />}
          {caseData.process && caseData.process.length > 0 && <ProcessoSection process={caseData.process} />}
          {caseData.quantResearch && <QuantResearchSection quantResearch={caseData.quantResearch} artifact={caseData.slug === 'moneybox' ? moneyboxResearchImg : undefined} />}
          {caseData.qualResearch && <QualResearchSection qualResearch={caseData.qualResearch} />}
          {caseData.insights && caseData.insights.length > 0 && <InsightsSection insights={caseData.insights} />}
          {caseData.persona && <PersonaSection persona={caseData.persona} artifact={caseData.slug === 'moneybox' ? moneyboxPersonaImg : undefined} />}
          {(personaGalleries[caseData.slug]?.length ?? 0) > 0 && <PersonaGallerySection items={personaGalleries[caseData.slug]} />}
          {caseData.journeyMap && <JornadaSection stages={caseData.journeyMap.stages} artifact={caseData.slug === 'moneybox' ? moneyboxJourneyImg : undefined} />}
          {caseData.wireframesDescription && <WireframesSection description={caseData.wireframesDescription} artifact={caseData.slug === 'moneybox' ? moneyboxWireframesImg : undefined} />}
          {caseData.styleGuide && <StyleGuideSection styleGuide={caseData.styleGuide} />}
          {caseData.designSystem && <DesignSystemSection designSystem={caseData.designSystem} artifact={caseData.slug === 'moneybox' ? moneyboxDesignSystemImg : undefined} />}
          {caseData.slug === 'moneybox' && <UsabilitySection artifact={moneyboxUsabilityImg} />}
          <UIDesignSection slug={caseData.slug} />
          {(visualArtifacts[caseData.slug]?.length ?? 0) > 0 && <VisualArtifactsSection items={visualArtifacts[caseData.slug]} />}
          {caseData.designDecisions && caseData.designDecisions.length > 0 && <DecisoesSection decisions={caseData.designDecisions} />}
          {caseData.productSections?.map((ps, i) => (
            <ProductSectionView key={ps.id} ps={ps} bg={productBgs[i % 2]} />
          ))}
          <ResultadoSection c={caseData} />
          <AprendizadosSection learnings={caseData.learnings} />
          {caseData.nextSteps && caseData.nextSteps.length > 0 && <ProximosPassosSection steps={caseData.nextSteps} />}
        </>
      )}

      {/* Continue explorando */}
      {related.length > 0 && (
        <Section id="related" bg="dark">
          <Eyebrow light>Portfólio</Eyebrow>
          <SectionTitle light>Continue explorando</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2">
            {(related ?? []).map(r => <RelatedCard key={r.slug} c={r} />)}
          </div>
        </Section>
      )}

      {/* CTA */}
      <section className="border-y border-brand-line bg-brand-panel text-brand-ink [&_:focus-visible]:outline-brand-accent">
        <div className="mx-auto w-full max-w-[1016px] px-5 py-14 sm:px-8">
          <h2 className="mb-3 text-[clamp(2rem,4.5vw,2.625rem)] leading-tight font-extrabold tracking-[-0.05em]">Vamos trabalhar juntos?</h2>
          <p className="mb-6 text-base text-brand-muted">Estou disponível para novos projetos e desafios em UX/UI Design.</p>
          <Link to="/#contato" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-accent px-5 py-2 text-sm font-bold text-brand-night hover:bg-brand-hover">
            Entrar em contato <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-night text-sm text-brand-muted [&_:focus-visible]:outline-brand-accent">
        <div className="mx-auto flex w-full max-w-[1016px] flex-wrap items-center justify-between gap-x-5 px-5 py-3 sm:px-8">
          <p>© {new Date().getFullYear()} Larissa Minchio</p>
          <div className="flex items-center gap-4">
            <a href={portfolioContact.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold hover:text-brand-accent">LinkedIn</a>
            <a href={`mailto:${portfolioContact.email}`} className="inline-flex min-h-11 items-center font-semibold hover:text-brand-accent">Enviar e-mail</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
