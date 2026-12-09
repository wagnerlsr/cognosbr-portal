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

  // CNPJ da empresa (ativo desde 2022). Preencher para exibir no rodapé e dar
  // cara mais profissional. Vazio = não aparece. Ex.: '00.000.000/0001-00'.
  cnpj: '45.569.099/0001-85',

  // TODO: trocar pelo telefone real (formato internacional, só dígitos: DDI + DDD + número).
  // Ex.: '5511999998888'. Enquanto estiver zerado, o botão do WhatsApp fica desabilitado.
  whatsapp: '5511955595999',

  // WhatsApp da empresa (chip próprio). Vazio = não aparece. Quando preenchido,
  // aparece como contato adicional na página de Contato. Só dígitos (DDI+DDD+número).
  whatsappEmpresa: '',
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
  numero: string = site.whatsapp,
): string {
  if (!numero) return ''
  return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`
}

export interface NavLink {
  label: string
  to: string
}

/** Menu do site institucional (empresa CognosBR). */
export const navInstitucional: NavLink[] = [
  { label: 'Início', to: '/' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Clínicas', to: '/clinicas' },
  { label: 'Portfólio', to: '/portfolio' },
  { label: 'Contato', to: '/contato' },
]

/** Menu da área de portfólio (vitrine pessoal do Wagner). */
export const navPortfolio: NavLink[] = [
  { label: 'Portfólio', to: '/portfolio' },
  { label: 'Conhecimentos', to: '/conhecimentos' },
  { label: 'Kit de Projeto', to: '/kit' },
  { label: 'Bastidores', to: '/bastidores' },
  { label: 'Contato', to: '/contato' },
]

/** Prefixos de rota que pertencem à área de portfólio. */
export const PORTFOLIO_PREFIXES = ['/portfolio', '/conhecimentos', '/kit', '/bastidores']
