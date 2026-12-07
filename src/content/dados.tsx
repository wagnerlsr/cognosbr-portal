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

const brandLink = 'font-medium text-brand-400 hover:text-brand-300'

/** Conteúdo da seção Dados & Busca. Chave = slug do tópico. Texto didático, 3ª pessoa. */
export const dadosContent: Record<string, ReactNode> = {
  postgresql: (
    <>
      <Lead>
        PostgreSQL é o banco relacional open source mais escolhido em projetos novos: robusto,
        extensível e com recursos avançados (JSONB, CTEs, window functions, busca textual, extensões
        como o pgvector).
      </Lead>

      <Section title="Índices">
        <P>
          Índice é a estrutura que acelera a busca — ao custo de espaço e de escrita um pouco mais
          lenta. Escolher o tipo certo é o que separa uma query instantânea de uma que varre a
          tabela inteira.
        </P>
        <Bullets
          items={[
            <>
              <Term>B-tree:</Term> o padrão, para igualdade e ordenação.
            </>,
            <>
              <Term>GIN:</Term> para JSONB, arrays e busca textual.
            </>,
            <>
              <Term>Compostos e parciais:</Term> cobrem consultas específicas com menos custo.
            </>,
          ]}
        />
      </Section>

      <Section title="Recursos avançados">
        <Bullets
          items={[
            'Transações e MVCC (controle de concorrência sem travar leitura).',
            'JSONB para dados semi-estruturados dentro do relacional.',
            'Particionamento de tabelas grandes; CTEs e window functions para consultas complexas.',
          ]}
        />
        <Callout variant="tip" title="Dica de ouro">
          Índice faltando (ou errado) é a causa número um de query lenta. Use EXPLAIN ANALYZE para
          ver o plano real de execução antes de otimizar no escuro.
        </Callout>
      </Section>
    </>
  ),

  elasticsearch: (
    <>
      <Lead>
        Elasticsearch é um motor de busca e análise distribuído, feito para pesquisa textual rápida
        e relevante e para agregações sobre grandes volumes. É construído sobre a biblioteca Apache
        Lucene.
      </Lead>

      <Section title="Como ele indexa (o pulo do gato)">
        <P>
          Diferente de um banco relacional, ele usa um <Term>índice invertido</Term>: em vez de
          guardar “documento → texto”, guarda “termo → em quais documentos aparece”. Por isso buscar
          uma palavra em milhões de documentos é tão rápido.
        </P>
        <Flow
          steps={[
            { title: 'Documento', desc: 'JSON entra' },
            { title: 'Análise', desc: 'tokeniza, minúsculas, stemming' },
            { title: 'Índice invertido', desc: 'termo → documentos' },
            { title: 'Busca', desc: 'casa e ranqueia' },
          ]}
        />
      </Section>

      <Section title="Conceitos">
        <Bullets
          items={[
            <>
              <Term>Índice:</Term> uma coleção de documentos JSON (análogo a uma tabela).
            </>,
            <>
              <Term>Mapping:</Term> o schema — os tipos de cada campo e como são analisados.
            </>,
            <>
              <Term>Shards e réplicas:</Term> o índice é particionado (shards) para escalar e
              copiado (réplicas) para resiliência.
            </>,
            <>
              <Term>Analisadores:</Term> definem como o texto é quebrado em termos (há um específico
              para português).
            </>,
          ]}
        />
      </Section>

      <Section title="Relevância (scoring)">
        <P>
          Os resultados vêm ordenados por relevância, não por ordem fixa. O algoritmo padrão (BM25)
          pesa a frequência do termo, o quanto ele é raro e o tamanho do campo. É possível ajustar
          com boosting (dar mais peso a certos campos).
        </P>
      </Section>

      <Section title="Além da busca">
        <Bullets
          items={[
            'Agregações: dashboards e analytics sobre os dados indexados.',
            'Observabilidade: o Elastic Stack (Beats/Logstash → Elasticsearch → Kibana) para logs.',
            'Busca híbrida: combinar texto com vetores (kNN) para casos de RAG.',
          ]}
        />
      </Section>

      <Section title="Padrões e boas práticas">
        <Bullets
          items={[
            'Definir mapping explícito — não confiar só no mapeamento dinâmico.',
            'Escolher o analisador por idioma (português, no caso brasileiro).',
            'Planejar o número de shards: nem de menos (não escala) nem demais (overhead).',
            'Usar alias para reindexar sem downtime.',
            'Não usá-lo como fonte da verdade: ele é índice de busca, alimentado a partir do banco.',
          ]}
        />
        <Callout variant="info" title="Padrão mais comum">
          PostgreSQL como fonte da verdade + Elasticsearch como índice de busca, mantidos em
          sincronia por CDC (ex.: Debezium).
        </Callout>
      </Section>
    </>
  ),

  'full-text-search': (
    <>
      <Lead>
        Precisa de um campo de busca? A primeira intuição — um <Term>LIKE '%texto%'</Term> no SQL —
        é lenta e burra. Antes de subir um Elasticsearch, vale saber que o próprio MySQL e o
        PostgreSQL fazem <Term>full text search</Term> de verdade, com relevância.
      </Lead>

      <Section title="Por que o LIKE não serve">
        <P>
          O <Term>LIKE</Term> procura <Term>caracteres</Term>, não palavras. Buscar “Ana” traz
          Adriana, Luciana e Vanessa; buscar “Júlia” traz Juliana. Ele não entende idioma, não
          ranqueia por relevância e não acha busca composta (“anel prata”). E o pior: com o coringa
          no início (<Term>'%ana%'</Term>) ele não usa índice — faz um <Term>full table scan</Term>,
          varrendo registro por registro.
        </P>
        <Callout variant="warn" title="Gargalo que cresce rápido">
          Numa tabela de 10 mil linhas, cada busca varre as 10 mil. Cem usuários buscando ao mesmo
          tempo são um milhão de leituras. O custo cresce de forma linear com usuários × registros —
          o banco engasga.
        </Callout>
      </Section>

      <Section title="A solução: índice invertido">
        <P>
          Full text search troca a varredura por um <Term>índice invertido</Term>: o banco quebra o
          texto em tokens, descarta preposições e guarda “palavra → em quais registros aparece”. A
          busca consulta esse índice, não a tabela — como ir ao índice remissivo no fim do livro em
          vez de ler página por página.
        </P>
        <Flow
          steps={[
            { title: 'Tokenização', desc: 'quebra em palavras' },
            { title: 'Stop words', desc: 'descarta “de”, “a”…' },
            { title: 'Índice invertido', desc: 'palavra → registros' },
            { title: 'Ranking', desc: 'ordena por relevância' },
          ]}
        />
        <P>
          No MySQL cria-se um <Term>FULLTEXT INDEX</Term> e busca-se com{' '}
          <Term>MATCH(...) AGAINST(...)</Term>. O ganho de performance é de ordens de grandeza: num
          teste, o custo caiu de ~1.028 (table scan) para ~0,35. No PostgreSQL usa-se{' '}
          <Term>to_tsvector</Term> e <Term>to_tsquery</Term>, com um índice <Term>GIN</Term> — sem o
          índice, ele monta a estrutura em tempo de execução e fica lento (139 ms); com o GIN, cai
          para 0,3 ms.
        </P>
      </Section>

      <Section title="MySQL × PostgreSQL">
        <Compare
          left={{
            title: 'MySQL FULLTEXT',
            items: [
              'índice invertido, ranking por relevância, busca composta',
              'simples: duas linhas e funciona',
              'suporte a idioma e sinônimos limitado',
              'a porta de entrada da busca inteligente',
            ],
          }}
          right={{
            title: 'PostgreSQL (tsvector)',
            items: [
              'lexemas (stemming): “programador/programação” caem no mesmo radical',
              'entende plural, singular e idioma (configura português)',
              'thesaurus: sinônimos configuráveis (carro = automóvel = veículo)',
              'peso por campo — título vale mais que descrição',
            ],
          }}
        />
        <Callout variant="info" title="Quando passar para o Elasticsearch">
          Full text search no SQL resolve muito caso sem infraestrutura extra. Quando a busca vira o
          coração do produto — volume altíssimo, relevância fina, facetas, autocomplete, busca
          híbrida com vetores —, aí sim vale o{' '}
          <Link to="/conhecimentos/dados/elasticsearch" className={brandLink}>
            Elasticsearch
          </Link>{' '}
          dedicado, mantido em sincronia com o banco por{' '}
          <Link to="/conhecimentos/mensageria/cdc" className={brandLink}>
            CDC
          </Link>
          . Para escala de escrita, o{' '}
          <Link to="/conhecimentos/dados/sharding" className={brandLink}>
            sharding
          </Link>{' '}
          entra em outra camada.
        </Callout>
      </Section>
    </>
  ),

  supabase: (
    <>
      <Lead>
        Supabase é uma plataforma “backend as a service” open source construída sobre o PostgreSQL:
        entrega banco, autenticação, storage e APIs automáticas prontos para usar.
      </Lead>

      <Section title="O que vem na caixa">
        <Bullets
          items={[
            <>
              <Term>PostgREST:</Term> uma API REST gerada automaticamente a partir das suas tabelas.
            </>,
            <>
              <Term>Realtime:</Term> ouvir mudanças no banco em tempo real via websockets.
            </>,
            <>
              <Term>Auth e Storage:</Term> login/usuários e arquivos integrados.
            </>,
            <>
              <Term>Row Level Security:</Term> regras de acesso no nível da linha, dentro do próprio
              banco.
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="Sem lock-in">
        Como por baixo é PostgreSQL puro, você continua com SQL de verdade e pode sair da plataforma
        levando o banco — diferente de bancos proprietários fechados.
      </Callout>
    </>
  ),

  'iceberg-lakehouse': (
    <>
      <Lead>
        Lakehouse une o lado barato e flexível do <Term>data lake</Term> (arquivos em object
        storage, como o S3) com a confiabilidade de um <Term>data warehouse</Term> (transações,
        schema, SQL). O Apache Iceberg é um formato de tabela aberto que torna isso possível.
      </Lead>

      <Section title="O que o Iceberg entrega">
        <Bullets
          items={[
            'Transações ACID sobre arquivos no lake — sem corromper dados em escritas concorrentes.',
            'Evolução de schema sem reescrever tudo.',
            'Time travel: consultar o estado da tabela em um momento passado.',
            'Lido por várias engines: Spark, Trino, Flink.',
          ]}
        />
      </Section>

      <Callout variant="info" title="A ideia central">
        Separa o armazenamento (barato e aberto) da engine de processamento. Você troca de engine
        sem mover os dados. Concorre com Delta Lake e Apache Hudi.
      </Callout>
    </>
  ),

  snowflake: (
    <>
      <Lead>
        Snowflake é um data warehouse em nuvem (SaaS) voltado a analytics: SQL sobre grandes
        volumes, com separação entre armazenamento e computação.
      </Lead>

      <Section title="O que o diferencia">
        <Bullets
          items={[
            'Computação (warehouses) escala de forma independente do armazenamento.',
            'Modelo de pagamento por uso; administração quase nula.',
            'Compartilhamento de dados entre contas sem copiar.',
            'Suporte nativo a dados semi-estruturados (JSON).',
          ]}
        />
      </Section>

      <Callout variant="warn" title="Para que serve (e para que não)">
        Forte em analytics e BI (OLAP). Não é um banco transacional (OLTP) para sua aplicação do dia
        a dia.
      </Callout>
    </>
  ),

  'motores-regras': (
    <>
      <Lead>
        Um motor de regras (rules engine) separa a lógica de negócio — as regras do tipo “se X e Y,
        então Z” — do código da aplicação, para que ela mude sem redeploy e possa ser gerida por
        especialistas de negócio.
      </Lead>

      <Section title="Como funciona">
        <P>
          As regras são declaradas (por exemplo, no Drools, no mundo Java) e o motor as avalia
          contra os “fatos” recebidos, disparando as ações das regras que casam. Útil onde há muitas
          regras que mudam com frequência: elegibilidade, precificação, detecção de fraude, crédito.
        </P>
      </Section>

      <Callout variant="info" title="Trade-off">
        Ganho: mudar uma regra sem tocar no código. Custo: mais uma ferramenta e complexidade. Vale
        a pena quando as regras são muitas e realmente voláteis.
      </Callout>
    </>
  ),

  sharding: (
    <>
      <Lead>
        Sharding (fragmentação) é dividir os dados de um banco em vários nós (<Term>shards</Term>),
        cada um com uma fatia do total. É como se escala <Term>escrita</Term> horizontalmente — algo
        que réplicas de leitura não resolvem.
      </Lead>

      <Section title="Réplica x shard">
        <Compare
          left={{
            title: 'Read replica',
            items: [
              'Copia os mesmos dados em vários nós.',
              'Escala leitura; a escrita continua num nó só.',
              'Todo nó tem o banco inteiro.',
            ],
          }}
          right={{
            title: 'Shard',
            items: [
              'Cada nó guarda uma parte diferente dos dados.',
              'Escala escrita e volume total.',
              'Nenhum nó tem tudo.',
            ],
          }}
        />
      </Section>

      <Section title="A shard key manda em tudo">
        <P>
          A <Term>chave de particionamento</Term> decide em qual shard cada registro cai. Escolhê-la
          mal gera <Term>hot shards</Term> (um nó sobrecarregado enquanto outros ficam ociosos) e
          consultas que precisam varrer todos os shards.
        </P>
        <Bullets
          items={[
            <>
              <Term>Por hash da chave:</Term> distribui bem, mas dificulta consultas por intervalo.
            </>,
            <>
              <Term>Por intervalo (range):</Term> ótimo para faixas, mas pode concentrar carga.
            </>,
            'Escolha a chave pelo padrão de acesso mais comum (ex.: sempre por cliente → shard por cliente).',
          ]}
        />
      </Section>

      <Section title="O preço de fragmentar">
        <Bullets
          items={[
            'Queries que cruzam shards são caras (fan-out + junção na aplicação).',
            'JOINs e transações entre shards praticamente somem.',
            'Rebalancear quando um shard enche é trabalhoso.',
          ]}
        />
        <Callout variant="warn" title="Último recurso de escala">
          Antes de fragmentar, esgote índices, cache e read replicas. Sharding resolve volume e
          escrita de verdade, mas adiciona muita complexidade operacional.
        </Callout>
      </Section>
    </>
  ),

  'escolha-de-banco': (
    <>
      <Lead>
        “Relacional quando há relação, NoSQL quando precisa de performance” é resposta rasa. A
        escolha certa nasce dos <Term>requisitos</Term> e dos <Term>trade-offs</Term> — não do tipo
        do dado.
      </Lead>

      <Section title="O que realmente pesa na decisão">
        <Bullets
          items={[
            'Padrão de acesso: como os dados são lidos e escritos (por chave? por faixa? agregações?).',
            'Consistência x disponibilidade x partição (teorema CAP) sob falha de rede.',
            'Volume e escala de escrita: cabe num nó ou vai precisar fragmentar?',
            'Modelo de consulta: relações e transações, ou leitura desnormalizada e veloz?',
            'Operação e custo: time, maturidade da ferramenta, serviço gerenciado.',
          ]}
        />
      </Section>

      <Section title="Famílias e para que brilham">
        <Bullets
          items={[
            <>
              <Term>Relacional (PostgreSQL, MySQL):</Term> transações ACID, integridade, consultas
              ricas. O default sensato para a maioria.
            </>,
            <>
              <Term>Documento (MongoDB):</Term> agregados desnormalizados, schema flexível, leitura
              por documento.
            </>,
            <>
              <Term>Chave-valor (Redis, DynamoDB):</Term> acesso por chave ultrarrápido, cache,
              sessões.
            </>,
            <>
              <Term>Coluna larga (Cassandra, ScyllaDB):</Term> escrita massiva e escala horizontal
              nativa.
            </>,
            <>
              <Term>Busca (Elasticsearch):</Term> busca textual e relevância — complementa o banco
              principal, não o substitui.
            </>,
          ]}
        />
      </Section>

      <Callout variant="tip" title="Não existe bala de prata">
        Tudo é trade-off: cada escolha paga em outro lugar. Sistemas grandes costumam usar vários
        bancos — cada um para o que faz bem (poliglotismo de persistência). Comece pelo requisito,
        termine na ferramenta.
      </Callout>
    </>
  ),

  'web-scraping': (
    <>
      <Lead>
        Web scraping é extrair dados de páginas web; web crawling é navegar e descobrir essas
        páginas (seguindo links). Na prática andam juntos — um robô percorre o site e, em cada
        página, extrai o que interessa. Python tem a caixa de ferramentas mais madura para isso.
      </Lead>

      <Section title="Scraping x crawling">
        <Compare
          left={{
            title: 'Scraping (extrair)',
            items: [
              'Pega os dados de uma página já conhecida.',
              'Ex.: ler preço, título e nota de um produto.',
              'Foco: parsear o HTML e achar os campos.',
            ],
          }}
          right={{
            title: 'Crawling (percorrer)',
            items: [
              'Descobre e visita páginas seguindo links.',
              'Ex.: varrer um catálogo inteiro, página a página.',
              'Foco: navegação, fila de URLs e deduplicação.',
            ],
          }}
        />
      </Section>

      <Section title="A caixa de ferramentas (Python)">
        <Bullets
          items={[
            <>
              <Term>requests / httpx:</Term> baixam o HTML. O httpx ainda faz chamadas assíncronas.
            </>,
            <>
              <Term>BeautifulSoup (+ lxml):</Term> parseiam o HTML e extraem por seletores
              CSS/XPath. Ideais para páginas estáticas e scripts simples.
            </>,
            <>
              <Term>Scrapy:</Term> framework completo de crawling — requisições assíncronas,
              concorrência, retries, throttling, pipelines de processamento e export. É a escolha
              para escala e produção.
            </>,
            <>
              <Term>Playwright / Selenium:</Term> automatizam um navegador real. Necessários quando
              a página só monta o conteúdo depois do JavaScript (SPAs) ou exige interação (login,
              cliques, rolagem infinita). O Playwright é o mais moderno — rápido, assíncrono,
              headless e multi-navegador.
            </>,
          ]}
        />
      </Section>

      <Section title="Como escolher">
        <Compare
          left={{
            title: 'HTML estático',
            items: [
              'O conteúdo já vem no HTML da resposta.',
              'requests + BeautifulSoup resolve.',
              'Scrapy quando são muitas páginas / produção.',
            ],
          }}
          right={{
            title: 'Renderizado por JS',
            items: [
              'O conteúdo aparece só depois do JavaScript.',
              'Precisa de navegador: Playwright (ou Selenium).',
              'Mais lento e pesado — use só quando necessário.',
            ],
          }}
        />
        <Callout variant="tip" title="Regra prática">
          Olhe o HTML cru primeiro (o que vem na resposta, não o que o navegador renderiza). Se o
          dado já está lá, não precisa de navegador — e o scraper fica muito mais rápido e barato.
        </Callout>
      </Section>

      <Section title="O pipeline">
        <Flow
          steps={[
            { title: 'Baixar', desc: 'requests / Scrapy / navegador' },
            { title: 'Parsear', desc: 'seletores CSS / XPath' },
            { title: 'Limpar', desc: 'normaliza e valida' },
            { title: 'Armazenar', desc: 'banco, lakehouse, busca' },
          ]}
        />
        <P>
          O dado coletado raramente é o produto final: ele alimenta um banco, um{' '}
          <Link to="/conhecimentos/dados/iceberg-lakehouse" className={brandLink}>
            lakehouse
          </Link>
          , um índice de{' '}
          <Link to="/conhecimentos/dados/elasticsearch" className={brandLink}>
            busca
          </Link>{' '}
          ou uma base de conhecimento para{' '}
          <Link to="/conhecimentos/ia/rag" className={brandLink}>
            RAG
          </Link>
          .
        </P>
      </Section>

      <Section title="Boas práticas, ética e lei">
        <Bullets
          items={[
            <>
              Respeitar o <Term>robots.txt</Term> e os Termos de Uso do site.
            </>,
            <>
              Controlar a taxa (delays, concorrência limitada) para não sobrecarregar o servidor.
            </>,
            <>
              Identificar-se com um User-Agent honesto e, quando houver, usar a API oficial em vez
              de raspar.
            </>,
            <>Fazer cache do que já baixou — reduz carga e custo e evita re-raspar à toa.</>,
            <>
              Cuidado com dados pessoais: a <Term>LGPD</Term> se aplica ao que você coleta e
              armazena.
            </>,
          ]}
        />
        <Callout variant="warn" title="Scraping não é terra sem lei">
          Sobrecarregar um site, ignorar os Termos de Uso ou coletar dados pessoais sem base legal
          tem consequência técnica (bloqueio) e jurídica. Raspe com responsabilidade e prefira
          fontes oficiais quando existirem.
        </Callout>
      </Section>

      <Section title="Desafios comuns (por que dá manutenção)">
        <Bullets
          items={[
            <>
              <Term>Mudança de layout:</Term> o site muda e o seletor quebra — scraper exige
              manutenção contínua.
            </>,
            <>
              <Term>Anti-bot:</Term> limite de requisições, bloqueio de IP e captchas. Rotação de
              User-Agent/proxy ajuda, mas respeite os limites do site.
            </>,
            <>
              <Term>Paginação e rolagem infinita:</Term> é preciso seguir a “próxima página” ou
              disparar o carregamento.
            </>,
            <>
              <Term>Dados sujos:</Term> formatos inconsistentes — limpeza e validação são metade do
              trabalho.
            </>,
          ]}
        />
        <Callout variant="info" title="No-code / low-code">
          Para coletas simples e agendadas, dá para montar fluxos no{' '}
          <Link to="/conhecimentos/integracoes/n8n" className={brandLink}>
            n8n
          </Link>{' '}
          sem escrever um crawler do zero.
        </Callout>
      </Section>
    </>
  ),
}
