import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import {
  Bullets,
  Callout,
  Compare,
  Flow,
  Lead,
  P,
  Section,
  Switcher,
  Term,
} from '@/components/content/Content'
import { DEdge, DNode, DText, Diagram } from '@/components/content/Diagram'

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
        <P>
          O <Term>broker</Term> é a peça central: recebe os eventos dos produtores e entrega aos
          consumidores interessados. Um evento publicado uma vez chega a vários consumidores, e cada
          um reage à sua maneira (<Term>pub/sub</Term>) — ninguém fala direto com ninguém.
        </P>
        <Diagram
          viewBox="0 0 560 240"
          label="Pub/sub: um produtor publica no broker e vários consumidores reagem, cada um à sua maneira"
          caption="Um evento publicado uma vez chega a vários consumidores. Adicionar um novo interessado é só assinar o evento."
        >
          <DNode x={16} y={92} w={120} title="Producer" sub="publica evento" />
          <DNode x={210} y={90} w={130} h={56} tone="brand" title="Broker" sub="Kafka/Rabbit/SB" />
          <DNode x={410} y={14} w={140} title="Inventory" sub="reserva" />
          <DNode x={410} y={92} w={140} title="Email" sub="notifica" />
          <DNode x={410} y={170} w={140} title="Analytics" sub="registra" />
          <DEdge d="M136,118 L210,118" label="pedido criado" labelX={173} labelY={110} />
          <DEdge d="M340,108 L410,46" />
          <DEdge d="M340,118 L410,118" />
          <DEdge d="M340,128 L410,196" />
        </Diagram>
      </Section>

      <Section title="Pub/Sub e padrões de evento">
        <P>
          No modelo <Term>publish/subscribe</Term>, um mesmo evento chega a vários assinantes, e
          cada um reage à sua maneira — é o padrão{' '}
          <Link
            to="/conhecimentos/padroes/observer"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            Observer
          </Link>{' '}
          levado para fora do processo. O que o evento carrega define o subtipo:
        </P>
        <Bullets
          items={[
            <>
              <Term>Event notification:</Term> um sinal fino (“pedido 123 criado”); quem precisa de
              detalhes vai buscar na origem.
            </>,
            <>
              <Term>Event-carried state transfer:</Term> o evento já carrega os dados necessários, e
              o consumidor não precisa consultar o serviço de origem.
            </>,
            <>
              <Term>Event sourcing:</Term> o estado é guardado como a sequência de todos os eventos;
              o estado atual é reconstruído “reexecutando” o histórico.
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
        RabbitMQ é um message broker de <Term>filas</Term> tradicional — forte em roteamento
        flexível e na comunicação entre serviços (comandos e tarefas), com confirmação de entrega.
      </Lead>

      <Section title="Como funciona">
        <P>
          O produtor não escreve direto na fila: ele publica em uma <Term>exchange</Term>, que
          aplica uma regra de roteamento e decide em quais filas a mensagem entra.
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
          Consumiu e confirmou, a mensagem acabou. Para reler o histórico de eventos, o caso é
          Kafka.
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
        RabbitMQ ou Service Bus para comandos e eventos transacionais entre serviços; Kafka (ou
        Event Hubs) como log de eventos para analytics, auditoria e integração entre domínios.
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
          Processar a mesma mensagem duas vezes deve ter o mesmo efeito que processá-la uma vez.
          Isso é essencial porque a entrega padrão é <Term>at-least-once</Term> (ao menos uma vez),
          então duplicatas vão acontecer.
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
          Ao falhar, tenta de novo — mas com espera crescente (<Term>backoff exponencial</Term>) e
          um limite de tentativas, para não martelar um sistema que já está em apuros. Um pouco de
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
        Em vez de gravar no banco e publicar no broker (duas operações que podem falhar em separado
        e deixar os dados inconsistentes), a aplicação grava só no banco e o CDC deriva o evento a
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

  cqrs: (
    <>
      <Lead>
        CQRS (<Term>Command Query Responsibility Segregation</Term>) separa o caminho de{' '}
        <Term>escrita</Term> do caminho de <Term>leitura</Term> — não só em bancos diferentes, mas
        em modelos e até serviços diferentes — para que cada lado seja otimizado para o que faz.
      </Lead>

      <Section title="O problema que ele resolve">
        <P>
          Muitos sistemas têm <Term>assimetria</Term>: muito mais leituras do que escritas, e
          leituras bem mais caras (um clique numa tela de produto agrega dezenas de tabelas). Jogar
          tudo no mesmo banco faz leitura e escrita competirem por recurso, e otimizar um lado
          (índices) penaliza o outro.
        </P>
        <Bullets
          items={[
            'Assimetria: leituras desproporcionalmente maiores que escritas.',
            'Custo desbalanceado: consultas com muitos joins travam o banco.',
            'Índice acelera a leitura, mas pesa cada escrita.',
            'Relatórios pesados (BI) competindo com o tráfego normal.',
          ]}
        />
      </Section>

      <Section title="Read replica não é CQRS">
        <P>
          Separar leitura e escrita só no nível do banco (réplicas) ajuda, mas não muda o fato de
          que as queries continuam lentas por natureza. CQRS vai além: separa a arquitetura inteira
          e permite um <Term>modelo de leitura diferente</Term> do de escrita.
        </P>
        <Flow
          steps={[
            { title: 'Comandos', desc: 'escrevem no banco fonte' },
            { title: 'Fonte da verdade', desc: 'ex.: PostgreSQL' },
            { title: 'Sincronização', desc: 'CDC / eventos' },
            { title: 'Modelo de leitura', desc: 'desnormalizado (Mongo, Elastic, Redis)' },
          ]}
        />
      </Section>

      <Section title="Como os dados chegam ao lado de leitura">
        <P>
          O banco de escrita é a <Term>fonte da verdade</Term>. O modelo de leitura é derivado dele
          — e pode ser descartado e reconstruído a qualquer momento. A sincronização costuma usar{' '}
          <Term>CDC</Term> (Debezium lendo o log) ou eventos publicados via{' '}
          <Term>Transactional Outbox</Term>, consumidos por um worker que grava no banco de leitura
          no formato ideal (desnormalizado).
        </P>
      </Section>

      <Section title="Cuidados">
        <Bullets
          items={[
            'Consistência eventual: o lado de leitura fica atrás por alguns instantes.',
            'Validação de regra de negócio sempre contra a fonte da verdade, nunca contra o read model.',
            'Não precisa valer para o sistema todo — aplique só onde há o problema.',
          ]}
        />
        <Callout variant="warn" title="Complexidade tem preço">
          CQRS resolve assimetria e performance de leitura, mas adiciona sincronização, mais um
          banco e consistência eventual. Use pontualmente, não como padrão global.
        </Callout>
      </Section>
    </>
  ),

  'event-sourcing': (
    <>
      <Lead>
        Event sourcing guarda o estado como a <Term>sequência de eventos imutáveis</Term> que
        aconteceram — em vez de sobrescrever o valor atual. O estado “agora” é derivado reexecutando
        o histórico.
      </Lead>

      <Section title="CRUD x eventos">
        <Compare
          left={{
            title: 'CRUD tradicional',
            items: [
              'Um UPDATE sobrescreve o estado anterior.',
              'A história se perde: só sobra o valor final.',
              'Reconstruir “como chegou aqui” exige tabelas extras e joins.',
            ],
          }}
          right={{
            title: 'Event sourcing',
            items: [
              'Cada mudança é um fato novo, anexado ao log.',
              'Nada é apagado: a linha do tempo fica inteira.',
              'O estado atual é o resultado de aplicar todos os eventos.',
            ],
          }}
        />
        <P>
          Pense num <Term>extrato bancário</Term>: não existe “campo saldo” que se reescreve — o
          saldo é o reflexo de todos os lançamentos. É exatamente essa a ideia.
        </P>
      </Section>

      <Section title="As peças">
        <Bullets
          items={[
            <>
              <Term>Eventos:</Term> fatos imutáveis (“conta aberta”, “depósito feito”), gravados num
              event store (EventStoreDB, ou Kafka usado como log).
            </>,
            <>
              <Term>Projections:</Term> consumidores que leem os eventos e montam visões amigáveis
              de leitura (casa bem com CQRS).
            </>,
            <>
              <Term>Snapshots:</Term> fotografias do estado a cada N eventos, para não reprocessar o
              histórico inteiro a cada consulta.
            </>,
          ]}
        />
        <Flow
          steps={[
            { title: 'Comando', desc: 'gera um evento' },
            { title: 'Event store', desc: 'anexa ao stream' },
            { title: 'Projection', desc: 'monta a visão de leitura' },
            { title: 'Snapshot', desc: 'consolida de tempos em tempos' },
          ]}
        />
      </Section>

      <Section title="O que isso desbloqueia">
        <Bullets
          items={[
            <>
              <Term>Event replay / time travel:</Term> voltar no tempo, recalcular e corrigir (ex.:
              estornar uma cobrança indevida a todos os clientes afetados).
            </>,
            'Auditoria completa de graça: todo fato está registrado.',
            'Múltiplas projeções do mesmo histórico (tela do usuário, BI, busca).',
          ]}
        />
        <Callout variant="warn" title="Não é para tudo">
          É um paradigma diferente, com consistência eventual e mais complexidade. Brilha em
          domínios que precisam de histórico e auditoria (financeiro, pedidos, preços) — não para um
          CRUD comum.
        </Callout>
      </Section>
    </>
  ),

  saga: (
    <>
      <Lead>
        Numa arquitetura distribuída, uma operação de negócio (ex.: checkout) cruza vários serviços,
        cada um com seu banco. Sem transação ACID global, o padrão <Term>Saga</Term> coordena esses
        passos e <Term>compensa</Term> os já feitos quando algo falha.
      </Lead>

      <Section title="Por que não dá um rollback simples">
        <P>
          No monolito, tudo acontece numa transação só (ou tudo, ou nada). Distribuído, cada passo
          já foi <Term>confirmado</Term> em outro banco — não há como “desfazer”. A saída é emitir
          uma <Term>ação compensatória</Term> para cada passo que precisa ser revertido (repor o
          estoque, cancelar o pedido, estornar o pagamento).
        </P>
      </Section>

      <Section title="Orquestração x coreografia">
        <P>
          São os dois jeitos de coordenar os passos de uma saga. Clique para ver o fluxo, as
          características e os riscos de cada um.
        </P>
        <Switcher
          options={[
            {
              key: 'orquestracao',
              label: 'Orquestração',
              sub: 'um maestro central comanda os passos',
              content: (
                <>
                  <P>
                    Um <Term>orquestrador</Term> central conhece a saga inteira: ele chama cada
                    serviço na ordem, decide o próximo passo pela resposta e, se algo falha, dispara
                    as <Term>compensações</Term> dos passos já feitos. A lógica do fluxo fica num
                    lugar só.
                  </P>
                  <Diagram
                    viewBox="0 0 520 300"
                    label="Saga por orquestração: um orquestrador central comanda pedido, estoque, pagamento e nota fiscal"
                    caption="O orquestrador comanda cada passo e dispara as compensações quando algo falha."
                  >
                    <DNode
                      x={16}
                      y={116}
                      w={150}
                      h={66}
                      tone="brand"
                      title="Orchestrator"
                      sub="comanda e compensa"
                    />
                    <DNode x={330} y={14} w={174} title="Order" sub="compensável" />
                    <DNode x={330} y={86} w={174} title="Inventory" sub="compensável" />
                    <DNode x={330} y={158} w={174} tone="accent" title="Payment" sub="pivô" />
                    <DNode x={330} y={230} w={174} title="Invoice" sub="retryable" />
                    <DEdge d="M166,149 Q 250,37 330,37" />
                    <DEdge d="M166,149 Q 250,109 330,109" />
                    <DEdge d="M166,149 Q 250,181 330,181" />
                    <DEdge d="M166,149 Q 250,253 330,253" />
                  </Diagram>
                  <Bullets
                    items={[
                      'Fluxo explícito num lugar só: fácil de rastrear, testar e observar.',
                      'Dá para ver em que passo a saga está e reprocessar a partir dele.',
                      <>
                        Motores prontos: <Term>Temporal</Term>, <Term>Camunda</Term>, Netflix
                        Conductor, AWS Step Functions.
                      </>,
                    ]}
                  />
                  <Callout variant="warn" title="Riscos">
                    O orquestrador é um ponto central de coordenação (ponto único de falha se mal
                    cuidado) e tende a concentrar regra de negócio — pode virar um{' '}
                    <Term>“God service”</Term> acoplado a todo mundo.
                  </Callout>
                </>
              ),
            },
            {
              key: 'coreografia',
              label: 'Coreografia',
              sub: 'sem maestro: cada serviço reage a eventos',
              content: (
                <>
                  <P>
                    Não existe maestro. Os serviços conversam através de um{' '}
                    <Term>broker de eventos</Term> (ex.: Kafka): cada um <Term>publica</Term> o que
                    aconteceu e <Term>consome</Term> só os eventos que lhe interessam. Ninguém chama
                    ninguém diretamente — o broker é o ponto de encontro.
                  </P>
                  <Diagram
                    viewBox="0 0 560 360"
                    label="Saga por coreografia: serviços publicam e consomem eventos de um broker central (Kafka)"
                    caption="Cada serviço publica e consome eventos do broker. Quem tem interesse num evento reage a ele — sem ordem fixa nem chamada direta."
                  >
                    <DNode
                      x={210}
                      y={150}
                      w={140}
                      h={56}
                      tone="brand"
                      title="Kafka"
                      sub="broker de eventos"
                    />
                    <DNode x={20} y={40} w={120} title="Order" />
                    <DNode x={420} y={40} w={120} title="Payment" />
                    <DNode x={20} y={270} w={120} title="Inventory" />
                    <DNode x={420} y={270} w={120} title="Invoice" />
                    <DNode x={230} y={300} w={100} title="Notification" />
                    <DEdge d="M138,80 L212,152" dashed biDir />
                    <DEdge d="M432,80 L348,152" dashed biDir />
                    <DEdge d="M138,286 L212,204" dashed biDir />
                    <DEdge d="M432,286 L348,204" dashed biDir />
                    <DEdge d="M282,300 L282,208" dashed biDir />
                  </Diagram>
                  <Bullets
                    items={[
                      'Baixo acoplamento: cada serviço só conhece os eventos que consome e produz, não os outros serviços.',
                      'A arquitetura não para se um serviço cai — os eventos ficam no broker e ele reage quando voltar.',
                      'Adicionar um novo interessado é só assinar o evento — ninguém mais muda.',
                    ]}
                  />
                  <Callout variant="warn" title="Riscos">
                    <p>
                      A saga fica <Term>implícita</Term>, espalhada entre os serviços: ninguém vê o
                      fluxo inteiro num lugar. Exige boa documentação e rastreamento (ex.:{' '}
                      <Term>correlation id</Term>) para depurar e saber onde a saga travou.
                    </p>
                    <p className="mt-2">
                      E, como tudo roda por eventos, aparecem os problemas clássicos de mensageria:
                      gravar no banco <em>e</em> publicar o evento sem inconsistência (o{' '}
                      <Link
                        to="/conhecimentos/arquitetura/dual-write"
                        className="font-medium text-brand-400 hover:text-brand-300"
                      >
                        dual write
                      </Link>
                      ) e conviver com a{' '}
                      <Link
                        to="/conhecimentos/mensageria/consistencia-eventual"
                        className="font-medium text-brand-400 hover:text-brand-300"
                      >
                        consistência eventual
                      </Link>
                      .
                    </p>
                  </Callout>
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Os três tipos de transação">
        <P>
          O detalhe que separa quem só decorou o nome de quem entende o padrão: nem tudo pode ser
          compensado.
        </P>
        <Bullets
          items={[
            <>
              <Term>Compensável:</Term> antes do ponto de não retorno; pode ser revertida (criar
              pedido, reservar estoque).
            </>,
            <>
              <Term>Pivô:</Term> o ponto sem volta; se passou daqui, a saga tem que ir até o fim (o
              pagamento aprovado).
            </>,
            <>
              <Term>Retryable:</Term> depois do pivô; se falhar, tenta de novo (ou resolve manual),
              mas não desfaz a saga (emitir nota fiscal, notificar).
            </>,
          ]}
        />
        <Diagram
          viewBox="0 0 560 150"
          label="Linha do tempo do checkout: trechos compensável, pivô e retryable"
          caption="Antes do pivô, dá para compensar; passou do pagamento, a saga vai até o fim (retenta)."
        >
          <DText x={140} y={20} muted>
            ↩ pode compensar
          </DText>
          <DText x={444} y={20} muted>
            ↻ só retenta
          </DText>
          <DNode x={12} y={40} w={250} tone="brand" title="Compensável" sub="Order · Inventory" />
          <DNode x={270} y={40} w={70} h={48} tone="accent" title="Pivô" sub="Payment" />
          <DNode x={348} y={40} w={200} title="Retryable" sub="Invoice · Notification" />
          <DEdge d="M250,96 L20,96" muted />
          <DEdge d="M358,96 L540,96" muted />
        </Diagram>
      </Section>

      <Section title="O mesmo padrão, outro domínio">
        <P>
          O exemplo de checkout é o mais conhecido, mas a Saga é o mesmo molde para qualquer
          operação que cruza serviços. Na CognosBR, por exemplo, aplicamos isso em{' '}
          <Term>educação</Term>: a <Term>matrícula</Term> numa oferta de curso passa por inscrição,
          reserva de vaga, pagamento/convênio e emissão do contrato — troca o produto, o fluxo é o
          mesmo.
        </P>
        <Compare
          left={{
            title: 'E-commerce (checkout)',
            items: [
              'Criar pedido — compensável',
              'Reservar estoque — compensável',
              'Cobrar pagamento — pivô',
              'Emitir nota fiscal / notificar — retryable',
            ],
          }}
          right={{
            title: 'Educação (matrícula)',
            items: [
              'Criar inscrição — compensável',
              'Reservar vaga na oferta — compensável',
              'Processar pagamento / convênio — pivô',
              'Emitir contrato / confirmar matrícula — retryable',
            ],
          }}
        />
        <Callout variant="tip" title="A compensação muda de nome, não de ideia">
          Falhou depois de reservar a vaga? Libera a vaga e cancela a inscrição — o mesmo que repor
          o estoque e cancelar o pedido. Passou do pagamento, a matrícula vai até o fim (reemite o
          contrato se preciso), igual à nota fiscal no checkout.
        </Callout>
      </Section>
    </>
  ),
}
