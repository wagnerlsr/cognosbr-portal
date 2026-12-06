# Saga: Transações Distribuídas (Orquestração × Coreografia)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O problema
No **monolito**, o checkout inteiro roda numa transação ACID: ou tudo, ou nada (atomicidade).
Em **microsserviços**, cada passo é confirmado (commit) num banco diferente — não dá pra dar
rollback global. Se o pagamento falha depois do estoque já reservado, é preciso **compensar**
o que já aconteceu.

```
Monolito:  BEGIN → cria pedido → baixa estoque → cobra → COMMIT  (ou ROLLBACK em tudo)
Distribuído: cria pedido [OK, commitado] → reserva estoque [OK, commitado] → pagamento [FALHOU]
             → precisa COMPENSAR: repor estoque + cancelar pedido
```

A **Saga** é o padrão que coordena esses passos e dispara as **ações compensatórias**.

## Os dois modelos

### Orquestração (um maestro central)
```
            ┌───────────────┐
            │  ORQUESTRADOR │  (tem seu próprio banco: registra onde parou)
            └──┬───┬───┬────┘
         cria │   │   │ cobra
         pedido   │ reserva pagamento
               ▼   ▼   ▼
            Pedido Estoque Pagamento ...
```
- Um serviço central comanda cada passo e cada compensação.
- Ferramentas: **Temporal**, **Camunda**, **Netflix Conductor**, **AWS Step Functions**, Azure Durable Functions.
- **Prós:** rastreabilidade fácil, fluxo visível, testável, debug mais simples.
- **Contras:** **SPOF** (se o orquestrador cai, tudo para), acoplamento ao contrato dos serviços, risco de virar um "God Service".
- Se o orquestrador cai no meio, ele se recupera lendo no próprio banco **onde parou** e continua a saga.

### Coreografia (sem maestro — EDA)
```
Pedido ──"pedido criado"──▶ [BROKER] ──▶ Estoque
                                           │ sem estoque?
                              "sem estoque"│
Pedido ◀──────[BROKER]◀────────────────────┘
  │ cancela pedido
  └─"pedido cancelado"─▶ [BROKER] ─▶ Notificação (avisa o cliente)
```
- Cada serviço reage a eventos e emite novos. **É arquitetura orientada a eventos aplicada à saga.**
- **Prós:** baixo acoplamento (serviços nem sabem que os outros existem), baixo acoplamento temporal (se um cai, a fila segura e processa depois), fácil crescer.
- **Contras:** a saga fica **implícita** (espalhada) → exige documentação/diagrama; debug mais difícil; sofre do Dual Write (resolver com Outbox).

## O detalhe de ouro: os 3 tipos de transação
Nem tudo pode ser desfeito. "Falhou, reverte tudo" é resposta errada.

```
 compensáveis          PIVÔ            retryable
 ┌─────────┬─────────┐  │  ┌──────────┬──────────┐
 │ Pedido  │ Estoque │ Pagamento │ Nota Fiscal │ Notificação │
 └─────────┴─────────┘           └──────────┴──────────┘
  pode compensar      ponto sem   não desfaz: retenta
  (voltar atrás)      retorno     (ou resolve manual)
```
- **Compensável** — antes do pivô; pode reverter (cancelar pedido, repor estoque).
- **Pivô** — ponto de não retorno. Passou daqui, a saga vai até o fim.
- **Retryable** — depois do pivô; se falhar, retenta/resolve na mão, mas **não** cancela.

> Exemplo: nota fiscal fora do ar (prefeitura caiu) **não** cancela uma venda já paga — emite depois. Notificação que não saiu, idem.

## Quando usar
Qualquer transação de negócio que cruza vários serviços/bancos. Orquestração quando o fluxo é
complexo e precisa de visibilidade/controle; coreografia quando o foco é desacoplamento e escala.

## Relaciona com
Event-Driven Architecture, Dual Write / Outbox, consistência eventual.
