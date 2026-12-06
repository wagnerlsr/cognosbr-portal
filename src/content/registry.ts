import type { ReactNode } from 'react'

import { arquiteturaContent } from './arquitetura'
import { backendContent } from './backend'
import { boasPraticasContent } from './boas-praticas'
import { dadosContent } from './dados'
import { devopsContent } from './devops'
import { frontendContent } from './frontend'
import { iaContent } from './ia'
import { integracoesContent } from './integracoes'
import { mensageriaContent } from './mensageria'
import { padroesContent } from './padroes'
import { systemDesignContent } from './system-design'

/**
 * Registro central de conteúdo por domínio.
 * Chave externa = slug do domínio; chave interna = slug do tópico.
 * Domínios ainda sem conteúdo simplesmente não aparecem aqui.
 */
const contentByDomain: Record<string, Record<string, ReactNode>> = {
  ia: iaContent,
  mensageria: mensageriaContent,
  padroes: padroesContent,
  'boas-praticas': boasPraticasContent,
  arquitetura: arquiteturaContent,
  'system-design': systemDesignContent,
  backend: backendContent,
  frontend: frontendContent,
  dados: dadosContent,
  devops: devopsContent,
  integracoes: integracoesContent,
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
