import { Container } from '@/components/ui/Container'
import { LinkCard } from '@/components/ui/LinkCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { knowledgeDomains } from '@/config/knowledge'

/** Índice da seção de conhecimentos: um cartão por domínio. */
export function Conhecimentos() {
  return (
    <>
      <PageHeader
        eyebrow="Conhecimentos"
        title="Conteúdo técnico por domínio"
        subtitle="Explicações objetivas sobre as tecnologias e conceitos que uso no dia a dia. Escolha um domínio para ver os tópicos."
      />

      <section className="py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {knowledgeDomains.map((domain) => (
            <LinkCard
              key={domain.slug}
              to={`/conhecimentos/${domain.slug}`}
              icon={domain.icon}
              title={domain.title}
              description={domain.summary}
            />
          ))}
        </Container>
      </section>
    </>
  )
}
