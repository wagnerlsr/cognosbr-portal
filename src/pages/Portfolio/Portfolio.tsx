import { Link } from 'react-router-dom'

import logo from '@/assets/logo.png'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { LinkCard } from '@/components/ui/LinkCard'
import { site, whatsappUrl } from '@/config/site'

const cards = [
  {
    to: '/conhecimentos',
    icon: '📚',
    title: 'Conhecimentos',
    description: 'Conteúdo técnico sobre IA, back-end, front-end, mensageria, dados e arquitetura.',
  },
  {
    to: '/kit',
    icon: '✨',
    title: 'Kit de Projeto',
    description: 'Padrão de engenharia para agentes de IA, pronto para gerar e usar.',
  },
  {
    to: '/bastidores',
    icon: '🛠️',
    title: 'Bastidores',
    description: 'Como este site e o assistente foram construídos — arquitetura e stack.',
  },
]

export function Portfolio() {
  const whatsapp = whatsappUrl()

  return (
    <>
      {/* Hero pessoal */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-ink-800 to-ink-900">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-28 left-1/3 h-72 w-96 -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl"
        />
        <Container className="relative py-20 text-center">
          <img
            src={logo}
            alt={site.name}
            className="mx-auto mb-8 h-24 w-24 rounded-2xl object-cover shadow-2xl shadow-brand-900/50"
          />
          <span className="inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-sm font-medium text-brand-300">
            Portfólio · Wagner Rodrigues
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Projetos, código e{' '}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              demonstrações
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Desenvolvedor full-stack sênior com mais de 40 anos de experiência e foco em
            inteligência artificial aplicada. Transformo provas de conceito em sistemas confiáveis,
            observáveis e escaláveis.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {whatsapp ? (
              <Button href={whatsapp} target="_blank" rel="noopener">
                Falar no WhatsApp
              </Button>
            ) : (
              <Button to="/contato">Entrar em contato</Button>
            )}
            <Button to="/contato" variant="outline">
              Contato
            </Button>
          </div>
        </Container>
      </section>

      {/* Projetos em destaque */}
      <section className="py-16">
        <Container className="max-w-4xl space-y-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Projetos em destaque
          </h2>

          <Link
            to="/portfolio/quantia"
            className="group relative block overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 transition-colors hover:border-brand-500/60 sm:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
            />
            <div className="relative">
              <span className="text-3xl">🧠</span>
              <h3 className="mt-4 flex items-center gap-2 text-2xl font-bold text-white">
                QuantIA — trading com IA
                <span className="text-brand-400 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                  →
                </span>
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
                Plataforma própria de trading de mercado financeiro com IA (RAG, agentes,
                full-stack). Demo no ar, com acesso sob solicitação.
              </p>
            </div>
          </Link>

          <Link
            to="/clinicas"
            className="group block rounded-3xl border border-accent-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 transition-colors hover:border-accent-500/60 sm:p-10"
          >
            <span className="text-3xl">🦷</span>
            <h3 className="mt-4 flex items-center gap-2 text-2xl font-bold text-white">
              Assistente para clínicas
              <span className="text-accent-400 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                →
              </span>
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
              Atendente de WhatsApp com IA multi-agente que agenda, remarca e aciona a equipe.
              Produto da CognosBR, com teste grátis.
            </p>
          </Link>
        </Container>
      </section>

      {/* Mais do portfólio */}
      <section className="border-t border-white/10 bg-ink-900 py-16">
        <Container>
          <h2 className="mb-8 text-sm font-semibold uppercase tracking-wider text-brand-400">
            Mais
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <LinkCard key={c.to} {...c} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
