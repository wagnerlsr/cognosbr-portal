import { useState } from 'react'
import type { PropsWithChildren, ReactNode } from 'react'

/** Blocos de conteúdo reutilizáveis para as páginas de conhecimento. */

/** Parágrafo de abertura, maior, logo abaixo do título da página. */
export function Lead({ children }: PropsWithChildren) {
  return <p className="text-lg leading-relaxed text-slate-300">{children}</p>
}

/** Parágrafo de corpo. */
export function P({ children }: PropsWithChildren) {
  return <p className="leading-relaxed text-slate-400">{children}</p>
}

/** Seção com título (h2) e conteúdo. */
export function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  )
}

/** Lista de itens com marcador. */
export function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-slate-400">
          <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-brand-400" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

type CalloutVariant = 'info' | 'tip' | 'warn'

const calloutStyles: Record<CalloutVariant, { border: string; icon: string }> = {
  info: { border: 'border-brand-500/50 bg-brand-500/5', icon: '💡' },
  tip: { border: 'border-emerald-500/50 bg-emerald-500/5', icon: '✅' },
  warn: { border: 'border-amber-500/50 bg-amber-500/5', icon: '⚠️' },
}

/** Caixa de destaque (dica, observação, alerta). */
export function Callout({
  variant = 'info',
  title,
  children,
}: PropsWithChildren<{ variant?: CalloutVariant; title?: string }>) {
  const style = calloutStyles[variant]
  return (
    <div className={`rounded-xl border px-5 py-4 ${style.border}`}>
      <div className="flex gap-3">
        <span className="text-lg">{style.icon}</span>
        <div className="space-y-1">
          {title && <p className="font-semibold text-white">{title}</p>}
          <div className="text-sm leading-relaxed text-slate-300">{children}</div>
        </div>
      </div>
    </div>
  )
}

export interface FlowStep {
  title: string
  desc?: string
}

/** Diagrama de fluxo: caixas ligadas por setas (horizontal no desktop, vertical no mobile). */
export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:overflow-x-auto sm:pb-2">
      {steps.map((step, i) => (
        <div key={i} className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <div className="flex-none rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-center sm:min-w-36">
            <p className="text-sm font-semibold text-white">{step.title}</p>
            {step.desc && <p className="mt-1 text-xs text-slate-400">{step.desc}</p>}
          </div>
          {i < steps.length - 1 && (
            <span className="self-center text-brand-400 sm:px-1">
              <span className="inline-block rotate-90 sm:rotate-0">→</span>
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

interface CompareColumn {
  title: string
  items: ReactNode[]
}

/** Comparação lado a lado (duas colunas). */
export function Compare({ left, right }: { left: CompareColumn; right: CompareColumn }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[left, right].map((col, i) => (
        <div key={i} className="rounded-xl border border-white/10 bg-ink-800 p-5">
          <p className="font-semibold text-white">{col.title}</p>
          <ul className="mt-3 space-y-2">
            {col.items.map((item, j) => (
              <li key={j} className="flex gap-2 text-sm leading-relaxed text-slate-400">
                <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-slate-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** Termo com destaque inline. */
export function Term({ children }: PropsWithChildren) {
  return <strong className="font-semibold text-slate-200">{children}</strong>
}

export interface SwitchOption {
  key: string
  label: string
  sub?: string
  content: ReactNode
}

/**
 * Alternador: botões no topo (um por opção) que revelam o conteúdo da opção
 * selecionada logo abaixo. Útil para comparar abordagens mostrando o desenho e
 * os detalhes de uma por vez (ex.: orquestração x coreografia).
 */
export function Switcher({ options }: { options: SwitchOption[] }) {
  const [activeKey, setActiveKey] = useState(options[0]?.key)
  const active = options.find((o) => o.key === activeKey) ?? options[0]

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const on = option.key === active?.key
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => setActiveKey(option.key)}
              aria-pressed={on}
              className={`rounded-xl border px-5 py-4 text-left transition ${
                on
                  ? 'border-brand-500 bg-brand-500/10'
                  : 'border-white/10 bg-ink-800 hover:border-white/25'
              }`}
            >
              <p className={`font-semibold ${on ? 'text-white' : 'text-slate-300'}`}>
                {option.label}
              </p>
              {option.sub && (
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{option.sub}</p>
              )}
            </button>
          )
        })}
      </div>
      <div className="space-y-4">{active?.content}</div>
    </div>
  )
}
