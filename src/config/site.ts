/**
 * Configuração central do site (conteúdo separado do código).
 * Alterar textos, links e dados da empresa aqui — não dentro dos componentes.
 */

export const site = {
  name: 'CognosBR',
  tagline: 'Engenharia de Software e Inteligência Artificial',
  description:
    'Desenvolvimento full-stack, soluções com IA/LLM e arquitetura de sistemas confiáveis e escaláveis.',
  email: 'wagner@cognosbr.com.br',
  foundedYear: 2015,

  // TODO: trocar pelo telefone real (formato internacional, só dígitos: DDI + DDD + número).
  // Ex.: '5511999998888'. Enquanto estiver zerado, o botão do WhatsApp fica desabilitado.
  whatsapp: '5511955595999',
} as const

/**
 * Repositórios públicos no GitHub (usados na página Bastidores).
 * Se o nome do repositório do assistente for diferente, ajuste aqui.
 */
export const repos = {
  portal: 'https://github.com/wagnerlsr/cognosbr-portal',
  assistant: 'https://github.com/wagnerlsr/cognosbr-assistant',
} as const

/** Monta o link do WhatsApp com mensagem pré-preenchida. '' se não houver número. */
export function whatsappUrl(
  message = 'Olá, Wagner! Vim pelo site da CognosBR e gostaria de conversar.',
): string {
  if (!site.whatsapp) return ''
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Início', to: '/' },
  { label: 'Conhecimentos', to: '/conhecimentos' },
  { label: 'Kit de Projeto', to: '/kit' },
  { label: 'Portfólio', to: '/portfolio' },
  { label: 'Clínicas', to: '/clinicas' },
  { label: 'Bastidores', to: '/bastidores' },
  { label: 'Contato', to: '/contato' },
]
