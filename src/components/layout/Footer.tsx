import { Link } from 'react-router-dom'

import { Container } from '@/components/ui/Container'
import { navInstitucional, navPortfolio, site } from '@/config/site'

// Calculado uma vez no carregamento do módulo (fora do render, para ser "puro").
const year = new Date().getFullYear()

// União dos dois menus, sem repetir destinos.
const navLinks = [...navInstitucional, ...navPortfolio].filter(
  (link, i, arr) => arr.findIndex((l) => l.to === link.to) === i,
)

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-800">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-bold text-white">{site.name}</p>
          <p className="text-sm text-slate-400">{site.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-slate-300 hover:text-brand-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={`mailto:${site.email}`}
          className="text-sm font-medium text-brand-400 hover:text-brand-300"
        >
          {site.email}
        </a>
      </Container>

      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
        © {year} {site.name}. Todos os direitos reservados.
        {site.cnpj && <span> · CNPJ {site.cnpj}</span>}
        {' · '}
        <Link to="/intranet" className="hover:text-brand-400">
          Intranet
        </Link>
      </div>
    </footer>
  )
}
