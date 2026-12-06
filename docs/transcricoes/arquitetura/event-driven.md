# Arquitetura Orientada a Eventos (Event-Driven Architecture)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A ideia em uma linha
Em vez de um serviço **chamar** o outro e esperar a resposta (HTTP síncrono), os serviços
**publicam eventos** ("algo aconteceu") e quem tiver interesse **reage**. Comunicação
assíncrona, desacoplada, através de um **broker**.

## Por que o HTTP síncrono quebra em larga escala
Cenário: e-commerce com serviços de pedido, estoque, notificação, nota fiscal, expedição,
todos se chamando via HTTP, em cadeia.

```
Pedido ──HTTP──▶ Estoque ──HTTP──▶ Notificação ──HTTP──▶ Nota Fiscal ──HTTP──▶ Expedição
   (380ms)          (420ms)            (2,5s: prefeitura)      ...
   └──────────── usuário travado somando a latência de todos ────────────┘
```

Problemas:
1. **Latência acumulada** — cada passo espera o anterior; o usuário segura tudo.
2. **Falha em cascata** — se a Nota Fiscal cai, o Pedido toma timeout e derruba quem depende dele (efeito dominó). Precisa de Circuit Breaker + Saga só pra sobreviver.
3. **Amplificação de carga** — 100 mil pedidos na Black Friday viram ~500 mil requisições (cada pedido dispara N chamadas). Escalar horizontalmente só adia: auto-scaling reage atrasado.
4. **Acoplamento** — o Pedido precisa *saber* de estoque, notificação, nota, expedição. Mudou um endpoint, quebra todo mundo. Vira um "monolito distribuído".

## A solução: produtor → broker → consumidores
```
                         ┌─────────────────────────────┐
   Pedido ──"pedido      │          BROKER             │
            criado"─────▶│   (Kafka / RabbitMQ /        │
                         │    EventBridge)             │
                         └───┬──────────┬──────────┬───┘
                             ▼          ▼          ▼
                         Estoque   Notificação  Nota Fiscal
                         (dá baixa) (avisa user) (emite nota)
                                                     │
                                       "nota fiscal emitida"
                                                     ▼
                                               Expedição + Notificação
```

- **Produtor** publica o evento e segue a vida (não espera ninguém).
- **Broker** recebe e entrega aos interessados.
- **Consumidores** reagem no próprio ritmo.

## Pontos técnicos que interessam
- **Reativo, não imperativo** — o Pedido só faz uma coisa: criar o pedido e emitir "pedido criado". Não comanda mais ninguém. Responsabilidade única de verdade.
- **Evento sempre no passado** — "pedido criado", "nota emitida": é um fato consumado.
- **Modelagem importa** — a Expedição **não** reage a "pedido criado", e sim a "nota fiscal emitida" (não se envia sem nota). Por isso **não é só mensageria**: exige modelar bem os eventos de domínio → **DDD + Event Storming**.
- **Broker como amortecedor** — no pico, as mensagens empilham; cada consumidor processa conforme sua capacidade. Escala-se só o consumidor que é gargalo (dá pra ver qual tópico está inflando).
- **Desacoplamento de times** — serviço novo (ex.: recomendação) só "escuta" o evento que interessa; não precisa mexer no código de quem produz.

## Quando usar / quando NÃO usar
- **Usar:** grandes aplicações, muitos serviços, alta volumetria, picos (Netflix, Uber, Amazon). HTTP ainda resolve 90%+ dos casos comuns.
- **Não usar:** sistema pequeno, time imaturo, sem necessidade real. Precisa de DDD, Event Storming e time maduro, senão vira caos.
- HTTP ponto a ponto entre um serviço ou outro continua válido — só não pode ser o **coração** da arquitetura.

## Relaciona com
Saga (coreografia = EDA aplicada a transações), Dual Write / Outbox, Event Sourcing, CQRS, CDC.
