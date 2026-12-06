import { Bullets, Callout, P, Section, Term } from '@/components/content/Content'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'

import { PromptGenerator } from './PromptGenerator'

const fileTree = `AGENTS.md                         # 🧭 orquestrador: ordem de leitura + regras + links
docs/engineering/
├── steering/                     # 📎 fatos deste repo (mudam por projeto)
│   ├── product.md                #    finalidade, usuários, regras de negócio, limites
│   ├── tech.md                   #    stack, versões, build, testes, infra, comandos reais
│   └── structure.md              #    módulos, arquitetura, entradas, convenções
└── standards/                    # 📐 padrões (iguais em todo projeto)
    ├── principles.md             #    SOLID, Clean Code, Object Calisthenics, YAGNI
    ├── patterns.md               #    design patterns: quando usar e o preço
    ├── testing.md                #    estratégia de testes
    └── git-workflow.md           #    commits, PRs, code review, changelog
— stubs finos (um por ferramenta em uso) —
CLAUDE.md  ·  .github/copilot-instructions.md  ·  .kiro/steering/  ·  .cursor/rules/`

export function Kit() {
  return (
    <>
      <PageHeader
        eyebrow="Engenharia de Prompt"
        title="Kit de Projeto para agentes de IA"
        subtitle="Um padrão de engenharia agnóstico de ferramenta que aplico em todo projeto — novo ou existente. Escolha seu agente (Claude, Kiro, Copilot, Cursor, Codex, Gemini…) e gere um Markdown pronto para rodar."
      />

      <section className="py-16">
        <Container className="max-w-4xl space-y-12">
          <Section title="Gerador do kit">
            <P>
              Clique na sua ferramenta e baixe o arquivo. Ele traz o{' '}
              <Term>prompt de bootstrap</Term> (que documenta o projeto) e os{' '}
              <Term>arquivos de padrões</Term> prontos para copiar — tudo já ajustado para o agente
              escolhido.
            </P>
            <PromptGenerator />
          </Section>

          <Section title="Por que isso existe">
            <P>
              O conhecimento de “como trabalhar” costuma ficar na cabeça das pessoas ou perdido em
              chats. A proposta é o contrário: deixá-lo{' '}
              <Term>versionado, no repositório, perto do código</Term> — e separar o que o projeto{' '}
              <em>é</em> (steering) do como o código <em>deve ser</em> (padrões). Assim todo projeto
              segue o mesmo padrão de documentação, de alteração e de code review, independentemente
              de qual IA a equipe usa.
            </P>
            <Bullets
              items={[
                <>
                  <Term>Projeto novo</Term> — rode o prompt uma vez para criar a base.
                </>,
                <>
                  <Term>Projeto existente</Term> — ele analisa, preserva o que há e só completa o
                  que falta.
                </>,
                <>
                  <Term>Toda alteração</Term> — o agente lê os arquivos antes de mexer e os mantém
                  em dia.
                </>,
              ]}
            />
          </Section>

          <Section title="O que o kit cria no repositório">
            <P>
              Conteúdo <Term>neutro</Term> que qualquer agente lê, mais um <Term>stub</Term> de uma
              linha no arquivo nativo de cada ferramenta apontando para ele. Troca-se de ferramenta
              sem reescrever nada.
            </P>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-ink-900/60 p-4 text-xs leading-relaxed text-slate-300">
              <code>{fileTree}</code>
            </pre>
            <Callout variant="info" title="Padrões copiados, nunca inventados">
              Os arquivos de <Term>standards/</Term> são sempre os mesmos e entram por cópia — a IA
              não os regenera. Isso evita que o padrão derive de projeto para projeto ou que o
              agente “invente” uma regra que a equipe não adotou.
            </Callout>
          </Section>
        </Container>
      </section>
    </>
  )
}
