# Arquitetando o Ticketmaster (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## Requisitos
- **Funcionais:** (1) ver eventos; (2) pesquisar eventos; (3) comprar ingresso.
- **Não funcionais:** 10 milhões de usuários simultâneos em dias de grande evento; **impedir
  bots** e não privilegiar geolocalização; **busca inteligente** (tolera erro de digitação,
  acha por proximidade); **impedir que dois comprem o mesmo assento**; busca **< 500 ms**;
  **100 leituras : 1 escrita**; HA.

## Por que read-heavy (100:1)
O usuário fica clicando/pesquisando eventos o tempo todo (leitura). **Escrita** só acontece na
compra — e o nº de ingressos é **limitado**, então mesmo com 10 mi de pessoas na fila, a escrita
é pequena. Por isso o cálculo de estimativas aqui pode ser pulado: escrita não é o gargalo.

## Entidades
```
user
event  { id, nome, descrição, tipo, artista, status, venue_id }
venue  { id, nome, tipo, endereço, capacidade, seat_map }   ← mapa de assentos
ticket { id, event_id, assento, preço, tipo, status: disponível|reservado|comprado }
booking{ id, ticket_id, user_id }                           ← a compra
```

## Banco: Postgres (relacional)
Escolha pelos **atributos**, não por moda:
- Dados **altamente relacionados** (event↔venue↔ticket↔booking) → relacional.
- Precisa de **consistência forte (ACID)** para o requisito "dois usuários não compram o mesmo
  assento" → evitar o **race condition**. É a letra **C** do ACID que importa aqui.
- Read-heavy com escrita baixa → qualquer banco aguenta; Postgres sobra.

## Busca inteligente: não é SQL `LIKE`
Tolerância a erro de digitação + proximidade + <500 ms em milhões de usuários → **Elasticsearch**
(índice invertido, fuzzy search), alimentado a partir do Postgres. O `LIKE` cru do banco não dá.

## O ponto crítico: reserva sem vender duas vezes
```
1. Usuário escolhe o assento → ticket fica "reservado" por um TEMPO (ex.: 10 min)
2. Lock/transação ACID garante que SÓ UM consiga reservar aquele assento
3. Pagou dentro do prazo → "comprado" (booking)
4. Não pagou → expira → volta a "disponível"
```
Isso trata concorrência (lock otimista/pessimista) e evita bot segurando estoque.

## Endpoints
```
GET /event/{id}
GET /search?keyword=<q>&start_date=...&end_date=...
POST /booking   (compra)
```

## Relaciona com
Escolha de banco, cache-aside, Elasticsearch, concorrência/locks, consistência.
