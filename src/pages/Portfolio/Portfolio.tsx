import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'

export function Portfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Portfólio"
        title="Projetos e demonstrações"
        subtitle="Em breve: projetos, código e demonstrações do que construí."
      />

      <section className="py-16">
        <Container>
          <article className="rounded-2xl border border-white/10 bg-ink-800 p-8">
            <span className="text-3xl">🧠</span>
            <h2 className="mt-4 text-xl font-semibold text-white">Quantia — plataforma de trading com IA</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
              Plataforma própria de trading de criptomoedas com inteligência artificial (RAG,
              agentes, full-stack). Será apresentada aqui em versão sanitizada, com conta de
              demonstração, como prova de experiência prática em IA e arquitetura.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-700/50 px-3 py-1 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-accent-400" />
              Demonstração em preparação
            </p>
          </article>
        </Container>
      </section>
    </>
  )
}
