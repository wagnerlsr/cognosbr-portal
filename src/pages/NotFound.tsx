import { Link } from 'react-router-dom'

import { Container } from '@/components/ui/Container'

export function NotFound() {
  return (
    <Container className="flex min-h-[60svh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-extrabold text-brand-400">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">Página não encontrada</h1>
      <p className="mt-2 text-slate-400">O endereço que você acessou não existe.</p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-ink-900 hover:bg-brand-400"
      >
        Voltar ao início
      </Link>
    </Container>
  )
}
