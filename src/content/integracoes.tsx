import type { ReactNode } from 'react'

import { Bullets, Callout, Lead, P, Section, Term } from '@/components/content/Content'

/** Conteúdo da seção Integrações & Domínio. Chave = slug do tópico. Texto didático, 3ª pessoa. */
export const integracoesContent: Record<string, ReactNode> = {
  'integracoes-terceiros': (
    <>
      <Lead>
        Boa parte do trabalho real de back-end é integrar com sistemas que você não controla: ERPs,
        gateways de pagamento, transportadoras e plataformas logísticas.
      </Lead>

      <Section title="Os desafios recorrentes">
        <Bullets
          items={[
            'APIs de qualidade e documentação muito variáveis.',
            'Autenticação em vários sabores: OAuth, API keys, mTLS.',
            'Rate limits e janelas de manutenção do parceiro.',
            'Formatos diversos: REST, SOAP, troca de arquivos.',
            'Webhooks: o parceiro é quem chama você — e pode chamar duas vezes.',
          ]}
        />
      </Section>

      <Callout variant="tip" title="Princípio">
        Trate todo terceiro como instável: timeout, retry com backoff, circuit breaker e idempotência
        (para não cobrar/enviar duas vezes). Isole a integração atrás de uma camada anticorrupção, que
        protege seu domínio das peculiaridades do parceiro.
      </Callout>
    </>
  ),

  'whatsapp-meta': (
    <>
      <Lead>
        A WhatsApp Business Platform (API da Meta) permite que empresas enviem e recebam mensagens no
        WhatsApp de forma programática — atendimento, notificações e bots.
      </Lead>

      <Section title="O que é preciso saber">
        <Bullets
          items={[
            <>
              <Term>Templates:</Term> para iniciar uma conversa é preciso usar mensagens-modelo
              aprovadas pela Meta.
            </>,
            <>
              <Term>Janela de 24h:</Term> fora dela, só templates; dentro, mensagens livres.
            </>,
            <>
              <Term>Webhooks:</Term> as mensagens recebidas chegam por webhook.
            </>,
            'Número verificado, opt-in do cliente e custo por conversa.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Na prática">
        As regras da Meta são rígidas. Normalmente a integração é feita via um BSP (Business Solution
        Provider) como Infobip ou Twilio, em vez de falar direto com a API.
      </Callout>
    </>
  ),

  'infobip-emarsys': (
    <>
      <Lead>
        Duas plataformas de comunicação e marketing com o cliente que aparecem bastante em projetos.
      </Lead>

      <Section title="Infobip">
        <P>
          Um CPaaS (plataforma de comunicação como serviço): envio omnichannel — SMS, WhatsApp,
          e-mail, voz — por uma API única. É muito usada como BSP para o WhatsApp.
        </P>
      </Section>

      <Section title="Emarsys">
        <P>
          Plataforma de marketing e CRM (da SAP): automação de campanhas, segmentação de clientes,
          personalização e jornadas, com forte foco em e-commerce e varejo.
        </P>
      </Section>

      <Callout variant="info" title="Como se encaixam">
        Infobip é o “canal” (a infraestrutura de envio de mensagens); Emarsys é a “estratégia” (quais
        campanhas e jornadas disparar). Costumam se complementar.
      </Callout>
    </>
  ),

  'crm-omnichannel': (
    <>
      <Lead>
        CRM gerencia o relacionamento com o cliente (dados, histórico, vendas). Contact center e{' '}
        <Term>omnichannel</Term> cuidam do atendimento por vários canais, de forma integrada.
      </Lead>

      <Section title="Os conceitos">
        <Bullets
          items={[
            'CRM: Salesforce, Microsoft Dynamics, HubSpot.',
            'Omnichannel: o cliente transita entre WhatsApp, chat, telefone e e-mail sem perder o contexto.',
            'Visão única do cliente: consolidar identidade e histórico espalhados em vários sistemas.',
          ]}
        />
      </Section>

      <Callout variant="info" title="O desafio técnico">
        A visão única é o ponto difícil: unir o cliente que existe no CRM, no ERP e nos canais. É aí
        que entram integrações, eventos e CDC para manter tudo sincronizado.
      </Callout>
    </>
  ),

  n8n: (
    <>
      <Lead>
        n8n é uma ferramenta de automação de workflows (low-code): conecta APIs e serviços em um fluxo
        visual de nós, com pouco código. É uma alternativa open source e self-hosted ao Zapier e ao
        Make.
      </Lead>

      <Section title="Como funciona">
        <Bullets
          items={[
            'Um gatilho (webhook, agendamento) inicia o fluxo.',
            'Nós encadeiam ações: chamadas HTTP, transformações, condicionais.',
            'Centenas de integrações prontas, com nós de código quando é preciso.',
            'Self-hosted: os dados ficam na sua própria infraestrutura.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Quando usar">
        Ótimo para automações internas e integrações rápidas. Para um processo de negócio crítico e
        auditável, um engine como o Camunda é mais robusto.
      </Callout>
    </>
  ),

  'supply-chain': (
    <>
      <Lead>
        Um domínio de negócio que aparece em muitas vagas: a cadeia de suprimentos e o planejamento de
        demanda.
      </Lead>

      <Section title="Os conceitos">
        <Bullets
          items={[
            <>
              <Term>Supply chain:</Term> o fluxo de produtos do fornecedor ao cliente — compras,
              estoque, produção e logística.
            </>,
            <>
              <Term>Planejamento de demanda:</Term> prever quanto será vendido para dimensionar
              estoque e produção.
            </>,
            <>
              <Term>S&OP (Sales & Operations Planning):</Term> processo que alinha vendas, operações e
              finanças em um plano único.
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="Onde a tecnologia entra">
        Para o desenvolvedor, o valor é entender o domínio. IA e analytics têm papel forte aqui:
        previsão de demanda, otimização de estoque e de rotas.
      </Callout>
    </>
  ),
}
