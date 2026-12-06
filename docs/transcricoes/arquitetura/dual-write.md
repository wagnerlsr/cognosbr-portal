# Dual Write Problem + Transactional Outbox

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O problema (o bug invisível)
Toda vez que você precisa **gravar no banco E fazer outra coisa** (publicar no Kafka, chamar
um serviço, gravar no cache), existe o **dual write**: duas escritas que não são atômicas.

```
cria usuário no banco  [OK]
publica "usuário criado" no Kafka  [💥 app morreu / Kafka fora do ar]
→ usuário existe no banco mas e-mail de boas-vindas nunca dispara
  (ou o inverso: mensagem enviada, mas o registro não gravou → login falha)
```

A intuição errada de 99% é **envolver numa transação**:
```
BEGIN
  INSERT usuário
  publica no Kafka          ◀── se o processo morre AQUI, antes do COMMIT...
COMMIT                          ...a mensagem já foi, mas o INSERT não.
```
Não funciona: a transação do banco **não controla** o Kafka. Não há atomicidade entre dois
sistemas distintos. Isso derruba candidatos de todos os níveis em entrevista.

## A solução: Transactional Outbox
Grava o registro **e** a "mensagem a enviar" na **mesma transação do banco** (uma tabela
`outbox`). Depois, um processo separado lê a outbox e publica.

```
          ┌─────────── TRANSAÇÃO ATÔMICA ───────────┐
 API ─────│ INSERT users      INSERT outbox_users    │ COMMIT
          │ (João)            (payload do evento,     │
          └───────────────────  status=pendente) ─────┘
                                      │
                            ┌─────────▼──────────┐
                            │  OUTBOX CONSUMER   │  SELECT ... WHERE status=pendente
                            │  (worker/job)      │  ORDER BY id
                            └─────────┬──────────┘
                                      │ publica
                                      ▼
                                   [KAFKA] ──▶ consumidores (e-mail, etc.)
                                      │
                            UPDATE outbox SET status=processado
```

- Ou tudo grava (usuário + mensagem na caixa de saída) ou nada grava. **Atômico de verdade** — é só o banco.
- Se o publish falhar, o status fica `pendente` → **retenta**. Garante entrega eventual.
- **Variante com CDC:** em vez do worker fazer SELECT, o **Debezium** lê o log do banco e publica no Kafka automaticamente (Kafka Connect). Menos código.

## Onde isso aparece
Banco + fila, banco + cache, banco + chamada a terceiro, banco + log no Elasticsearch...
sempre que houver "grava e faz mais uma coisa".

## Relaciona com
CQRS (sincroniza o read model), Saga por coreografia, CDC/Debezium, idempotência.
