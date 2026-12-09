import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { site, whatsappUrl } from '@/config/site'

export function Contato() {
  const whatsapp = whatsappUrl()
  const whatsappEmpresa = whatsappUrl(
    'Olá! Vim pelo site da CognosBR e gostaria de falar com a empresa.',
    site.whatsappEmpresa,
  )

  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar"
        subtitle="Projetos, desenvolvimentos personalizados ou parcerias — respondo pelo WhatsApp ou e‑mail."
      />

      <section className="py-16">
        <Container className="grid max-w-3xl gap-6 sm:grid-cols-2">
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener"
              className="group flex flex-col rounded-2xl border border-white/10 bg-ink-800 p-7 transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:bg-ink-700/60"
            >
              <span className="text-3xl">💬</span>
              <h2 className="mt-4 text-lg font-semibold text-white">WhatsApp</h2>
              <p className="mt-2 text-sm text-slate-400">Converse comigo diretamente.</p>
              <span className="mt-4 text-sm font-medium text-brand-400">Abrir conversa →</span>
            </a>
          ) : (
            <div className="flex flex-col rounded-2xl border border-dashed border-white/15 bg-ink-800 p-7">
              <span className="text-3xl opacity-60">💬</span>
              <h2 className="mt-4 text-lg font-semibold text-white">WhatsApp</h2>
              <p className="mt-2 text-sm text-slate-400">Número em configuração.</p>
            </div>
          )}

          <a
            href={`mailto:${site.email}`}
            className="group flex flex-col rounded-2xl border border-white/10 bg-ink-800 p-7 transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:bg-ink-700/60"
          >
            <span className="text-3xl">✉️</span>
            <h2 className="mt-4 text-lg font-semibold text-white">E-mail</h2>
            <p className="mt-2 text-sm text-slate-400">{site.email}</p>
            <span className="mt-4 text-sm font-medium text-brand-400">Enviar e-mail →</span>
          </a>

          {whatsappEmpresa && (
            <a
              href={whatsappEmpresa}
              target="_blank"
              rel="noopener"
              className="group flex flex-col rounded-2xl border border-white/10 bg-ink-800 p-7 transition-all hover:-translate-y-1 hover:border-accent-500/50 hover:bg-ink-700/60"
            >
              <span className="text-3xl">🏢</span>
              <h2 className="mt-4 text-lg font-semibold text-white">WhatsApp da empresa</h2>
              <p className="mt-2 text-sm text-slate-400">Fale com a CognosBR.</p>
              <span className="mt-4 text-sm font-medium text-accent-400">Abrir conversa →</span>
            </a>
          )}
        </Container>
      </section>
    </>
  )
}
