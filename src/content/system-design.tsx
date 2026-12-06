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
 * Conteúdo da seção System Design na prática. Chave = slug do tópico.
 * Texto didático, 3ª pessoa — fundamentos de escala + estudos de caso.
 */
export const systemDesignContent: Record<string, ReactNode> = {
  'zero-a-1-milhao': (
    <>
      <Lead>
        Escalar não é ligar uma chave: é uma sequência de decisões, cada uma resolvendo o gargalo
        que a anterior expôs. A jornada de um servidor único até 1 milhão de usuários mostra essa
        ordem.
      </Lead>

      <Section title="A progressão típica">
        <Flow
          steps={[
            { title: 'Tudo num servidor', desc: 'app + banco juntos' },
            { title: 'Separar camadas', desc: 'app ⟷ banco dedicados' },
            { title: 'Escala vertical', desc: 'mais CPU/RAM (limite)' },
            { title: 'Escala horizontal', desc: 'réplicas + load balancer' },
          ]}
        />
        <P>
          Começa-se subindo a máquina (<Term>escala vertical</Term>), que é simples mas tem teto e
          custo crescente. O próximo passo é replicar a aplicação atrás de um{' '}
          <Term>load balancer</Term> (escala horizontal) — o que exige a aplicação ser{' '}
          <Term>stateless</Term>.
        </P>
      </Section>

      <Section title="Os gargalos na ordem em que aparecem">
        <Bullets
          items={[
            'Banco vira o gargalo → read replicas para leitura e cache (cache-aside) para dados quentes.',
            'Latência por distância → CDN para estáticos e conteúdo próximo do usuário.',
            'Picos e acoplamento → fila/eventos para processar de forma assíncrona.',
            'Escrita/volume estoura o nó → sharding do banco.',
          ]}
        />
      </Section>

      <Callout variant="tip" title="Escale o que dói">
        Não existe arquitetura “de 1 milhão” pronta. Cada etapa resolve um gargalo medido — e cada
        uma cobra em complexidade. Escale sob demanda, não por antecipação.
      </Callout>
    </>
  ),

  'load-balancing': (
    <>
      <Lead>
        Escalabilidade horizontal não é só “criar réplicas e botar um load balancer”. O{' '}
        <Term>balanceador de carga</Term> distribui as requisições entre as instâncias — e entender
        como ele faz isso é o que separa teoria de prática.
      </Lead>

      <Section title="Vertical x horizontal">
        <Compare
          left={{
            title: 'Vertical (scale up)',
            items: [
              'Mais CPU, RAM e disco no mesmo servidor.',
              'Simples, sem mudar a arquitetura.',
              'Tem teto físico e fica caro no limite.',
            ],
          }}
          right={{
            title: 'Horizontal (scale out)',
            items: [
              'Mais instâncias atrás de um load balancer.',
              'Escala quase sem teto e tolera falhas.',
              'Exige app stateless e sessão externa (Redis).',
            ],
          }}
        />
      </Section>

      <Section title="Como o balanceador decide">
        <Bullets
          items={[
            <>
              <Term>Round-robin:</Term> alterna entre as instâncias em ordem.
            </>,
            <>
              <Term>Least connections:</Term> manda para quem está menos ocupado.
            </>,
            <>
              <Term>IP hash / sticky session:</Term> fixa o usuário numa instância (quando há
              estado).
            </>,
            <>
              <Term>Health checks:</Term> tira do rodízio a instância que parou de responder.
            </>,
          ]}
        />
      </Section>

      <Section title="L4 x L7">
        <P>
          Um load balancer de <Term>camada 4</Term> (transporte) roteia por IP/porta, sem olhar o
          conteúdo. Um de <Term>camada 7</Term> (aplicação) entende HTTP e pode rotear por rota,
          header ou cookie — mais inteligente, um pouco mais caro.
        </P>
        <Callout variant="info" title="Stateless é a base">
          Para balancear de verdade, qualquer instância tem que atender qualquer requisição. Estado
          de sessão vai para fora da aplicação (ex.: Redis), senão o balanceamento quebra.
        </Callout>
      </Section>
    </>
  ),

  'url-shortener': (
    <>
      <Lead>
        Encurtar URL parece trivial, mas usa os mesmos princípios de sistemas com milhões de
        usuários. É um clássico de entrevista justamente porque a “simplicidade” esconde decisões de
        escala.
      </Lead>

      <Section title="O método (serve para qualquer system design)">
        <Flow
          steps={[
            { title: 'Requisitos', desc: 'funcionais + não funcionais' },
            { title: 'Estimativas', desc: 'conta, não chute' },
            { title: 'Banco', desc: 'escolhido pelo atributo' },
            { title: 'Arquitetura', desc: 'e os trade-offs' },
          ]}
        />
        <P>
          Toda arquitetura existe para atender requisitos. Aqui os <Term>funcionais</Term> são dois
          (encurtar; redirecionar) e os <Term>não funcionais</Term> ditam o resto: 100 milhões de
          URLs/dia, código o mais curto possível, retenção de 10 anos, alta disponibilidade e{' '}
          <Term>10 leituras para cada escrita</Term>.
        </P>
      </Section>

      <Section title="Fazendo a conta">
        <P>
          Os números decidem a arquitetura. Partindo de 100 milhões de URLs por dia e da proporção
          10:1 de leitura:
        </P>
        <Bullets
          items={[
            <>
              <Term>Escritas:</Term> 100 mi ÷ 86.400 s ≈ <Term>1.160 req/s</Term>.
            </>,
            <>
              <Term>Leituras:</Term> 1.160 × 10 ≈ <Term>11.600 req/s</Term>.
            </>,
            <>
              <Term>Volume:</Term> 100 mi × 365 × 10 ≈ <Term>365 bilhões de registros</Term> em 10
              anos.
            </>,
            <>
              <Term>Armazenamento:</Term> 365 bi × 100 bytes ≈ <Term>36,5 TB</Term>.
            </>,
          ]}
        />
      </Section>

      <Section title="O coração: gerar o código curto">
        <P>
          O desafio é produzir um identificador curto, único e difícil de adivinhar, usando só{' '}
          <Term>[0-9a-zA-Z]</Term> (base62). Duas abordagens comuns:
        </P>
        <Bullets
          items={[
            <>
              <Term>Contador + Base62:</Term> um número crescente convertido para base62 gera
              códigos curtos; precisa de um gerador de IDs distribuído para não colidir.
            </>,
            <>
              <Term>Hash da URL:</Term> pega um trecho de um hash; simples, mas exige tratar
              colisões.
            </>,
          ]}
        />
        <Callout variant="info" title="301 x 302 é decisão de arquitetura">
          O <Term>301</Term> (permanente) é cacheado pelo navegador/CDN: tira carga do servidor, mas
          você perde as métricas de clique. O <Term>302</Term> (temporário) força passar pelo
          servidor e preserva as métricas. Até o status code molda o desenho.
        </Callout>
      </Section>

      <Section title="O banco: Cassandra">
        <P>
          36,5 TB, 365 bilhões de linhas e alta disponibilidade apontam para um banco distribuído e
          colunar como o <Term>Cassandra</Term> (consistência ajustável, escala horizontal por{' '}
          <Link
            to="/conhecimentos/dados/sharding"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            sharding
          </Link>
          ). A lógica completa de como decidir isso está em{' '}
          <Link
            to="/conhecimentos/dados/escolha-de-banco"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            como escolher o banco
          </Link>
          .
        </P>
      </Section>

      <Section title="Arquitetura de leitura (read-heavy)">
        <P>
          Como quase tudo é redirect, a leitura domina. A API tenta o cache primeiro e só vai ao
          banco no miss — o padrão{' '}
          <Link
            to="/conhecimentos/backend/cache-aside"
            className="font-medium text-brand-400 hover:text-brand-300"
          >
            cache-aside
          </Link>
          .
        </P>
        <Diagram
          viewBox="0 0 560 190"
          label="Leitura do encurtador: a API consulta o Redis, no miss busca no Cassandra e popula o cache"
          caption="Leitura read-heavy: tenta o Redis; no miss, lê o Cassandra e popula o cache. Devolve 301/302."
        >
          <DNode x={16} y={70} w={110} title="Client" />
          <DNode x={200} y={70} w={120} tone="brand" title="API" sub="redirect service" />
          <DNode x={400} y={14} w={150} title="Redis" sub="cache de links quentes" />
          <DNode x={400} y={122} w={150} title="Cassandra" sub="código → URL longa" />
          <DEdge d="M126,95 L200,95" label="GET /abc123" labelX={163} labelY={88} />
          <DEdge d="M320,84 L400,52" label="1 · lê" labelX={352} labelY={60} />
          <DEdge d="M320,106 L400,150" label="2 · no miss, lê" labelX={352} labelY={140} />
          <DEdge
            d="M470,122 L470,66"
            dashed
            label="3 · popula"
            labelX={482}
            labelY={98}
            anchor="start"
          />
        </Diagram>
        <Callout variant="tip" title="Mesma receita dos gigantes">
          Sistema read-heavy = cache agressivo + banco escalável para leitura. É o mesmo princípio
          por trás de YouTube, Instagram e Uber.
        </Callout>
      </Section>
    </>
  ),

  'google-drive': (
    <>
      <Lead>
        Projetar um armazenamento de arquivos como o Google Drive junta object storage, metadados e{' '}
        <Term>sincronização</Term> em tempo real entre o dispositivo do usuário e a nuvem.
      </Lead>

      <Section title="Requisitos">
        <Bullets
          items={[
            'Upload e download de arquivos (milhões por dia).',
            'Sincronizar mudanças entre dispositivos e a nuvem.',
            'Compartilhamento e versionamento.',
          ]}
        />
      </Section>

      <Section title="Separar bytes de metadados">
        <P>
          Os <Term>bytes</Term> do arquivo vão para um <Term>object storage</Term> (ex.: S3), barato
          e infinito. Os <Term>metadados</Term> (nome, dono, versão, permissões, estrutura de
          pastas) vão para um banco próprio. Arquivos grandes sobem em <Term>chunks</Term>, o que
          permite retomar upload e deduplicar blocos repetidos.
        </P>
        <Flow
          steps={[
            { title: 'Arquivo', desc: 'dividido em chunks' },
            { title: 'Object storage', desc: 'guarda os blocos' },
            { title: 'Metadados', desc: 'índice de chunks/versões' },
            { title: 'Sync', desc: 'notifica dispositivos' },
          ]}
        />
      </Section>

      <Section title="A sincronização é o pulo do gato">
        <P>
          O cliente observa a pasta local e envia só o que mudou; o servidor avisa os outros
          dispositivos (via long polling, SSE ou WebSocket) de que há novidade. Comparando chunks,
          transfere-se apenas o <Term>delta</Term>, não o arquivo inteiro.
        </P>
        <Callout variant="warn" title="Conflitos existem">
          Dois dispositivos editam offline o mesmo arquivo → precisa de estratégia de resolução
          (versões, “cópia em conflito”). Sincronização em tempo real sempre convive com isso.
        </Callout>
      </Section>
    </>
  ),

  ticketmaster: (
    <>
      <Lead>
        Vender ingressos parece um CRUD, até dez mil pessoas tentarem comprar a mesma poltrona no
        mesmo segundo. O desafio central é <Term>concorrência</Term>: não vender o mesmo lugar duas
        vezes.
      </Lead>

      <Section title="Requisitos">
        <Bullets
          items={[
            'Buscar eventos e ver mapa de assentos disponíveis.',
            'Reservar e comprar assentos, sem overbooking.',
            'Aguentar picos enormes no lançamento de um show concorrido.',
          ]}
        />
      </Section>

      <Section title="Reserva com expiração">
        <P>
          Ao escolher um assento, ele é <Term>bloqueado temporariamente</Term> (ex.: 10 minutos)
          para aquele usuário concluir o pagamento. Se não pagar, o lock expira e o assento volta.
          Isso evita que o item fique preso para sempre e dá uma janela justa de compra.
        </P>
        <Flow
          steps={[
            { title: 'Seleciona', desc: 'assento' },
            { title: 'Lock', desc: 'reserva com TTL' },
            { title: 'Paga', desc: 'dentro do prazo' },
            { title: 'Confirma', desc: 'ou expira e libera' },
          ]}
        />
      </Section>

      <Section title="Garantindo unicidade sob concorrência">
        <Bullets
          items={[
            'Lock distribuído (ex.: Redis) ou controle de concorrência no banco (constraint única / optimistic locking).',
            'Fila para absorver o pico de lançamento sem derrubar o banco.',
            'CDC/eventos para propagar “assento vendido” aos read models e à busca.',
          ]}
        />
        <Callout variant="info" title="Consistência forte onde importa">
          Catálogo e busca toleram consistência eventual; a venda do assento, não. O segredo é
          aplicar consistência forte só no ponto crítico.
        </Callout>
      </Section>
    </>
  ),

  youtube: (
    <>
      <Lead>
        Distribuir vídeo em escala planetária são, na prática, dois problemas distintos: o{' '}
        <Term>upload</Term> massivo de arquivos enormes e o <Term>streaming</Term> para bilhões de
        telas. É o clássico “projete o YouTube”.
      </Lead>

      <Section title="Requisitos">
        <Bullets
          items={[
            'Upload de vídeos (milhões por dia).',
            'Assistir com baixa latência e sem travar, em qualquer rede/dispositivo.',
            'Processar, armazenar e distribuir a escala planetária.',
          ]}
        />
      </Section>

      <Section title="A escala em números">
        <Bullets
          items={[
            <>
              <Term>500 milhões de visualizações/dia</Term> (100 mi de usuários × 5 vídeos) — o lado
              de leitura é massivo.
            </>,
            <>
              Até <Term>256 GB por vídeo</Term> e ~1 milhão de uploads/dia ≈ <Term>256 PB/dia</Term>{' '}
              de ingestão.
            </>,
          ]}
        />
      </Section>

      <Section title="Upload grande: direto para o storage">
        <P>
          A intuição errada é mandar o vídeo num POST para o servidor. Um arquivo de 256 GB não
          trafega por HTTP: estoura o limite de payload (413) ou dá timeout (408). E convertê-lo em{' '}
          <Term>base64</Term> dentro de um JSON infla <Term>+33%</Term> (256 GB → ~341 GB) e
          exigiria tudo isso em memória. Inviável.
        </P>
        <P>
          A solução é o <Term>multipart upload</Term>: a API só processa os metadados e devolve uma
          URL de upload; o cliente envia o arquivo em partes{' '}
          <Term>direto para o object storage</Term> (S3), sem passar pelo servidor — o que ainda
          deixa o upload <Term>retomável</Term>.
        </P>
        <Diagram
          viewBox="0 0 560 210"
          label="Upload do YouTube: metadados vão para a API e para o banco; os bytes vão direto do cliente para o S3 em multipart"
          caption="O arquivo não passa pelo servidor: a API cuida dos metadados e libera uma URL; o cliente manda as partes direto pro S3."
        >
          <DNode x={16} y={78} w={120} title="Client" />
          <DNode x={210} y={20} w={120} tone="brand" title="API" sub="só metadados" />
          <DNode x={410} y={20} w={140} title="Metadata DB" sub="título, dono, status" />
          <DNode x={410} y={132} w={140} tone="accent" title="S3" sub="object storage" />
          <DEdge
            d="M136,96 L210,54"
            label="1 · metadados"
            labelX={150}
            labelY={60}
            anchor="start"
          />
          <DEdge d="M330,46 L410,46" label="grava" labelX={370} labelY={38} />
          <DEdge
            d="M210,62 L136,104"
            dashed
            label="2 · URL de upload"
            labelX={150}
            labelY={118}
            anchor="start"
          />
          <DEdge
            d="M136,116 L410,168"
            label="3 · bytes em multipart (direto)"
            labelX={250}
            labelY={190}
          />
        </Diagram>
      </Section>

      <Section title="Do original ao player: transcode + CDN">
        <Flow
          steps={[
            { title: 'Original', desc: 'no S3' },
            { title: 'Transcode', desc: 'múltiplas resoluções' },
            { title: 'Segmentos', desc: 'pequenos pedaços' },
            { title: 'CDN', desc: 'distribui perto do usuário' },
          ]}
        />
        <P>
          O vídeo é <Term>transcodificado</Term> em várias resoluções e quebrado em pequenos
          segmentos. Isso habilita o <Term>adaptive bitrate</Term>: o player escolhe a qualidade
          conforme a banda, trocando em tempo real para não travar.
        </P>
      </Section>

      <Section title="Por que a CDN é o centro">
        <P>
          Servir vídeo do servidor de origem para o mundo seria inviável. A <Term>CDN</Term> mantém
          os segmentos em servidores de borda espalhados pelo globo, perto do espectador — o que
          corta latência e tira a carga da origem. O metadado (título, views, canal) fica em bancos
          à parte, com cache pesado para leitura.
        </P>
        <Callout variant="tip" title="Upload é write-heavy; view é read-heavy">
          São dois sistemas convivendo: um pipeline assíncrono de ingestão/processamento e uma malha
          de distribuição otimizada para leitura massiva. Cada um escala de um jeito.
        </Callout>
      </Section>
    </>
  ),

  'placar-tempo-real': (
    <>
      <Lead>
        Um placar ao vivo (estilo o da Copa no Google) junta dois mundos: entregar atualizações em{' '}
        <Term>tempo real</Term> para milhões de telas e guardar o <Term>histórico</Term> completo de
        estatísticas.
      </Lead>

      <Section title="Requisitos">
        <Bullets
          items={[
            'Resultado ao vivo, atualizando sem o usuário recarregar a página.',
            'Histórico e estatísticas de jogos, times e jogadores.',
          ]}
        />
      </Section>

      <Section title="O lado tempo real">
        <P>
          Cada lance (gol, cartão) é um <Term>evento</Term> publicado num broker como o{' '}
          <Term>Kafka</Term>. Serviços consomem esses eventos e empurram a atualização para o
          front-end via <Term>SSE</Term> — fluxo só do servidor para a tela, ideal aqui. Um Redis
          pub/sub ajuda a espalhar o evento entre todas as réplicas que mantêm conexões abertas.
        </P>
        <Flow
          steps={[
            { title: 'Lance', desc: 'evento (gol)' },
            { title: 'Kafka', desc: 'log de eventos' },
            { title: 'Serviço', desc: 'consome e processa' },
            { title: 'SSE', desc: 'empurra para as telas' },
          ]}
        />
      </Section>

      <Section title="O lado histórico">
        <P>
          Como cada lance já é um evento imutável, <Term>event sourcing</Term> cai como uma luva: o
          placar atual é a projeção dos eventos daquela partida, e todo o histórico fica disponível
          para estatísticas — sem perder nada pelo caminho.
        </P>
        <Callout variant="info" title="Mesmo evento, dois usos">
          O stream de eventos alimenta ao mesmo tempo a tela ao vivo (tempo real) e as projeções de
          estatística (histórico). Um só fluxo, dois produtos.
        </Callout>
      </Section>
    </>
  ),

  ddia: (
    <>
      <Lead>
        <Term>Designing Data-Intensive Applications</Term>, de Martin Kleppmann, é a referência que
        amarra praticamente todos os temas desta seção. Serve de júnior a arquiteto — pede só noção
        de web, SQL e redes.
      </Lead>

      <Section title="Por que ele é a bíblia de sistemas de dados">
        <P>
          Kleppmann foi arquiteto no LinkedIn, ajudou a criar o Apache Samza e é professor em
          Cambridge. O livro tira o leitor do mundo de “CRUD + framework” e mostra como pensar
          sistemas de grande porte a partir de três pilares: <Term>confiabilidade</Term>,{' '}
          <Term>escalabilidade</Term> e <Term>manutenibilidade</Term>.
        </P>
      </Section>

      <Section title="O que você leva dele">
        <Bullets
          items={[
            'Modelos de dados e armazenamento (relacional, documento, grafo; como o banco guarda por baixo).',
            'Replicação, particionamento (sharding) e transações.',
            'Os limites dos sistemas distribuídos: consistência, consenso e as garantias reais.',
            'Processamento em lote e em stream (base de event sourcing e EDA).',
          ]}
        />
      </Section>

      <Callout variant="tip" title="Leitura recomendada">
        É denso e vale ser lido aos poucos, junto com a prática. Cada capítulo ilumina um dos
        tópicos de mensageria, dados e system design deste portal.
      </Callout>
    </>
  ),
}
