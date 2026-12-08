import { useState } from 'react'

const API = (import.meta.env.VITE_CLINICAS_URL as string | undefined) ?? 'https://clinicas.cognosbr.com.br'

interface TrialOk {
  modo: 'clinica' | 'demo'
  numero: string
  painel?: string
  login?: string
  senha?: string
  dias?: number
}

const campo =
  'w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none'

function soDigitos(v: string): string {
  return v.replace(/\D/g, '')
}

function waLink(numero: string, texto: string): string {
  return `https://wa.me/${soDigitos(numero)}?text=${encodeURIComponent(texto)}`
}

export function TrialForm() {
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [whats, setWhats] = useState('')
  const [email, setEmail] = useState('')
  const [criar, setCriar] = useState(true)
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [ok, setOk] = useState<TrialOk | null>(null)

  async function enviar() {
    if (!nome.trim() || !whats.trim()) {
      setErro('Informe seu nome e o WhatsApp que você vai usar para testar.')
      return
    }
    if (criar && !empresa.trim()) {
      setErro('Informe o nome da clínica para criarmos a sua conta de teste.')
      return
    }
    setErro('')
    setEnviando(true)
    try {
      const res = await fetch(`${API}/trial`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          empresa: empresa || null,
          whatsapp: whats,
          email: email || null,
          criar_clinica: criar,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErro(typeof data.detail === 'string' ? data.detail : 'Não foi possível criar o teste agora.')
        return
      }
      setOk(data as TrialOk)
    } catch {
      setErro('Falha de conexão. Tente novamente em instantes.')
    } finally {
      setEnviando(false)
    }
  }

  if (ok) {
    const saudacao =
      ok.modo === 'clinica'
        ? `Olá! Sou ${nome}, acabei de criar o teste da ${empresa} e quero começar.`
        : `Olá! Sou ${nome} e quero testar o assistente da clínica (demo).`
    return (
      <div className="mt-7 rounded-2xl border border-emerald-500/30 bg-ink-900/60 p-6">
        <p className="text-lg font-semibold text-white">Tudo pronto! 🎉</p>
        <p className="mt-1 text-sm text-slate-400">
          {ok.modo === 'clinica'
            ? `Sua clínica de teste foi criada (válida por ${ok.dias ?? 7} dias).`
            : 'Você pode testar o assistente de demonstração agora.'}
        </p>

        <div className="mt-5 space-y-2 text-sm text-slate-300">
          <p>
            <span className="text-slate-500">Para testar o assistente, mande uma mensagem para:</span>
            <br />
            <span className="text-base font-semibold text-white">
              +{ok.numero.replace(/^55/, '55 ')}
            </span>{' '}
            <span className="text-slate-500">
              (use o MESMO WhatsApp que você cadastrou: {whats})
            </span>
          </p>

          {ok.modo === 'clinica' && (
            <div className="mt-3 rounded-xl border border-white/10 bg-ink-800 p-4">
              <p className="font-semibold text-white">Painel da sua clínica</p>
              <p className="mt-1">
                Acesse{' '}
                <a
                  href={ok.painel}
                  target="_blank"
                  rel="noopener"
                  className="text-brand-400 hover:text-brand-300"
                >
                  {ok.painel?.replace('https://', '')}
                </a>{' '}
                para configurar serviços, horários, profissionais e convênios.
              </p>
              <p className="mt-2">
                <span className="text-slate-500">Login:</span>{' '}
                <span className="font-mono text-slate-100">{ok.login}</span>
                <br />
                <span className="text-slate-500">Senha:</span>{' '}
                <span className="font-mono text-slate-100">{ok.senha}</span>
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Anote estes dados agora — eles aparecem só uma vez aqui.
              </p>
            </div>
          )}
        </div>

        <a
          href={waLink(ok.numero, saudacao)}
          target="_blank"
          rel="noopener"
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
        >
          Abrir o WhatsApp e testar
        </a>
      </div>
    )
  }

  return (
    <div className="mt-7 rounded-2xl border border-white/10 bg-ink-900/60 p-6">
      <p className="font-semibold text-white">Teste grátis</p>
      <p className="mt-1 text-sm text-slate-400">
        Crie uma clínica de teste com os seus dados ou experimente a demonstração. Sem instalar
        nada — o atendimento acontece no WhatsApp.
      </p>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <label className="flex flex-1 cursor-pointer items-start gap-2 rounded-xl border border-white/10 bg-ink-800 p-3 text-sm">
          <input
            type="radio"
            name="modo"
            checked={criar}
            onChange={() => setCriar(true)}
            className="mt-0.5 accent-brand-500"
          />
          <span className="text-slate-200">
            <span className="font-semibold text-white">Criar minha clínica</span>
            <br />
            <span className="text-slate-400">com os meus dados, para ver na prática</span>
          </span>
        </label>
        <label className="flex flex-1 cursor-pointer items-start gap-2 rounded-xl border border-white/10 bg-ink-800 p-3 text-sm">
          <input
            type="radio"
            name="modo"
            checked={!criar}
            onChange={() => setCriar(false)}
            className="mt-0.5 accent-brand-500"
          />
          <span className="text-slate-200">
            <span className="font-semibold text-white">Só experimentar o demo</span>
            <br />
            <span className="text-slate-400">a clínica fictícia WR Odonto</span>
          </span>
        </label>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          className={campo}
          placeholder="Seu nome *"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-label="Seu nome"
        />
        <input
          className={campo}
          placeholder="Seu WhatsApp (com DDD) *"
          value={whats}
          onChange={(e) => setWhats(e.target.value)}
          aria-label="Seu WhatsApp"
        />
        {criar && (
          <input
            className={campo}
            placeholder="Nome da clínica *"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            aria-label="Nome da clínica"
          />
        )}
        <input
          className={campo}
          type="email"
          placeholder="E-mail (opcional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="E-mail"
        />
      </div>

      {erro && <p className="mt-3 text-sm text-amber-400">{erro}</p>}

      <button
        type="button"
        onClick={enviar}
        disabled={enviando}
        className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
      >
        {enviando ? 'Criando…' : criar ? 'Criar meu teste' : 'Liberar o demo'}
      </button>

      <p className="mt-4 text-xs text-slate-500">
        Usamos seus dados apenas para liberar o teste e um eventual contato. O teste da sua clínica
        é só para você conhecer: você conversa com o número acima como se fosse um paciente.
      </p>
    </div>
  )
}
