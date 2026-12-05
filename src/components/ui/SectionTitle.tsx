interface SectionTitleProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

/** Cabeçalho padrão de seção (rótulo pequeno + título + subtítulo). */
export function SectionTitle({ eyebrow, title, subtitle, className = '' }: SectionTitleProps) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
    </div>
  )
}
