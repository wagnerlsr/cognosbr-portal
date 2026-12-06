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
 * Conteúdo da seção Boas Práticas & Clean Code. Chave = slug do tópico.
 * Texto didático, 3ª pessoa. Object Calisthenics e afins tratados como
 * EXERCÍCIOS para elevar o nível de orientação a objetos — não como lei.
 */

const brandLink = 'font-medium text-brand-400 hover:text-brand-300'

export const boasPraticasContent: Record<string, ReactNode> = {
  'object-calisthenics': (
    <>
      <Lead>
        Object Calisthenics é um conjunto de nove regras (Jeff Bay, 2004) para{' '}
        <Term>exercitar a orientação a objetos</Term>. O nome vem de calistenia: são exercícios, não
        lei. Quem tenta segui-las acaba com um código mais coeso, mais encapsulado e naturalmente
        mais perto dos princípios{' '}
        <Link to="/conhecimentos/padroes/solid" className={brandLink}>
          SOLID
        </Link>
        .
      </Lead>

      <Section title="Um checklist, não um mandamento">
        <P>
          SOLID costuma soar abstrato para quem tem pouca estrada. As nove regras são o lado
          concreto: um <Term>checklist</Term> que, se a maioria for respeitada, empurra o código na
          direção certa. Algumas são impossíveis de seguir ao pé da letra em sistema grande — e tudo
          bem. O valor está na percepção que elas treinam: quando uma classe passa de 150 linhas,
          você sente que algo está fazendo coisa demais.
        </P>
      </Section>

      <Section title="As nove regras">
        <Bullets
          items={[
            <>
              <Term>1 · Um nível de indentação por método</Term> — nada de if dentro de for dentro
              de if.
            </>,
            <>
              <Term>2 · Não use else</Term> —{' '}
              <Link to="/conhecimentos/boas-praticas/sem-else" className={brandLink}>
                cláusulas de guarda e fail fast
              </Link>{' '}
              no lugar.
            </>,
            <>
              <Term>3 · Encapsule tipos primitivos</Term> — e-mail, CPF e dinheiro viram{' '}
              <Link to="/conhecimentos/boas-praticas/tipos-primitivos" className={brandLink}>
                objetos de valor
              </Link>
              , não String solta.
            </>,
            <>
              <Term>4 · Coleções de primeira classe</Term> — uma coleção fica embrulhada na sua
              própria classe, com o comportamento junto.
            </>,
            <>
              <Term>5 · Um ponto por linha</Term> — a{' '}
              <Link to="/conhecimentos/boas-praticas/lei-de-demeter" className={brandLink}>
                Lei de Demeter
              </Link>
              : fale só com o vizinho imediato.
            </>,
            <>
              <Term>6 · Não abrevie</Term> — nomes completos valem mais que economia de teclado.
            </>,
            <>
              <Term>7 · Classes pequenas</Term> e{' '}
              <Term>8 · no máximo dois parâmetros no construtor</Term> — pistas de{' '}
              <Link to="/conhecimentos/boas-praticas/classes-coesas" className={brandLink}>
                coesão
              </Link>
              .
            </>,
            <>
              <Term>9 · Evite getters e setters indiscriminados</Term> — fuja do{' '}
              <Link to="/conhecimentos/boas-praticas/getters-setters" className={brandLink}>
                domínio anêmico
              </Link>
              .
            </>,
          ]}
        />
      </Section>

      <Section title="Tudo isso é agnóstico de tecnologia">
        <P>
          As regras valem em Java, PHP, TypeScript, Go, Python — qualquer linguagem com objetos.
          Elas falam de modelagem e design, não de framework ou banco. Por isso vivem perto de{' '}
          <Link to="/conhecimentos/arquitetura/ddd" className={brandLink}>
            DDD
          </Link>{' '}
          e de Clean Architecture: primeiro o domínio, depois a tecnologia.
        </P>
        <Callout variant="warn" title="Não leve a ferro e fogo">
          A régua final é sempre o trade-off. Um desenvolvedor sênior sabe a hora de abrir mão de
          uma regra por simplicidade ou velocidade. Exercite para ganhar intuição, não para
          perseguir código perfeito — que nem os autores dos padrões alcançaram (veja{' '}
          <Link to="/conhecimentos/padroes/visao-geral" className={brandLink}>
            Padrões sem código perfeito
          </Link>
          ).
        </Callout>
      </Section>
    </>
  ),

  'tipos-primitivos': (
    <>
      <Lead>
        Representar e-mail, CPF ou dinheiro como <Term>String</Term> e <Term>int</Term> solta é a
        “obsessão por tipos primitivos”. O problema: uma String aceita qualquer texto — a validação
        acaba espalhada e duplicada por todo o sistema. A saída é o <Term>objeto de valor</Term>
        (value object).
      </Lead>

      <Section title="O sintoma: validação espalhada">
        <P>
          Comece com um <Term>Customer</Term> que recebe o e-mail como String. Em algum momento
          alguém valida esse e-mail — e coloca a validação dentro do Customer. Depois surge um{' '}
          <Term>Employee</Term> que também tem e-mail: copia-se a validação. Depois uma{' '}
          <Term>Company</Term>. Agora há três cópias da mesma regra, e o Customer sabe validar
          e-mail, CPF e idade — coisas que não têm nada a ver com o que um cliente é.
        </P>
        <P>
          Herança não salva: extrair uma classe-base <Term>Person</Term> quebra quando a Company
          (que não é pessoa) também precisa de e-mail. O cheiro é claro — a String está sendo usada
          para representar algo que tem <Term>comportamento</Term>.
        </P>
      </Section>

      <Section title="A saída: embrulhe em um objeto que se valida">
        <Diagram
          viewBox="0 0 440 210"
          label="Customer composto por objetos de valor Email, CPF e Age"
          caption="Cada objeto de valor sabe se validar no construtor. Nenhum Customer, Employee ou Company existe em estado inválido — e a regra mora num lugar só."
        >
          <DNode x={20} y={81} w={150} h={48} tone="brand" title="Customer" sub="entidade" />
          <DNode x={280} y={14} w={140} h={44} tone="accent" title="Email" sub="valida formato" />
          <DNode x={280} y={83} w={140} h={44} tone="accent" title="CPF" sub="valida dígitos" />
          <DNode x={280} y={152} w={140} h={44} tone="accent" title="Age" sub="18–120" />
          <DEdge d="M170,98 Q230,60 280,36" />
          <DEdge d="M170,105 L280,105" />
          <DEdge d="M170,112 Q230,150 280,174" />
        </Diagram>
        <P>
          A classe <Term>Email</Term> recebe a String no construtor e lança exceção se for inválida.
          Quem tem um Email tem a garantia de que ele é válido — a validação fica num só lugar e é
          reaproveitada por composição. Isso é exatamente o padrão <Term>Value Object</Term> da
          modelagem tática de{' '}
          <Link to="/conhecimentos/arquitetura/ddd" className={brandLink}>
            DDD
          </Link>
          .
        </P>
      </Section>

      <Section title="Por que isso importa">
        <Bullets
          items={[
            <>
              Mata o <Term>Open/Closed</Term> sangrando: se a regra de CPF muda, muda só a classe
              CPF — não toda entidade que tem um CPF (veja{' '}
              <Link to="/conhecimentos/padroes/solid" className={brandLink}>
                SOLID
              </Link>
              ).
            </>,
            'Fim da duplicação: a regra vive num lugar e é compartilhada por composição.',
            'Testes unitários diretos: dá para testar o objeto de valor isolado.',
            'Estados inválidos deixam de existir: o objeto nasce válido ou não nasce.',
          ]}
        />
        <Callout variant="tip" title="Com parcimônia">
          Nem todo primitivo merece uma classe. Um booleano <Term>isActive</Term> é só verdadeiro ou
          falso — embrulhar não agrega nada. Embrulhe o que tem comportamento (validação, formato,
          regra); deixe o resto como está. O caso mais clássico de primitivo mal-usado é{' '}
          <Link to="/conhecimentos/boas-praticas/dinheiro-no-codigo" className={brandLink}>
            dinheiro como float
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  'getters-setters': (
    <>
      <Lead>
        A regra 9 do Object Calisthenics pede para evitar getters e setters{' '}
        <Term>indiscriminados</Term>. O motivo: um setter público é igualzinho a deixar o atributo
        público — a indireção não encapsula nada, e a classe vira um <Term>saco de dados</Term> sem
        comportamento.
      </Lead>

      <Section title="A classe anêmica">
        <P>
          Pegue um <Term>Product</Term> com <Term>getPrice</Term> e <Term>setPrice</Term>. Qualquer
          código cliente pode chamar <Term>setPrice(-150)</Term> — e o produto fica com preço
          negativo, algo que não existe em loja nenhuma. A regra de negócio (“preço tem que ser
          positivo”, “desconto não passa do valor”) acaba espalhada pelos <Term>services</Term> e
          controllers, longe da entidade que deveria protegê-la.
        </P>
        <Compare
          left={{
            title: 'Anêmica (só get/set)',
            items: [
              'setPrice aceita qualquer número',
              'o cliente lê o preço, calcula o desconto e seta de volta',
              'a mesma regra de desconto repetida em vários pontos',
              'trocar “desconto acima de R$ 50” vira caça ao tesouro',
            ],
          }}
          right={{
            title: 'Rica (com comportamento)',
            items: [
              'applyDiscount(valor) valida e aplica dentro da classe',
              'changePrice(novo) recusa valor negativo',
              'a regra mora na entidade — muda num lugar só',
              'o cliente manda, não pergunta',
            ],
          }}
        />
      </Section>

      <Section title="Tell, Don’t Ask (mande, não pergunte)">
        <P>
          A dica de ouro: toda vez que o código cliente <Term>pergunta</Term> um valor a um objeto
          (um get) e <Term>age</Term> sobre esse valor, ele está ferindo o encapsulamento. Em vez de
          perguntar o preço e calcular o desconto por fora, mande o produto aplicar o desconto. A
          entidade é a última barreira entre o bem e o mal: se o framework cair, é ela que guarda as
          regras do negócio.
        </P>
        <Callout variant="info" title="Semântica importa">
          <Term>setPrice</Term> é genérico demais — serve para corrigir inflação e para aplicar
          promoção, dois conceitos diferentes. Prefira <Term>changePrice</Term> e{' '}
          <Term>applyDiscount</Term>: nomes que falam a linguagem do negócio (linguagem ubíqua de{' '}
          <Link to="/conhecimentos/arquitetura/ddd" className={brandLink}>
            DDD
          </Link>
          ). Entidade não é tabela de banco — é o coração das regras.
        </Callout>
      </Section>
    </>
  ),

  'lei-de-demeter': (
    <>
      <Lead>
        A Lei de Demeter (MIT, 1987), também chamada de <Term>princípio do menor conhecimento</Term>
        , é a regra 5 do Object Calisthenics: um ponto por linha. A ideia — não fale com estranhos.
        Cada objeto conversa só com o vizinho imediato, nunca com o vizinho do vizinho.
      </Lead>

      <Section title="O cheiro: chamadas encadeadas">
        <P>
          Um <Term>ShippingCalculator</Term> que faz{' '}
          <Term>order.getCustomer().getAddress().getZipCode()</Term> conhece detalhes demais. Ele
          recebe um Order — tudo bem conhecer o Order. Mas saber que o Order tem um Customer, que o
          Customer tem um Address, e que o Address tem um ZipCode é quebrar o encapsulamento na
          marra. Se qualquer elo dessa corrente mudar, o cálculo de frete quebra junto.
        </P>
        <P>
          A analogia: é como pegar o pote de maionese dentro da geladeira{' '}
          <Term>sem abrir a geladeira</Term>. Você deveria pedir à geladeira, não atravessar a
          porta.
        </P>
      </Section>

      <Section title="A saída: delegue, um ponto por linha">
        <Diagram
          viewBox="0 0 540 150"
          label="Cadeia de delegação respeitando a Lei de Demeter"
          caption="Cada classe fala só com quem conhece. O Order (aggregate root) expõe getCustomerZipCode() e repassa a chamada internamente — o cliente nunca enxerga Customer nem Address."
        >
          <DText x={205} y={34}>
            aggregate root
          </DText>
          <DNode x={10} y={56} w={120} h={48} tone="neutral" title="Shipping" sub="calculator" />
          <DNode x={160} y={56} w={110} h={48} tone="brand" title="Order" sub="pedido" />
          <DNode x={300} y={56} w={110} h={48} tone="neutral" title="Customer" />
          <DNode x={430} y={56} w={100} h={48} tone="neutral" title="Address" />
          <DEdge d="M130,80 L160,80" />
          <DEdge d="M270,80 L300,80" muted />
          <DEdge d="M410,80 L430,80" muted />
        </Diagram>
        <P>
          Cada classe ganha um método que repassa a chamada ao seu vizinho: o Order pergunta ao
          Customer, que pergunta ao Address. De fora, chama-se um{' '}
          <Term>order.getCustomerZipCode()</Term> — um ponto só. O encapsulamento fica intacto e o
          acoplamento some.
        </P>
        <Callout variant="info" title="Encontro com DDD">
          Tratar o Order como porta de entrada para tudo que orbita o pedido é o conceito de{' '}
          <Term>aggregate root</Term> (raiz de agregação) da modelagem tática de{' '}
          <Link to="/conhecimentos/arquitetura/ddd" className={brandLink}>
            DDD
          </Link>
          : numa conta bancária, você pede o saldo e as transações <Term>à conta</Term>, não busca o
          saldo direto no banco pelo id. Seguir uma regra básica de Object Calisthenics leva a um
          conceito avançado sem querer.
        </Callout>
      </Section>
    </>
  ),

  'sem-else': (
    <>
      <Lead>
        A regra mais polêmica do Object Calisthenics manda abandonar o <Term>else</Term> — e, de
        quebra, manter um só nível de indentação por método (regras 1 e 2). A máquina entende
        qualquer código; a questão é que quem dá manutenção é um humano, e else aninhado cansa a
        leitura.
      </Lead>

      <Section title="A técnica: negue o caminho feliz">
        <P>
          O truque é simples: em vez de aninhar o sucesso dentro de ifs, inverta a condição e trate
          o erro primeiro, saindo cedo. Cada if vira um <Term>guardião</Term> (cláusula de guarda)
          que protege a regra principal. Quando o fluxo chega ao fim do método, já passou por todas
          as verificações — e o caminho feliz fica limpo, sem indentação.
        </P>
        <Flow
          steps={[
            { title: 'erro ≠ nulo?', desc: 'falha e retorna' },
            { title: 'arquivo existe?', desc: 'falha e retorna' },
            { title: 'abriu ok?', desc: 'falha e retorna' },
            { title: 'caminho feliz', desc: 'sem indentação' },
          ]}
        />
      </Section>

      <Section title="Três nomes para a mesma família">
        <Bullets
          items={[
            <>
              <Term>Cláusula de guarda</Term> — um if na borda do método que barra o cenário
              inválido antes de seguir.
            </>,
            <>
              <Term>Fail fast</Term> — falhe o quanto antes; quanto mais cedo o erro aparece, mais
              barato de achar.
            </>,
            <>
              <Term>Early return</Term> — assim que o cenário desejado estiver resolvido, retorne;
              não segure o fluxo.
            </>,
          ]}
        />
        <Callout variant="tip" title="Faça o teste">
          Pegue um método seu cheio de if/else aninhado, inverta as condições e extraia as guardas.
          Na maioria das vezes o else some sozinho e a legibilidade salta — sem mudar a lógica. Não
          é lei: é um exercício que, repetido, entra no sangue.
        </Callout>
      </Section>
    </>
  ),

  'classes-coesas': (
    <>
      <Lead>
        As regras 7 e 8 do Object Calisthenics — classes pequenas (até ~50 linhas) e no máximo dois
        parâmetros no construtor — não existem para julgar seu código. Existem para te forçar a
        <Term>reparar na coesão</Term>: um construtor inflado quase sempre denuncia uma classe que
        faz coisa demais ou uma modelagem faltando.
      </Lead>

      <Section title="O construtor inflado é um sintoma">
        <P>
          Um <Term>Customer</Term> com nome, e-mail, telefone, rua, número, complemento, bairro e
          cidade no construtor tem um problema de modelagem: o cliente não <Term>tem uma rua</Term>{' '}
          — ele tem um endereço, e o endereço é que tem rua. Faltam objetos. O remédio é o{' '}
          <Term>agrupamento de parâmetros</Term>: juntar o que anda junto em classes próprias.
        </P>
        <Compare
          left={{
            title: 'Antes — oito parâmetros',
            items: [
              'Customer(name, email, phone, street, number, district, city, zip)',
              'validações de e-mail, CPF e idade dentro do Customer',
              'baixa coesão: a classe faz de tudo um pouco',
            ],
          }}
          right={{
            title: 'Depois — composição',
            items: [
              'Customer(name, ContactInfo, Address)',
              'ContactInfo agrupa e-mail e telefone',
              'cada objeto se valida; o Customer só compõe',
            ],
          }}
        />
        <P>
          O resultado segue o <Term>Single Responsibility</Term> (veja{' '}
          <Link to="/conhecimentos/padroes/solid" className={brandLink}>
            SOLID
          </Link>
          ), melhora o encapsulamento e deixa os testes unitários enxutos. Composição de objetos é
          princípio básico de orientação a objetos — não é complexidade.
        </P>
      </Section>

      <Section title="A velha rixa com o Builder">
        <P>
          Se a regra pede dois parâmetros e o padrão{' '}
          <Link to="/conhecimentos/padroes/design-patterns" className={brandLink}>
            Builder
          </Link>{' '}
          existe justamente para montar objetos com muitos parâmetros, quem está certo? Ninguém e os
          dois. Object Calisthenics é exercício, não dogma; o Builder é a ferramenta certa quando o
          objeto é genuinamente complexo. Um endereço com rua, número, bairro e cidade não dá para
          reduzir a dois sem forçar a barra — e forçar gera modelagem errada.
        </P>
        <Callout variant="warn" title="A decisão é sua">
          Ser sênior é saber a hora do trade-off: às vezes você escolhe simplicidade, às vezes mais
          robustez no domínio, às vezes nenhum dos dois porque precisa de velocidade. A regra te dá
          o norte; a escolha é de quem conhece o contexto.
        </Callout>
      </Section>
    </>
  ),

  'codigo-apodrecendo': (
    <>
      <Lead>
        Software apodrece devagar. Quando cada mudança pequena vira uma dor de cabeça, o sistema já
        está dando sinais. São quatro sintomas clássicos (Robert C. Martin) — e se os quatro
        aparecem juntos, o pior já aconteceu.
      </Lead>

      <Section title="Os quatro sintomas">
        <Bullets
          items={[
            <>
              <Term>Rigidez</Term> — mudar uma regra de desconto obriga a mexer em relatório e
              e-mail. O que parecia de horas leva uma semana. Vem de acoplamento alto e baixa
              coesão.
            </>,
            <>
              <Term>Fragilidade</Term> — você ajusta o cálculo de frete e, em produção, os pedidos
              começam a ser cancelados. A mudança explode em lugares sem relação, por dependências
              ocultas e falta de testes.
            </>,
            <>
              <Term>Imobilidade</Term> — você quer reaproveitar o módulo de impostos em outro
              projeto, mas ele está tão acoplado que seria preciso reescrever do zero. Sem
              modularização, não há reúso.
            </>,
            <>
              <Term>Viscosidade</Term> — fazer a gambiarra é mais fácil que seguir o design correto.
              A qualidade é sacrificada pela pressa, e vira bola de neve: cada feature traz mais
              complexidade.
            </>,
          ]}
        />
      </Section>

      <Section title="As saídas">
        <P>
          Nenhuma é mágica. A mais barata para estancar: investir em{' '}
          <Link to="/conhecimentos/arquitetura/testes" className={brandLink}>
            cobertura de testes
          </Link>{' '}
          nas áreas sensíveis, para refatorar com segurança — mas é só contenção. Para virar o jogo,
          entra a{' '}
          <Link to="/conhecimentos/arquitetura/legados" className={brandLink}>
            modernização de legados
          </Link>
          : redesenho em camadas, arquitetura evolutiva e, quando couber, o padrão{' '}
          <Term>Strangler Fig</Term> — estrangular o monólito tirando módulos aos poucos.
        </P>
        <Callout variant="warn" title="Reescrever do zero? Com plano">
          Às vezes derrubar tudo é a única saída viável. Mas sem estratégia, você só cria um legado
          novo. E se a cultura da empresa não valoriza engenharia — gestão fã de “GoHorse” —, nenhum
          padrão que você estude por fora encontra espaço para virar prática. Esse apodrecimento é o
          oposto da prevenção pregada por{' '}
          <Link to="/conhecimentos/boas-praticas/object-calisthenics" className={brandLink}>
            Object Calisthenics
          </Link>{' '}
          e pela{' '}
          <Link to="/conhecimentos/boas-praticas/yagni" className={brandLink}>
            simplicidade
          </Link>
          .
        </Callout>
      </Section>
    </>
  ),

  yagni: (
    <>
      <Lead>
        YAGNI — <Term>You Ain’t Gonna Need It</Term>, “você não vai precisar disso” (Kent Beck, Ron
        Jeffries) — diz para não escrever código que resolve um problema que você ainda não tem. O
        maior erro que todo programador comete é o <Term>over-engineering</Term>: antecipar cenários
        que nunca chegam.
      </Lead>

      <Section title="A armadilha do “e se um dia…”">
        <P>
          A tarefa era integrar pagamento com cartão de crédito. Mas a mente viaja: “e se pedirem
          Pix, boleto, PayPal, cripto?”. Você monta interfaces flexíveis, camadas de abstração,
          troca de gateway sem dor — e vai para produção. O cliente usa só o cartão. Sobrou um
          labirinto de abstrações que torna cada mudança um pesadelo.
        </P>
        <P>
          O gatilho muitas vezes é <Term>vaidade</Term>: provar que domina os padrões, que sabe
          fazer arquitetura flexível. Mas software bom não impressiona pela complexidade — resolve o
          problema de forma clara. (Isso não é desculpa para código preguiçoso: YAGNI não manda
          ignorar boas práticas, manda deixar a decisão guiada por necessidade real.)
        </P>
      </Section>

      <Section title="Como aplicar">
        <Bullets
          items={[
            <>
              <Term>Valide antes de codar</Term> — pergunte: isso é necessário agora, ou dá para
              deixar para quando a necessidade aparecer?
            </>,
            <>
              <Term>Refatore só com motivo concreto</Term> — uma nova feature ou um gargalo real;
              nunca só para “deixar bonito”.
            </>,
            <>
              <Term>KISS e “Simple is not easy”</Term> — mantenha estupidamente simples; e lembre
              que chegar ao simples dá <em>mais</em> trabalho, não menos.
            </>,
          ]}
        />
        <Callout variant="tip" title="Primo do “muro antes do portão”">
          YAGNI é o irmão da{' '}
          <Link to="/conhecimentos/padroes/visao-geral" className={brandLink}>
            melhoria prematura
          </Link>
          : padrão só quando a dor aparece. Vale também para a arquitetura — é a mesma lógica do{' '}
          <Link to="/conhecimentos/arquitetura/monolito-first" className={brandLink}>
            monólito modular primeiro
          </Link>
          . “A simplicidade é o mais alto grau de sofisticação.”
        </Callout>
      </Section>
    </>
  ),

  'dinheiro-no-codigo': (
    <>
      <Lead>
        Em quase toda linguagem, <Term>0.1 + 0.2</Term> não dá 0.3 exato — dá 0.30000000000000004.
        Não é bug da linguagem: é como o tipo <Term>float</Term> guarda números quebrados. Para
        dinheiro, isso é perigoso.
      </Lead>

      <Section title="Por que o float erra">
        <P>
          O float guarda números em base 2 (soma de potências de 2). Alguns decimais, como 0.1, não
          têm representação exata em binário — viram uma dízima infinita que o computador precisa
          cortar e arredondar. O valor guardado fica <Term>perto</Term> do que você escreveu, nunca
          igual. Em cálculos sem exigência de precisão (temperatura, distância, bateria) isso é
          ótimo: float é leve e rápido. Em dinheiro, não.
        </P>
        <Callout variant="warn" title="O míssil Patriot (1991)">
          Um sistema antimísseis contava o tempo em “tiques” de 0.1 segundo guardados como float. O
          erro minúsculo foi se acumulando ao longo de 100 horas ligado até dar 0,34 s de desvio. A
          esse tempo, o míssil percorreu meio quilômetro a mais — ele não foi interceptado, e o
          resultado foram 28 mortes. Um errinho de arredondamento.
        </Callout>
      </Section>

      <Section title="As duas soluções">
        <Compare
          left={{
            title: 'Inteiro em centavos',
            items: [
              'R$ 10,99 vira 1099 (int)',
              'inteiro é exato, bit a bit — sem arredondamento',
              'simples e resolve a maioria dos casos',
              'não serve para juros compostos ou cripto (até 18 casas)',
            ],
          }}
          right={{
            title: 'Biblioteca de decimal',
            items: [
              'BigDecimal (Java), Decimal (Python), Decimal.js (JS)',
              'guarda os dígitos como texto e soma coluna a coluna',
              'precisão em 2, 10, 18 casas',
              'mais lenta e pesada — use onde a precisão importa',
            ],
          }}
        />
        <Callout variant="info" title="Ferramenta certa para o problema certo">
          Não é “qual é melhor”, é “qual resolve este caso”. Temperatura e tempo de execução? Float.
          Dinheiro, juros, cripto, onde um centavo faz diferença? Pague o preço em performance pela
          precisão. Dinheiro é o exemplo máximo de{' '}
          <Link to="/conhecimentos/boas-praticas/tipos-primitivos" className={brandLink}>
            primitivo que merece virar objeto de valor
          </Link>{' '}
          — um <Term>Money</Term> que carrega valor e moeda e sabe se somar com precisão.
        </Callout>
      </Section>
    </>
  ),
}
