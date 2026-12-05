import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { site } from '@/config/site'

// Fora do render (chamada pura): anos de experiência desde a fundação.
const years = new Date().getFullYear() - site.foundedYear

export function About() {
  return (
    <section className="border-t border-white/10 bg-ink-800 py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
            Quem sou
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Mais de 30 anos construindo software
          </h2>
          <p className="mt-6 leading-relaxed text-slate-400">
            Sou Wagner Rodrigues, desenvolvedor full-stack sênior com décadas de experiência nos
            setores financeiro, de cartões e de prevenção a fraudes — hoje com foco em inteligência
            artificial aplicada. Transformo provas de conceito em sistemas confiáveis, observáveis e
            escaláveis.
          </p>

          <div className="mt-8">
            <Button to="/contato">Vamos conversar</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-ink-700/40 p-6">
            <p className="text-3xl font-bold text-brand-400">{years}+</p>
            <p className="mt-1 text-sm text-slate-400">anos de experiência</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-ink-700/40 p-6">
            <p className="text-3xl font-bold text-brand-400">IA</p>
            <p className="mt-1 text-sm text-slate-400">LLMs, RAG e agentes</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-ink-700/40 p-6">
            <p className="text-3xl font-bold text-brand-400">Full-stack</p>
            <p className="mt-1 text-sm text-slate-400">back-end, front-end e dados</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-ink-700/40 p-6">
            <p className="text-3xl font-bold text-brand-400">Cloud</p>
            <p className="mt-1 text-sm text-slate-400">AWS, Azure e GCP</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
