import { Link, useParams } from 'react-router-dom'

import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { findDomain } from '@/config/knowledge'
import { hasTopicContent } from '@/content/registry'
import { NotFound } from '@/pages/NotFound'

/** Página de um domínio: lista os tópicos como links para as páginas de conteúdo. */
export function DomainPage() {
  const { slug } = useParams()
  const domain = findDomain(slug)

  if (!domain) return <NotFound />

  return (
    <>
      <PageHeader
        eyebrow="Conhecimentos"
        title={`${domain.icon} ${domain.title}`}
        subtitle={domain.summary}
      >
        <Link to="/conhecimentos" className="text-sm font-medium text-brand-400 hover:text-brand-300">
          ← Voltar para conhecimentos
        </Link>
      </PageHeader>

      <section className="py-16">
        <Container>
          <ul className="grid gap-3 sm:grid-cols-2">
            {domain.topics.map((topic) => {
              const ready = hasTopicContent(domain.slug, topic.slug)
              return (
                <li key={topic.slug}>
                  <Link
                    to={`/conhecimentos/${domain.slug}/${topic.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-ink-800 px-5 py-4 transition-all hover:border-brand-500/50 hover:bg-ink-700/60"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-slate-200">
                      <span
                        className={`h-2 w-2 flex-none rounded-full ${
                          ready ? 'bg-emerald-400' : 'bg-slate-600'
                        }`}
                        title={ready ? 'Conteúdo disponível' : 'Em breve'}
                      />
                      {topic.title}
                    </span>
                    <span className="text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
    </>
  )
}
