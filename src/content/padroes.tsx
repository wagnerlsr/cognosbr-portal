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
import { DEdge, DNode, Diagram } from '@/components/content/Diagram'

/**
 * Conteúdo da seção Padrões & SOLID. Chave = slug do tópico.
 * Texto didático, 3ª pessoa. Padrões tratados como ferramentas com trade-offs,
 * não como regras de "código perfeito".
 */

const brandLink = 'font-medium text-brand-400 hover:text-brand-300'

export const padroesContent: Record<string, ReactNode> = {
  'visao-geral': (
    <>
      <Lead>
        SOLID, Clean Code e design patterns são <Term>ferramentas para resolver problemas</Term> —
        não um troféu de “código perfeito”. Foram descobertos depois de muita gente errar; servem
        para nortear, não para paralisar.
      </Lead>

      <Section title="Não existe código perfeito">
        <P>
          Todo padrão tem desvantagens (o próprio Refactoring Guru lista as de cada um). Um{' '}
          <Link to="/conhecimentos/padroes/facade" className={brandLink}>
            Facade
          </Link>{' '}
          pode virar um objeto-deus; um{' '}
          <Link to="/conhecimentos/padroes/singleton" className={brandLink}>
            Singleton
          </Link>{' '}
          viola responsabilidade única. Buscar 100% SOLID é perseguir algo que nem os criadores dos
          padrões alcançaram. Programar é resolver problemas, não fazer obra de arte.
        </P>
      </Section>

      <Section title="Primeiro o muro, depois o portão">
        <P>
          A armadilha é a <Term>melhoria prematura</Term>: aplicar padrão antes de ter o problema. É
          como construir o portão antes do muro. A régua é simples: resolva o problema real com o
          conhecimento que você tem hoje; aplique o padrão quando a dor aparecer — e ela aparece
          errando. É o mesmo princípio do{' '}
          <Link to="/conhecimentos/boas-praticas/yagni" className={brandLink}>
            YAGNI
          </Link>
          .
        </P>
        <Callout variant="tip" title="Como usar esta seção">
          Cada padrão aqui segue a mesma estrutura: o problema que ele resolve, a ideia, quando usar
          e o preço que cobra. Use como consulta — não como checklist obrigatório.
        </Callout>
      </Section>
    </>
  ),

  solid: (
    <>
      <Lead>
        SOLID são cinco princípios de orientação a objetos que mantêm o código fácil de mudar. Não
        são regras rígidas: são direções para reduzir acoplamento e isolar o que muda.
      </Lead>

      <Section title="S · Single Responsibility (responsabilidade única)">
        <P>
          Uma classe deve ter <Term>um só motivo para mudar</Term>. Não é “fazer uma coisa só”, e
          sim responder a um único ator/stakeholder. Relatório, persistência e regra de negócio
          mudam por razões diferentes — logo, não moram na mesma classe.
        </P>
      </Section>

      <Section title="O · Open/Closed (aberto/fechado)">
        <P>
          Aberto para extensão, fechado para modificação: adicionar comportamento sem editar o
          código existente. O jeito clássico é programar para uma interface e plugar novas
          implementações — exatamente o que o{' '}
          <Link to="/conhecimentos/padroes/strategy" className={brandLink}>
            Strategy
          </Link>{' '}
          faz (um novo algoritmo é uma classe nova, não um novo <Term>if</Term>).
        </P>
      </Section>

      <Section title="L · Liskov (substituição)">
        <P>
          Um subtipo tem que poder substituir o tipo base sem quebrar quem o usa. O exemplo
          clássico: <Term>Quadrado não é um bom subtipo de Retângulo</Term> se mudar a largura
          alterar a altura — o contrato é violado. Herança mal feita quebra Liskov; às vezes
          composição é a resposta.
        </P>
      </Section>

      <Section title="I · Interface Segregation (segregação de interfaces)">
        <P>
          Melhor várias interfaces pequenas e específicas do que uma interface “gorda” que obriga
          implementar métodos que não fazem sentido. Cliente não deve depender do que não usa —
          senão surgem implementações com métodos vazios ou lançando exceção.
        </P>
      </Section>

      <Section title="D · Dependency Inversion (inversão de dependência)">
        <P>
          Módulos de alto nível não dependem de detalhes; ambos dependem de <Term>abstrações</Term>.
          A regra de negócio não conhece Postgres nem a API do fornecedor — conhece uma interface, e
          um{' '}
          <Link to="/conhecimentos/padroes/adapter" className={brandLink}>
            Adapter
          </Link>{' '}
          implementa o detalhe. É o segredo das arquiteturas em camadas (ports &amp; adapters).
        </P>
        <Callout variant="info" title="SOLID não anda sozinho">
          Open/Closed casa com Strategy; Dependency Inversion casa com Adapter. Os princípios ganham
          corpo quando viram padrões concretos.
        </Callout>
      </Section>
    </>
  ),

  'design-patterns': (
    <>
      <Lead>
        Design patterns (do catálogo <Term>GoF</Term>) são soluções reutilizáveis para problemas
        recorrentes de orientação a objetos. Não são código pronto: são um vocabulário e uma receita
        de estrutura — divididos em três famílias.
      </Lead>

      <Section title="As três categorias">
        <Bullets
          items={[
            <>
              <Term>Criacionais</Term> — como criar objetos sem acoplar:{' '}
              <Link to="/conhecimentos/padroes/simple-factory" className={brandLink}>
                Factory
              </Link>{' '}
              e{' '}
              <Link to="/conhecimentos/padroes/singleton" className={brandLink}>
                Singleton
              </Link>
              .
            </>,
            <>
              <Term>Estruturais</Term> — como compor objetos:{' '}
              <Link to="/conhecimentos/padroes/adapter" className={brandLink}>
                Adapter
              </Link>
              ,{' '}
              <Link to="/conhecimentos/padroes/facade" className={brandLink}>
                Facade
              </Link>
              ,{' '}
              <Link to="/conhecimentos/padroes/proxy" className={brandLink}>
                Proxy
              </Link>{' '}
              e{' '}
              <Link to="/conhecimentos/padroes/decorator" className={brandLink}>
                Decorator
              </Link>
              .
            </>,
            <>
              <Term>Comportamentais</Term> — como objetos colaboram:{' '}
              <Link to="/conhecimentos/padroes/strategy" className={brandLink}>
                Strategy
              </Link>
              ,{' '}
              <Link to="/conhecimentos/padroes/observer" className={brandLink}>
                Observer
              </Link>
              ,{' '}
              <Link to="/conhecimentos/padroes/state" className={brandLink}>
                State
              </Link>{' '}
              e{' '}
              <Link to="/conhecimentos/padroes/template-method" className={brandLink}>
                Template Method
              </Link>
              .
            </>,
          ]}
        />
      </Section>

      <Callout variant="tip" title="O fio condutor">
        Quase todo padrão é uma aplicação prática de dois princípios:{' '}
        <Link to="/conhecimentos/padroes/solid" className={brandLink}>
          programar para interface e isolar o que muda
        </Link>
        . Entendeu isso, os padrões deixam de ser decoreba.
      </Callout>
    </>
  ),

  'simple-factory': (
    <>
      <Lead>
        A Factory concentra a criação de objetos num lugar só, para o cliente pedir um produto sem
        conhecer as classes concretas nem espalhar <Term>new</Term> pelo código.
      </Lead>

      <Section title="O problema">
        <P>
          Quando o <Term>new</Term> da classe concreta aparece em vários pontos, trocar a
          implementação ou adicionar um novo tipo vira caça a <Term>if</Term> espalhado. O cliente
          fica acoplado a detalhes de construção.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 520 190"
          label="Factory: o cliente pede ao factory e recebe o produto pronto, sem conhecer as classes concretas"
          caption="O cliente pede ao factory e recebe o produto pronto; só o factory conhece as classes concretas."
        >
          <DNode x={16} y={70} w={120} tone="brand" title="Client" />
          <DNode x={190} y={70} w={140} title="ReportFactory" sub="create(tipo)" />
          <DNode x={390} y={18} w={120} title="PdfReport" />
          <DNode x={390} y={118} w={120} title="ExcelReport" />
          <DEdge d="M136,92 L190,92" label="pede" labelX={163} labelY={84} />
          <DEdge d="M330,84 L390,52" label="cria" labelX={360} labelY={60} />
          <DEdge d="M330,100 L390,150" />
        </Diagram>
        <P>
          O cliente chama <Term>factory.create("pdf")</Term> e recebe algo que implementa a
          interface <Term>Report</Term>. Centraliza a decisão e remove o acoplamento à classe
          concreta.
        </P>
      </Section>

      <Section title="Quando usar e o preço">
        <Bullets
          items={[
            'Use quando a criação tem lógica/variações e o cliente não deveria conhecer os tipos concretos.',
            'Ajuda a respeitar Open/Closed: novo tipo = nova classe + um ramo no factory.',
            'Cuidado: o Simple Factory não é um padrão “oficial” da GoF (é um idiom); pode crescer e virar um switch gigante — aí a família Factory Method / Abstract Factory entra.',
          ]}
        />
      </Section>
    </>
  ),

  singleton: (
    <>
      <Lead>
        O Singleton garante <Term>uma única instância</Term> de uma classe e um ponto global de
        acesso. É o padrão mais famoso — e um dos mais problemáticos.
      </Lead>

      <Section title="A ideia (e por que incomoda)">
        <P>
          O construtor fica privado e um método estático devolve sempre a mesma instância. Resolve
          “quero um só” (ex.: um pool de conexões), mas introduz <Term>estado global</Term>{' '}
          disfarçado — e estado global é difícil de rastrear e de testar.
        </P>
      </Section>

      <Section title="Os riscos">
        <Compare
          left={{
            title: 'O que promete',
            items: [
              'Uma instância só, acessível de qualquer lugar.',
              'Economiza recursos para objetos caros.',
            ],
          }}
          right={{
            title: 'O que cobra',
            items: [
              'Viola responsabilidade única (gerencia a si mesmo + a regra).',
              'Em multithread, a criação precisa de lock (double-checked locking) ou dá corrida.',
              'Vira acoplamento global escondido — quem usa não declara a dependência.',
              'Dificulta testes: estado compartilhado vaza entre um teste e outro.',
            ],
          }}
        />
        <Callout variant="warn" title="O caminho melhor costuma ser injeção de dependência">
          Em vez do Singleton clássico, deixe o container de{' '}
          <Link to="/conhecimentos/padroes/solid" className={brandLink}>
            injeção de dependência
          </Link>{' '}
          gerenciar o ciclo de vida (um bean singleton no Spring, por exemplo): você tem uma
          instância só, mas sem estado global nem dor nos testes.
        </Callout>
      </Section>
    </>
  ),

  adapter: (
    <>
      <Lead>
        O Adapter encaixa duas interfaces incompatíveis: ele veste a interface que o cliente espera
        e traduz as chamadas para a API de verdade — sem o cliente saber.
      </Lead>

      <Section title="O problema">
        <P>
          Sua regra de negócio espera uma interface <Term>PaymentGateway</Term>, mas o SDK do
          fornecedor tem outra assinatura (e muda a cada versão). Chamar o SDK direto espalha o
          detalhe do fornecedor por todo o código.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 680 150"
          label="Adapter: o cliente usa a interface Target; o Adapter a implementa e traduz para o Adaptee incompatível"
          caption="O Adapter implementa a interface que o cliente espera (Target) e traduz para a API incompatível (Adaptee)."
        >
          <DNode x={16} y={54} w={120} tone="brand" title="Client" />
          <DNode x={176} y={54} w={150} title="PaymentGateway" sub="«interface»" />
          <DNode x={366} y={54} w={130} title="StripeAdapter" />
          <DNode x={536} y={54} w={128} tone="accent" title="Stripe SDK" sub="incompatível" />
          <DEdge d="M136,78 L176,78" label="usa" labelX={156} labelY={70} />
          <DEdge d="M366,78 L326,78" dashed label="implementa" labelX={346} labelY={44} />
          <DEdge d="M496,78 L536,78" label="traduz" labelX={516} labelY={70} />
        </Diagram>
      </Section>

      <Section title="Onde brilha">
        <Bullets
          items={[
            <>
              É o braço concreto da{' '}
              <Link to="/conhecimentos/padroes/solid" className={brandLink}>
                inversão de dependência
              </Link>
              : a regra depende da interface, o adapter depende do detalhe.
            </>,
            <>
              Isola integrações com terceiros e vira a <Term>anti-corruption layer</Term> do{' '}
              <Link to="/conhecimentos/arquitetura/ddd" className={brandLink}>
                DDD
              </Link>
              , protegendo seu modelo do modelo externo.
            </>,
            'Facilita testes: troca o adapter real por um fake nos testes unitários.',
          ]}
        />
      </Section>
    </>
  ),

  facade: (
    <>
      <Lead>
        O Facade oferece uma porta de entrada simples para um subsistema complexo: o cliente chama
        um método só, e a fachada coordena as peças por baixo.
      </Lead>

      <Section title="O problema">
        <P>
          Fechar um pedido exige falar com cobrança, estoque e envio, na ordem certa. Se o cliente
          orquestra tudo isso, ele fica acoplado a cada detalhe dos subsistemas.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 520 210"
          label="Facade: o cliente chama a fachada, que coordena os subsistemas de cobrança, estoque e envio"
          caption="A fachada expõe uma interface simples e esconde a complexidade dos subsistemas."
        >
          <DNode x={20} y={84} w={120} tone="brand" title="Client" />
          <DNode x={196} y={84} w={130} title="CheckoutFacade" />
          <DNode x={390} y={18} w={110} title="Billing" />
          <DNode x={390} y={94} w={110} title="Inventory" />
          <DNode x={390} y={150} w={110} title="Shipping" />
          <DEdge d="M140,108 L196,108" label="checkout()" labelX={168} labelY={100} />
          <DEdge d="M326,100 L390,50" />
          <DEdge d="M326,112 L390,122" />
          <DEdge d="M326,120 L390,178" />
        </Diagram>
      </Section>

      <Section title="Quando usar e o preço">
        <Bullets
          items={[
            'Use para dar uma interface única a um conjunto de operações relacionadas.',
            'Reduz acoplamento: o cliente depende da fachada, não dos subsistemas.',
            'Cuidado: a fachada pode inchar e virar um “objeto-deus” acoplado a tudo — mantenha-a fina, só coordenando.',
          ]}
        />
      </Section>
    </>
  ),

  proxy: (
    <>
      <Lead>
        O Proxy é um objeto que fica <Term>na frente</Term> de outro, com a mesma interface, para
        controlar o acesso a ele — sem o cliente perceber a diferença.
      </Lead>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 560 140"
          label="Proxy: o cliente usa o proxy, que controla o acesso e delega ao objeto real"
          caption="O proxy tem a mesma interface do objeto real, fica na frente dele e delega quando necessário."
        >
          <DNode x={16} y={44} w={120} tone="brand" title="Client" />
          <DNode x={200} y={44} w={150} title="ImageProxy" sub="controla acesso" />
          <DNode x={410} y={44} w={140} title="RealImage" sub="objeto pesado" />
          <DEdge d="M136,68 L200,68" label="usa" labelX={168} labelY={60} />
          <DEdge d="M350,68 L410,68" label="delega" labelX={380} labelY={60} />
        </Diagram>
      </Section>

      <Section title="Para quê">
        <Bullets
          items={[
            <>
              <Term>Virtual:</Term> lazy loading — só cria o objeto pesado quando realmente usado.
            </>,
            <>
              <Term>De proteção:</Term> checa permissão antes de delegar.
            </>,
            <>
              <Term>De cache / remoto:</Term> guarda resultado ou fala com um serviço remoto no
              lugar do objeto local.
            </>,
          ]}
        />
        <Callout variant="info" title="Proxy x Decorator">
          A estrutura é parecida (os dois embrulham um objeto da mesma interface). A intenção
          difere: o Proxy <Term>controla acesso</Term>; o{' '}
          <Link to="/conhecimentos/padroes/decorator" className={brandLink}>
            Decorator
          </Link>{' '}
          <Term>adiciona comportamento</Term>.
        </Callout>
      </Section>
    </>
  ),

  decorator: (
    <>
      <Lead>
        O Decorator adiciona comportamento a um objeto <Term>embrulhando-o</Term> em outro da mesma
        interface — empilhável em runtime, sem explodir a herança em dezenas de subclasses.
      </Lead>

      <Section title="O problema">
        <P>
          Café com leite, com leite e chantilly, com log de preço... Cobrir toda combinação por
          herança gera uma explosão de classes. O Decorator compõe em vez de herdar.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 600 120"
          label="Decorator: cada decorator embrulha outro objeto da mesma interface e adiciona comportamento"
          caption="Cada decorator embrulha outro objeto da mesma interface e soma comportamento — empilhável em runtime."
        >
          <DNode x={16} y={40} w={170} tone="brand" title="LoggingDecorator" sub="+ log" />
          <DNode x={236} y={40} w={150} title="MilkDecorator" sub="+ leite" />
          <DNode x={436} y={40} w={140} tone="accent" title="Coffee" sub="componente" />
          <DEdge d="M186,64 L236,64" label="envolve" labelX={211} labelY={56} />
          <DEdge d="M386,64 L436,64" label="envolve" labelX={411} labelY={56} />
        </Diagram>
      </Section>

      <Section title="Quando usar e o preço">
        <Bullets
          items={[
            'Use para adicionar responsabilidades opcionais e combináveis sem subclasses para cada mistura.',
            'Respeita Open/Closed: novo comportamento = novo decorator.',
            'Cuidado: muitas camadas dificultam depurar; a ordem dos decorators pode importar.',
          ]}
        />
      </Section>
    </>
  ),

  strategy: (
    <>
      <Lead>
        O Strategy transforma uma família de algoritmos em objetos intercambiáveis: o contexto
        depende de uma interface e troca a implementação sem se alterar.
      </Lead>

      <Section title="O problema">
        <P>
          Um <Term>if/switch</Term> gigante escolhendo como calcular frete (ou pagamento, ou
          desconto) cresce a cada caso novo e viola Open/Closed — toda mudança mexe na mesma função.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 540 210"
          label="Strategy: o contexto usa a interface Strategy; cada algoritmo é uma implementação intercambiável"
          caption="O contexto depende da interface; cada algoritmo é uma implementação. Trocar de estratégia não muda o contexto."
        >
          <DNode x={16} y={84} w={150} tone="brand" title="Checkout" sub="context" />
          <DNode x={220} y={84} w={150} title="PaymentStrategy" sub="«interface»" />
          <DNode x={410} y={14} w={120} title="Card" />
          <DNode x={410} y={84} w={120} title="Pix" />
          <DNode x={410} y={154} w={120} title="Boleto" />
          <DEdge d="M166,108 L220,108" label="usa" labelX={193} labelY={100} />
          <DEdge d="M410,44 L370,100" dashed />
          <DEdge d="M410,110 L370,110" dashed />
          <DEdge d="M410,174 L370,120" dashed />
        </Diagram>
      </Section>

      <Section title="Onde aparece">
        <Bullets
          items={[
            <>
              É a materialização do{' '}
              <Link to="/conhecimentos/padroes/solid" className={brandLink}>
                Open/Closed
              </Link>
              : novo algoritmo é uma classe nova, não um novo <Term>if</Term>.
            </>,
            'Meios de pagamento, cálculo de frete, políticas de desconto, estratégias de ordenação.',
            <>
              Parente do{' '}
              <Link to="/conhecimentos/padroes/state" className={brandLink}>
                State
              </Link>{' '}
              (mesma estrutura); a diferença é a intenção: Strategy troca algoritmo, State troca
              comportamento conforme o estado.
            </>,
          ]}
        />
      </Section>
    </>
  ),

  observer: (
    <>
      <Lead>
        O Observer deixa um objeto (<Term>subject</Term>) avisar automaticamente vários interessados
        (<Term>observers</Term>) quando muda de estado — sem conhecer quem são.
      </Lead>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 520 210"
          label="Observer: o subject notifica vários observers quando muda de estado"
          caption="O subject mantém a lista de observers e notifica todos quando muda. Adicionar um observer não altera o subject."
        >
          <DNode x={20} y={80} w={160} tone="brand" title="Order" sub="subject" />
          <DNode x={340} y={16} w={160} title="EmailObserver" />
          <DNode x={340} y={92} w={160} title="StockObserver" />
          <DNode x={340} y={152} w={160} title="AuditObserver" />
          <DEdge d="M180,100 L340,46" label="notify()" labelX={250} labelY={62} />
          <DEdge d="M180,108 L340,116" />
          <DEdge d="M180,116 L340,176" />
        </Diagram>
      </Section>

      <Section title="Quando usar">
        <Bullets
          items={[
            'Quando uma mudança precisa disparar reações em vários pontos, e você quer baixo acoplamento.',
            'Base de UIs reativas, eventos de domínio e sistemas de notificação.',
            'Cuidado: ordem e cascata de notificações podem surpreender; observers lentos travam o subject (considere assíncrono).',
          ]}
        />
        <Callout variant="info" title="Observer é pub/sub dentro do processo">
          A mesma ideia, distribuída entre serviços via broker, vira a{' '}
          <Link to="/conhecimentos/mensageria/event-driven" className={brandLink}>
            arquitetura orientada a eventos
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  state: (
    <>
      <Lead>
        O State faz um objeto mudar de comportamento conforme seu <Term>estado interno</Term>: cada
        estado é uma classe que sabe o que fazer e para qual estado transitar. Adeus, if/switch
        gigante de status.
      </Lead>

      <Section title="O problema">
        <P>
          Um pedido com status <Term>pendente → pago → enviado → entregue</Term> espalha{' '}
          <Term>if (status == ...)</Term> por todo método. Cada regra de transição fica diluída e
          frágil.
        </P>
      </Section>

      <Section title="A ideia">
        <Diagram
          viewBox="0 0 520 200"
          label="State: o objeto delega ao estado atual; cada estado é uma classe que sabe transitar"
          caption="O objeto delega o comportamento ao estado atual; cada estado é uma classe e conhece suas transições."
        >
          <DNode x={16} y={80} w={150} tone="brand" title="Order" sub="context" />
          <DNode x={220} y={80} w={140} title="OrderState" sub="«interface»" />
          <DNode x={410} y={14} w={110} title="Pending" />
          <DNode x={410} y={84} w={110} title="Paid" />
          <DNode x={410} y={154} w={110} title="Shipped" />
          <DEdge d="M166,104 L220,104" label="delega" labelX={193} labelY={96} />
          <DEdge d="M410,44 L360,98" dashed />
          <DEdge d="M410,110 L360,110" dashed />
          <DEdge d="M410,174 L360,122" dashed />
        </Diagram>
      </Section>

      <Section title="Quando usar">
        <Bullets
          items={[
            'Objetos com um ciclo de vida claro e regras de transição entre estados.',
            'Pedidos, assinaturas, máquinas de estado, workflows.',
            <>
              Estrutura igual à do{' '}
              <Link to="/conhecimentos/padroes/strategy" className={brandLink}>
                Strategy
              </Link>
              ; a diferença é que os estados conhecem as transições entre si.
            </>,
          ]}
        />
      </Section>
    </>
  ),

  'template-method': (
    <>
      <Lead>
        O Template Method fixa o <Term>esqueleto</Term> de um algoritmo numa classe base e deixa as
        subclasses preencherem só os passos que variam — eliminando código duplicado.
      </Lead>

      <Section title="A ideia">
        <P>
          A classe base define o método “template” com a sequência de passos; alguns são concretos
          (iguais para todos) e outros são abstratos (cada subclasse implementa). O fluxo é
          garantido pela base; a variação fica nas pontas.
        </P>
        <Flow
          steps={[
            { title: 'templateMethod()', desc: 'na classe base' },
            { title: 'passo fixo', desc: 'igual p/ todos' },
            { title: 'passo abstrato', desc: 'subclasse implementa' },
            { title: 'passo fixo', desc: 'igual p/ todos' },
          ]}
        />
      </Section>

      <Section title="Quando usar e o preço">
        <Bullets
          items={[
            'Vários fluxos quase iguais que diferem só em alguns passos (ex.: importar CSV x XML x JSON: ler difere, validar e salvar são iguais).',
            'Remove duplicação mantendo o fluxo num lugar só.',
            'Cuidado: é baseado em herança (acoplamento forte base↔subclasse). Quando a variação é de algoritmo inteiro, Strategy (composição) costuma envelhecer melhor.',
          ]}
        />
      </Section>
    </>
  ),
}
