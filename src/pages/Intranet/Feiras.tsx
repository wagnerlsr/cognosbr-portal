import { useCallback, useEffect, useState } from 'react'

import {
  atualizarExpositor,
  AuthError,
  criarExpositor,
  criarFeira,
  excluirExpositor,
  excluirFeira,
  getFeira,
  listFeiras,
  type Expositor,
  type Feira,
} from '@/lib/intranet'

const INPUT =
  'w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none'

function periodo(f: Feira): string {
  if (!f.inicio) return ''
  const fmt = (s: string) => s.split('-').reverse().join('/')
  return f.fim && f.fim !== f.inicio ? `${fmt(f.inicio)} a ${fmt(f.fim)}` : fmt(f.inicio)
}

export function Feiras({ onExpira }: { onExpira: () => void }) {
  const [feiras, setFeiras] = useState<Feira[]>([])
  const [sel, setSel] = useState<number | null>(null)
  const [detalhe, setDetalhe] = useState<{ feira: Feira; expositores: Expositor[] } | null>(null)
  const [novaFeira, setNovaFeira] = useState(false)

  const falhou = useCallback(
    (e: unknown) => {
      if (e instanceof AuthError) onExpira()
    },
    [onExpira],
  )

  const carregar = useCallback(async () => {
    try {
      setFeiras(await listFeiras())
    } catch (e) {
      falhou(e)
    }
  }, [falhou])

  const carregarDetalhe = useCallback(
    async (id: number) => {
      try {
        setDetalhe(await getFeira(id))
      } catch (e) {
        falhou(e)
      }
    },
    [falhou],
  )

  useEffect(() => {
    carregar()
  }, [carregar])

  useEffect(() => {
    if (sel == null) {
      setDetalhe(null)
      return
    }
    setDetalhe(null)
    carregarDetalhe(sel)
  }, [sel, carregarDetalhe])

  async function removerFeira(id: number) {
    if (!confirm('Excluir esta feira e seus expositores?')) return
    await excluirFeira(id)
    setSel(null)
    carregar()
  }

  return (
    <div className="flex h-full min-h-0 w-full">
      <aside className="w-72 shrink-0 overflow-y-auto border-r border-white/10 bg-ink-800/30">
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
          <span className="text-sm font-semibold text-white">Feiras</span>
          <button
            onClick={() => setNovaFeira(true)}
            className="rounded-lg bg-white/10 px-2 py-1 text-xs text-slate-200 hover:bg-white/20"
          >
            + Nova
          </button>
        </div>
        {feiras.length === 0 && <p className="p-4 text-sm text-slate-500">Nenhuma feira ainda.</p>}
        {feiras.map((f) => (
          <button
            key={f.id}
            onClick={() => {
              setNovaFeira(false)
              setSel(f.id)
            }}
            className={`block w-full border-b border-white/5 px-4 py-3 text-left transition-colors hover:bg-white/5 ${
              sel === f.id && !novaFeira ? 'bg-white/10' : ''
            }`}
          >
            <span className="block truncate text-sm font-medium text-white">{f.nome}</span>
            <span className="mt-0.5 block truncate text-xs text-slate-400">{f.local}</span>
            <span className="mt-0.5 block text-[10px] text-slate-500">
              {periodo(f)} · {f.expositores ?? 0} expositor(es)
            </span>
          </button>
        ))}
      </aside>

      <section className="min-w-0 flex-1 overflow-y-auto p-6">
        {novaFeira ? (
          <FormFeira
            onPronto={async (f) => {
              setNovaFeira(false)
              await carregar()
              setSel(f.id)
            }}
            onCancelar={() => setNovaFeira(false)}
          />
        ) : sel == null ? (
          <p className="text-sm text-slate-500">
            Selecione uma feira à esquerda ou crie uma nova.
          </p>
        ) : !detalhe ? (
          <p className="text-sm text-slate-500">Carregando…</p>
        ) : (
          <DetalheFeira
            dados={detalhe}
            onRecarregar={() => carregarDetalhe(detalhe.feira.id)}
            onExcluirFeira={() => removerFeira(detalhe.feira.id)}
          />
        )}
      </section>
    </div>
  )
}

function FormFeira({
  onPronto,
  onCancelar,
}: {
  onPronto: (f: Feira) => void
  onCancelar: () => void
}) {
  const [v, setV] = useState({
    nome: '',
    local: '',
    inicio: '',
    fim: '',
    url: '',
    publico: '',
    observacoes: '',
  })
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((a) => ({ ...a, [k]: e.target.value }))

  async function salvar() {
    if (!v.nome.trim() || busy) return
    setBusy(true)
    try {
      onPronto(await criarFeira(v))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-xl space-y-3">
      <h2 className="text-lg font-semibold text-white">Nova feira</h2>
      <input className={INPUT} placeholder="Nome da feira" value={v.nome} onChange={set('nome')} />
      <input className={INPUT} placeholder="Local" value={v.local} onChange={set('local')} />
      <div className="grid grid-cols-2 gap-3">
        <label className="text-xs text-slate-400">
          Início
          <input type="date" className={INPUT} value={v.inicio} onChange={set('inicio')} />
        </label>
        <label className="text-xs text-slate-400">
          Fim
          <input type="date" className={INPUT} value={v.fim} onChange={set('fim')} />
        </label>
      </div>
      <input className={INPUT} placeholder="Site (url)" value={v.url} onChange={set('url')} />
      <textarea
        className={INPUT}
        rows={2}
        placeholder="Público / perfil dos participantes"
        value={v.publico}
        onChange={set('publico')}
      />
      <textarea
        className={INPUT}
        rows={2}
        placeholder="Observações / ideia de oferta"
        value={v.observacoes}
        onChange={set('observacoes')}
      />
      <div className="flex gap-2">
        <button
          onClick={salvar}
          disabled={busy}
          className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Salvando…' : 'Salvar feira'}
        </button>
        <button onClick={onCancelar} className="px-4 py-2 text-sm text-slate-400 hover:text-white">
          Cancelar
        </button>
      </div>
    </div>
  )
}

function DetalheFeira({
  dados,
  onRecarregar,
  onExcluirFeira,
}: {
  dados: { feira: Feira; expositores: Expositor[] }
  onRecarregar: () => void
  onExcluirFeira: () => void
}) {
  const { feira, expositores } = dados
  const [addExp, setAddExp] = useState(false)
  const [editando, setEditando] = useState<Expositor | null>(null)

  async function removerExp(id: number) {
    if (!confirm('Remover este expositor?')) return
    await excluirExpositor(id)
    onRecarregar()
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{feira.nome}</h2>
          <p className="text-sm text-slate-400">
            {feira.local} {periodo(feira) && `· ${periodo(feira)}`}
          </p>
          {feira.url && (
            <a
              href={feira.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-brand-300 hover:underline"
            >
              {feira.url}
            </a>
          )}
        </div>
        <button
          onClick={onExcluirFeira}
          className="shrink-0 text-xs text-slate-500 hover:text-red-400"
        >
          Excluir feira
        </button>
      </div>

      {feira.publico && (
        <p className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">
          <span className="text-xs uppercase tracking-wide text-slate-500">Público</span>
          <br />
          {feira.publico}
        </p>
      )}
      {feira.observacoes && (
        <p className="mt-2 rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-300">
          <span className="text-xs uppercase tracking-wide text-slate-500">Observações</span>
          <br />
          {feira.observacoes}
        </p>
      )}

      <div className="mt-6 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">
          Expositores ({expositores.length})
        </h3>
        <button
          onClick={() => setAddExp((v) => !v)}
          className="rounded-lg bg-white/10 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/20"
        >
          {addExp ? 'Fechar' : '+ Adicionar expositor'}
        </button>
      </div>

      {addExp && (
        <FormExpositor
          feiraId={feira.id}
          onPronto={() => {
            setAddExp(false)
            onRecarregar()
          }}
        />
      )}

      {editando && (
        <EditarExpositor
          exp={editando}
          onPronto={() => {
            setEditando(null)
            onRecarregar()
          }}
          onFechar={() => setEditando(null)}
        />
      )}

      {expositores.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Nenhum expositor cadastrado ainda.</p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-3">Empresa</th>
                <th className="py-2 pr-3">Segmento</th>
                <th className="py-2 pr-3">Estande</th>
                <th className="py-2 pr-3">Contato</th>
                <th className="py-2 pr-3">Interesse / oferta</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {expositores.map((e) => (
                <tr key={e.id} className="border-t border-white/5 align-top text-slate-200">
                  <td className="py-2 pr-3">
                    {e.nome}
                    {e.site && (
                      <a
                        href={e.site}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-1 text-xs text-brand-300 hover:underline"
                      >
                        ↗
                      </a>
                    )}
                    {e.dossie && (
                      <span title="Tem dossiê / demo pronta" className="ml-1 text-xs">
                        🤖
                      </span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-slate-400">{e.segmento ?? '—'}</td>
                  <td className="py-2 pr-3 text-slate-400">{e.estande ?? '—'}</td>
                  <td className="py-2 pr-3 text-slate-400">{e.contato ?? '—'}</td>
                  <td className="py-2 pr-3 text-slate-400">{e.interesse ?? '—'}</td>
                  <td className="py-2 text-right whitespace-nowrap">
                    <button
                      onClick={() => setEditando(e)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      editar
                    </button>
                    <button
                      onClick={() => removerExp(e.id)}
                      className="ml-3 text-xs text-slate-500 hover:text-red-400"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function EditarExpositor({
  exp,
  onPronto,
  onFechar,
}: {
  exp: Expositor
  onPronto: () => void
  onFechar: () => void
}) {
  const [v, setV] = useState({
    segmento: exp.segmento ?? '',
    estande: exp.estande ?? '',
    contato: exp.contato ?? '',
    site: exp.site ?? '',
    interesse: exp.interesse ?? '',
    dossie: exp.dossie ?? '',
  })
  const [busy, setBusy] = useState(false)
  const [copiado, setCopiado] = useState(false)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((a) => ({ ...a, [k]: e.target.value }))

  const linkDemo = `${window.location.origin}/feira/${exp.id}`

  async function salvar() {
    if (busy) return
    setBusy(true)
    try {
      await atualizarExpositor(exp.id, { nome: exp.nome, ...v })
      onPronto()
    } finally {
      setBusy(false)
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(linkDemo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1500)
    } catch {
      /* ignora */
    }
  }

  return (
    <div className="mt-3 space-y-3 rounded-lg border border-brand-400/30 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-white">{exp.nome}</h4>
        <button onClick={onFechar} className="text-xs text-slate-400 hover:text-white">
          fechar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input className={INPUT} placeholder="Segmento" value={v.segmento} onChange={set('segmento')} />
        <input className={INPUT} placeholder="Estande" value={v.estande} onChange={set('estande')} />
        <input className={INPUT} placeholder="Contato" value={v.contato} onChange={set('contato')} />
        <input className={INPUT} placeholder="Site" value={v.site} onChange={set('site')} />
      </div>
      <input
        className={INPUT}
        placeholder="Interesse / ideia de oferta"
        value={v.interesse}
        onChange={set('interesse')}
      />

      <div>
        <label className="mb-1 block text-xs text-slate-400">
          Dossiê (base que o assistente usa pra responder como a empresa)
        </label>
        <textarea
          className={INPUT}
          rows={8}
          placeholder="Cole aqui o que a empresa faz, produtos, diferenciais, contato…"
          value={v.dossie}
          onChange={set('dossie')}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs">
        <span className="text-slate-400">Demo:</span>
        <code className="text-brand-300">{linkDemo}</code>
        <a
          href={linkDemo}
          target="_blank"
          rel="noreferrer"
          className="rounded bg-white/10 px-2 py-1 text-slate-200 hover:bg-white/20"
        >
          Abrir
        </a>
        <button
          onClick={copiar}
          className="rounded bg-white/10 px-2 py-1 text-slate-200 hover:bg-white/20"
        >
          {copiado ? 'Copiado!' : 'Copiar link'}
        </button>
        {!v.dossie.trim() && (
          <span className="text-amber-400">⚠ sem dossiê, a demo responde pouco</span>
        )}
      </div>

      <button
        onClick={salvar}
        disabled={busy}
        className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {busy ? 'Salvando…' : 'Salvar'}
      </button>
    </div>
  )
}

function FormExpositor({ feiraId, onPronto }: { feiraId: number; onPronto: () => void }) {
  const [v, setV] = useState({
    nome: '',
    segmento: '',
    estande: '',
    contato: '',
    site: '',
    interesse: '',
  })
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) =>
    setV((a) => ({ ...a, [k]: e.target.value }))

  async function salvar() {
    if (!v.nome.trim() || busy) return
    setBusy(true)
    try {
      await criarExpositor(feiraId, v)
      onPronto()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-3 sm:grid-cols-2">
      <input className={INPUT} placeholder="Empresa *" value={v.nome} onChange={set('nome')} />
      <input className={INPUT} placeholder="Segmento / o que vende" value={v.segmento} onChange={set('segmento')} />
      <input className={INPUT} placeholder="Estande" value={v.estande} onChange={set('estande')} />
      <input className={INPUT} placeholder="Contato (tel/e-mail)" value={v.contato} onChange={set('contato')} />
      <input className={INPUT} placeholder="Site" value={v.site} onChange={set('site')} />
      <input className={INPUT} placeholder="Interesse / ideia de oferta" value={v.interesse} onChange={set('interesse')} />
      <div className="sm:col-span-2">
        <button
          onClick={salvar}
          disabled={busy}
          className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Salvando…' : 'Adicionar'}
        </button>
      </div>
    </div>
  )
}
