# Base de conhecimento — tópicos extraídos de vagas

Matéria-prima para as futuras **seções de conhecimento** do portal CognosBR.
Requisitos coletados de descrições de vagas (back-end, front-end, mensageria, IA,
arquitetura, dados). Aqui estão **organizados por domínio e deduplicados**.

> **Fluxo:** (1) organizar os tópicos em blocos — este arquivo; (2) marcar o status de
> cada um; (3) atacar item por item, trazendo explicação/conteúdo, que vira seção do portal.

## Como usar a coluna Status

Marque cada tópico com um destes:

- ✅ **domino** — já sei explicar e tenho prática
- 🟡 **reforçar** — conheço, mas quero aprofundar / revisar
- ❓ **estudar** — não conheço ou conheço só de nome
- *(em branco)* — ainda a classificar

Depois a gente ataca na ordem que você preferir (sugestão: ❓ e 🟡 primeiro).

---

## 1. Inteligência Artificial / GenAI / LLMs / Agentes

### 1.1 Integração de LLMs em aplicações

| Tópico | Status | Notas |
|---|---|---|
| Integração de LLMs via APIs | | prompts, saídas estruturadas (structured output) |
| Tool / function calling | | |
| IA Generativa (fundamentos) | | |

### 1.2 RAG e bancos vetoriais

| Tópico | Status | Notas |
|---|---|---|
| RAG (Retrieval-Augmented Generation) | | projetar/apoiar soluções e bases de conhecimento |
| Bancos vetoriais | | modelagem e uso |
| Qdrant / Pinecone / pgvector | | opções de vetorial citadas nas vagas |

### 1.3 Agentes e orquestração

| Tópico | Status | Notas |
|---|---|---|
| Orquestração de agentes autônomos | | |
| Sistemas multiagentes | | divisão de responsabilidades, gestão de contexto |
| Tool use | | |
| MCP (Model Context Protocol) | | integração via MCP |
| LangChain / LangGraph | | orquestração (Python) |
| LangChain4j / Spring AI | | frameworks de IA no mundo Java |

### 1.4 LLMOps, avaliação e observabilidade de IA

| Tópico | Status | Notas |
|---|---|---|
| LLMOps (pipeline completo) | | testes automatizados, monitoramento, versionamento, deploy seguro, avaliação contínua em produção |
| Produtização de soluções de IA | | |
| Evals (avaliação de modelos) | | |
| Custo de tokens / latência | | |
| Guardrails | | |
| LangFuse | | observabilidade/tracing de LLM |
| LGPD aplicada a IA | | segurança e privacidade de dados |

### 1.5 Segurança em LLMs

| Tópico | Status | Notas |
|---|---|---|
| Prompt injection | | |
| Red teaming de LLMs | | |
| Vazamento de dados sensíveis | | proteção contra |

### 1.6 Desenvolvimento assistido por IA / agêntico

| Tópico | Status | Notas |
|---|---|---|
| Programação assistida por agentes | | Claude, Devin e outros harnesses |
| SDD (Spec-Driven Development) | | desenvolvimento agêntico |
| Harnesses de agentes | | |

### 1.7 Plataformas de IA em nuvem

| Tópico | Status | Notas |
|---|---|---|
| Amazon Bedrock | | |
| Amazon Bedrock AgentCore | | |
| IA em ambiente AWS | | setor financeiro, integração com serviços AWS |

---

## 2. Mensageria & Arquitetura orientada a eventos

| Tópico | Status | Notas |
|---|---|---|
| Apache Kafka (produção) | | |
| Particionamento / ordenação | | |
| Consumer groups / offset | | |
| Idempotência | | padrão de resiliência |
| Retry / backoff | | padrão de resiliência |
| DLQ (Dead Letter Queue) | | padrão de resiliência |
| RabbitMQ | | alternativa ao Kafka |
| Comunicação assíncrona event-driven | | integrações orientadas a eventos |
| CDC (Debezium / Kafka) | | Change Data Capture |
| Desacoplamento / consistência eventual | | consequências de arquitetura por eventos |
| Roteamento e distribuição de dados via eventos | | |

---

## 3. Back-end

### 3.1 Java / Spring

| Tópico | Status | Notas |
|---|---|---|
| Java 21 | | |
| Virtual Threads (Java 21) | | |
| Spring Boot 3 | | |
| Spring Batch | | processamento em lote |
| Multithread | | conhecimento mínimo cobrado |

### 3.2 Node.js / TypeScript / Ruby

| Tópico | Status | Notas |
|---|---|---|
| TypeScript / Node.js | | sistemas críticos de backoffice |
| Ruby on Rails | | contexto de legado |
| Migração Rails → TypeScript | | estratégia de transição, convivência entre stacks |

### 3.3 APIs & processos

| Tópico | Status | Notas |
|---|---|---|
| APIs REST / HTTP (síncronas) | | integrações com parceiros internos/externos |
| Camunda (BPMN) | | orquestração de processos |
| Processamento em lote | | extratos, relatórios, conciliações mensais |
| Control-M | | agendador de jobs batch |
| Processamento assíncrono em escala | | |

### 3.4 Padrões de integração & cache

| Tópico | Status | Notas |
|---|---|---|
| Retry / circuit breaker / idempotência | | padrões de integração |
| Estratégias de cache | | |
| Redis (cache distribuído) | | |

---

## 4. Front-end

| Tópico | Status | Notas |
|---|---|---|
| React / TypeScript | | |
| Vite | | (já usado neste portal) |
| TanStack Start | | framework React full-stack |
| Desenvolvimento web front-end | | |

---

## 5. Dados, Busca & Persistência

| Tópico | Status | Notas |
|---|---|---|
| PostgreSQL avançado | | modelagem e decisões de performance |
| Índices (PostgreSQL) | | estratégias de indexação |
| **Elasticsearch** | | o que é, para que serve, como usar, melhores padrões (indexação, mapping, busca, relevância/scoring, agregações) |
| Supabase / PostgREST / Realtime | | |
| Apache Iceberg | | formato de tabela para lakehouse |
| Lakehouse / arquiteturas de dados modernas | | |
| Snowflake | | data warehouse |
| Motores de regras (rules engines) | | |

---

## 6. Arquitetura & System Design

| Tópico | Status | Notas |
|---|---|---|
| Sistemas distribuídos (conceitos) | | |
| Performance / disponibilidade / resiliência / escalabilidade | | identificar e atuar sobre problemas |
| System design — dual write problem | | exemplo citado explicitamente |
| Consistência eventual | | |
| C4 Model | | Contexto, Containers, Componentes, Código |
| Análise de causa raiz em sistemas distribuídos | | performance e segurança |
| Modernização / refatoração de legados | | |
| Padrões arquiteturais | | definir diretrizes |
| ADRs / documentação de decisões | | |
| Traduzir negócio → arquitetura/diagramas/specs | | |

### 6.1 Qualidade de código & boas práticas

| Tópico | Status | Notas |
|---|---|---|
| Code smells — feature envy | | exemplo citado explicitamente |
| Code review com foco em arquitetura | | |
| Testes automatizados & de performance | | JUnit, RestAssured, Testcontainers, JMeter |
| SonarQube | | qualidade/cobertura de código |

---

## 7. DevOps, Infra & Observabilidade

| Tópico | Status | Notas |
|---|---|---|
| CI/CD | | |
| Git | | |
| Jenkins | | |
| GitLab CI/CD | | |
| Azure DevOps | | |
| Docker / Docker Compose | | |
| Kubernetes / Helm | | |
| GitOps | | |
| Monorepos | | |
| Trunk-based development | | |
| Feature flags | | |
| Dynatrace | | observabilidade (APM) |
| Grafana / Prometheus | | métricas e dashboards |
| Observabilidade: logs estruturados, métricas, tracing | | os 3 pilares |
| Consul | | service discovery / config |
| Vault | | gestão de secrets |
| AWS Step Functions / CloudWatch | | orquestração e monitoramento na AWS |

---

## 8. Integrações & Domínio de negócio

| Tópico | Status | Notas |
|---|---|---|
| Integrações com terceiros | | ERPs, transportadoras, gateways de pagamento, plataformas logísticas |
| WhatsApp Business / Meta | | |
| Infobip / Emarsys | | plataformas de comunicação/marketing |
| CRM / contact center / omnichannel | | |
| n8n | | automação de workflows |
| Supply chain / planejamento de demanda / S&OP | | domínio de negócio |
| Setor financeiro | | contexto de várias vagas |

---

## Próximos passos

1. Você preenche a coluna **Status** (nem precisa ser tudo de uma vez).
2. Escolhemos por onde começar a "atacar" (sugestão: ❓ e 🟡).
3. Para cada tópico atacado, produzimos conteúdo (o que é, como funciona, quando usar,
   trade-offs, exemplo) → vira material das seções de conhecimento do portal.
4. Definir a arquitetura dessas seções no site (rotas, navegação por domínio).
