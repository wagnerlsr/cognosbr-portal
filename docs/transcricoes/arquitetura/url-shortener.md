# Encurtador de URL (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O método de entrevista (vale para qualquer system design)
```
1. Entender o problema + requisitos (funcionais e não funcionais) — FAÇA PERGUNTAS
2. Cálculo de estimativas (tráfego, armazenamento) — matemática, não chute
3. Escolher o banco de dados
4. Desenhar a arquitetura + tratar os desafios/trade-offs
```
> "Toda arquitetura é feita para atender requisitos." Sem requisito, não há arquitetura.

## Requisitos
- **Funcionais:** (1) encurtar uma URL longa; (2) redirecionar a URL curta → original.
- **Não funcionais:** 100 milhões de URLs/dia; short code o mais curto possível; só `[0-9a-zA-Z]`; **10 leituras : 1 escrita**; ~100 bytes por URL; reter por 10 anos; HA 24/7.

## Os dois endpoints
```
POST /api/v1/shorten   { "url": "https://exemplo.com/muito/longo" }
      → 201 { "short": "https://bit.ly/abc123" }

GET  /abc123           → 301/302  Location: https://exemplo.com/muito/longo
```
> **301 vs 302 impacta a arquitetura:** 301 (permanente) é cacheado pelo browser/CDN (menos
> hits no servidor, mas você perde métricas); 302 (temporário) força passar pelo servidor
> (mantém métricas). Até o status code é decisão arquitetural.

## As estimativas (a matemática)
```
Escritas:  100.000.000 / 24 / 60 / 60        ≈ 1.160 req/s
Leituras:  1.160 × 10                          ≈ 11.600 req/s
Registros: 100.000.000 × 365 × 10            ≈ 365 bilhões de linhas (10 anos)
Armazenam.: 365 bi × 100 bytes               ≈ 36,5 TB
```

## Escolha do banco: Cassandra
Aguenta bilhões de registros e alta vazão, nasceu para **alta disponibilidade** e baixa
latência, com **consistência ajustável**. É colunar (parecido de usar com SQL, via CQL).
```sql
CREATE TABLE urls (
  short_code  text PRIMARY KEY,
  long_url    text,
  created_at  timestamp
);
```

## O coração: gerar o short code
Precisa ser curto, único e na base `[0-9a-zA-Z]` (**base62**). Abordagens: contador global
distribuído convertido para base62, ou hash da URL (tratando colisões). O requisito de
"menor possível" vira cálculo: quantos caracteres base62 cobrem o volume de 10 anos.

## Leitura em escala
Sistema **read-heavy** (10:1): cache agressivo (ex.: Redis/cache-aside) na frente, CDN e o
Cassandra para o volume. É o mesmo princípio de YouTube/Instagram/Uber.

## Relaciona com
Escolha de banco, cache-aside, sharding, zero a 1 milhão.
