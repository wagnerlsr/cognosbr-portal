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
import { DEdge, DNode, DText, Diagram } from '@/components/content/Diagram'

/**
 * Conteúdo da seção Arquitetura & System Design. Chave = slug do tópico.
 * Texto didático, em terceira pessoa.
 */
export const arquiteturaContent: Record<string, ReactNode> = {
  'sistemas-distribuidos': (
    <>
      <Lead>
        Um sistema distribuído é um conjunto de máquinas que cooperam como se fossem uma só.
        Ganha-se escala e resiliência, mas a rede e a <Term>falha parcial</Term> mudam todas as
        regras do jogo.
      </Lead>

      <Section title="As falácias da computação distribuída">
        <P>
          São oito suposições erradas que todo mundo faz cedo ou tarde — e cada uma vira um bug em
          produção:
        </P>
        <Bullets
          items={[
            'A rede é confiável — não é; pacotes se perdem.',
            'A latência é zero — chamadas remotas custam tempo.',
            'A banda é infinita — payloads grandes doem.',
            'A rede é segura — precisa de defesa em cada ponto.',
            'A topologia não muda — nós entram e saem o tempo todo.',
            'Há um só administrador, custo de transporte zero e rede homogênea — nenhum é verdade.',
          ]}
        />
      </Section>

      <Section title="Teorema CAP">
        <P>
          Em uma partição de rede (quando parte dos nós não se enxerga), é preciso escolher entre
          consistência e disponibilidade — tolerância a partição não é opcional em algo distribuído.
        </P>
        <Compare
          left={{
            title: 'CP — prioriza consistência',
            items: [
              'Recusa responder se não puder garantir o dado atual.',
              'Prefere erro a devolver valor errado.',
              'Ex.: bancos que exigem quórum.',
            ],
          }}
          right={{
            title: 'AP — prioriza disponibilidade',
            items: [
              'Responde sempre, mesmo com dado possivelmente velho.',
              'Reconcilia depois que a partição passa.',
              'Ex.: caches e stores eventualmente consistentes.',
            ],
          }}
        />
      </Section>

      <Section title="Falha parcial">
        <P>
          Diferente de um monólito (que está de pé ou caído), aqui uma parte pode falhar enquanto o
          resto segue. Por isso timeouts, retry com backoff, circuit breaker e idempotência não são
          luxo — são o básico de sobrevivência.
        </P>
        <Callout variant="info" title="A ideia central">
          Quase todo system design distribuído é, no fundo, gerenciar a incerteza da rede e a falha
          parcial.
        </Callout>
      </Section>
    </>
  ),

  'dual-write': (
    <>
      <Lead>
        O dual write problem aparece quando uma operação precisa gravar em <Term>dois lugares</Term>{' '}
        (por exemplo, o banco de dados e um broker de eventos) sem uma transação que cubra os dois.
        Se um lado falha e o outro não, os dados ficam inconsistentes.
      </Lead>

      <Section title="O problema">
        <Flow
          steps={[
            { title: 'App', desc: 'processa a operação' },
            { title: 'Banco', desc: 'grava ✓' },
            { title: 'Broker', desc: 'publica evento ✗' },
            { title: 'Divergência', desc: 'banco ≠ eventos' },
          ]}
        />
        <P>
          Não existe transação ACID que englobe, ao mesmo tempo, o PostgreSQL e o Kafka. Então
          gravar nos dois “na mão” é uma aposta: qualquer falha entre as duas escritas deixa o
          sistema torto.
        </P>
      </Section>

      <Section title="Soluções">
        <P>
          A saída é ter <Term>uma só escrita transacional</Term> e derivar o evento dela. O{' '}
          <Term>Transactional Outbox</Term> grava o dado e o evento na mesma transação; um relay (ou{' '}
          <Link
            to="/conhecimentos/mensageria/cdc"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            CDC
          </Link>
          ) lê a outbox e publica.
        </P>
        <Diagram
          viewBox="0 0 570 210"
          label="Transactional Outbox: dado e evento gravados na mesma transação; um relay lê a outbox e publica no broker"
          caption="O dado e o evento vão na MESMA transação (atômico). Um relay/CDC lê a outbox e publica — uma escrita, uma fonte da verdade."
        >
          <rect
            x={150}
            y={24}
            width={210}
            height={168}
            rx={12}
            strokeWidth={1.5}
            className="fill-none stroke-white/15 [stroke-dasharray:6_4]"
          />
          <DNode x={16} y={96} w={100} tone="brand" title="App" />
          <DNode x={168} y={54} w={174} title="Orders" sub="dado (DB)" />
          <DNode x={168} y={120} w={174} tone="accent" title="Outbox" sub="evento pendente" />
          <DNode x={410} y={52} w={140} title="Relay / CDC" sub="lê a outbox" />
          <DNode x={410} y={128} w={140} tone="brand" title="Broker" sub="Kafka" />
          <DText x={255} y={42}>
            1 transação (commit atômico)
          </DText>
          <DEdge
            d="M116,112 L168,80"
            label="grava dado + evento"
            labelX={120}
            labelY={96}
            anchor="start"
          />
          <DEdge d="M342,138 L410,86" dashed label="lê" labelX={360} labelY={104} anchor="start" />
          <DEdge d="M480,98 L480,128" label="publica" labelX={488} labelY={116} anchor="start" />
        </Diagram>
        <Bullets
          items={[
            <>
              <Term>Outbox pattern:</Term> grava o evento numa tabela “outbox” na mesma transação do
              dado; um processo (ou CDC) lê a outbox e publica.
            </>,
            <>
              <Term>CDC (Debezium):</Term> lê o log de transações do banco e emite os eventos.
            </>,
            <>
              <Term>Event sourcing:</Term> o próprio evento é a fonte da verdade.
            </>,
          ]}
        />
      </Section>

      <Callout variant="tip" title="Regra de ouro">
        Uma transação, uma fonte da verdade. Grave em um lugar só e derive todo o resto a partir
        dele.
      </Callout>
    </>
  ),

  'consistencia-eventual': (
    <>
      <Lead>
        No contexto de system design, a consistência eventual é a consequência direta de escolher{' '}
        <Term>disponibilidade</Term> no teorema CAP: os dados não ficam iguais no mesmo instante em
        todos os nós — ficam consistentes depois que as mudanças se propagam.
      </Lead>

      <Section title="O trade-off, resumido">
        <P>
          Consistência forte exige coordenação e sacrifica disponibilidade e escala. A eventual
          aceita uma pequena janela de divergência em troca de responder sempre e escalar bem. A
          maioria dos sistemas de grande porte escolhe a segunda — de propósito.
        </P>
      </Section>

      <Callout variant="info" title="Aprofundamento">
        Como conviver com isso na prática (idempotência, versionamento, Saga, UI de “processando”)
        está detalhado na página{' '}
        <Link
          to="/conhecimentos/mensageria/consistencia-eventual"
          className="font-medium text-brand-400 hover:text-brand-300"
        >
          Consistência eventual (Mensageria)
        </Link>
        .
      </Callout>
    </>
  ),

  'causa-raiz': (
    <>
      <Lead>
        Análise de causa raiz (RCA) é descobrir o que realmente originou um incidente — não só
        apagar o fogo — para que ele não se repita.
      </Lead>

      <Section title="Técnicas comuns">
        <Bullets
          items={[
            <>
              <Term>5 Porquês:</Term> perguntar “por quê” sucessivamente até chegar na origem, não
              no sintoma.
            </>,
            <>
              <Term>Ishikawa (espinha de peixe):</Term> mapear categorias de causa possíveis.
            </>,
            <>
              <Term>Correlação por observabilidade:</Term> cruzar logs, métricas e traces no tempo
              do incidente.
            </>,
            'Reconstruir a linha do tempo: o que aconteceu, em que ordem.',
          ]}
        />
      </Section>

      <Section title="Postmortem">
        <P>
          O resultado vira um postmortem <Term>sem culpados</Term> (blameless): o que aconteceu, o
          impacto, a linha do tempo, a causa raiz e — o mais importante — as ações preventivas. A
          meta é aprender, não punir.
        </P>
        <Callout variant="info" title="Em sistemas distribuídos">
          A causa raramente é um ponto único. Costuma ser uma cadeia: um timeout, somado a um retry
          sem backoff, somado a uma fila enchendo — cada um inofensivo sozinho.
        </Callout>
      </Section>
    </>
  ),

  legados: (
    <>
      <Lead>
        Modernizar um sistema legado é evoluir algo antigo e crítico sem parar o negócio. Reescrever
        tudo de uma vez (big bang) quase sempre é a rota mais arriscada.
      </Lead>

      <Section title="Strangler Fig (figueira estranguladora)">
        <P>
          O padrão mais usado: colocar o novo sistema ao redor do velho e migrar função por função,
          até o legado poder ser desligado — como a figueira que cresce em volta da árvore e aos
          poucos a substitui.
        </P>
        <Flow
          steps={[
            { title: 'Fachada', desc: 'intercepta as chamadas' },
            { title: 'Migra', desc: 'uma função para o novo' },
            { title: 'Repete', desc: 'fatia por fatia' },
            { title: 'Desliga', desc: 'o legado sai de cena' },
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Bullets
          items={[
            'Cobrir o comportamento atual com testes (characterization tests) antes de mexer.',
            'Fatias pequenas e reversíveis, não um salto único.',
            'Anticorruption layer: uma camada que traduz entre o novo e o velho, isolando a bagunça.',
            'Medir antes e depois para provar o ganho.',
          ]}
        />
        <Callout variant="warn" title="O erro clássico">
          A reescrita big bang é uma das formas mais comuns de um projeto de modernização fracassar.
        </Callout>
      </Section>
    </>
  ),

  adrs: (
    <>
      <Lead>
        ADR (Architecture Decision Record) é um registro curto de uma decisão arquitetural
        importante: por que foi tomada, que alternativas existiam e quais as consequências.
      </Lead>

      <Section title="Anatomia de um ADR">
        <Bullets
          items={[
            <>
              <Term>Título e status:</Term> proposto, aceito, substituído (superseded).
            </>,
            <>
              <Term>Contexto:</Term> o problema e as forças em jogo.
            </>,
            <>
              <Term>Decisão:</Term> o que foi escolhido, de forma clara.
            </>,
            <>
              <Term>Consequências:</Term> o que vem junto — o bom e o ruim.
            </>,
          ]}
        />
      </Section>

      <Section title="Por que importa">
        <P>
          O ADR guarda o <Term>porquê</Term> das decisões. Quem entra no time entende o raciocínio
          sem arqueologia, e decisões antigas podem ser revisadas sem perder o histórico. Fica
          versionado junto do código (em geral, markdown no próprio repositório).
        </P>
        <Callout variant="info" title="O valor real">
          Não é ter um documento bonito — é registrar o motivo antes que ele se perca na memória das
          pessoas.
        </Callout>
      </Section>
    </>
  ),

  'code-smells': (
    <>
      <Lead>
        Code smell é um sinal na superfície do código que sugere um problema mais profundo de
        design. Não é um bug — o programa funciona — mas dificulta entender, manter e evoluir.
      </Lead>

      <Section title="Exemplos clássicos">
        <Bullets
          items={[
            <>
              <Term>Feature envy:</Term> um método mexe mais nos dados de outra classe do que nos da
              própria. A cura: mover o comportamento para onde estão os dados.
            </>,
            <>
              <Term>Long method / God class:</Term> funções ou classes que fazem coisa demais.
            </>,
            <>
              <Term>Shotgun surgery:</Term> uma mudança simples obriga editar muitos arquivos.
            </>,
            <>
              <Term>Duplicated code</Term> e{' '}
              <Link
                to="/conhecimentos/boas-praticas/tipos-primitivos"
                className="font-medium text-brand-400 hover:text-brand-300"
              >
                primitive obsession
              </Link>{' '}
              (tudo é string/int em vez de tipos de domínio).
            </>,
          ]}
        />
      </Section>

      <Section title="O que fazer">
        <P>
          Refatorar: melhorar a estrutura sem mudar o comportamento, sempre apoiado em testes.
          Ferramentas de análise estática (SonarQube, linters) ajudam a detectar os smells cedo.
        </P>
        <Callout variant="warn" title="Bom senso">
          Smell é pista, não sentença. Avalie o contexto — nem todo “cheiro” precisa virar
          refatoração agora. Smells ignorados por tempo demais viram{' '}
          <Link
            to="/conhecimentos/boas-praticas/codigo-apodrecendo"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            código apodrecendo
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  testes: (
    <>
      <Lead>
        Testes automatizados dão segurança para mudar o código sem medo. A estratégia clássica é a{' '}
        <Term>pirâmide de testes</Term>: muita base rápida, pouco topo lento.
      </Lead>

      <Section title="A pirâmide">
        <Bullets
          items={[
            <>
              <Term>Unidade (muitos):</Term> rápidos e isolados, testam uma peça por vez.
            </>,
            <>
              <Term>Integração (alguns):</Term> várias peças juntas, com banco/broker reais.
            </>,
            <>
              <Term>Ponta a ponta (poucos):</Term> o fluxo completo pelo sistema; valiosos, porém
              lentos e frágeis.
            </>,
          ]}
        />
      </Section>

      <Section title="Ferramentas (mundo Java)">
        <Bullets
          items={[
            <>
              <Term>JUnit:</Term> base dos testes de unidade.
            </>,
            <>
              <Term>Testcontainers:</Term> sobe dependências reais (PostgreSQL, Kafka) em Docker
              para testes de integração confiáveis.
            </>,
            <>
              <Term>JMeter:</Term> testes de carga e performance.
            </>,
          ]}
        />
        <Callout variant="tip" title="Princípio">
          Teste comportamento, não implementação. E integração com dependência real pega bugs que o
          mock esconde.
        </Callout>
      </Section>
    </>
  ),

  sonarqube: (
    <>
      <Lead>
        SonarQube é uma ferramenta de <Term>análise estática</Term>: examina o código sem executá-lo
        e aponta bugs, vulnerabilidades, code smells e cobertura de testes.
      </Lead>

      <Section title="O que ele mede">
        <Bullets
          items={[
            'Bugs e vulnerabilidades de segurança.',
            'Code smells e dívida técnica estimada.',
            'Cobertura de testes e duplicação de código.',
          ]}
        />
      </Section>

      <Section title="Quality Gate">
        <P>
          É um conjunto de critérios que o código precisa passar (por exemplo: cobertura acima de um
          mínimo, zero vulnerabilidades novas). Integrado ao CI/CD, ele barra o merge ou o deploy
          quando a qualidade cai.
        </P>
        <Callout variant="info" title="Clean as you code">
          A filosofia é focar no código novo limpo: não exige consertar todo o legado de uma vez,
          mas impede que a dívida cresça.
        </Callout>
      </Section>
    </>
  ),

  'monolito-first': (
    <>
      <Lead>
        Microsserviço é ferramenta, não objetivo. Começar um projeto já quebrado em muitos serviços
        quase sempre dá errado — a abordagem madura é <Term>monolito modular primeiro</Term> e
        extrair serviços só quando (e se) houver necessidade real.
      </Lead>

      <Section title="Por que não começar com microsserviços">
        <Bullets
          items={[
            'Complexidade explode no dia 1: mensageria, CI/CD por serviço, observabilidade, um banco por serviço.',
            'No início o domínio ainda está sendo descoberto; você modela fronteiras erradas e refatora tudo depois.',
            'Microsserviço serve para escalar times e sistemas grandes — não um projeto de 5 serviços com um time só.',
          ]}
        />
        <P>
          Martin Fowler resume no princípio <Term>monolith first</Term>: quase toda história de
          sucesso com microsserviços começou num monolito que cresceu e foi dividido; quase todo
          sistema que já nasceu em microsserviços teve problemas sérios.
        </P>
      </Section>

      <Section title="Monolito modular (não o “big ball of mud”)">
        <P>
          A alternativa não é o monolito bagunçado e acoplado. É um bloco único, mas organizado em{' '}
          <Term>módulos</Term> bem definidos — cada um com suas entidades, regras e até seu schema,
          mesmo compartilhando a conexão. Na prática, é <Term>DDD</Term> (contextos delimitados)
          somado a Clean Architecture (camadas).
        </P>
        <Flow
          steps={[
            { title: 'Monolito modular', desc: 'módulos bem definidos' },
            { title: 'Domínio maduro', desc: 'fronteiras claras (DDD)' },
            { title: 'Necessidade real', desc: 'escala de time/carga' },
            { title: 'Strangler', desc: 'extrai o módulo para serviço' },
          ]}
        />
      </Section>

      <Section title="O papel do DDD">
        <P>
          Domain-Driven Design não é arquitetura nem estrutura de pastas: é colocar o{' '}
          <Term>domínio do negócio</Term> no centro. Ele ajuda a identificar os{' '}
          <Term>bounded contexts</Term> — e é olhando para esses contextos já claros que você decide
          o que virar serviço. Antes disso, não há informação suficiente para acertar os cortes.
        </P>
        <Callout variant="tip" title="A regra prática">
          Monolito modular bem feito atende a esmagadora maioria dos casos. Só estrangule para
          microsserviços quando enxergar os contextos com clareza e tiver necessidade grave — de
          escala de carga ou de dividir muitos times.
        </Callout>
      </Section>
    </>
  ),

  ddd: (
    <>
      <Lead>
        <Term>Domain-Driven Design</Term> é modelar o software a partir do{' '}
        <Term>domínio do negócio</Term>, não a partir de tabelas. E <Term>Event Storming</Term> é a
        oficina que descobre esse domínio com o próprio especialista — começando pelos eventos.
      </Lead>

      <Section title="O problema que o DDD ataca">
        <P>
          O caminho comum é modelar o banco primeiro e espalhar a regra de negócio por controllers e
          services — o <Term>modelo anêmico</Term>. O código fica distante de como o negócio pensa,
          e cada conversa entre dev e especialista precisa de tradução. DDD inverte: o{' '}
          <Term>modelo do domínio</Term> é o centro, e o código fala a língua do negócio.
        </P>
      </Section>

      <Section title="Linguagem ubíqua">
        <P>
          Uma <Term>linguagem ubíqua</Term> é o vocabulário único compartilhado por devs e
          especialistas — e refletido no código. Se o negócio diz “apólice”, “sinistro” e “endosso”,
          é isso que aparece nas classes e nos eventos, não “registro” ou “item”. Some a
          ambiguidade, some o retrabalho de tradução.
        </P>
      </Section>

      <Section title="Bounded contexts (contextos delimitados)">
        <P>
          O mesmo termo significa coisas diferentes em lugares diferentes. “Produto” em{' '}
          <Term>Vendas</Term> é preço e descrição; em <Term>Estoque</Term> é saldo e localização.
          Cada <Term>bounded context</Term> tem seu próprio modelo e sua própria linguagem — e o{' '}
          <Term>context map</Term> mostra como eles se relacionam.
        </P>
        <Diagram
          viewBox="0 0 520 230"
          label="Context map: contextos Vendas, Estoque e Faturamento, cada um com seu modelo, ligados por relações"
          caption="Cada contexto tem modelo e linguagem próprios — “Produto” em Estoque não é o mesmo de Vendas. As setas mostram a dependência (upstream → downstream)."
        >
          <DNode x={24} y={24} w={170} h={74} tone="brand" title="Sales" sub="Order, Cart, Price" />
          <DNode x={326} y={24} w={170} h={74} title="Inventory" sub="Product, Stock" />
          <DNode x={175} y={140} w={170} h={74} title="Billing" sub="Invoice, Tax" />
          <DEdge d="M326,70 L194,58" label="reserva estoque" labelX={260} labelY={48} />
          <DEdge
            d="M150,98 L230,140"
            label="fatura o pedido"
            labelX={150}
            labelY={128}
            anchor="start"
          />
        </Diagram>
        <Callout variant="info" title="É aqui que nascem os microsserviços (e os shards)">
          Bounded context é a fronteira natural para cortar um serviço — ver{' '}
          <Link
            to="/conhecimentos/arquitetura/monolito-first"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            monólito modular primeiro
          </Link>{' '}
          — e também para escolher a chave de{' '}
          <Link
            to="/conhecimentos/dados/sharding"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            sharding
          </Link>
          .
        </Callout>
      </Section>

      <Section title="Blocos táticos">
        <Bullets
          items={[
            <>
              <Term>Entidade:</Term> tem identidade própria que persiste no tempo (um pedido, um
              cliente).
            </>,
            <>
              <Term>Value object:</Term> definido pelos valores, sem identidade (um CPF, um
              endereço, um dinheiro).
            </>,
            <>
              <Term>Agregado:</Term> um conjunto tratado como unidade, com uma <Term>raiz</Term> que
              é a única porta de entrada — é a fronteira de consistência (tudo dentro dele é salvo
              numa transação só).
            </>,
            <>
              <Term>Repositório e domain event:</Term> persistência do agregado e os fatos que ele
              emite (“pedido criado”).
            </>,
          ]}
        />
      </Section>

      <Section title="Event Storming: descobrir o domínio pelos eventos">
        <P>
          Event Storming é uma oficina (post-its numa parede) que junta dev e negócio para mapear o
          fluxo começando pelos <Term>eventos de domínio</Term> — fatos no passado (“pagamento
          aprovado”). A partir deles aparecem comandos, agregados, políticas e os gargalos. A
          “gramática” é sempre a mesma:
        </P>
        <Diagram
          viewBox="0 0 640 140"
          label="Gramática do Event Storming: comando age sobre agregado, que emite evento de domínio, que dispara uma política"
          caption="Um comando age sobre um agregado, que emite um evento de domínio (laranja); uma política reage e dispara o próximo comando."
        >
          <DNode x={12} y={44} w={130} tone="brand" title="Criar pedido" sub="comando" />
          <DNode x={182} y={44} w={120} title="Pedido" sub="agregado" />
          <DNode
            x={342}
            y={44}
            w={150}
            tone="accent"
            title="Pedido criado"
            sub="evento de domínio"
          />
          <DNode x={532} y={44} w={96} title="Política" sub="reage" />
          <DEdge d="M142,68 L182,68" />
          <DEdge d="M302,68 L342,68" />
          <DEdge d="M492,68 L532,68" />
          <DEdge
            d="M580,88 Q 580,118 300,118 Q 77,118 77,90"
            dashed
            label="dispara o próximo comando"
            labelX={330}
            labelY={132}
          />
        </Diagram>
        <Callout variant="tip" title="Ponte para o resto da arquitetura">
          Os eventos de domínio descobertos aqui viram os eventos da{' '}
          <Link
            to="/conhecimentos/mensageria/event-driven"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            arquitetura orientada a eventos
          </Link>
          , as políticas viram{' '}
          <Link
            to="/conhecimentos/mensageria/saga"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            sagas
          </Link>{' '}
          e a trilha de fatos alimenta o{' '}
          <Link
            to="/conhecimentos/mensageria/event-sourcing"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            event sourcing
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  'c4-model': (
    <>
      <Lead>
        O <Term>C4 Model</Term> (de Simon Brown) é um jeito simples e padronizado de desenhar
        arquitetura em <Term>níveis de zoom</Term> — do mapa geral ao detalhe — para que qualquer
        pessoa entenda o sistema sem decifrar caixas aleatórias.
      </Lead>

      <Section title="Por que C4">
        <P>
          Diagramas de arquitetura costumam ser caóticos: cada um desenha de um jeito, mistura
          níveis e usa símbolos sem legenda. O C4 resolve isso com um conjunto pequeno de abstrações
          e quatro níveis de zoom — como no mapa, você vai do país à rua sem se perder.
        </P>
      </Section>

      <Section title="Os quatro níveis">
        <Flow
          steps={[
            { title: 'Contexto', desc: 'o sistema no mundo' },
            { title: 'Contêiner', desc: 'apps, serviços, bancos' },
            { title: 'Componente', desc: 'dentro de um contêiner' },
            { title: 'Código', desc: 'classes (opcional)' },
          ]}
        />
        <Bullets
          items={[
            <>
              <Term>1 · Contexto:</Term> o sistema como uma caixa só, cercado de usuários e sistemas
              externos. Para qualquer público, inclusive não técnico.
            </>,
            <>
              <Term>2 · Contêiner:</Term> as unidades executáveis (web app, API, banco, worker) e
              como conversam. É o nível mais útil no dia a dia.
            </>,
            <>
              <Term>3 · Componente:</Term> dentro de um contêiner, os blocos principais e suas
              responsabilidades.
            </>,
            <>
              <Term>4 · Código:</Term> classes/relações — raramente desenhado à mão; a IDE gera.
            </>,
          ]}
        />
      </Section>

      <Section title="Exemplo: um diagrama de contêineres">
        <Diagram
          viewBox="0 0 560 230"
          label="Diagrama de contêineres C4: usuário usa a web app e a API, que acessa banco e um gateway de pagamento externo"
          caption="Nível 2 (Contêiner): as unidades executáveis do sistema e como se comunicam, com o usuário e o sistema externo ao redor."
        >
          <DNode x={16} y={88} w={110} title="User" sub="pessoa" />
          <DNode x={180} y={18} w={140} tone="brand" title="Web app" sub="React / SPA" />
          <DNode x={180} y={150} w={140} tone="brand" title="API" sub="Spring / Node" />
          <DNode x={390} y={150} w={150} title="Database" sub="PostgreSQL" />
          <DNode
            x={390}
            y={18}
            w={150}
            tone="accent"
            title="Payment Gateway"
            sub="sistema externo"
          />
          <DEdge d="M126,108 L180,62" label="usa" labelX={138} labelY={78} anchor="start" />
          <DEdge d="M250,88 L250,150" label="HTTP/JSON" labelX={258} labelY={122} anchor="start" />
          <DEdge d="M320,185 L390,185" label="lê/grava" labelX={355} labelY={177} />
          <DEdge d="M320,165 L390,70" label="cobra" labelX={372} labelY={120} anchor="start" />
        </Diagram>
      </Section>

      <Section title="Como usar na prática">
        <Bullets
          items={[
            'É notação-agnóstico: funciona no quadro branco, no diagrams.net, no Structurizr ou PlantUML (C4-PlantUML).',
            'Desenhe o Contexto e o Contêiner sempre; Componente só onde agrega; Código quase nunca.',
            'Mantenha os diagramas versionados junto do código e atualizados — diagrama desatualizado engana.',
          ]}
        />
        <Callout variant="tip" title="Casa com as decisões">
          O C4 mostra “como está”; os{' '}
          <Link
            to="/conhecimentos/arquitetura/adrs"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            ADRs
          </Link>{' '}
          registram “por que ficou assim”. Juntos, contam a história da arquitetura.
        </Callout>
      </Section>
    </>
  ),
}
