import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { services } from '@/config/services'
import { whatsappUrl } from '@/config/site'

export function Servicos() {
  const whatsapp = whatsappUrl()

  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title="Como a CognosBR pode ajudar"
        subtitle="Do primeiro protótipo ao sistema em produção: IA aplicada, desenvolvimento full-stack, arquitetura e integrações."
      />

      <section className="py-16">
        <Container className="max-w-4xl space-y-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-white/10 bg-ink-800 p-7 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <h2 className="text-xl font-semibold text-white">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-slate-400">{s.description}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 text-center">
            <h2 className="text-2xl font-bold text-white">Tem um projeto em mente?</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Conte o que precisa — avalio o escopo e proponho o melhor caminho, seja um serviço sob
              medida ou um produto pronto.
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
