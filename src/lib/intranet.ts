/**
 * Cliente da intranet: fala com os endpoints de operador do assistente
 * (chat.cognosbr.com.br). A "senha" da intranet é o token de operador, guardado
 * no localStorage e enviado no header x-operator-token.
 */

const BASE = import.meta.env.VITE_ASSISTANT_URL as string | undefined
const TOKEN_KEY = 'cognosbr_op_token'

export function getToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) || ''
  } catch {
    return ''
  }
}

export function setToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch {
    /* ignora */
  }
}

export function clearToken(): void {
  try {
    localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* ignora */
  }
}

export interface SessionRow {
  session_id: string
  ultima_em: string
  total: number
  ultima_msg: string
  ultima_role: string
  humano: boolean
}

export interface MessageRow {
  id: number
  role: string
  conteudo: string
  criado_em: string
}

class AuthError extends Error {}
export { AuthError }

async function op<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE) throw new Error('Assistente não configurado.')
  const resp = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-operator-token': getToken(),
      ...(init.headers || {}),
    },
  })
  if (resp.status === 403) throw new AuthError('Acesso negado.')
  if (!resp.ok) throw new Error(`Erro ${resp.status}`)
  return resp.json() as Promise<T>
}

/** Faz login com usuário e senha; guarda o token devolvido. */
export async function loginUser(user: string, senha: string): Promise<boolean> {
  if (!BASE) throw new Error('Assistente não configurado.')
  const resp = await fetch(`${BASE}/api/op/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user, senha }),
  })
  if (resp.status === 403) return false
  if (!resp.ok) throw new Error(`Erro ${resp.status}`)
  const data = (await resp.json()) as { token: string }
  setToken(data.token)
  return true
}

export async function listSessions(): Promise<SessionRow[]> {
  const data = await op<{ sessions: SessionRow[] }>('/api/op/sessions?limit=50')
  return data.sessions
}

export async function getMessages(
  sessionId: string,
): Promise<{ humano: boolean; messages: MessageRow[] }> {
  return op(`/api/op/messages?session_id=${encodeURIComponent(sessionId)}`)
}

export async function say(sessionId: string, text: string): Promise<void> {
  await op('/api/op/say', {
    method: 'POST',
    body: JSON.stringify({ session_id: sessionId, text }),
  })
}

export async function setTakeover(sessionId: string, on: boolean): Promise<void> {
  await op('/api/op/takeover', {
    method: 'POST',
    body: JSON.stringify({ session_id: sessionId, on }),
  })
}

// --- Feiras / eventos -------------------------------------------------------

export interface Feira {
  id: number
  nome: string
  local: string | null
  inicio: string | null
  fim: string | null
  url: string | null
  publico: string | null
  observacoes: string | null
  expositores?: number
}

export interface Expositor {
  id: number
  feira_id: number
  nome: string
  estande: string | null
  segmento: string | null
  contato: string | null
  site: string | null
  interesse: string | null
  observacoes: string | null
  dossie: string | null
}

export async function listFeiras(): Promise<Feira[]> {
  return (await op<{ feiras: Feira[] }>('/api/op/feiras')).feiras
}

export async function getFeira(id: number): Promise<{ feira: Feira; expositores: Expositor[] }> {
  return op(`/api/op/feiras/${id}`)
}

export async function criarFeira(dados: Partial<Feira>): Promise<Feira> {
  return op('/api/op/feiras', { method: 'POST', body: JSON.stringify(dados) })
}

export async function excluirFeira(id: number): Promise<void> {
  await op(`/api/op/feiras/${id}`, { method: 'DELETE' })
}

export async function criarExpositor(feiraId: number, dados: Partial<Expositor>): Promise<Expositor> {
  return op(`/api/op/feiras/${feiraId}/expositores`, { method: 'POST', body: JSON.stringify(dados) })
}

export async function atualizarExpositor(id: number, dados: Partial<Expositor>): Promise<Expositor> {
  return op(`/api/op/expositores/${id}`, { method: 'PUT', body: JSON.stringify(dados) })
}

export async function excluirExpositor(id: number): Promise<void> {
  await op(`/api/op/expositores/${id}`, { method: 'DELETE' })
}

export const intranetDisponivel = Boolean(BASE)
