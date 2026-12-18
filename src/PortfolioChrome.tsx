import { Link } from 'react-router-dom'

const nav = [
  { label: 'Sobre', id: 'sobre' },
  { label: 'Projetos', id: 'projetos' },
  { label: 'Contato', id: 'contato' },
]

export const portfolioContact = {
  linkedin: 'https://www.linkedin.com/in/larissa-minchio-05b414265/',
  email: 'larissa.minchio@gmail.com',
}

export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-brand-night text-brand-ink [&_:focus-visible]:outline-brand-accent">
      <div className="mx-auto flex h-14 w-full max-w-[1016px] items-center justify-between gap-2 px-4 sm:px-8">
        <Link to="/#hero" className="flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold hover:text-brand-accent">
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-sm border border-brand-line bg-brand-panel font-display text-sm text-brand-accent">LM</span>
          <span className="hidden min-[390px]:inline">Larissa Minchio</span>
          <span className="sr-only min-[390px]:hidden">Larissa Minchio</span>
        </Link>
        <nav aria-label="Navegação principal" className="flex gap-1 sm:gap-4">
          {nav.map(item => (
            <Link key={item.id} to={`/#${item.id}`} className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-semibold hover:text-brand-accent">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function BrandContours() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 720 530" fill="none" className="pointer-events-none absolute top-0 right-0 h-full w-[min(760px,100%)] text-brand-accent opacity-20" preserveAspectRatio="xMaxYMid slice">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(line => (
        <path
          key={line}
          d="M212 570C158 447 233 400 340 356C461 306 530 218 492 135C465 76 493 12 624-49"
          transform={`translate(${line * 22} ${line * 6 - 22})`}
          stroke="currentColor"
          strokeWidth={line === 4 ? 1.6 : 0.75}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
