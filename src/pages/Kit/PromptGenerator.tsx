import { useMemo, useState } from 'react'

import { agentTools, buildKitMarkdown } from '@/config/promptKit'

/**
 * Gerador interativo: escolha a ferramenta de IA e baixe/copie um Markdown
 * pronto (prompt + padrões) para rodar no seu projeto.
 */
export function PromptGenerator() {
  const [activeKey, setActiveKey] = useState(agentTools[0].key)
  const [copied, setCopied] = useState(false)

  const tool = agentTools.find((t) => t.key === activeKey) ?? agentTools[0]
  const markdown = useMemo(() => buildKitMarkdown(tool), [tool])

  const select = (key: string) => {
    setActiveKey(key)
    setCopied(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const download = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cognosbr-kit-${tool.key}.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">
          1. Escolha a ferramenta
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {agentTools.map((t) => {
            const on = t.key === tool.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => select(t.key)}
                aria-pressed={on}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  on
                    ? 'border-brand-500 bg-brand-500/10 text-white'
                    : 'border-white/10 bg-ink-800 text-slate-300 hover:border-white/25'
                }`}
              >
                <span>{t.emoji}</span>
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/60">
        <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              2. Baixe ou copie
            </p>
            <p className="mt-1 truncate text-sm text-slate-400">
              Arquivo nativo: <code className="text-slate-300">{tool.agentFile}</code>
            </p>
          </div>
          <div className="flex flex-none gap-2">
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-500 hover:text-white"
            >
              {copied ? '✓ Copiado' : 'Copiar'}
            </button>
            <button
              type="button"
              onClick={download}
              className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              ⬇ Baixar .md
            </button>
          </div>
        </div>

        <pre className="max-h-96 overflow-auto p-4 text-xs leading-relaxed text-slate-300">
          <code>{markdown}</code>
        </pre>
      </div>
    </div>
  )
}
