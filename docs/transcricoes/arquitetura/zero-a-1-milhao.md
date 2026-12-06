# Escalando de Zero a 1 Milhão de Usuários (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto), baseado no livro
> *System Design Interview* (Alex Xu). Resumo próprio — não é cópia da transcrição.

## A ideia
Escala é **gradual e evolutiva**: cada passo resolve o gargalo que o anterior expôs. Começa num
servidor único e termina numa arquitetura resiliente, disponível e escalável.

## A evolução, passo a passo

### 1. Tudo num servidor (app + banco juntos)
```
Front/Mobile ─DNS→ IP ─▶ [ Servidor: API + Banco ]
```
Problema: app e banco **competem por recurso**; **SPOF** (caiu o servidor, caiu tudo).

### 2. Separar app e banco em servidores distintos
```
Front ─▶ [ API ] ──▶ [ Banco ]
```
Dá pra dimensionar cada um por demanda. Mas o SPOF continua.

### 3. Escala horizontal da API + Load Balancer
Vertical (mais hardware) tem **teto** e mantém SPOF → não serve para 1 milhão.
```
Front ─DNS→ IP público ─▶ [ LOAD BALANCER ] ─┬─▶ API réplica 1   (IPs privados)
                                             └─▶ API réplica 2
```
Ganhos: **failover/redundância** (um cai, o outro atende) e escalar é subir mais réplicas.
Pré-requisito: app **stateless**. Agora o gargalo vira o **banco**.

### 4. Replicação do banco (master / slave)
```
      escrita (insert/update/delete)        leitura (select)
API ───────────────▶ [ MASTER ] ══replica══▶ [ SLAVE 1 ] ◀─── API
                                      ╚══════▶ [ SLAVE 2 ] ◀─── API
```
Escrita → master; leitura → slaves (a maioria das apps é read-heavy). ORMs (Laravel, etc.) e
o Aurora (AWS) já suportam separar read/write por config. Ganho: disponibilidade,
confiabilidade e desempenho de leitura.

> **Consistência eventual:** um dado gravado no master leva ms/s para chegar nos slaves. Quem
> ler nesse intervalo pode não ver o dado recém-criado. Dependendo do caso, é aceitável.

## Próximos passos (continuação)
Cache (cache-aside/Redis) para tirar leitura do banco; **CDN** para estáticos perto do usuário;
múltiplos **data centers** (GeoDNS) para latência e desastre; **mensageria** para desacoplar e
absorver picos; **sharding** quando o volume de escrita estourar o nó.

## Relaciona com
Load balancing, cache-aside, sharding, consistência eventual, escolha de banco.
