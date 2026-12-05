import { Container } from '@/components/ui/Container'
import { LinkCard } from '@/components/ui/LinkCard'

const blocks = [
  {
    to: '/conhecimentos',
    icon: '📚',
    title: 'Conhecimentos',
    description:
      'Conteúdo técnico sobre IA, back-end, front-end, mensageria, dados e arquitetura.',
  },
  {
    to: '/portfolio',
    icon: '💼',
    title: 'Portfólio',
    description: 'Projetos, código e demonstrações — incluindo a plataforma de IA desenvolvida.',
  },
  {
    to: '/contato',
    icon: '💬',
    title: 'Contato',
    description: 'Fale comigo pelo WhatsApp ou e-mail para projetos, vagas e parcerias.',
  },
]

/** Blocos de navegação da home: direcionam para as páginas principais. */
export function Explore() {
  return (
    <section className="py-20">
      <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blocks.map((block) => (
          <LinkCard key={block.to} {...block} />
        ))}
      </Container>
    </section>
  )
}
