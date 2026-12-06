# Cache-Aside Pattern

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O problema
Cenário de e-commerce: a home lê "categorias em destaque" do banco a cada acesso. Numa Black
Friday, a API **espanca o banco** com o mesmo SELECT. O banco é o **elo mais fraco** (ACID,
índices, locks, nº limitado de conexões) → fila de atendimento → timeout → app fora do ar.

## A solução: colocar um cache (Redis) ao lado do banco
```
Front ─▶ API ─▶ [Redis] ──hit──▶ devolve (rápido)
                   │ miss
                   ▼
                [Banco] ─▶ popula o Redis ─▶ devolve
```
Fluxo cache-aside (a **aplicação** orquestra, não o cache):
1. Requisição chega → API consulta o **Redis** primeiro.
2. **Hit** (tem) → devolve na hora.
3. **Miss** (não tem) → busca no **banco**, **copia pro Redis**, devolve.
4. Próximas requisições já vêm do Redis → o banco para de ser martelado.

## Por que Redis é tão rápido (tabela de latência)
```
HD (disco magnético) ....... ~10 ms
Postgres no HD ............. ~1 ms
SSD (leitura) .............. ~100 µs
Redis (memória RAM) ........ ~100 ns   ◀── topo da cadeia
```
Redis opera em **RAM**, por isso ordens de grandeza mais rápido que disco. É um banco
chave-valor em memória, ideal para dados transitórios.

## A parte difícil: invalidação
O dado no cache **fica velho** quando o banco muda (ex.: time de produto troca as categorias
no CRUD → grava no banco, mas o Redis continua servindo as antigas → **inconsistência**).
Defesas (somam-se):
- **TTL** (expiração por tempo) — limita o quão desatualizado o dado fica.
- **Invalidação na escrita** — ao gravar no banco, remove/atualiza a chave no cache.

## Cuidados
- Aplica-se **por endpoint** (só nos dados que compensam cachear), não no sistema todo.
- Bom para dados que mudam pouco e são muito lidos (categorias, catálogo, perfil).
- Dados em RAM são **voláteis** (reinício apaga) — a persistência é sempre do banco.
- Atenção a **cache stampede** (muitas chaves expirando juntas derrubam o banco).

## Relaciona com
Zero a 1 milhão de usuários, escolha de banco, Redis, CQRS (read model).
