# CQRS (Command Query Responsibility Segregation)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A ideia em uma linha
Separar o caminho de **escrita** (command) do caminho de **leitura** (query) — não só em
bancos, mas em **modelos e serviços** diferentes — para otimizar cada lado pro que ele faz.

## Os problemas que levam ao CQRS (os "cheiros")
1. **Assimetria** — muito mais leitura que escrita (num e-commerce, cada clique agrega dezenas de tabelas; escrita só no checkout/pergunta/review).
2. **Custo desbalanceado** — ler um produto = JOIN de estoque, vendedor, reviews, frete, impostos... caríssimo. Escrever = 1-2 tabelas.
3. **Conflito leitura × escrita** — competem por RAM/CPU/conexões; uma trava a outra.
4. Subir hardware não resolve (query lenta por natureza); índice acelera leitura mas **penaliza escrita**; read replica ajuda mas a query continua lenta.

> Read replica **não é** CQRS: separa leitura/escrita só no nível do banco. CQRS separa a **arquitetura inteira** e permite um **modelo de leitura diferente**.

## A arquitetura
```
                  ┌── GET ──▶ READ SERVICE ──▶ [Banco de leitura]
   Front ─▶ API   │                             (Mongo/Elastic/Redis,
            Gateway│                              desnormalizado, rápido)
                  └── POST/PATCH/DELETE ──▶ WRITE SERVICE ──▶ [Banco de escrita]
                                                              (Postgres = FONTE DA VERDADE)
                        ▲                                          │
                        └────── sincronização (CDC / Outbox) ◀─────┘
```
- **API Gateway** roteia: GET → read service; escrita → write service.
- **Banco de escrita = fonte da verdade.** O de leitura é derivado — pode ser apagado/trocado/reconstruído à vontade.
- **Sincronização:** CDC (Debezium lê o log) **ou** escreve no banco + publica evento via **Transactional Outbox**; um worker grava no banco de leitura no formato ideal.
- **Leitura desnormalizada** — aceita dado duplicado em troca de query sem JOIN. Trade-off consciente.

## Cuidados
- **Consistência eventual** — o lado de leitura fica atrás por alguns ms/s (ex.: produto cadastrado só aparece depois de sincronizar). OK dependendo do contexto.
- **Validação de regra** sempre contra a **fonte da verdade**, nunca contra o read model.
- **Pontual** — não precisa valer pro sistema todo; isole a parte que tem o problema.

## Quando usar
Assimetria forte leitura/escrita, queries lentas por natureza, relatórios pesados competindo
com o tráfego. É a base que, somada ao Event Sourcing, forma sistemas de alto nível.

## Relaciona com
Event Sourcing, CDC/Debezium, Dual Write / Outbox, consistência eventual.
