import type { ReactNode } from 'react'

import { iaContent } from './ia'

/**
 * Registro central de conteúdo por domínio.
 * Chave externa = slug do domínio; chave interna = slug do tópico.
 * Domínios ainda sem conteúdo simplesmente não aparecem aqui.
 */
const contentByDomain: Record<string, Record<string, ReactNode>> = {
  ia: iaContent,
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
