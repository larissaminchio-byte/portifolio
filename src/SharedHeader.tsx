import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

interface SharedHeaderProps {
  showBackLink?: boolean
}

const navLinkBase: React.CSSProperties = {
  fontFamily: 'Inter, sans-serif',
  fontSize: '14px',
  fontWeight: 500,
  color: '#1A1A1A',
  textDecoration: 'none',
  letterSpacing: '0.01em',
  padding: '4px 0',
  background: 'none',
  border: 'none',
  borderBottom: '1.5px solid transparent',
  cursor: 'pointer',
  transition: 'color 0.18s ease, border-color 0.18s ease',
}

export default function SharedHeader({ showBackLink = false }: SharedHeaderProps) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToSection = (id: string) => {
    setMenuOpen(false)
    if (showBackLink) {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { label: 'Sobre mim', id: 'sobre' },
    { label: 'Projetos', id: 'projetos' },
    { label: 'Contato', id: 'contato' },
  ]

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled ? 'rgba(247,246,244,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #E3E0DB' : '1px solid transparent',
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
          {showBackLink && (
            <button
              onClick={() => navigate('/')}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 500,
                color: '#6D28D9',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                textAlign: 'left',
                letterSpacing: '0.03em',
                marginBottom: '1px',
                transition: 'opacity 0.18s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              ← Voltar para projetos
            </button>
          )}
          <button
            onClick={() => navigate('/')}
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: '18px',
              fontWeight: 400,
              color: '#1A1A1A',
              letterSpacing: '-0.01em',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              textAlign: 'left',
            }}
          >
            Larissa Minchio
          </button>
        </div>

        {/* Desktop nav */}
        <nav
          aria-label="Navegação principal"
          style={{ display: 'flex', gap: '36px', alignItems: 'center' }}
          className="desktop-nav"
        >
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => goToSection(item.id)}
              style={navLinkBase}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#6D28D9'
                e.currentTarget.style.borderBottom = '1.5px solid #6D28D9'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = '#1A1A1A'
                e.currentTarget.style.borderBottom = '1.5px solid transparent'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            color: '#1A1A1A',
          }}
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            {menuOpen ? (
              <>
                <line x1="1" y1="1" x2="21" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="21" y1="1" x2="1" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="0" y1="2" x2="22" y2="2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="0" y1="14" x2="22" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: 'rgba(247,246,244,0.97)',
            backdropFilter: 'blur(12px)',
            borderTop: '1px solid #E3E0DB',
            padding: '12px 32px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0',
          }}
        >
          {showBackLink && (
            <button
              onClick={() => { setMenuOpen(false); navigate('/') }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                fontWeight: 500,
                color: '#6D28D9',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '12px 0',
                borderBottom: '1px solid #E3E0DB',
              }}
            >
              ← Voltar para projetos
            </button>
          )}
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => goToSection(item.id)}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px',
                fontWeight: 500,
                color: '#1A1A1A',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '14px 0',
                borderBottom: '1px solid #E3E0DB',
                letterSpacing: '0.01em',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </header>
  )
}
