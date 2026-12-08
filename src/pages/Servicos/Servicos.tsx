import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { services } from '@/config/services'
import { whatsappUrl } from '@/config/site'

const diferenciais = [
  {
    icon: '🎯',
    title: 'Projeto inteiro, de ponta a ponta',
    description:
      'Do back-end ao front-end, banco de dados, infraestrutura e publicação. Você não precisa juntar vários fornecedores: a CognosBR cobre tudo e entrega funcionando.',
  },
  {
    icon: '💸',
    title: 'Nível de grande empresa, custo baixo',
    description:
      'Usamos ferramentas open source, sem licenças caras. Na prática, o custo recorrente fica quase só na VPS — que é baixa. Qualidade profissional sem o preço de uma grande consultoria.',
  },
  {
    icon: '⚡',
    title: 'Entrega rápida',
    description:
      'Com IA no fluxo de desenvolvimento e padrões já prontos, o que normalmente levaria meses sai em poucas semanas — do protótipo ao sistema no ar.',
  },
  {
    icon: '🛡️',
    title: 'Pronto pra produção',
    description:
      'Não é só um protótipo bonito: entregamos com HTTPS, backup, monitoramento e um painel pra você administrar. No ar e estável.',
  },
]

export function Servicos() {
  const whatsapp = whatsappUrl()

  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title="Projeto inteiro, de ponta a ponta"
        subtitle="A CognosBR desenvolve o seu sistema do começo ao fim — back-end, front-end, infraestrutura e identidade visual — com qualidade de grande empresa e custo baixo."
      />

      <section className="py-16">
        <Container className="max-w-5xl space-y-16">
          {/* Proposta de valor */}
          <div className="grid gap-6 sm:grid-cols-2">
            {diferenciais.map((d) => (
              <div
                key={d.title}
                className="rounded-2xl border border-brand-500/20 bg-gradient-to-br from-ink-800 to-ink-900 p-7"
              >
                <span className="text-3xl">{d.icon}</span>
                <h2 className="mt-4 text-lg font-semibold text-white">{d.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{d.description}</p>
              </div>
            ))}
          </div>

          {/* O que fazemos */}
          <div>
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
                O que fazemos
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">Serviços</h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-400">
                Combine o que precisar — ou deixe tudo com a gente, de ponta a ponta.
              </p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-white/10 bg-ink-800 p-7 transition-colors hover:border-brand-500/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{s.icon}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-3xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Tem um projeto em mente?</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Conte o que precisa — avaliamos o escopo e propomos o melhor caminho, seja um sistema
              sob medida ou um produto pronto. Sem compromisso.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {whatsapp && (
                <Button href={whatsapp} target="_blank" rel="noopener">
                  Falar no WhatsApp
                </Button>
              )}
              <Button to="/contato" variant="outline">
                Enviar uma mensagem
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
