import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { Bullets, Callout, Compare, Flow, Lead, P, Section, Term } from '@/components/content/Content'

/**
 * Conteúdo da seção Arquitetura & System Design. Chave = slug do tópico.
 * Texto didático, em terceira pessoa.
 */
export const arquiteturaContent: Record<string, ReactNode> = {
  'sistemas-distribuidos': (
    <>
      <Lead>
        Um sistema distribuído é um conjunto de máquinas que cooperam como se fossem uma só. Ganha-se
        escala e resiliência, mas a rede e a <Term>falha parcial</Term> mudam todas as regras do
        jogo.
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
        (por exemplo, o banco de dados e um broker de eventos) sem uma transação que cubra os dois. Se
        um lado falha e o outro não, os dados ficam inconsistentes.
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
          Não existe transação ACID que englobe, ao mesmo tempo, o PostgreSQL e o Kafka. Então gravar
          nos dois “na mão” é uma aposta: qualquer falha entre as duas escritas deixa o sistema
          torto.
        </P>
      </Section>

      <Section title="Soluções">
        <P>
          A saída é ter <Term>uma só escrita transacional</Term> e derivar o evento dela:
        </P>
        <Flow
          steps={[
            { title: 'Transação', desc: 'grava dado + outbox' },
            { title: 'Commit', desc: 'tudo ou nada' },
            { title: 'Relay / CDC', desc: 'lê a outbox' },
            { title: 'Broker', desc: 'publica o evento' },
          ]}
        />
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

  'c4-model': (
    <>
      <Lead>
        O C4 Model é uma forma simples de desenhar a arquitetura de software em quatro níveis de
        zoom, do mais amplo ao mais detalhado. Foi criado por Simon Brown para padronizar diagramas
        que qualquer pessoa entende, sem depender de ferramenta específica.
      </Lead>

      <Section title="Os quatro níveis">
        <Flow
          steps={[
            { title: 'Contexto', desc: 'o sistema + usuários e externos' },
            { title: 'Contêiner', desc: 'apps, serviços e bancos' },
            { title: 'Componente', desc: 'peças de um contêiner' },
            { title: 'Código', desc: 'classes (opcional)' },
          ]}
        />
        <Bullets
          items={[
            <>
              <Term>Contexto:</Term> o sistema como uma caixa só, cercado de usuários e sistemas
              externos. É o diagrama que o negócio entende.
            </>,
            <>
              <Term>Contêiner:</Term> as aplicações, serviços e bases de dados que o compõem — aqui
              “contêiner” é unidade executável, não necessariamente Docker.
            </>,
            <>
              <Term>Componente:</Term> os blocos internos de um contêiner e como se relacionam.
            </>,
            <>
              <Term>Código:</Term> classes e detalhes; raramente desenhado à mão.
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="Zoom progressivo">
        Cada nível é uma ampliação do anterior. A maioria dos times usa só os dois ou três primeiros —
        o suficiente para alinhar o time, apoiar ADRs e acelerar o onboarding.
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
          Consistência forte exige coordenação e sacrifica disponibilidade e escala. A eventual aceita
          uma pequena janela de divergência em troca de responder sempre e escalar bem. A maioria dos
          sistemas de grande porte escolhe a segunda — de propósito.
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
        Análise de causa raiz (RCA) é descobrir o que realmente originou um incidente — não só apagar
        o fogo — para que ele não se repita.
      </Lead>

      <Section title="Técnicas comuns">
        <Bullets
          items={[
            <>
              <Term>5 Porquês:</Term> perguntar “por quê” sucessivamente até chegar na origem, não no
              sintoma.
            </>,
            <>
              <Term>Ishikawa (espinha de peixe):</Term> mapear categorias de causa possíveis.
            </>,
            <>
              <Term>Correlação por observabilidade:</Term> cruzar logs, métricas e traces no tempo do
              incidente.
            </>,
            'Reconstruir a linha do tempo: o que aconteceu, em que ordem.',
          ]}
        />
      </Section>

      <Section title="Postmortem">
        <P>
          O resultado vira um postmortem <Term>sem culpados</Term> (blameless): o que aconteceu, o
          impacto, a linha do tempo, a causa raiz e — o mais importante — as ações preventivas. A meta
          é aprender, não punir.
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
        Code smell é um sinal na superfície do código que sugere um problema mais profundo de design.
        Não é um bug — o programa funciona — mas dificulta entender, manter e evoluir.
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
              <Term>Duplicated code</Term> e <Term>primitive obsession</Term> (tudo é string/int em
              vez de tipos de domínio).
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
          Smell é pista, não sentença. Avalie o contexto — nem todo “cheiro” precisa virar refatoração
          agora.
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
              <Term>Testcontainers:</Term> sobe dependências reais (PostgreSQL, Kafka) em Docker para
              testes de integração confiáveis.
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
        SonarQube é uma ferramenta de <Term>análise estática</Term>: examina o código sem executá-lo e
        aponta bugs, vulnerabilidades, code smells e cobertura de testes.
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
}
