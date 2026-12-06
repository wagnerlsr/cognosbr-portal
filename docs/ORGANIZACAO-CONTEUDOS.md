# Organização dos conteúdos — Arquitetura / System Design

Catálogo das transcrições em `/home/wagner/work/PORTIFOLIO/`, agrupadas por tema,
para planejar a seção de **Conteúdo TI/IA** do portal da CognosBR.

> ⚠️ **Origem / autoria:** todas as transcrições são de vídeos do mesmo canal do YouTube
> (Renato Augusto — "Mapa do Arquiteto"). São **insumo de estudo**, não texto original.
> Para publicar no portal, cada tema precisa ser **reescrito com nossas próprias palavras**
> (e, idealmente, com exemplos do Quantia / dos nossos projetos). Não publicar verbatim.
>
> 🔁 **Duplicata:** `...10-47-57_watch?v=wfcEM5GNOaE_medium.txt` é o **mesmo** vídeo de
> `...13-33-15_ORCHESTRATION AND CHOREOGRAPHY...` (texto idêntico). Pode apagar um dos dois.
>
> Cada vídeo tem `.txt` (transcrição limpa) e `.srt` (com timestamps). 19 vídeos únicos.

---

## Setor A — Mensageria & Arquitetura Orientada a Eventos
*(o núcleo do que o Wagner pediu: "mensageria de arquitetura")*

| Tema | Resumo | Conceitos-chave | Nível |
|------|--------|-----------------|-------|
| **Event-Driven Architecture** (`...19-53-50`) | Guia completo: por que HTTP síncrono não escala em microsserviços (latência, acoplamento, falha em cascata, Black Friday) e como eventos resolvem. | broker (Kafka/RabbitMQ/EventBridge), produtor/consumidor, arquitetura reativa, desacoplamento, DDD + Event Storming | Interm/Avançado |
| **Orquestração e Coreografia** (`...13-33-15`) | Transações distribuídas e o padrão **Saga**: orquestração (motor central) vs coreografia (eventos). | Saga, Temporal/Cadence/Netflix Conductor/Camunda/Step Functions, transações compensável/pivô/retryable, SPOF | Avançado |
| **Event Sourcing** (`...14-01-50`) | Guardar eventos imutáveis em vez de sobrescrever estado (CRUD). Reconstrói a linha do tempo. | eventos, snapshots, projections, EventStoreDB/Kafka, event replay/time travel, consistência eventual | Avançado |
| **CQRS** (`...14-27-13`) | Separar modelo de escrita do de leitura. Resolve assimetria leitura/escrita e queries lentas. | command/query, read replica ≠ CQRS, bancos distintos, CDC/Debezium, desnormalização, consistência eventual | Avançado |
| **Dual Write Problem** (`...14-46-29`) | O bug invisível de escrever no banco **e** publicar numa fila sem atomicidade. | Transactional Outbox Pattern, CDC/Debezium, Kafka Connect, idempotência, resiliência | Interm/Avançado |
| **Server-Sent Events (SSE)** (`...15-21-06`) | Comunicação em tempo real sobre HTTP (ChatGPT streaming, Uber, dashboards). SSE vs WebSocket. | SSE, HTTP streaming, WebSocket, Redis, mão na massa (código) | Intermediário |

> Ordem de leitura sugerida: EDA → Dual Write → CQRS → Event Sourcing → Orquestração/Coreografia → SSE.
> (Os vídeos se referenciam entre si exatamente nessa teia.)

---

## Setor B — System Design na prática (projetando sistemas reais)
*(formato "estudo de caso": requisitos funcionais/não-funcionais → arquitetura)*

| Tema | Resumo | Conceitos-chave |
|------|--------|-----------------|
| **Encurtador de URL** (`...21-15-31`) | O "simples" que esconde os mesmos princípios de YouTube/Instagram. | geração de ID/hash, base62, cache, leitura >> escrita, escala |
| **Google Drive** (`...17-24-28`) | Storage com milhões de upload/download + sync em tempo real. | object storage, metadados, chunking, sync, fundamentos de SO |
| **Ticketmaster** (`...18-06-21`) | Maior bilheteria online; concorrência em venda de ingresso. | reserva/lock, concorrência, CDC, consistência |
| **YouTube** (`...19-18-16`) | Upload de vídeo, streaming, escala massiva. | transcoding, CDN, streaming, trade-offs de escala |
| **Placar da Copa ao vivo** (`...16-03-35`) | Resultados em tempo real estilo Google. Case mais desafiador. | event sourcing, Kafka por baixo dos panos, SSE, tempo real |
| **Zero a 1 milhão de usuários** (`...22-40-06`) | Evolução incremental de uma app sob carga crescente. | escala vertical→horizontal, cache, réplicas, trade-offs |

---

## Setor C — Escalabilidade, Performance & Dados

| Tema | Resumo | Conceitos-chave |
|------|--------|-----------------|
| **Load Balancing na prática** (`...16-34-05`) | Escala vertical vs horizontal + fundamentos de redes; roda um LB na máquina. | load balancer, scale up/out, redes, mão na massa |
| **Sharding** (`...20-31-37`) | Escalar banco horizontalmente por fragmentação. | sharding, shard key, partição, escala horizontal de BD |
| **Cache-Aside** (`...23-07-36`) | Padrão de cache para tirar o gargalo do banco. | cache-aside, invalidação, TTL, trade-offs, Redis |
| **Escolher o banco certo** (`...22-02-41`) | Por que "relacional vs NoSQL" é resposta rasa; os trade-offs reais. | CAP, modelo de acesso, consistência, custo, escolha por requisito |

---

## Setor D — Microsserviços & Design (fundamentos)

| Tema | Resumo | Conceitos-chave |
|------|--------|-----------------|
| **A maior armadilha dos microsserviços / DDD** (`...23-23-00`) | Por que **não** começar com microsserviços; monolito modular primeiro. | monolith-first (Fowler), monolito modular, DDD, bounded context, strangler, Clean Architecture |

---

## Setor E — Segurança

| Tema | Resumo | Conceitos-chave |
|------|--------|-----------------|
| **Armazenamento de senhas** (`...18-35-45`) | Como guardar senha de verdade e mitigar vazamento. | hash, salt, pepper, bcrypt/argon, rainbow table, breach |

---

## Setor F — Carreira / Referências

| Tema | Resumo | Conceitos-chave |
|------|--------|-----------------|
| **O livro que todo programador deveria ler** (`...16-50-05`) | Resenha de *Designing Data-Intensive Applications* (Martin Kleppmann); onde ler grátis em PT. | DDIA, referência, fundamentos de dados |

---

## Proposta de encaixe no portal (a discutir)

Hoje o portal (`/home/wagner/work/AI/cognosbr/portal`) **não tem** área de conteúdo/artigos —
só Home, `/portfolio` (placeholder) e serviços. Então quase tudo aqui é **conteúdo novo**:
sugiro criar uma seção **"Conteúdo" / "Artigos"** com as categorias A–F acima como filtros/trilhas.

- **Destaque para captação (vitrine CognosBR):** Setor A (mensageria/EDA) + Setor B (system design),
  porque é o que mais aparece em entrevista e demonstra senioridade — amarra com o **Quantia**
  (que já usa coletor de dados, tempo real, etc.).
- **Trilha de leitura** (A na ordem sugerida) vira um bom "guia" encadeado.
- **Reaproveitar no Quantia demo:** SSE, Cache-Aside e Event-Driven têm paralelo direto com o que
  o Quantia faz — bons ganchos pra mostrar teoria + prática real.

**Próximo passo (quando o Wagner quiser):** decidir se a seção de conteúdo entra como rota nova no
portal (ex.: `/conteudo`) e qual categoria escrever primeiro. A partir daí, reescrever o tema
escolhido com texto original (não copiar a transcrição).
