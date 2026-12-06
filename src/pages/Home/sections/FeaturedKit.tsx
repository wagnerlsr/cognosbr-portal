import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

/**
 * Faixa de destaque logo após o Hero: apresenta o Kit de Projeto como
 * diferencial — a primeira coisa que um recrutador/empresa vê ao entrar.
 */
export function FeaturedKit() {
  return (
    <section className="border-b border-white/10 bg-ink-900 py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-accent-500/15 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-300">
                ✨ Engenharia de Prompt
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Kit de Projeto para{' '}
                <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                  agentes de IA
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-slate-400">
                Um padrão de engenharia (SOLID, Clean Code, design patterns, testes e code review)
                que aplico em todo projeto. Escolha seu agente — Claude, Kiro, Copilot, Cursor,
                Codex, Gemini — e gere um Markdown pronto para rodar.
              </p>
              <div className="mt-8">
                <Button to="/kit">Gerar meu kit →</Button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <ul className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['🟣', 'Claude Code'],
                  ['🟢', 'Kiro'],
                  ['🐙', 'Copilot'],
                  ['🔵', 'Cursor'],
                  ['🟠', 'Codex'],
                  ['🔷', 'Gemini'],
                ].map(([emoji, name]) => (
                  <li
                    key={name}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800/80 px-4 py-3 text-slate-300"
                  >
                    <span>{emoji}</span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
