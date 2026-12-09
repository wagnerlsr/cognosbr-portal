import { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'

interface Message {
  role: 'user' | 'assistant' | 'operator'
  content: string
}

const ASSISTANT_URL = import.meta.env.VITE_ASSISTANT_URL as string | undefined

/**
 * Widget de chat do Assistente CognosBR: botão flutuante + painel com streaming (SSE).
 * Só é renderizado quando VITE_ASSISTANT_URL está definida (evita expor em produção
 * antes do backend estar no ar).
 */
function getSessionId(): string {
  try {
    const chave = 'cognosbr_chat_session'
    let id = localStorage.getItem(chave)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(chave, id)
    }
    return id
  } catch {
    return 'anon'
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [human, setHuman] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)
  const lastOpId = useRef(0)
  const primed = useRef(false)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  // Enquanto o chat está aberto, busca falas do operador (atendente) e avisa se
  // um humano assumiu a conversa.
  useEffect(() => {
    if (!open || !ASSISTANT_URL) return
    let parar = false
    async function poll() {
      try {
        const sid = getSessionId()
        const r = await fetch(
          `${ASSISTANT_URL}/api/chat/updates?session_id=${sid}&after_id=${lastOpId.current}`,
        )
        if (!r.ok) return
        const data = await r.json()
        if (parar) return
        setHuman(Boolean(data.humano))
        const novas = (data.messages ?? []) as { id: number; conteudo: string }[]
        if (novas.length) {
          const maxId = Math.max(...novas.map((m) => m.id))
          if (!primed.current) {
            // primeira passada só marca o ponto de partida (não repete o passado)
            primed.current = true
            lastOpId.current = maxId
            return
          }
          lastOpId.current = maxId
          setMessages((prev) => [
            ...prev,
            ...novas.map((m) => ({ role: 'operator' as const, content: m.conteudo })),
          ])
        } else {
          primed.current = true
        }
      } catch {
        /* ignora */
      }
    }
    poll()
    const t = setInterval(poll, 4000)
    return () => {
      parar = true
      clearInterval(t)
    }
  }, [open])

  if (!ASSISTANT_URL) return null

  async function send() {
    const texto = input.trim()
    if (!texto || busy) return

    const history = messages
    setMessages([...history, { role: 'user', content: texto }, { role: 'assistant', content: '' }])
    setInput('')
    setBusy(true)

    try {
      const resp = await fetch(`${ASSISTANT_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: texto, history, session_id: getSessionId() }),
      })
      if (!resp.ok || !resp.body) throw new Error('falha na resposta')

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
          } else if (evento.type === 'human') {
            setHuman(true)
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
      // Remove o balão vazio do assistente quando o bot não respondeu (ex.: um
      // atendente assumiu — a resposta chega pelo polling).
      setMessages((prev) => {
        const ultima = prev[prev.length - 1]
        if (ultima?.role === 'assistant' && ultima.content === '') return prev.slice(0, -1)
        return prev
      })
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[32rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0912] shadow-2xl">
          <header className="flex items-center justify-between bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">Assistente CognosBR</p>
              <p className="text-xs text-white/80">Tire dúvidas sobre tecnologia e serviços</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="text-white/80 hover:text-white"
            >
              ✕
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.length === 0 && (
              <p className="text-sm text-slate-400">
                Olá! 👋 Sou o assistente da CognosBR. Pergunte sobre arquitetura, dados, IA, ou os
                serviços — e deixe seu contato se quiser falar com o Wagner.
              </p>
            )}
            {human && (
              <p className="rounded-lg bg-accent-500/15 px-3 py-2 text-center text-xs font-medium text-accent-200">
                👤 Um atendente entrou na conversa.
              </p>
            )}
            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-500/90 px-3 py-2 text-sm text-white">
                    {m.content}
                  </div>
                </div>
              ) : m.role === 'operator' ? (
                <div key={i} className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-accent-500/90 px-3 py-2 text-sm text-white">
                    <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wide opacity-80">
                      Atendente
                    </span>
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={i} className="flex justify-start">
                  <div className="max-w-[85%] space-y-1 rounded-2xl rounded-bl-sm bg-white/5 px-3 py-2 text-sm text-slate-100 [&>:first-child]:mt-0 [&>:last-child]:mb-0 [&_a]:text-brand-300 [&_a]:underline [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1 [&_ol]:list-decimal [&_ol]:pl-4 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-4">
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
              onKeyDown={(e) => {
                if (e.key === 'Enter') send()
              }}
              placeholder="Escreva sua mensagem…"
              className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-400 focus:outline-none"
            />
            <button
              onClick={send}
              disabled={busy}
              className="rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              Enviar
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir chat"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-xl transition hover:scale-105"
      >
        {open ? (
          '✕'
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 3C6.5 3 2 6.6 2 11c0 2.2 1.1 4.2 3 5.6V21l3.6-2c1.1.3 2.2.4 3.4.4 5.5 0 10-3.6 10-8s-4.5-8.4-10-8.4Z"
              fill="currentColor"
            />
          </svg>
        )}
      </button>
    </div>
  )
}
