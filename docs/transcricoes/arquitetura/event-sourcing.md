# Event Sourcing

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A ideia em uma linha
Guardar o estado como a **sequência de eventos imutáveis** que aconteceram, em vez de
sobrescrever o valor atual. O estado "agora" é **derivado** reexecutando o histórico.

## CRUD x Event Sourcing
```
CRUD:            pedido.status = "pago"   UPDATE → sobrescreve, perde o "como chegou aqui"
Event Sourcing:  [pedido criado] → [pago] → [em separação] → [enviado] → [entregue]
                 estado atual = aplicar todos os eventos em ordem
```
Analogia: **extrato bancário**. Não existe "campo saldo" que se reescreve — o saldo é o
reflexo de todos os lançamentos. Nenhuma informação se perde.

## As 5 peças
```
 Comando ─▶ [EVENT STORE]  ──┐  (append-only, por stream: account-123)
            eventos imutáveis │
                              ├─▶ [PROJECTION] ─▶ [BANCO DE LEITURA] ─▶ Front-end
                              │    (consumidor)     (Mongo, etc.)        (tela)
                              │
                              └─▶ [SNAPSHOT] a cada N eventos (foto do estado consolidado)
```
1. **Eventos** — fatos imutáveis (`conta aberta`, `dinheiro depositado`). JSON simples.
2. **Event Store** — banco próprio pra isso: **EventStoreDB** (protocolo ESDB) ou Kafka como log. Guarda por **stream** (um stream por entidade: `account-123`).
3. **Projection** — um consumidor que escuta os eventos e monta uma **visão de leitura** amigável num outro banco.
4. **Snapshot** — foto do estado a cada N eventos, pra não ter que reprocessar o histórico inteiro.
5. **CQRS** — anda junto: escreve-se no event store, lê-se no banco de projeção.

## Como funciona (conta bancária)
```
Event store (stream account-123):
  #0 conta aberta        }
  #1 depósito +10.000    }  projection recalcula a cada evento →  banco de leitura:
  #2 saque   -1.500      }                                        { saldo: 5.650,
  #3 pix     -2.000      }                                          extrato: [...] }
  #4 débito  -850        }
```
- **Leitura de tela** → vai no banco de projeção (rápido, desnormalizado).
- **Validar regra de negócio** (tem saldo?) → vai no **event store** (fonte da verdade): pega o **último snapshot** + eventos posteriores. Não varre tudo.

## O que isso desbloqueia
- **Event replay / time travel** — voltar no tempo, recalcular e corrigir. Ex.: Banco Central proíbe uma tarifa que você cobrou 1 ano → reprocessa todos os eventos e estorna a todos.
- **Auditoria de graça** — todo fato está registrado, imutável.
- **Múltiplas projeções** do mesmo histórico (tela do usuário, BI, Elasticsearch).

## Cuidados
- **Consistência eventual** entre event store e banco de leitura (delay do projection).
- É um **paradigma diferente** — mais complexo. Brilha em domínios com histórico/auditoria (financeiro, pedidos, preços), **não** num CRUD comum.

## Relaciona com
CQRS, Kafka, consistência eventual, placar ao vivo (system design).
