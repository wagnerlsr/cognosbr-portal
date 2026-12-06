# Placar ao Vivo da Copa (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O desafio
Um placar em tempo real estilo o do Google. Requisitos:
- **Funcional:** ver resultado ao vivo (sem recarregar) + histórico/estatísticas de jogos, times, jogadores.
- **Não funcional:** ~10 milhões de usuários simultâneos em dia de jogo; alta disponibilidade 24/7; **consistência forte, sem perda de dados**.

## A arquitetura (ingestão de eventos)
```
Data Provider ─▶ Ingest API ─▶ [KAFKA tópico] ─▶ Consumidor ─▶ Postgres
(olheiros/FIFA   (recebe,       eventos na         (regra)      ├ matches
 API via webhook) remodela p/    ordem, offsets)                 └ match_events (JSONB)
                  domínio)                                            │
                                     Front ◀── Servidor web ◀─────────┘
                                     (GET /matches/{id})
```

- **Data provider** — fonte dos lances (olheiros nos estádios publicando, ou API da FIFA).
- **Ingest API** — só uma função: receber eventos externos e **remodelar pro domínio** (ID próprio, match_id, etc.), depois **publicar no Kafka na ordem**.
- **Kafka** — guarda os eventos ordenados (offsets). É um **log**, não uma fila comum.
- **Consumidor** — lê do Kafka e grava no **Postgres** (relacional de propósito): tabela `matches` e `match_events` (payload em **JSONB**; 1 partida → N eventos).

## O conceito-chave: Event Sourcing
O placar "2 a 1" **não existe** armazenado. O que existe é a **linha do tempo de eventos**
(`match_started`, `goal` min 21, `goal` min 37, `match_ended`). O resultado é **derivado**
processando os eventos em ordem (a `sequence` resolve eventos no mesmo minuto).

## O problema que isso ainda NÃO resolve
Cada requisição teria que **recalcular a timeline inteira** (buscar gols, ordenar, interpretar
payload, somar por time, considerar VAR...). Com 10 milhões de usuários = 10 milhões de
recálculos batendo no Postgres. Inviável.

**Soluções (continuação do vídeo):**
- **Cache / read model** do placar já calculado (CQRS: projeção consolidada para leitura).
- **SSE** para empurrar atualização às telas sem polling (Redis pub/sub distribui entre réplicas).
- Kafka como log de eventos permite reprocessar e alimentar múltiplas projeções (placar ao vivo + estatísticas/BI).

## Por que é um case rico
Junta tudo: **event sourcing** (timeline), **Kafka** (log ordenado), **SSE** (tempo real),
**CQRS/cache** (leitura em escala), e a decisão relacional × não-relacional.

## Relaciona com
Event Sourcing, SSE, CQRS, Kafka, escolha de banco.
