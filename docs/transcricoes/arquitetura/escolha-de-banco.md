# Como escolher o banco de dados certo (CAP / PACELC)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A tese central
A escolha do banco **não** é "SQL ou NoSQL". É escolher pelo **atributo que o sistema precisa**
(consistência, disponibilidade, latência). Em sistema distribuído **não existe bala de prata** —
você é obrigado a abrir mão de algo. É um problema **matemático**, não de preferência.

## O cenário que revela o dilema
Replicação master/slave (escrita no master, leitura nos slaves). Surge a **partição de rede**:
um cabo rompe, o master não consegue replicar para um slave.
```
Fintech, saldo R$1000. Transfere R$500 → master grava R$500.
Réplica A recebe R$500.  Réplica B (partição) continua com R$1000.
Usuário dá refresh, cai na réplica B → vê R$1000 → transfere de novo... e de novo.
→ consistência eventual (dados só batem "em algum momento")
```
"É só replicar síncrono então." Não resolve:
- **Síncrono** (só confirma quando gravou em todos): se um nó caiu → trava → **indisponível**.
  E com 20 réplicas, esperar todas → **latência absurda**.
- **Assíncrono** (confirma e replica depois): volta à **consistência eventual**.

## Teorema CAP (Eric Brewer, 2000)
Em sistema distribuído é impossível ter os três ao mesmo tempo:
```
C  Consistency          A  Availability          P  Partition tolerance
```
Como partição de rede **vai acontecer** (não é opcional), na prática o trade-off real é
**C × A**: diante de partição, ou você é consistente, ou disponível.

## Teorema PACELC (Daniel Abadi, 2012) — extensão do CAP
```
if (Partition)  →  escolher entre  Availability  ou  Consistency
Else            →  escolher entre  Latency       ou  Consistency
```
Ou seja: **mesmo sem partição**, ainda há trade-off entre **latência** e **consistência**
(replicação síncrona = consistente porém lento). É o PACELC que norteia a escolha do banco.

## Escolhendo pelo atributo (exemplos)
```
Fintech / banco      → precisa CONSISTÊNCIA   → relacional/ACID (Postgres), síncrono
Rede social (like)   → precisa DISPONIBILIDADE → AP, consistência eventual (Cassandra)
```
Num like/comentário, tudo bem o dado chegar 2s depois para os outros — **disponível** importa
mais que **consistente**. Num saldo bancário, o oposto.

## Resumo mental
1. Levante os requisitos (quantas leituras/escritas, volume, latência aceitável).
2. Decida o atributo dominante (C, A ou L) via **PACELC**.
3. Só então escolha o banco (relacional, colunar, documento, grafo, chave-valor).

## Relaciona com
Zero a 1 milhão, sharding, consistência eventual, YouTube, Ticketmaster, Google Drive.
