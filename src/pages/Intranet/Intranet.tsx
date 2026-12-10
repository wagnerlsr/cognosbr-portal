import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import logo from '@/assets/logo.png'
import { Feiras } from '@/pages/Intranet/Feiras'
import {
  AuthError,
  clearToken,
  getMessages,
  getToken,
  intranetDisponivel,
  listSessions,
  loginUser,
  say,
  setTakeover,
  type MessageRow,
  type SessionRow,
} from '@/lib/intranet'

type View = 'inicio' | 'conversas' | 'feiras'

function rotulo(sessionId: string): string {
  if (sessionId.startsWith('wa:')) {
    const num = sessionId.slice(3).split('@')[0]
    return `WhatsApp ${num}`
  }
  return `Visitante ${sessionId.slice(0, 8)}`
}

function hora(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

/** Intranet da CognosBR: área interna (login) com o que não é público. */
export function Intranet() {
  const [autenticado, setAutenticado] = useState(() => Boolean(getToken()))

  if (!intranetDisponivel) {
    return (
      <Tela>
        <p className="text-slate-400">Intranet indisponível (assistente não configurado).</p>
      </Tela>
    )
  }

  if (!autenticado) return <Login onEntrar={() => setAutenticado(true)} />
  return <Shell onSair={() => setAutenticado(false)} />
}

function Tela({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh items-center justify-center bg-ink-900 p-6">{children}</div>
  )
}

function Login({ onEntrar }: { onEntrar: () => void }) {
  const [user, setUser] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [busy, setBusy] = useState(false)

  async function entrar() {
    if (!user || !senha || busy) return
    setBusy(true)
    setErro('')
    try {
      const ok = await loginUser(user.trim(), senha)
      if (ok) onEntrar()
      else setErro('Usuário ou senha inválidos.')
    } catch {
      setErro('Não consegui conectar. Tente de novo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Tela>
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-ink-800 p-8">
        <img src={logo} alt="CognosBR" className="mx-auto mb-6 h-16 w-16 rounded-xl" />
        <h1 className="text-center text-xl font-bold text-white">Intranet CognosBR</h1>
        <p className="mt-1 text-center text-sm text-slate-400">Acesso restrito à equipe.</p>
        <input
          type="email"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && entrar()}
          placeholder="E-mail"
          autoComplete="username"
          className="mt-6 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
        />
        <input
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && entrar()}
          placeholder="Senha"
          autoComplete="current-password"
          className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
        />
        {erro && <p className="mt-2 text-sm text-red-400">{erro}</p>}
        <button
          onClick={entrar}
          disabled={busy}
          className="mt-4 w-full rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
        <Link
          to="/"
          className="mt-4 block text-center text-xs text-slate-500 hover:text-slate-300"
        >
          ← Voltar ao site
        </Link>
      </div>
    </Tela>
  )
}

const MENU: { id: View; label: string; icon: string; pronto: boolean }[] = [
  { id: 'inicio', label: 'Início', icon: '🏠', pronto: true },
  { id: 'conversas', label: 'Conversas do site', icon: '💬', pronto: true },
  { id: 'feiras', label: 'Feiras e eventos', icon: '🎪', pronto: true },
]

const EM_BREVE: { label: string; icon: string }[] = [
  { label: 'Clientes', icon: '👥' },
  { label: 'Dados das clínicas', icon: '🏥' },
]

function Shell({ onSair }: { onSair: () => void }) {
  const [view, setView] = useState<View>('inicio')

  function sair() {
    clearToken()
    onSair()
  }

  return (
    <div className="flex h-svh flex-col bg-ink-900 text-slate-100">
      <header className="flex items-center justify-between border-b border-white/10 bg-ink-800 px-5 py-3">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-8 w-8 rounded-lg" />
          <span className="font-semibold text-white">Intranet CognosBR</span>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/" className="text-sm text-slate-400 hover:text-white">
            ← Voltar ao site
          </Link>
          <button onClick={sair} className="text-sm text-slate-400 hover:text-white">
            Sair
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="w-56 shrink-0 space-y-1 border-r border-white/10 bg-ink-800/50 p-3">
          {MENU.map((m) => (
            <button
              key={m.id}
              onClick={() => setView(m.id)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                view === m.id ? 'bg-white/10 font-medium text-white' : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <span>{m.icon}</span>
              {m.label}
            </button>
          ))}
          <p className="px-3 pb-1 pt-4 text-[10px] uppercase tracking-wide text-slate-600">Em breve</p>
          {EM_BREVE.map((m) => (
            <div
              key={m.label}
              className="flex w-full cursor-not-allowed items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600"
            >
              <span>{m.icon}</span>
              {m.label}
            </div>
          ))}
        </aside>

        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {view === 'inicio' ? (
            <Inicio onAbrir={setView} />
          ) : view === 'conversas' ? (
            <Conversas onExpira={sair} />
          ) : (
            <Feiras onExpira={sair} />
          )}
        </main>
      </div>
    </div>
  )
}

function Inicio({ onAbrir }: { onAbrir: (v: View) => void }) {
  return (
    <div className="overflow-y-auto p-8">
      <h1 className="text-xl font-bold text-white">Bem-vindo à intranet</h1>
      <p className="mt-1 text-sm text-slate-400">
        Área interna da CognosBR. Escolha o que quer acessar.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CardLink
          icon="💬"
          titulo="Conversas do site"
          desc="Acompanhe quem está conversando no chat e assuma quando quiser."
          onClick={() => onAbrir('conversas')}
        />
        <CardLink
          icon="🎪"
          titulo="Feiras e eventos"
          desc="Feiras, expositores e ideias de oferta para prospectar."
          onClick={() => onAbrir('feiras')}
        />
        <CardLink
          icon="👥"
          titulo="Clientes"
          desc="Base de clientes e histórico."
          emBreve
        />
        <CardLink
          icon="🏥"
          titulo="Dados das clínicas"
          desc="Visão das clínicas atendidas."
          emBreve
        />
      </div>
    </div>
  )
}

function CardLink({
  icon,
  titulo,
  desc,
  onClick,
  emBreve,
}: {
  icon: string
  titulo: string
  desc: string
  onClick?: () => void
  emBreve?: boolean
}) {
  const base = 'rounded-2xl border border-white/10 p-5 text-left'
  if (emBreve) {
    return (
      <div className={`${base} bg-white/[0.02]`}>
        <div className="text-2xl">{icon}</div>
        <h2 className="mt-2 font-semibold text-slate-400">{titulo}</h2>
        <p className="mt-1 text-sm text-slate-600">{desc}</p>
        <span className="mt-3 inline-block rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-500">
          Em breve
        </span>
      </div>
    )
  }
  return (
    <button
      onClick={onClick}
      className={`${base} bg-white/5 transition-colors hover:border-brand-400/50 hover:bg-white/10`}
    >
      <div className="text-2xl">{icon}</div>
      <h2 className="mt-2 font-semibold text-white">{titulo}</h2>
      <p className="mt-1 text-sm text-slate-400">{desc}</p>
    </button>
  )
}

function Conversas({ onExpira }: { onExpira: () => void }) {
  const [sessoes, setSessoes] = useState<SessionRow[]>([])
  const [sel, setSel] = useState<string | null>(null)
  const [mensagens, setMensagens] = useState<MessageRow[]>([])
  const [humano, setHumano] = useState(false)
  const [texto, setTexto] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  const carregarSessoes = useCallback(async () => {
    try {
      setSessoes(await listSessions())
    } catch (e) {
      if (e instanceof AuthError) onExpira()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const carregarMensagens = useCallback(async (sessionId: string) => {
    try {
      const data = await getMessages(sessionId)
      setMensagens(data.messages)
      setHumano(data.humano)
    } catch (e) {
      if (e instanceof AuthError) onExpira()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    carregarSessoes()
    const t = setInterval(carregarSessoes, 10000)
    return () => clearInterval(t)
  }, [carregarSessoes])

  useEffect(() => {
    if (!sel) return
    carregarMensagens(sel)
    const t = setInterval(() => carregarMensagens(sel), 4000)
    return () => clearInterval(t)
  }, [sel, carregarMensagens])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensagens])

  async function enviar() {
    if (!texto.trim() || !sel) return
    const t = texto.trim()
    setTexto('')
    await say(sel, t)
    setHumano(true)
    carregarMensagens(sel)
  }

  async function alternarAssumir() {
    if (!sel) return
    await setTakeover(sel, !humano)
    setHumano(!humano)
  }

  return (
    <div className="flex h-full min-h-0 w-full">
      <aside className="w-72 shrink-0 overflow-y-auto border-r border-white/10 bg-ink-800/30">
        {sessoes.length === 0 && (
          <p className="p-4 text-sm text-slate-500">Nenhuma conversa ainda.</p>
        )}
        {sessoes.map((s) => (
          <button
            key={s.session_id}
            onClick={() => setSel(s.session_id)}
            className={`block w-full border-b border-white/5 px-4 py-3 text-left transition-colors hover:bg-white/5 ${
              sel === s.session_id ? 'bg-white/10' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate text-sm font-medium text-white">
                {rotulo(s.session_id)}
              </span>
              {s.humano && (
                <span className="ml-2 shrink-0 rounded-full bg-accent-500/20 px-2 py-0.5 text-[10px] font-semibold text-accent-300">
                  você
                </span>
              )}
            </div>
            <p className="mt-1 truncate text-xs text-slate-400">{s.ultima_msg}</p>
            <p className="mt-1 text-[10px] text-slate-500">{hora(s.ultima_em)}</p>
          </button>
        ))}
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        {!sel ? (
          <div className="flex flex-1 items-center justify-center text-sm text-slate-500">
            Selecione uma conversa à esquerda.
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="text-sm font-medium text-white">{rotulo(sel)}</span>
              <button
                onClick={alternarAssumir}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                  humano
                    ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'bg-accent-500 text-white hover:bg-accent-600'
                }`}
              >
                {humano ? 'Devolver ao assistente' : 'Assumir conversa'}
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {mensagens.map((m) => (
                <Balao key={m.id} m={m} />
              ))}
              <div ref={endRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && enviar()}
                placeholder={
                  humano ? 'Responder ao visitante…' : 'Responder (vai assumir a conversa)…'
                }
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
              />
              <button
                onClick={enviar}
                className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-medium text-white"
              >
                Enviar
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  )
}

function Balao({ m }: { m: MessageRow }) {
  if (m.role === 'user') {
    return (
      <div className="flex justify-start">
        <div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-white/5 px-3 py-2 text-sm text-slate-100">
          {m.conteudo}
        </div>
      </div>
    )
  }
  const operador = m.role === 'operator'
  return (
    <div className="flex justify-end">
      <div
        className={`max-w-[75%] rounded-2xl rounded-br-sm px-3 py-2 text-sm text-white ${
          operador ? 'bg-accent-500/90' : 'bg-brand-500/80'
        }`}
      >
        <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wide opacity-70">
          {operador ? 'Você' : 'Assistente'}
        </span>
        {m.conteudo}
      </div>
    </div>
  )
}
