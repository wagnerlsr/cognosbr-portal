import logo from '@/assets/logo.png'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { site, whatsappUrl } from '@/config/site'

export function Hero() {
  const whatsapp = whatsappUrl()

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-ink-800 to-ink-900">
      {/* brilhos decorativos ao fundo (roxo à esquerda, laranja à direita) */}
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
          className="mx-auto mb-10 h-44 w-44 rounded-3xl object-cover shadow-2xl shadow-brand-900/50 sm:h-52 sm:w-52"
        />

        <span className="inline-block rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-sm font-medium text-brand-300">
          {site.tagline}
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
          Soluções em software e{' '}
          <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
            inteligência artificial
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">{site.description}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/conhecimentos">Explorar conhecimentos</Button>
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
  )
}
