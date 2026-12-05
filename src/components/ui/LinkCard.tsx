import { Link } from 'react-router-dom'

interface LinkCardProps {
  to: string
  icon: string
  title: string
  description: string
}

/** Cartão clicável que leva a uma rota interna. Usado na home e no índice de conhecimentos. */
export function LinkCard({ to, icon, title, description }: LinkCardProps) {
  return (
    <Link
      to={to}
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-ink-800 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-ink-700/60 hover:shadow-xl hover:shadow-brand-900/30"
    >
      <span className="text-3xl">{icon}</span>
      <h3 className="mt-5 flex items-center gap-2 text-lg font-semibold text-white">
        {title}
        <span className="translate-x-0 text-brand-400 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100">
          →
        </span>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </Link>
  )
}
