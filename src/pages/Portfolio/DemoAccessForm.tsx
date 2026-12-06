import { useState } from 'react'

import { site, whatsappUrl } from '@/config/site'

/**
 * Formulário de solicitação de acesso à demo da QuantIA.
 * Site estático (sem backend): monta a mensagem com os dados e abre o WhatsApp
 * ou o e-mail já preenchidos para o Wagner — ele recebe o contato e envia o acesso.
 */
export function DemoAccessForm() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [whats, setWhats] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [erro, setErro] = useState('')

  const hasWhatsapp = Boolean(whatsappUrl())

  const validar = () => {
    if (!nome.trim() || !empresa.trim()) {
      setErro('Informe ao menos nome e empresa.')
      return false
    }
    if (!email.trim() && !whats.trim()) {
      setErro('Deixe um e-mail ou WhatsApp para a gente enviar o acesso.')
      return false
    }
    setErro('')
    return true
  }

  const mensagem = () =>
    [
      'Olá, Wagner! Gostaria de acessar a demo da QuantIA.',
      `Nome: ${nome}`,
      `Empresa: ${empresa}`,
      email.trim() && `E-mail: ${email}`,
      whats.trim() && `WhatsApp: ${whats}`,
    ]
      .filter(Boolean)
      .join('\n')

  const enviarWhatsapp = () => {
    if (!validar()) return
    window.open(whatsappUrl(mensagem()), '_blank', 'noopener')
  }

  const enviarEmail = () => {
    if (!validar()) return
    const subject = encodeURIComponent('Acesso à demo da QuantIA')
    const body = encodeURIComponent(mensagem())
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const campo =
    'w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none'

  return (
    <div className="mt-7 rounded-2xl border border-white/10 bg-ink-900/60 p-6">
      <p className="font-semibold text-white">Solicite o acesso à demo</p>
      <p className="mt-1 text-sm text-slate-400">
        Deixe seu contato e eu envio o usuário e a senha por WhatsApp ou e-mail.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <input
          className={campo}
          placeholder="Nome *"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-label="Nome"
        />
        <input
          className={campo}
          placeholder="Empresa *"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
          aria-label="Empresa"
        />
        <input
          className={campo}
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="E-mail"
        />
        <input
          className={campo}
          placeholder="WhatsApp"
          value={whats}
          onChange={(e) => setWhats(e.target.value)}
          aria-label="WhatsApp"
        />
      </div>

      {erro && <p className="mt-3 text-sm text-amber-400">{erro}</p>}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {hasWhatsapp && (
          <button
            type="button"
            onClick={enviarWhatsapp}
            className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
          >
            Solicitar no WhatsApp
          </button>
        )}
        <button
          type="button"
          onClick={enviarEmail}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-500 hover:text-white"
        >
          Solicitar por e-mail
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Usamos seus dados apenas para liberar o acesso à demo e um eventual contato.
      </p>
    </div>
  )
}
