import { Link } from 'react-router-dom'

import logo from '@/assets/logo.png'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { services } from '@/config/services'
import { site, whatsappUrl } from '@/config/site'

/** Página inicial institucional da CognosBR (empresa + serviços + produtos). */
export function Home() {
  const whatsapp = whatsappUrl()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-ink-800 to-ink-900">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/4 h-80 w-[28rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-[28rem] translate-x-1/2 rounded-full bg-accent-500/20 blur-3xl"
        />
        <Container className="relative py-24 text-center sm:py-28">
          <img
            src={logo}
            alt={site.name}
            className="mx-auto mb-10 h-32 w-32 rounded-3xl object-cover shadow-2xl shadow-brand-900/50 sm:h-40 sm:w-40"
          />
          <span className="inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-sm font-medium text-brand-300">
            {site.tagline}
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Software e{' '}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              inteligência artificial
            </span>{' '}
            para o seu negócio
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            A CognosBR desenvolve o seu sistema de ponta a ponta — IA, back-end, front-end e
            infraestrutura — com qualidade de grande empresa e custo baixo. Também temos produtos
            prontos, como o atendimento automatizado para clínicas.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/servicos">Ver serviços</Button>
            {whatsapp ? (
              <Button href={whatsapp} target="_blank" rel="noopener" variant="outline">
                Falar no WhatsApp
              </Button>
            ) : (
              <Button to="/contato" variant="outline">
                Entrar em contato
              </Button>
            )}
          </div>
        </Container>
      </section>

      {/* Serviços */}
      <section className="py-20">
        <Container>
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              O que fazemos
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Serviços</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-white/10 bg-ink-800 p-7 transition-colors hover:border-brand-500/40"
              >
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/servicos" variant="outline">
              Conhecer os serviços em detalhe
            </Button>
          </div>
        </Container>
      </section>

      {/* Produto em destaque: Clínicas */}
      <section className="border-y border-white/10 bg-ink-900 py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl border border-accent-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/40 bg-accent-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-300">
                  🦷 Produto
                </span>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Atendimento automatizado para{' '}
                  <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                    clínicas
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-slate-400">
                  Uma assistente de IA que atende seus pacientes no WhatsApp 24h: agenda, remarca,
                  informa valores e convênios e aciona a equipe quando precisa. Teste grátis.
                </p>
                <div className="mt-8">
                  <Button to="/clinicas">Conhecer o Clínicas →</Button>
                </div>
              </div>
              <div className="lg:col-span-2">
                <ul className="space-y-2 text-sm">
                  {[
                    'Agendamento e remarcação automáticos',
                    'Responde valores, convênios e horários',
                    'Aciona o profissional quando necessário',
                    'Multi-clínica, cada uma com seu número',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800/80 px-4 py-3 text-slate-300"
                    >
                      <span className="text-brand-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Portfólio do fundador */}
      <section className="py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-ink-800 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
                Quem está por trás
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Portfólio do fundador
              </h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                A CognosBR é tocada por Wagner Rodrigues, desenvolvedor full-stack com mais de 40
                anos de experiência e foco em IA. Veja projetos, demonstrações e conteúdo técnico.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="shrink-0 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              Ver portfólio →
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
