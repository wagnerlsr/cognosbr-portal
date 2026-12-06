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
  Term,
} from '@/components/content/Content'

/** Conteúdo da seção Back-end. Chave = slug do tópico. Texto didático, 3ª pessoa. */
export const backendContent: Record<string, ReactNode> = {
  'java-virtual-threads': (
    <>
      <Lead>
        Virtual threads (Project Loom, estáveis no Java 21) são threads leves gerenciadas pela JVM.
        Permitem milhões de threads concorrentes sem o custo das threads do sistema operacional.
      </Lead>

      <Section title="O problema que resolvem">
        <P>
          O modelo clássico “uma thread por requisição” não escala: threads do SO são caras e, em
          operações de I/O, ficam bloqueadas sem fazer nada. A alternativa era programação reativa —
          escalável, porém complexa e difícil de depurar.
        </P>
        <P>
          Virtual threads trazem a escala <Term>sem</Term> reescrever para o estilo reativo: quando
          uma virtual thread bloqueia em I/O, a JVM a desacopla da thread real (carrier) e aproveita
          para rodar outra. O código continua simples e sequencial.
        </P>
      </Section>

      <Callout variant="info" title="Onde ganha (e onde não)">
        Brilha em alta concorrência de I/O (muitas chamadas a banco, APIs, filas) com código
        legível. Não acelera trabalho de CPU puro — para isso, o limite continua sendo o número de
        núcleos.
      </Callout>
    </>
  ),

  spring: (
    <>
      <Lead>
        Spring Boot 3 é o padrão de fato para back-end em Java: convenção sobre configuração,
        servidor embarcado, injeção de dependência e acesso a dados — tudo pronto para subir rápido.
      </Lead>

      <Section title="Spring Boot">
        <Bullets
          items={[
            'Auto-configuração e “starters” (dependências agrupadas por finalidade).',
            'Injeção de dependência como base de tudo.',
            'Spring Data (repositórios) e Spring Security (autenticação/autorização).',
            'Actuator: health checks e métricas prontos para observabilidade.',
          ]}
        />
      </Section>

      <Section title="Spring Batch">
        <P>
          Framework para processamento em lote robusto. Um <Term>Job</Term> é feito de{' '}
          <Term>Steps</Term>, e cada step processa em blocos (chunks) com um leitor, um processador
          e um escritor:
        </P>
        <Flow
          steps={[
            { title: 'Reader', desc: 'lê os registros' },
            { title: 'Processor', desc: 'transforma' },
            { title: 'Writer', desc: 'grava o bloco' },
          ]}
        />
        <Callout variant="info" title="Por que importa">
          Em volume grande, Batch dá tolerância a falha: reinicia de onde parou, com retry e skip de
          registros ruins. Ideal para extratos, relatórios e conciliações.
        </Callout>
      </Section>
    </>
  ),

  'node-typescript': (
    <>
      <Lead>
        Node.js roda JavaScript no servidor com um modelo single-thread e um <Term>event loop</Term>{' '}
        não-bloqueante — excelente para I/O concorrente. TypeScript adiciona tipagem estática por
        cima.
      </Lead>

      <Section title="O modelo">
        <Bullets
          items={[
            'Event loop: uma thread atende muitas conexões, desde que nada a bloqueie.',
            'async/await para I/O; nunca segurar o loop com trabalho pesado.',
            'Ecossistema npm e frameworks: Express, NestJS, Fastify.',
            'TypeScript pega erros de tipo em tempo de compilação, antes de rodar.',
          ]}
        />
      </Section>

      <Callout variant="warn" title="Limite">
        Trabalho intenso de CPU trava o event loop e derruba a vazão. Nesse caso, use worker threads
        ou mova a tarefa para um serviço dedicado.
      </Callout>
    </>
  ),

  'rails-migracao': (
    <>
      <Lead>
        Ruby on Rails é um framework full-stack muito produtivo (convenção sobre configuração).
        Várias empresas migram de Rails para TypeScript/Node em busca de tipagem, performance e um
        ecossistema único entre front e back.
      </Lead>

      <Section title="Estratégia de migração">
        <P>
          O caminho seguro não é reescrever tudo de uma vez. Define-se a ordem de migração, os
          padrões dos novos serviços e como as duas stacks convivem durante a transição — serviço
          por serviço.
        </P>
        <Callout variant="info" title="Mesmo princípio">
          É o padrão Strangler Fig aplicado a linguagens, detalhado em{' '}
          <Link
            to="/conhecimentos/arquitetura/legados"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            Modernização de legados
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  'apis-rest': (
    <>
      <Lead>
        REST é o estilo dominante de API HTTP: recursos identificados por URL e manipulados por
        verbos (GET, POST, PUT, PATCH, DELETE), de forma stateless (cada requisição é independente).
      </Lead>

      <Section title="Fundamentos">
        <Bullets
          items={[
            'GET, PUT e DELETE são idempotentes; POST normalmente não é.',
            'Status codes dizem o resultado: 2xx sucesso, 4xx erro do cliente, 5xx erro do servidor.',
            'Stateless: o servidor não guarda sessão entre chamadas.',
            'Paginação, filtros e versionamento para APIs que crescem.',
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Bullets
          items={[
            'Contrato explícito com OpenAPI/Swagger.',
            'Erros padronizados e previsíveis.',
            'Segurança: autenticação, autorização e rate limiting.',
            'Idempotency key em POST sensível (ex.: pagamento) para evitar duplicidade.',
          ]}
        />
        <Callout variant="info" title="Alternativas">
          Para contratos fortes entre serviços, gRPC; para o cliente pedir exatamente os campos que
          precisa, GraphQL. REST segue sendo o mais comum e simples.
        </Callout>
      </Section>
    </>
  ),

  camunda: (
    <>
      <Lead>
        Camunda é um motor de orquestração de processos baseado em <Term>BPMN</Term>: você desenha o
        fluxo de negócio em uma notação visual padrão e o engine o executa, coordenando serviços e
        pessoas.
      </Lead>

      <Section title="Como funciona">
        <Flow
          steps={[
            { title: 'Início', desc: 'evento dispara' },
            { title: 'Tarefa de serviço', desc: 'chama um sistema' },
            { title: 'Gateway', desc: 'decisão / caminho' },
            { title: 'Fim', desc: 'processo conclui' },
          ]}
        />
        <Bullets
          items={[
            'BPMN: notação visual que negócio e tecnologia leem igual.',
            'Tarefas de serviço chamam suas APIs; tarefas humanas aguardam uma pessoa.',
            'Timers, compensação e Saga para transações longas.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Quando usar">
        Fluxos longos, com estado, regras e intervenção humana — onde ter o processo visível e
        auditável vale mais que a simplicidade de código solto.
      </Callout>
    </>
  ),

  batch: (
    <>
      <Lead>
        Processamento em lote roda grandes volumes em janelas programadas (em geral à noite), em vez
        de tempo real: extratos, relatórios, conciliações e cobranças.
      </Lead>

      <Section title="Control-M">
        <P>
          É um orquestrador corporativo de jobs: define dependências entre tarefas, horários,
          reexecução, SLAs e monitoramento centralizado — em larga escala, entre vários sistemas.
        </P>
        <Bullets
          items={[
            'Agendamento por dependência (o job B só roda depois do A).',
            'Janela/SLA, reprocessamento e alertas.',
            'Visão centralizada de milhares de jobs.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Divisão de papéis">
        Control-M é o “maestro” que decide quando e em que ordem; uma ferramenta como Spring Batch
        faz o trabalho pesado de cada job.
      </Callout>
    </>
  ),

  'cache-redis': (
    <>
      <Lead>
        Redis é um armazém de dados em memória (chave-valor) usado principalmente como{' '}
        <Term>cache distribuído</Term>, com latência na casa de sub-milissegundos.
      </Lead>

      <Section title="Estratégias de cache">
        <Bullets
          items={[
            <>
              <Term>Cache-aside (lazy):</Term> a aplicação consulta o cache; se não achar, busca no
              banco e popula o cache.
            </>,
            <>
              <Term>Write-through:</Term> escreve no cache e no banco juntos.
            </>,
            <>
              <Term>TTL:</Term> expiração automática para os dados não ficarem velhos para sempre.
            </>,
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <P>
          Invalidação é um dos problemas difíceis da computação: manter cache e banco coerentes
          exige critério. Atenção também ao “stampede” (muitos misses ao mesmo tempo recaindo no
          banco).
        </P>
        <Callout variant="info" title="Além de cache">
          Redis também serve para locks distribuídos, rate limiting e filas simples — mas o uso
          principal é acelerar leitura.
        </Callout>
      </Section>
    </>
  ),

  'padroes-integracao': (
    <>
      <Lead>
        Ao chamar serviços remotos, falhas são esperadas. Alguns padrões evitam que uma falha local
        vire um colapso em cascata.
      </Lead>

      <Section title="Os padrões essenciais">
        <Bullets
          items={[
            <>
              <Term>Timeout:</Term> nunca esperar para sempre por uma resposta.
            </>,
            <>
              <Term>Retry com backoff:</Term> tentar de novo, com espera crescente e um teto.
            </>,
            <>
              <Term>Circuit breaker:</Term> ao detectar muitas falhas, “abre o circuito” e para de
              chamar o serviço problemático por um tempo, falhando rápido.
            </>,
            <>
              <Term>Idempotência:</Term> permitir repetir a chamada sem efeito duplicado.
            </>,
          ]}
        />
        <Flow
          steps={[
            { title: 'Fechado', desc: 'chamadas passam' },
            { title: 'Aberto', desc: 'muitas falhas → rejeita' },
            { title: 'Meio-aberto', desc: 'testa aos poucos' },
            { title: 'Fechado', desc: 'recuperou' },
          ]}
        />
      </Section>

      <Callout variant="info" title="Veja também">
        Idempotência, retry/backoff e DLQ no contexto de mensageria estão em{' '}
        <Link
          to="/conhecimentos/mensageria/resiliencia"
          className="font-medium text-brand-400 hover:text-brand-300"
        >
          Padrões de resiliência
        </Link>
        .
      </Callout>
    </>
  ),

  multithread: (
    <>
      <Lead>
        Multithread é executar vários fluxos ao mesmo tempo no mesmo processo, compartilhando
        memória. Aproveita múltiplos núcleos, mas abre a porta para bugs de concorrência.
      </Lead>

      <Section title="Os perigos clássicos">
        <Bullets
          items={[
            <>
              <Term>Race condition:</Term> duas threads mexem no mesmo dado e o resultado depende da
              ordem.
            </>,
            <>
              <Term>Deadlock:</Term> threads travadas esperando uma à outra para sempre.
            </>,
            <>
              <Term>Visibilidade:</Term> uma thread não enxerga a alteração feita por outra sem a
              devida sincronização.
            </>,
          ]}
        />
      </Section>

      <Callout variant="tip" title="Regra prática">
        Compartilhe o mínimo de estado mutável. Prefira imutabilidade e estruturas thread-safe. No
        Java 21, virtual threads mudam a escala de I/O, mas as regras de concorrência continuam
        valendo.
      </Callout>
    </>
  ),

  'cache-aside': (
    <>
      <Lead>
        Cache-aside (ou <Term>lazy loading</Term>) é o padrão de cache mais comum: a aplicação
        consulta o cache primeiro; se não achar, busca no banco e guarda no cache para a próxima
        vez.
      </Lead>

      <Section title="O fluxo">
        <Flow
          steps={[
            { title: 'Lê do cache', desc: 'tem? (hit)' },
            { title: 'Miss', desc: 'busca no banco' },
            { title: 'Popula o cache', desc: 'com TTL' },
            { title: 'Responde', desc: 'e acelera a próxima' },
          ]}
        />
        <P>
          O cache fica <Term>ao lado</Term> (aside) do banco: quem orquestra é a aplicação, não o
          cache. Resolve o gargalo clássico de um banco bombardeado por consultas repetidas pelos
          mesmos dados — sem trocar o banco nem fazer upgrade de hardware.
        </P>
      </Section>

      <Section title="Invalidação: a parte difícil">
        <P>O dado em cache pode ficar velho quando o banco muda. As duas defesas se somam:</P>
        <Bullets
          items={[
            <>
              <Term>TTL</Term> (expiração por tempo): simples e limita o quão desatualizado o dado
              fica.
            </>,
            <>
              <Term>Invalidação na escrita:</Term> ao atualizar o banco, remove/atualiza a chave no
              cache.
            </>,
            'Atenção ao cache stampede: muitas chaves expirando juntas derrubam o banco de uma vez.',
          ]}
        />
        <Callout variant="warn" title="Trade-off">
          Cache troca consistência imediata por performance. Para dados que podem estar levemente
          desatualizados (catálogo, perfil), é ideal. Para saldo/estoque crítico, cuidado com o que
          se cacheia.
        </Callout>
      </Section>
    </>
  ),

  sse: (
    <>
      <Lead>
        Server-Sent Events (SSE) é um canal <Term>unidirecional</Term> servidor → cliente sobre
        HTTP: o navegador abre uma conexão e o servidor vai <Term>empurrando</Term> eventos conforme
        eles acontecem, sem o cliente ficar perguntando (polling).
      </Lead>

      <Section title="Para que serve">
        <P>
          É o que está por trás da resposta do ChatGPT aparecendo palavra por palavra, de dashboards
          que se atualizam sozinhos e de feeds de status em tempo real. Sempre que o fluxo é{' '}
          <Term>só do servidor para a tela</Term>, SSE resolve com simplicidade.
        </P>
      </Section>

      <Section title="SSE x WebSocket">
        <Compare
          left={{
            title: 'SSE',
            items: [
              'Unidirecional (servidor → cliente).',
              'HTTP puro; reconexão automática no protocolo.',
              'Simples de implementar e passar em proxy/firewall.',
            ],
          }}
          right={{
            title: 'WebSocket',
            items: [
              'Bidirecional (chat, jogos, colaboração).',
              'Protocolo próprio (upgrade da conexão).',
              'Mais poderoso, porém mais complexo de operar.',
            ],
          }}
        />
        <Callout variant="tip" title="Escolha pelo sentido do dado">
          Se o cliente só precisa receber atualizações, SSE costuma ser a escolha mais enxuta.
          WebSocket entra quando o cliente também precisa enviar em tempo real.
        </Callout>
      </Section>

      <Section title="Escalando SSE">
        <P>
          Cada cliente mantém uma conexão aberta. Com muitos serviços e réplicas, usa-se um{' '}
          <Term>Redis</Term> (pub/sub) para distribuir os eventos entre as instâncias, de modo que
          qualquer réplica consiga notificar qualquer cliente conectado a ela.
        </P>
      </Section>
    </>
  ),

  senhas: (
    <>
      <Lead>
        Guardar senha com segurança não é “aplicar um hash”. É usar um <Term>hash de senha</Term>{' '}
        certo, com <Term>sal</Term>, de forma que, mesmo se o banco vazar, quebrar as senhas seja
        inviável.
      </Lead>

      <Section title="A escada do errado ao certo">
        <Bullets
          items={[
            'Texto puro: nunca. Vazou o banco, vazou tudo.',
            'Hash rápido (MD5/SHA-256): quebrável em massa com rainbow tables e GPU.',
            'Hash + sal único por usuário: derruba rainbow tables e impede senhas iguais gerarem o mesmo hash.',
            'Hash lento de senha (bcrypt, scrypt, Argon2): feito de propósito para ser caro de calcular.',
          ]}
        />
      </Section>

      <Section title="Por que “lento” é bom aqui">
        <P>
          Um algoritmo de propósito lento e com custo ajustável torna cada tentativa cara para o
          atacante. O <Term>sal</Term> (valor aleatório por usuário, guardado junto) garante que
          duas senhas iguais virem hashes diferentes. Um <Term>pepper</Term> (segredo fora do banco)
          soma mais uma barreira.
        </P>
        <Flow
          steps={[
            { title: 'Senha', desc: 'do usuário' },
            { title: '+ sal', desc: 'aleatório por conta' },
            { title: 'Argon2/bcrypt', desc: 'hash lento e ajustável' },
            { title: 'Guarda hash+sal', desc: 'nunca a senha' },
          ]}
        />
      </Section>

      <Callout variant="tip" title="Regra prática">
        Use a função de hash de senha da plataforma (Argon2id ou bcrypt), com sal por usuário e
        custo calibrado. Nunca invente criptografia própria, e nunca use hash de propósito rápido
        para senha.
      </Callout>
    </>
  ),
}
