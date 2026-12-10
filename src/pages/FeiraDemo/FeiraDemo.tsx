import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const ASSISTANT_URL = import.meta.env.VITE_ASSISTANT_URL as string | undefined

/**
 * Página de demonstração para feiras: um assistente que atende como a empresa
 * (expositor) escolhida e capta leads. Abrir em /feira/:id e mostrar no estande.
 */
export function FeiraDemo() {
  const { id } = useParams<{ id: string }>()
  const [empresa, setEmpresa] = useState<string | null>(null)
  const [segmento, setSegmento] = useState<string | null>(null)
  const [erro, setErro] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const sessionId = useRef(`feira-${id}-${crypto.randomUUID()}`)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (!ASSISTANT_URL || !id) return
    fetch(`${ASSISTANT_URL}/api/feira/empresa/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        setEmpresa(d.nome)
        setSegmento(d.segmento ?? null)
      })
      .catch(() => setErro(true))
  }, [id])

  async function send() {
    const texto = input.trim()
    if (!texto || busy || !ASSISTANT_URL) return
    const history = messages
    setMessages([...history, { role: 'user', content: texto }, { role: 'assistant', content: '' }])
    setInput('')
    setBusy(true)
    try {
      const resp = await fetch(`${ASSISTANT_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: texto,
          history,
          session_id: sessionId.current,
          empresa_id: Number(id),
        }),
      })
      if (!resp.ok || !resp.body) throw new Error('falha')
      const reader = resp.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const blocks = buffer.split('\n\n')
        buffer = blocks.pop() ?? ''
        for (const block of blocks) {
          const linha = block.split('\n').find((l) => l.startsWith('data: '))
          if (!linha) continue
          const evento = JSON.parse(linha.slice(6))
          if (evento.type === 'token') {
            setMessages((prev) => {
              const copia = [...prev]
              copia[copia.length - 1] = {
                role: 'assistant',
                content: copia[copia.length - 1].content + evento.content,
              }
              return copia
            })
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const copia = [...prev]
        const ultima = copia[copia.length - 1]
        if (ultima?.role === 'assistant' && ultima.content === '') {
          copia[copia.length - 1] = {
            role: 'assistant',
            content: 'Desculpe, tive um problema para responder agora. Tente novamente.',
          }
        }
        return copia
      })
    } finally {
      setBusy(false)
    }
  }

  if (!ASSISTANT_URL) {
    return <Centro>Assistente indisponível.</Centro>
  }
  if (erro) {
    return <Centro>Empresa não encontrada.</Centro>
  }

  return (
    <div className="flex h-svh flex-col bg-[#0b0912]">
      <header className="bg-gradient-to-r from-brand-500 to-accent-500 px-5 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Atendimento virtual
        </p>
        <p className="text-lg font-bold text-white">{empresa ?? 'Carregando…'}</p>
        {segmento && <p className="text-xs text-white/80">{segmento}</p>}
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-sm text-slate-400">
            Olá! 👋 {empresa ? `Sou o assistente da ${empresa}.` : 'Sou o assistente da empresa.'}{' '}
            Pergunte sobre os produtos, ou deixe seu contato que a gente retorna.
          </p>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-500/90 px-3 py-2 text-sm text-white">
                {m.content}
              </div>
            </div>
          ) : (
            <div key={i} className="flex justify-start">
              <div className="max-w-[85%] space-y-1 rounded-2xl rounded-bl-sm bg-white/5 px-3 py-2 text-sm text-slate-100 [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&_a]:text-brand-300 [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-4 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-4">
                {m.content ? <ReactMarkdown>{m.content}</ReactMarkdown> : busy ? '…' : ''}
              </div>
            </div>
          ),
        )}
        <div ref={endRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-white/10 p-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Escreva sua mensagem…"
          className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
        />
        <button
          onClick={send}
          disabled={busy}
          className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          Enviar
        </button>
      </div>

      <p className="bg-[#0b0912] pb-2 text-center text-[10px] text-slate-600">
        powered by CognosBR
      </p>
    </div>
  )
}

function Centro({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-svh items-center justify-center bg-[#0b0912] p-6 text-center text-slate-400">
      {children}
    </div>
  )
}
