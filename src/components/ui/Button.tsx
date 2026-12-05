import type { AnchorHTMLAttributes, PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'outline'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  /** Rota interna (react-router). Se informado, renderiza <Link> em vez de <a>. */
  to?: string
}

const base =
  'inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  outline: 'border border-white/15 text-slate-200 hover:border-brand-500 hover:text-white',
}

/** Botão em forma de link: rota interna (<Link to>) ou endereço externo/mailto (<a href>). */
export function Button({
  variant = 'primary',
  className = '',
  to,
  children,
  ...rest
}: PropsWithChildren<ButtonProps>) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a className={classes} {...rest}>
      {children}
    </a>
  )
}
