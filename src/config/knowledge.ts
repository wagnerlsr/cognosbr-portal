/**
 * Domínios da seção "Conhecimentos".
 * Conteúdo separado do código: cada domínio vira /conhecimentos/:slug
 * e cada tópico vira /conhecimentos/:slug/:topic.
 * O texto de cada tópico fica em src/content/.
 */

export interface KnowledgeTopic {
  slug: string
  title: string
}

export interface KnowledgeDomain {
  slug: string
  title: string
  /** Emoji por enquanto; depois trocamos por ícones SVG. */
  icon: string
  summary: string
  topics: KnowledgeTopic[]
}

export const knowledgeDomains: KnowledgeDomain[] = [
  {
    slug: 'ia',
    title: 'IA & LLMs',
    icon: '🤖',
    summary: 'Integração de LLMs, RAG, agentes, LLMOps e segurança aplicada a IA.',
    topics: [
      { slug: 'integracao-llms', title: 'Integração de LLMs (APIs, prompts, saídas estruturadas)' },
      { slug: 'tool-calling', title: 'Tool / function calling' },
      { slug: 'rag', title: 'RAG e bancos vetoriais (Qdrant, Pinecone, pgvector)' },
      { slug: 'agentes', title: 'Agentes e sistemas multiagentes' },
      { slug: 'agent-loop', title: 'Agent loop e agent harness (por dentro de um agente)' },
      { slug: 'mcp', title: 'MCP (Model Context Protocol)' },
      { slug: 'frameworks', title: 'Frameworks (LangChain, LangGraph, Spring AI)' },
      { slug: 'llmops', title: 'LLMOps (pipelines, versionamento, deploy)' },
      { slug: 'evals', title: 'Evals, custo de tokens, latência e guardrails' },
      { slug: 'langfuse', title: 'LangFuse (observabilidade de LLM)' },
      { slug: 'seguranca', title: 'Segurança: prompt injection e red teaming' },
      { slug: 'dev-agentico', title: 'Desenvolvimento agêntico e SDD' },
      { slug: 'bedrock', title: 'Amazon Bedrock e AgentCore' },
    ],
  },
  {
    slug: 'mensageria',
    title: 'Mensageria & Eventos',
    icon: '📨',
    summary: 'Arquitetura orientada a eventos, Kafka, RabbitMQ, Azure Service Bus e resiliência.',
    topics: [
      { slug: 'event-driven', title: 'Arquitetura orientada a eventos' },
      { slug: 'kafka', title: 'Apache Kafka' },
      { slug: 'rabbitmq', title: 'RabbitMQ' },
      { slug: 'azure-service-bus', title: 'Azure Service Bus' },
      { slug: 'comparacao', title: 'Kafka × RabbitMQ × Service Bus (quando usar)' },
      { slug: 'resiliencia', title: 'Padrões de resiliência (idempotência, retry, DLQ)' },
      { slug: 'cdc', title: 'CDC (Debezium)' },
      { slug: 'consistencia-eventual', title: 'Consistência eventual' },
      { slug: 'cqrs', title: 'CQRS (separar leitura de escrita)' },
      { slug: 'event-sourcing', title: 'Event sourcing' },
      { slug: 'saga', title: 'Saga: orquestração e coreografia' },
    ],
  },
  {
    slug: 'backend',
    title: 'Back-end',
    icon: '⚙️',
    summary: 'Java/Spring, Node, Rails, processamento em lote e padrões de integração.',
    topics: [
      { slug: 'java-virtual-threads', title: 'Java 21 e Virtual Threads' },
      { slug: 'spring', title: 'Spring Boot 3 e Spring Batch' },
      { slug: 'node-typescript', title: 'Node.js / TypeScript' },
      { slug: 'rails-migracao', title: 'Ruby on Rails e migração para TypeScript' },
      { slug: 'apis-rest', title: 'APIs REST / HTTP' },
      { slug: 'camunda', title: 'Camunda (BPMN)' },
      { slug: 'batch', title: 'Processamento em lote (Control-M)' },
      { slug: 'cache-redis', title: 'Redis e estratégias de cache' },
      { slug: 'cache-aside', title: 'Cache-aside (tirando o gargalo do banco)' },
      { slug: 'sse', title: 'Tempo real com Server-Sent Events (SSE)' },
      { slug: 'senhas', title: 'Armazenamento seguro de senhas' },
      { slug: 'padroes-integracao', title: 'Circuit breaker, retry e idempotência' },
      { slug: 'multithread', title: 'Multithread' },
    ],
  },
  {
    slug: 'frontend',
    title: 'Front-end',
    icon: '🎨',
    summary: 'React, TypeScript e padrões modernos de desenvolvimento web.',
    topics: [
      { slug: 'react-typescript', title: 'React e TypeScript' },
      { slug: 'vite', title: 'Vite' },
      { slug: 'tanstack-start', title: 'TanStack Start' },
      { slug: 'padroes-web', title: 'Padrões de desenvolvimento web' },
    ],
  },
  {
    slug: 'dados',
    title: 'Dados & Busca',
    icon: '🗄️',
    summary: 'PostgreSQL, Elasticsearch, lakehouse e arquiteturas de dados modernas.',
    topics: [
      { slug: 'postgresql', title: 'PostgreSQL avançado e índices' },
      { slug: 'elasticsearch', title: 'Elasticsearch (indexação, busca, relevância)' },
      { slug: 'full-text-search', title: 'Busca inteligente em SQL (full text search)' },
      {
        slug: 'web-scraping',
        title: 'Web scraping e crawling (Scrapy, BeautifulSoup, Playwright, Selenium)',
      },
      { slug: 'supabase', title: 'Supabase, PostgREST e Realtime' },
      { slug: 'iceberg-lakehouse', title: 'Apache Iceberg e lakehouse' },
      { slug: 'snowflake', title: 'Snowflake' },
      { slug: 'motores-regras', title: 'Motores de regras' },
      { slug: 'sharding', title: 'Sharding (particionamento horizontal)' },
      { slug: 'escolha-de-banco', title: 'Como escolher o banco de dados' },
    ],
  },
  {
    slug: 'arquitetura',
    title: 'Arquitetura & System Design',
    icon: '🏗️',
    summary: 'Sistemas distribuídos, C4 Model, boas práticas e qualidade de código.',
    topics: [
      { slug: 'sistemas-distribuidos', title: 'Sistemas distribuídos' },
      {
        slug: 'monolito-first',
        title: 'Monolito modular primeiro (e a armadilha dos microsserviços)',
      },
      { slug: 'ddd', title: 'DDD e Event Storming' },
      { slug: 'dual-write', title: 'Dual write problem' },
      { slug: 'c4-model', title: 'C4 Model' },
      { slug: 'consistencia-eventual', title: 'Consistência eventual' },
      { slug: 'causa-raiz', title: 'Análise de causa raiz' },
      { slug: 'legados', title: 'Modernização e refatoração de legados' },
      { slug: 'adrs', title: 'ADRs e decisões técnicas' },
      { slug: 'code-smells', title: 'Code smells (ex.: feature envy)' },
      { slug: 'testes', title: 'Testes automatizados (JUnit, Testcontainers, JMeter)' },
      { slug: 'sonarqube', title: 'SonarQube' },
    ],
  },
  {
    slug: 'system-design',
    title: 'System Design na prática',
    icon: '📐',
    summary:
      'Projetando sistemas de grande porte do zero: requisitos, trade-offs e escala — dos fundamentos aos estudos de caso clássicos de entrevista.',
    topics: [
      { slug: 'zero-a-1-milhao', title: 'Arquiteturas altamente escaláveis (0 a 1M)' },
      { slug: 'load-balancing', title: 'Balanceamento de carga e escala horizontal' },
      { slug: 'url-shortener', title: 'Geração de IDs e leitura em massa (encurtador)' },
      { slug: 'google-drive', title: 'Armazenamento e sincronização de arquivos' },
      { slug: 'ticketmaster', title: 'Concorrência e reservas sem overbooking' },
      { slug: 'youtube', title: 'Upload e streaming de vídeo em escala' },
      { slug: 'placar-tempo-real', title: 'Tempo real para milhões de telas' },
      { slug: 'ddia', title: 'Sistemas intensivos em dados (livro-base)' },
    ],
  },
  {
    slug: 'padroes',
    title: 'Padrões & SOLID',
    icon: '🧩',
    summary:
      'SOLID, Clean Code e os design patterns (GoF) tratados como ferramentas com trade-offs — não como regras de “código perfeito”.',
    topics: [
      { slug: 'visao-geral', title: 'SOLID, Clean Code e Patterns (sem código perfeito)' },
      { slug: 'solid', title: 'Os 5 princípios SOLID' },
      { slug: 'design-patterns', title: 'Design patterns (GoF): as 3 categorias' },
      { slug: 'simple-factory', title: 'Factory (criação sem acoplar)' },
      { slug: 'singleton', title: 'Singleton (e seus riscos)' },
      { slug: 'adapter', title: 'Adapter' },
      { slug: 'facade', title: 'Facade' },
      { slug: 'proxy', title: 'Proxy' },
      { slug: 'decorator', title: 'Decorator' },
      { slug: 'strategy', title: 'Strategy' },
      { slug: 'observer', title: 'Observer' },
      { slug: 'state', title: 'State' },
      { slug: 'template-method', title: 'Template Method' },
    ],
  },
  {
    slug: 'boas-praticas',
    title: 'Boas Práticas & Clean Code',
    icon: '✨',
    summary:
      'Object Calisthenics, Clean Code e os princípios de código saudável — tratados como exercícios para elevar a orientação a objetos, não como regras de “código perfeito”.',
    topics: [
      { slug: 'object-calisthenics', title: 'Object Calisthenics: as 9 regras' },
      { slug: 'tipos-primitivos', title: 'Obsessão por tipos primitivos (value objects)' },
      { slug: 'getters-setters', title: 'Domínio anêmico e Tell, Don’t Ask' },
      { slug: 'lei-de-demeter', title: 'Lei de Demeter (um ponto por linha)' },
      { slug: 'sem-else', title: 'Código sem else (guard clauses, fail fast)' },
      { slug: 'classes-coesas', title: 'Classes coesas e agrupamento de parâmetros' },
      { slug: 'codigo-apodrecendo', title: 'Sintomas de código apodrecendo' },
      { slug: 'yagni', title: 'YAGNI, KISS e over-engineering' },
      { slug: 'dinheiro-no-codigo', title: 'Dinheiro no código (nunca use float)' },
    ],
  },
  {
    slug: 'devops',
    title: 'DevOps & Observabilidade',
    icon: '🚀',
    summary: 'CI/CD, containers, GitOps, observabilidade e nuvem.',
    topics: [
      { slug: 'cicd', title: 'CI/CD (Jenkins, GitLab CI, Azure DevOps)' },
      { slug: 'harness', title: 'Harness (plataforma de entrega de software)' },
      { slug: 'docker-kubernetes', title: 'Docker e Kubernetes / Helm' },
      { slug: 'gitops', title: 'GitOps' },
      { slug: 'monorepo-trunk', title: 'Monorepos e trunk-based development' },
      { slug: 'feature-flags', title: 'Feature flags' },
      { slug: 'observabilidade', title: 'Observabilidade (logs, métricas, tracing)' },
      { slug: 'dynatrace-grafana', title: 'Dynatrace, Grafana e Prometheus' },
      { slug: 'consul-vault', title: 'Consul e Vault' },
      { slug: 'aws', title: 'AWS (Step Functions, CloudWatch)' },
    ],
  },
  {
    slug: 'integracoes',
    title: 'Integrações & Domínio',
    icon: '🔌',
    summary: 'Integrações com terceiros, canais de comunicação e domínios de negócio.',
    topics: [
      {
        slug: 'integracoes-terceiros',
        title: 'Integrações com terceiros (ERP, pagamentos, logística)',
      },
      { slug: 'whatsapp-meta', title: 'WhatsApp Business / Meta' },
      { slug: 'infobip-emarsys', title: 'Infobip e Emarsys' },
      { slug: 'crm-omnichannel', title: 'CRM, contact center e omnichannel' },
      { slug: 'n8n', title: 'n8n' },
      { slug: 'supply-chain', title: 'Supply chain, planejamento de demanda e S&OP' },
    ],
  },
]

export function findDomain(slug: string | undefined): KnowledgeDomain | undefined {
  return knowledgeDomains.find((domain) => domain.slug === slug)
}

export function findTopic(
  domain: KnowledgeDomain | undefined,
  topicSlug: string | undefined,
): KnowledgeTopic | undefined {
  return domain?.topics.find((topic) => topic.slug === topicSlug)
}
