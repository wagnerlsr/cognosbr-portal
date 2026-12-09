import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import logo from '@/assets/logo.png'
import { Container } from '@/components/ui/Container'
import { navInstitucional, navPortfolio, PORTFOLIO_PREFIXES, site } from '@/config/site'

/** Cabeçalho fixo no topo com logo, navegação por rotas e menu mobile. */
export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const noPortfolio = PORTFOLIO_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  )
  const links = noPortfolio ? navPortfolio : navInstitucional
  const homeTo = noPortfolio ? '/portfolio' : '/'

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-brand-400' : 'text-slate-300 hover:text-brand-400'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to={homeTo} className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={logo} alt={site.name} className="h-10 w-10 rounded-lg object-cover" />
          <span className="text-lg font-bold tracking-tight text-white">{site.name}</span>
          {noPortfolio && (
            <span className="rounded-md border border-brand-500/40 bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300">
              Portfólio
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          {noPortfolio && (
            <Link to="/" className="text-sm font-medium text-slate-500 hover:text-brand-400">
              CognosBR ↗
            </Link>
          )}
          <Link
            to="/intranet"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1 text-sm font-medium text-slate-300 transition-colors hover:border-brand-400/50 hover:text-brand-400"
          >
            🔒 Intranet
          </Link>
        </nav>

        <Link
          to="/contato"
          className="hidden rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-600 md:inline-flex"
        >
          Fale comigo
        </Link>

        {/* Botão do menu mobile */}
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-white/5 md:hidden"
        >
          <span className="text-xl">{open ? '✕' : '☰'}</span>
        </button>
      </Container>

      {/* Navegação mobile */}
      {open && (
        <nav className="border-t border-white/10 bg-ink-900 md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-brand-500/10 text-brand-300' : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {noPortfolio && (
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 hover:bg-white/5"
              >
                CognosBR ↗
              </Link>
            )}
            <Link
              to="/intranet"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg border border-white/15 px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
            >
              🔒 Intranet
            </Link>
          </Container>
        </nav>
      )}
    </header>
  )
}
