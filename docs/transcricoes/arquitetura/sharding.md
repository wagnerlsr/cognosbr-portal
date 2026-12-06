# Sharding (Fragmentação de Banco de Dados)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## Onde o sharding entra (é o ÚLTIMO recurso)
A "dor do crescimento": mais usuários → banco vira gargalo. A ordem correta:
```
1. Escala vertical do banco (mais CPU/RAM/disco)
2. Índices + cache (cache-aside) + otimizar queries
3. Read replicas (escala LEITURA; não é escala horizontal de verdade)
4. ...bateu no teto físico? → SHARDING (escala horizontal / escrita)
```
> Réplica ≠ sharding: réplica copia **todos** os dados (escala leitura). Sharding **divide** os
> dados (escala escrita e volume total).

## O que é sharding
Fatiar o banco (como uma pizza) em vários **shards**. Cada shard é um **banco de verdade e
separado** (endereço, RAM, CPU e disco próprios). **Nenhum shard tem todos os dados.**
```
Antes:  [ BANCÃO: Lúcia, John, Mark, Théo, Mila, Mary... ]

Depois: [Shard 1: John, Mary] [Shard 2: Lúcia, Théo] [Shard 3: Mark, Mila]
         cada um é um banco independente, com um pedaço dos dados
```

## A shard key (chave de fragmentação) manda em tudo
Escolhe-se **uma** coluna da **entidade mais importante** do sistema para rotear onde o dado
é gravado/lido e como é distribuído.
- Rede social → `user`; hospital → `paciente`; e-commerce → `pedido`.

**Mantenha o dado relacionado junto:** se a Lúcia caiu no Shard 2, os **posts e comentários
dela** também têm que ficar no Shard 2. Senão, uma leitura precisaria consultar vários shards.
```
Shard 2: { user Lúcia, posts da Lúcia, comentários da Lúcia }   ✅ tudo junto
```

## Técnicas e cuidados
- **Por hash da chave** — distribui bem, mas dificulta consulta por intervalo.
- **Por range** — bom para faixas, mas pode concentrar carga (**hot shard**).
- Queries que cruzam shards ficam caras (fan-out + junção na aplicação); JOIN/transações entre shards praticamente somem; **rebalancear** quando um shard enche dá trabalho.

> A escolha da shard key conversa com **DDD** (bounded context) e microsserviços: cada serviço
> tende a ter seu próprio dado e sua própria estratégia de partição.

## Relaciona com
Zero a 1 milhão de usuários, escolha de banco, read replicas, consistência eventual.
