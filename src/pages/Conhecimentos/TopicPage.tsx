import { Link, useParams } from 'react-router-dom'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { findDomain, findTopic } from '@/config/knowledge'
import { getTopicContent } from '@/content/registry'
import { NotFound } from '@/pages/NotFound'

/** Página de um tópico de conhecimento com o conteúdo (texto, diagramas, exemplos). */
export function TopicPage() {
  const { slug, topic: topicSlug } = useParams()
  const domain = findDomain(slug)
  const topic = findTopic(domain, topicSlug)

  if (!domain || !topic) return <NotFound />

  const content = getTopicContent(domain.slug, topic.slug)

  return (
    <>
      <PageHeader eyebrow={`${domain.icon} ${domain.title}`} title={topic.title}>
        <Link
          to={`/conhecimentos/${domain.slug}`}
          className="text-sm font-medium text-brand-400 hover:text-brand-300"
        >
          ← Voltar para {domain.title}
        </Link>
      </PageHeader>

      <section className="py-16">
        <Container className="max-w-3xl space-y-10">
          {content ?? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-ink-800 p-8 text-center">
              <p className="text-lg font-semibold text-white">Conteúdo em construção</p>
              <p className="mt-2 text-sm text-slate-400">
                Este tópico ainda não tem conteúdo. Em breve: explicação, exemplos e diagramas.
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
