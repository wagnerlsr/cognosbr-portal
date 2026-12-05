import type { ReactNode } from 'react'

import { arquiteturaContent } from './arquitetura'
import { iaContent } from './ia'
import { mensageriaContent } from './mensageria'

/**
 * Registro central de conteúdo por domínio.
 * Chave externa = slug do domínio; chave interna = slug do tópico.
 * Domínios ainda sem conteúdo simplesmente não aparecem aqui.
 */
const contentByDomain: Record<string, Record<string, ReactNode>> = {
  ia: iaContent,
  mensageria: mensageriaContent,
  arquitetura: arquiteturaContent,
}

export function getTopicContent(
  domainSlug: string | undefined,
  topicSlug: string | undefined,
): ReactNode | undefined {
  if (!domainSlug || !topicSlug) return undefined
  return contentByDomain[domainSlug]?.[topicSlug]
}

export function hasTopicContent(domainSlug: string, topicSlug: string): boolean {
  return Boolean(contentByDomain[domainSlug]?.[topicSlug])
}
