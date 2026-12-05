import type { ReactNode } from 'react'

import { Bullets, Callout, Compare, Flow, Lead, P, Section, Term } from '@/components/content/Content'

/**
 * Conteúdo da seção Mensageria & Eventos. Chave = slug do tópico.
 * Texto didático, em terceira pessoa, para quem está aprendendo/avaliando.
 */
export const mensageriaContent: Record<string, ReactNode> = {
  'event-driven': (
    <>
      <Lead>
        Na arquitetura orientada a eventos, os serviços se comunicam publicando e reagindo a{' '}
        <Term>eventos</Term> (“algo aconteceu”), de forma assíncrona e desacoplada — em vez de um
        serviço chamar o outro diretamente e ficar esperando a resposta.
      </Lead>

      <Section title="Síncrono x orientado a eventos">
        <Compare
          left={{
            title: 'Chamada direta (síncrono)',
            items: [
              'O serviço A chama o B e espera a resposta.',
              'A precisa saber que o B existe (acoplamento).',
              'Se o B cai ou fica lento, o A trava junto.',
            ],
          }}
          right={{
            title: 'Evento (assíncrono)',
            items: [
              'A publica “pedido criado” e segue a vida.',
              'A não sabe quem vai consumir — desacoplado.',
              'B, C e D reagem no próprio ritmo, mesmo se um estiver fora.',
            ],
          }}
        />
      </Section>

      <Section title="As peças">
        <Flow
          steps={[
            { title: 'Produtor', desc: 'publica o evento' },
            { title: 'Broker', desc: 'Kafka / RabbitMQ / Service Bus' },
            { title: 'Consumidores', desc: 'reagem ao evento' },
          ]}
        />
        <P>
          O <Term>broker</Term> é a peça central: recebe os eventos dos produtores e entrega aos
          consumidores interessados. É ele que permite o desacoplamento — ninguém fala direto com
          ninguém.
        </P>
      </Section>

      <Section title="Pub/Sub e padrões de evento">
        <P>
          No modelo <Term>publish/subscribe</Term>, um mesmo evento chega a vários assinantes, e cada
          um reage à sua maneira. O que o evento carrega define o padrão:
        </P>
        <Bullets
          items={[
            <>
              <Term>Event notification:</Term> um sinal fino (“pedido 123 criado”); quem precisa de
              detalhes vai buscar na origem.
            </>,
            <>
              <Term>Event-carried state transfer:</Term> o evento já carrega os dados necessários, e o
              consumidor não precisa consultar o serviço de origem.
            </>,
            <>
              <Term>Event sourcing:</Term> o estado é guardado como a sequência de todos os eventos; o
              estado atual é reconstruído “reexecutando” o histórico.
            </>,
          ]}
        />
      </Section>

      <Section title="Coreografia x orquestração">
        <Compare
          left={{
            title: 'Coreografia',
            items: [
              'Cada serviço reage a eventos e emite novos eventos.',
              'Não há um maestro central.',
              'Simples e desacoplado, mas o fluxo todo é difícil de visualizar.',
            ],
          }}
          right={{
            title: 'Orquestração',
            items: [
              'Um serviço central comanda os passos (ex.: Saga).',
              'O fluxo fica visível e controlável.',
              'Introduz um ponto central de coordenação.',
            ],
          }}
        />
        <Callout variant="warn" title="O preço do desacoplamento">
          Comunicação por eventos quase sempre traz consistência eventual: os dados não ficam iguais
          no mesmo instante em todos os serviços.
        </Callout>
      </Section>
    </>
  ),

  kafka: (
    <>
      <Lead>
        Apache Kafka é um <Term>log de eventos distribuído</Term>: um registro append-only, feito
        para alto volume, em que vários consumidores leem o mesmo fluxo no próprio ritmo — e podem
        reprocessar o histórico (replay).
      </Lead>

      <Section title="O modelo de log">
        <P>
          Um <Term>tópico</Term> é dividido em <Term>partições</Term>. Cada partição é um log
          ordenado, e cada mensagem tem uma posição fixa chamada <Term>offset</Term>. A chave da
          mensagem decide em qual partição ela cai — o que garante ordem para mensagens da mesma
          chave (ex.: todos os eventos de um mesmo cliente).
        </P>
        <Flow
          steps={[
            { title: 'Produtor', desc: 'anexa ao log' },
            { title: 'Tópico', desc: 'partições P0 · P1 · P2' },
            { title: 'Offset', desc: 'posição na partição' },
            { title: 'Consumidor', desc: 'lê e avança o offset' },
          ]}
        />
      </Section>

      <Section title="Consumer groups">
        <P>
          Um <Term>consumer group</Term> lê o tópico uma vez: as partições são divididas entre os
          membros do grupo, o que dá paralelismo e escala. Grupos diferentes leem os mesmos dados de
          forma independente — é assim que Kafka faz pub/sub.
        </P>
      </Section>

      <Section title="Por que não é só uma fila">
        <Bullets
          items={[
            'A mensagem não some ao ser consumida: fica retida por tempo ou tamanho configurados.',
            'Dá para reprocessar (replay) voltando o offset.',
            'Muitos consumidores independentes leem o mesmo fluxo.',
            'A ordem é garantida por partição, não no tópico inteiro.',
          ]}
        />
      </Section>

      <Section title="Quando usar">
        <P>
          Streaming de alto volume, event sourcing, trilhas de auditoria, analytics e cenários com
          muitos consumidores independentes.
        </P>
        <Callout variant="info" title="Na Azure">
          O serviço gerenciado equivalente ao Kafka (streaming) é o <Term>Azure Event Hubs</Term> —
          não o Service Bus, que é mensageria de comandos/filas.
        </Callout>
      </Section>
    </>
  ),

  rabbitmq: (
    <>
      <Lead>
        RabbitMQ é um message broker de <Term>filas</Term> tradicional — forte em roteamento flexível
        e na comunicação entre serviços (comandos e tarefas), com confirmação de entrega.
      </Lead>

      <Section title="Como funciona">
        <P>
          O produtor não escreve direto na fila: ele publica em uma <Term>exchange</Term>, que aplica
          uma regra de roteamento e decide em quais filas a mensagem entra.
        </P>
        <Flow
          steps={[
            { title: 'Produtor', desc: 'publica a mensagem' },
            { title: 'Exchange', desc: 'aplica a regra' },
            { title: 'Fila', desc: 'uma ou várias' },
            { title: 'Consumidor', desc: 'processa e confirma (ack)' },
          ]}
        />
        <P>
          Os tipos de exchange definem o roteamento: <Term>direct</Term> (por chave exata),{' '}
          <Term>topic</Term> (por padrão), <Term>fanout</Term> (para todas as filas) e{' '}
          <Term>headers</Term>.
        </P>
      </Section>

      <Section title="Características">
        <Bullets
          items={[
            'A mensagem é removida da fila quando o consumidor confirma (ack); em erro, faz nack/requeue.',
            'Roteamento rico graças às exchanges.',
            'Protocolo AMQP, com controle de prefetch (quantas mensagens por consumidor).',
            'Baixa latência; ótimo para filas de tarefas e RPC.',
          ]}
        />
      </Section>

      <Section title="Quando usar">
        <P>
          Roteamento flexível entre serviços, filas de trabalho, distribuição de tarefas e volumes
          baixos a médios — quando não há necessidade de reprocessar o histórico.
        </P>
        <Callout variant="warn" title="Sem replay nativo">
          Consumiu e confirmou, a mensagem acabou. Para reler o histórico de eventos, o caso é Kafka.
        </Callout>
      </Section>
    </>
  ),

  'azure-service-bus': (
    <>
      <Lead>
        Azure Service Bus é o broker de mensagens <Term>gerenciado</Term> da Azure, com foco
        corporativo: filas e tópicos/assinaturas, com recursos prontos como dead-letter, detecção de
        duplicados, transações e sessões — sem você operar servidor.
      </Lead>

      <Section title="Filas x Tópicos">
        <Compare
          left={{
            title: 'Fila (ponto a ponto)',
            items: [
              'Um destino; consumidores competem pelas mensagens.',
              'Cada mensagem é processada por um consumidor.',
              'Bom para distribuir trabalho.',
            ],
          }}
          right={{
            title: 'Tópico + Assinaturas (pub/sub)',
            items: [
              'Uma mensagem publicada chega a várias assinaturas.',
              'Cada assinatura pode ter filtros (regras).',
              'Bom para notificar vários serviços de uma vez.',
            ],
          }}
        />
      </Section>

      <Section title="Recursos que o mercado valoriza">
        <Bullets
          items={[
            <>
              <Term>Dead-letter queue</Term> automática para mensagens que falham ou expiram.
            </>,
            <>
              <Term>Detecção de duplicados</Term> dentro de uma janela de tempo.
            </>,
            <>
              <Term>Sessões:</Term> ordem FIFO garantida por sessão (ex.: por cliente/pedido).
            </>,
            <>
              <Term>Transações</Term> e operações atômicas entre filas/tópicos do mesmo namespace.
            </>,
            <>
              <Term>Peek-lock</Term> e agendamento de mensagens.
            </>,
          ]}
        />
      </Section>

      <Section title="Quando usar">
        <P>
          Quando a stack já está na Azure e é preciso mensageria confiável e transacional entre
          serviços, com recursos enterprise prontos e entrega ao menos uma vez (at-least-once).
        </P>
        <Callout variant="info" title="Service Bus x Event Hubs">
          Service Bus é mensageria/comandos. Para streaming de alto volume estilo Kafka na Azure, o
          serviço é o <Term>Event Hubs</Term> — são coisas diferentes e costumam coexistir.
        </Callout>
      </Section>
    </>
  ),

  comparacao: (
    <>
      <Lead>
        A pergunta certa não é “qual é o melhor”, e sim “qual para quê”. Os três resolvem problemas
        diferentes e, em muitas empresas, convivem no mesmo sistema.
      </Lead>

      <Section title="Apache Kafka">
        <Bullets
          items={[
            'Log de eventos: retém, permite replay, muitos consumidores independentes.',
            'Use para: streaming de alto volume, event sourcing, auditoria, analytics.',
            'Custo: maior esforço operacional (ou use um gerenciado, como Confluent / Event Hubs).',
          ]}
        />
      </Section>

      <Section title="RabbitMQ">
        <Bullets
          items={[
            'Filas com roteamento flexível via exchanges.',
            'Use para: comandos/tarefas entre serviços, RPC, volumes baixos a médios.',
            'Limite: sem replay; menor vazão que o Kafka.',
          ]}
        />
      </Section>

      <Section title="Azure Service Bus">
        <Bullets
          items={[
            'Mensageria gerenciada enterprise, nativa da Azure.',
            'Use para: comunicação confiável/transacional entre serviços já na Azure.',
            'Ganho: dead-letter, duplicados, sessões e transações prontos — zero operação.',
          ]}
        />
      </Section>

      <Callout variant="tip" title="Padrão comum: usar juntos">
        RabbitMQ ou Service Bus para comandos e eventos transacionais entre serviços; Kafka (ou Event
        Hubs) como log de eventos para analytics, auditoria e integração entre domínios.
      </Callout>
    </>
  ),

  resiliencia: (
    <>
      <Lead>
        Em mensageria, falhas são rotina: consumidores caem, a rede oscila, mensagens chegam
        duplicadas. Três padrões resolvem a maior parte disso — e costumam andar juntos.
      </Lead>

      <Section title="Idempotência">
        <P>
          Processar a mesma mensagem duas vezes deve ter o mesmo efeito que processá-la uma vez. Isso
          é essencial porque a entrega padrão é <Term>at-least-once</Term> (ao menos uma vez), então
          duplicatas vão acontecer.
        </P>
        <Bullets
          items={[
            'Usar uma chave de idempotência (ex.: ID do evento) e ignorar repetições.',
            'Preferir operações idempotentes por natureza (upsert em vez de insert cego).',
            'Registrar os IDs já processados para detectar reentrega.',
          ]}
        />
      </Section>

      <Section title="Retry e backoff">
        <P>
          Ao falhar, tenta de novo — mas com espera crescente (<Term>backoff exponencial</Term>) e um
          limite de tentativas, para não martelar um sistema que já está em apuros. Um pouco de
          aleatoriedade (jitter) evita que todos tentem ao mesmo tempo.
        </P>
      </Section>

      <Section title="DLQ (Dead Letter Queue)">
        <P>
          A mensagem que falhou em todas as tentativas vai para uma <Term>fila morta</Term>, em vez
          de travar a fila principal. Lá ela pode ser investigada e reprocessada depois.
        </P>
        <Flow
          steps={[
            { title: 'Fila', desc: 'mensagem chega' },
            { title: 'Processa', desc: 'tenta N vezes (backoff)' },
            { title: 'Falhou tudo', desc: 'desiste' },
            { title: 'DLQ', desc: 'isola para análise' },
          ]}
        />
      </Section>

      <Callout variant="tip" title="A receita padrão">
        Entrega at-least-once + idempotência + retry com backoff + DLQ é a combinação clássica de um
        consumidor confiável.
      </Callout>
    </>
  ),

  cdc: (
    <>
      <Lead>
        CDC (Change Data Capture) é capturar as mudanças de um banco de dados (insert, update,
        delete) e publicá-las como eventos — sem precisar alterar a aplicação que escreve nele.
      </Lead>

      <Section title="Como funciona">
        <P>
          Ferramentas como o <Term>Debezium</Term> leem o log de transações do próprio banco (o WAL
          no PostgreSQL, o binlog no MySQL) e emitem um evento para cada mudança, normalmente
          publicando no Kafka.
        </P>
        <Flow
          steps={[
            { title: 'Banco', desc: 'log de transações' },
            { title: 'Debezium', desc: 'lê as mudanças' },
            { title: 'Kafka', desc: 'evento por mudança' },
            { title: 'Consumidores', desc: 'reagem' },
          ]}
        />
      </Section>

      <Section title="Para que serve">
        <Bullets
          items={[
            'Sincronizar dados entre bancos e serviços.',
            'Alimentar índices de busca (Elasticsearch), caches e read models.',
            'Integrar sistemas legados sem tocar no código deles.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Resolve o “dual write”">
        Em vez de gravar no banco e publicar no broker (duas operações que podem falhar em separado e
        deixar os dados inconsistentes), a aplicação grava só no banco e o CDC deriva o evento a
        partir do log — uma fonte da verdade só.
      </Callout>
    </>
  ),

  'consistencia-eventual': (
    <>
      <Lead>
        Em sistemas distribuídos e orientados a eventos, os dados não ficam sincronizados no mesmo
        instante em todo lugar: eles se tornam consistentes <Term>em algum momento</Term>
        (eventualmente), depois que os eventos se propagam.
      </Lead>

      <Section title="Por que acontece">
        <P>
          Ao desacoplar com eventos, cada serviço mantém seu próprio estado e reage no seu ritmo.
          Existe um intervalo entre “o serviço A mudou algo” e “o serviço B ficou sabendo”. Durante
          essa janela, as visões divergem.
        </P>
      </Section>

      <Section title="O trade-off">
        <Compare
          left={{
            title: 'Consistência forte',
            items: [
              'Todos veem o mesmo valor no mesmo instante.',
              'Exige coordenação entre os nós.',
              'Menos disponível e mais difícil de escalar.',
            ],
          }}
          right={{
            title: 'Consistência eventual',
            items: [
              'Aceita um pequeno atraso de propagação.',
              'Alta disponibilidade e escala.',
              'Exige lidar com a janela de inconsistência.',
            ],
          }}
        />
      </Section>

      <Section title="Como conviver">
        <Bullets
          items={[
            'Idempotência, para reprocessar sem estragar nada.',
            'Mensagens e estados versionados, para detectar ordem/atraso.',
            'UI que mostra “processando” em vez de prometer valor imediato.',
            'Saga para transações que cruzam vários serviços.',
          ]}
        />
        <Callout variant="info" title="Não é bug, é escolha">
          A maioria dos sistemas de larga escala troca de propósito a consistência imediata por
          disponibilidade, escala e desacoplamento.
        </Callout>
      </Section>
    </>
  ),
}
