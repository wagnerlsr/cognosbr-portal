# Designing Data-Intensive Applications (o livro)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## O livro
**Designing Data-Intensive Applications** ("Projetando Aplicações com Uso Intensivo de Dados"),
de **Martin Kleppmann** — ex-arquiteto do LinkedIn, cocriador do Apache Samza, professor em
Cambridge. Teoria + prática num só lugar. Atende do júnior ao arquiteto; pré-requisito é só
noção de web, SQL e de protocolos (TCP/HTTP). Há tradução **oficial e gratuita em PT** online.

## As 3 partes
```
Parte 1 — Fundamentos dos sistemas de dados
          apps confiáveis/escaláveis/manuteníveis · modelos de dados e query ·
          armazenamento e recuperação · codificação e evolução
Parte 2 — Dados distribuídos
          replicação · particionamento/sharding · transações · consistência e consenso
Parte 3 — Dados derivados
          processamento em batch · processamento de stream (Kafka etc.)
```

## As ideias que mudam a cabeça
- **A aplicação é um sistema de dados.** Pare de ver só telas, controllers e tabelas: é dado
  entrando, processado, armazenado, consultado, transformado e enviado para gerar mais dado.
- **Arquitetura é sobre comportamento:** como o sistema se comporta quando cresce, quando falha,
  sob pressão, e como evolui sem virar bomba-relógio.
- **Escalabilidade não é ferramenta.** Não é "pôr load balancer + réplicas". É uma **propriedade
  do sistema diante de uma carga específica**. Antes de "como escalo?", pergunte **"escalar o
  quê?"** (usuários simultâneos, writes/s, volume de dados, conexões...).
- **Arquitetura começa com as perguntas certas**, não com tecnologia: quantos usuários? quantas
  leituras/escritas por dia? qual volume? qual latência aceitável? — é daí que nascem os
  requisitos funcionais e não funcionais.
- Métricas que o livro ensina: **throughput, latência, latência média, percentis (P95, P99)**,
  cálculo de estimativas, identificação de gargalos. Usa casos reais (ex.: **Twitter**).
- **Modelagem:** relacional, colunar, documento, grafo — e **que problema cada um resolve**;
  abre a caixa-preta dos bancos (indexação, como os dados ficam no disco, por que um performa
  melhor que outro em cada cenário).

## Por que serve de base para os outros estudos
É o alicerce teórico por trás de quase todos os temas desta pasta: replicação, sharding,
consistência (CAP/PACELC), streaming/Kafka e o método de system design (requisitos → estimativas
→ banco → arquitetura).

## Relaciona com
Escolha de banco, sharding, zero a 1 milhão, event-driven, todos os system designs.
