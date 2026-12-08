import type { PropsWithChildren } from 'react'

import { Container } from '@/components/ui/Container'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

/** Cabeçalho padrão das páginas internas (topo com título alinhado à esquerda). */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: PropsWithChildren<PageHeaderProps>) {
  return (
    <header className="border-b border-white/10 bg-gradient-to-b from-ink-800 to-ink-900">
      <Container className="py-16 sm:py-20">
        {eyebrow && (
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-pretty text-slate-400">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </header>
  )
}
