# Server-Sent Events (SSE) — Comunicação em Tempo Real

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A ideia em uma linha
SSE é um canal **unidirecional servidor → cliente** sobre HTTP: o navegador abre uma conexão
e o servidor fica **empurrando** eventos por dentro dela, sem o cliente perguntar.

## As técnicas de "tempo real" sobre HTTP (evolução)
```
Polling       front pergunta a cada X seg ("chegou algo?")   simples, mas overhead alto
              └ set interval + fetch; serve só p/ dashboard pequeno
Long polling  front abre req; servidor SEGURA até ter algo, responde e fecha; repete
              └ mais eficiente que polling, mas difícil de escalar
SSE           1 requisição que fica ABERTA; servidor escreve eventos dentro dela
              └ tempo real de verdade, fácil de escalar
WebSocket     conexão bidirecional (protocolo próprio, upgrade da conexão)
              └ chat/jogos; mais poderoso e mais complexo
```

## Como o SSE funciona por baixo dos panos
```
Front (EventSource)                       Servidor (Node/Express)
  new EventSource('/stream') ──TCP──▶  headers OBRIGATÓRIOS:
                                          Content-Type: text/event-stream
  es.onmessage = (e)=>{...e.data}  ◀──    (opcional) Connection: keep-alive
                                        resposta NÃO é finalizada; servidor escreve:
                                          data: <conteúdo>\n\n   ← "data:" + 2 quebras de linha
```
- Roda sobre uma conexão **TCP** mantida aberta (túnel unidirecional).
- Front usa o objeto `EventSource`; backend seta `text/event-stream` e vai escrevendo `data: ...\n\n`.
- **Reconexão automática** embutida no protocolo (se cair, o browser reabre).

## SSE × WebSocket
| | SSE | WebSocket |
|---|---|---|
| Direção | servidor → cliente | bidirecional |
| Protocolo | HTTP puro | WebSocket (upgrade, handshake 101) |
| Overhead | baixo | ~zero |
| Binário | ❌ só texto | ✅ |
| Complexidade | baixa, fácil escalar | alta, exige LB L4 + infra especializada |
| Uso | ChatGPT streaming, Uber/iFood (localização), dashboards | chat, Discord, WhatsApp, jogos |

## Quando usar
Quando o dado só flui **do servidor pra tela** e você não quer ficar fazendo polling. Se o
cliente também precisa enviar em tempo real → WebSocket.

## Escalando SSE
Cada cliente mantém uma conexão. Com várias réplicas, usa-se **Redis pub/sub** pra distribuir
o evento entre todas as instâncias — qualquer réplica notifica qualquer cliente conectado a ela.

## Relaciona com
Placar ao vivo (usa SSE), load balancing (L4 para WebSocket), event-driven.
