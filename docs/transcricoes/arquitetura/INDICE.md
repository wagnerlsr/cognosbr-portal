# Índice — Estudos de Arquitetura / System Design

> Resumos próprios (reescritos, não cópia) a partir dos vídeos do canal **Mapa do Arquiteto**
> (Renato Augusto). Material de referência pessoal de estudo. No portal, a didática do Renato
> será **creditada** como referência.

## Fundamentos / método
- [livro-ddia](livro-ddia.md) — *Designing Data-Intensive Applications* (Kleppmann): a base teórica de tudo.
- [escolha-de-banco](escolha-de-banco.md) — CAP e PACELC; escolher pelo atributo, não por SQL×NoSQL.

## Escala e dados
- [zero-a-1-milhao](zero-a-1-milhao.md) — evolução da arquitetura passo a passo.
- [load-balancing](load-balancing.md) — escala horizontal, L4×L7, algoritmos.
- [cache-aside](cache-aside.md) — Redis ao lado do banco, invalidação.
- [sharding](sharding.md) — fragmentação do banco, shard key.

## Mensageria / arquitetura orientada a eventos
- [event-driven](event-driven.md) — por que sair do HTTP síncrono.
- [saga-orquestracao-coreografia](saga-orquestracao-coreografia.md) — transações distribuídas.
- [event-sourcing](event-sourcing.md) — estado como sequência de eventos.
- [cqrs](cqrs.md) — separar leitura de escrita.
- [dual-write](dual-write.md) — o problema do dual write + Outbox/CDC.
- [sse-tempo-real](sse-tempo-real.md) — polling, SSE, WebSocket.
- [placar-copa-tempo-real](placar-copa-tempo-real.md) — pipeline de placar ao vivo.

## System Design (casos)
- [url-shortener](url-shortener.md) — encurtador de URL.
- [youtube](youtube.md) — upload (multipart) e streaming.
- [google-drive](google-drive.md) — upload/download/sync, metadados×binário.
- [ticketmaster](ticketmaster.md) — venda de ingressos, concorrência, busca.

## Arquitetura de aplicação / segurança
- [monolito-first](monolito-first.md) — monólito-first, DDD, modular, strangler.
- [senhas](senhas.md) — plaintext → hash → salt → bcrypt/argon2.

---
Conjunto `arquitetura` concluído (19 docs). As pastas `padroes/` (design patterns) e `solid/`
do PORTIFOLIO ficam para uma rodada futura, se necessário.
