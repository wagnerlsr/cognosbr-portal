import { Bullets, Callout, P, Section, Term } from '@/components/content/Content'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'

import { TrialForm } from './TrialForm'

export function Clinicas() {
  return (
    <>
      <PageHeader
        eyebrow="Produto"
        title="Assistente de WhatsApp para clínicas"
        subtitle="Um atendente virtual que conversa pelo WhatsApp, agenda consultas, responde sobre convênios e procedimentos e passa a conversa para a pessoa certa quando precisa. Feito pela CognosBR."
      />

      <section className="py-16">
        <Container className="max-w-4xl space-y-12">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/20 blur-3xl"
            />
            <div className="relative">
              <span className="text-3xl">🦷</span>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                Atendimento que não perde paciente
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
                O assistente responde na hora, 24/7, com as informações reais da clínica — e marca a
                consulta ali mesmo na conversa. Teste em poucos minutos: crie uma clínica com os seus
                dados e fale com ela pelo seu WhatsApp.
              </p>

              <TrialForm />
            </div>
          </div>

          <Section title="O que ele faz">
            <Bullets
              items={[
                <>
                  <Term>Agenda na conversa</Term> — sugere horários livres, marca, remarca e cancela,
                  com agenda própria (sem depender de ferramenta externa).
                </>,
                <>
                  <Term>Responde com dados reais</Term> — serviços, preços, convênios, endereço e
                  horários, a partir do que a clínica cadastra (busca semântica/RAG).
                </>,
                <>
                  <Term>Convênio e particular</Term> — sabe quais planos cada profissional aceita e
                  quais procedimentos faz, e trata encaixe de convênio de forma diferente.
                </>,
                <>
                  <Term>Atendimento humano</Term> — quando o paciente quer falar com uma pessoa, a
                  equipe assume a conversa e o assistente faz a ponte pelo WhatsApp.
                </>,
                <>
                  <Term>Modo profissional</Term> — o dentista consulta a própria agenda e os clientes
                  pelo WhatsApp, e recebe avisos de novos agendamentos.
                </>,
              ]}
            />
          </Section>

          <Section title="Como testar">
            <P>
              No formulário acima, escolha <Term>criar minha clínica</Term> e informe seu nome, o
              nome da clínica e o seu WhatsApp. Criamos na hora uma clínica de teste com dados de
              exemplo e te damos acesso ao painel para ajustar serviços, horários e profissionais.
              Depois é só mandar uma mensagem para o nosso número — a partir do mesmo WhatsApp que
              você cadastrou — e conversar com o assistente como se fosse um paciente da sua clínica.
            </P>
            <Callout variant="warn" title="Sobre o teste">
              O teste é para você conhecer: você conversa com o assistente pelo nosso número
              compartilhado. Em produção, cada clínica usa o próprio número de WhatsApp. O período de
              avaliação é de alguns dias; depois a gente conversa sobre como seria para a sua clínica.
            </Callout>
          </Section>

          <Section title="Tecnologia">
            <P>
              Construído em Python com function calling direto sobre modelos de linguagem (sem
              frameworks pesados), agenda determinística em código, base de conhecimento por clínica
              (RAG) e integração de WhatsApp multi-clínica. É também uma vitrine da engenharia de IA
              e full-stack da CognosBR.
            </P>
          </Section>
        </Container>
      </section>
    </>
  )
}
