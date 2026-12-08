import { Bullets, Callout, P, Section, Term } from '@/components/content/Content'
import { DEdge, DNode, Diagram } from '@/components/content/Diagram'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'

import { DemoAccessForm } from './DemoAccessForm'

const DEMO_URL = 'https://quantia.cognosbr.com.br'

export function Portfolio() {
  return (
    <>
      <PageHeader
        eyebrow="Portfólio"
        title="Projetos e demonstrações"
        subtitle="Projetos e demonstrações do que construí — em destaque a QuantIA, plataforma de trading de mercado financeiro com IA, com demo no ar."
      />

      <section className="py-16">
        <Container className="max-w-4xl space-y-12">
          {/* Cartão de destaque da QuantIA */}
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/20 blur-3xl"
            />
            <div className="relative">
              <span className="text-3xl">🧠</span>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                QuantIA — trading de mercado financeiro com IA
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
                Plataforma própria de <Term>trading de mercado financeiro</Term> (ações, ETFs,
                criptomoedas, forex) com inteligência artificial — RAG, agentes e full-stack. É a
                prova prática da experiência em IA e arquitetura da CognosBR.
              </p>

              <p className="mt-4 text-sm text-slate-500">
                A demo está no ar em{' '}
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-brand-400 hover:text-brand-300"
                >
                  quantia.cognosbr.com.br
                </a>
                . O acesso é liberado mediante solicitação abaixo.
              </p>

              <DemoAccessForm />
            </div>
          </div>

          <Section title="O que é">
            <P>
              A QuantIA acompanha o mercado em tempo real, usa IA para analisar e sugerir decisões,
              e executa estratégias de trading de forma monitorada. O objetivo é tirar a operação do
              achismo: transformar dados e sinais em estratégias testáveis, com a IA ajudando a
              interpretar o cenário e a acompanhar as posições.
            </P>
          </Section>

          <Section title="Como funciona">
            <P>
              O coração é um ciclo contínuo: ingestão de dados de mercado, análise com IA (LLM + RAG
              + agentes), geração de sinais de estratégia e execução — tudo sob monitoramento, que
              realimenta a próxima rodada de decisão.
            </P>
            <Diagram
              viewBox="0 0 560 215"
              label="Ciclo da QuantIA: dados de mercado, análise com IA, estratégia, execução e monitoramento"
              caption="Na demo, a execução é simulada (paper trading): a conexão com corretora real e a execução de ordens com dinheiro real foram removidas."
            >
              <DNode
                x={8}
                y={74}
                w={120}
                h={52}
                tone="brand"
                title="Mercado"
                sub="preços e dados"
              />
              <DNode
                x={152}
                y={74}
                w={128}
                h={52}
                tone="accent"
                title="Análise IA"
                sub="LLM · RAG · agentes"
              />
              <DNode x={304} y={74} w={128} h={52} tone="brand" title="Estratégia" sub="sinais" />
              <DNode
                x={456}
                y={74}
                w={96}
                h={52}
                tone="neutral"
                title="Execução"
                sub="paper (demo)"
              />
              <DEdge d="M128,100 L152,100" />
              <DEdge d="M280,100 L304,100" />
              <DEdge d="M432,100 L456,100" />
              <DEdge
                d="M504,126 C504,192 68,192 68,126"
                muted
                dashed
                label="monitora e reavalia"
                labelX={286}
                labelY={186}
              />
            </Diagram>
          </Section>

          <Section title="O que dá para ver na demo">
            <Bullets
              items={[
                <>
                  <Term>Dashboard</Term> — visão geral de posições e indicadores.
                </>,
                <>
                  <Term>Estratégia</Term> — montagem e teste de estratégias de entrada e saída.
                </>,
                <>
                  <Term>Chat com IA</Term> — conversa com o assistente sobre o cenário e os ativos.
                </>,
                <>
                  <Term>Scan e Gráfico</Term> — varredura de oportunidades e análise técnica (incl.
                  Renko).
                </>,
                <>
                  <Term>Paper trading</Term> — operação simulada, sem dinheiro real.
                </>,
                <>
                  <Term>Perfis e Configuração</Term> — ajustes da plataforma.
                </>,
              ]}
            />
            <Callout variant="warn" title="Versão sanitizada para demonstração">
              O acesso a conta/corretora real e a execução de ordens com dinheiro real foram{' '}
              <Term>removidos do código</Term> desta versão. A demo trabalha com dados públicos e
              execução simulada (paper), para mostrar a arquitetura e a parte de IA com segurança.
            </Callout>
          </Section>

          <Section title="Código">
            <P>
              O código-fonte pode ser disponibilizado sob demanda em processos seletivos e conversas
              técnicas. Em breve, uma parte selecionada deve ir para um repositório público.
            </P>
          </Section>

          <div className="rounded-3xl border border-accent-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8">
            <span className="text-3xl">🦷</span>
            <h2 className="mt-4 text-2xl font-bold text-white">
              Assistente de WhatsApp para clínicas
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
              Atendente virtual que agenda consultas, responde sobre convênios e procedimentos e
              passa a conversa para a pessoa certa — tudo no WhatsApp. Dá para criar uma clínica de
              teste em minutos e experimentar.
            </p>
            <div className="mt-6">
              <Button to="/clinicas">Conhecer e testar</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
