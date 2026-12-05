import type { ReactNode } from 'react'

import { Bullets, Callout, Flow, Lead, P, Section, Term } from '@/components/content/Content'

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
          lenta. Escolher o tipo certo é o que separa uma query instantânea de uma que varre a tabela
          inteira.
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
          Índice faltando (ou errado) é a causa número um de query lenta. Use EXPLAIN ANALYZE para ver
          o plano real de execução antes de otimizar no escuro.
        </Callout>
      </Section>
    </>
  ),

  elasticsearch: (
    <>
      <Lead>
        Elasticsearch é um motor de busca e análise distribuído, feito para pesquisa textual rápida e
        relevante e para agregações sobre grandes volumes. É construído sobre a biblioteca Apache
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
              <Term>Shards e réplicas:</Term> o índice é particionado (shards) para escalar e copiado
              (réplicas) para resiliência.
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
          PostgreSQL como fonte da verdade + Elasticsearch como índice de busca, mantidos em sincronia
          por CDC (ex.: Debezium).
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
        Lakehouse une o lado barato e flexível do <Term>data lake</Term> (arquivos em object storage,
        como o S3) com a confiabilidade de um <Term>data warehouse</Term> (transações, schema, SQL).
        O Apache Iceberg é um formato de tabela aberto que torna isso possível.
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
        Separa o armazenamento (barato e aberto) da engine de processamento. Você troca de engine sem
        mover os dados. Concorre com Delta Lake e Apache Hudi.
      </Callout>
    </>
  ),

  snowflake: (
    <>
      <Lead>
        Snowflake é um data warehouse em nuvem (SaaS) voltado a analytics: SQL sobre grandes volumes,
        com separação entre armazenamento e computação.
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
        Forte em analytics e BI (OLAP). Não é um banco transacional (OLTP) para sua aplicação do dia a
        dia.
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
          As regras são declaradas (por exemplo, no Drools, no mundo Java) e o motor as avalia contra
          os “fatos” recebidos, disparando as ações das regras que casam. Útil onde há muitas regras
          que mudam com frequência: elegibilidade, precificação, detecção de fraude, crédito.
        </P>
      </Section>

      <Callout variant="info" title="Trade-off">
        Ganho: mudar uma regra sem tocar no código. Custo: mais uma ferramenta e complexidade. Vale a
        pena quando as regras são muitas e realmente voláteis.
      </Callout>
    </>
  ),
}
