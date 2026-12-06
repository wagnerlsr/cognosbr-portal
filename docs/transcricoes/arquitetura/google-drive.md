# Arquitetando o Google Drive (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## Requisitos
- **Funcionais:** (1) upload; (2) download; (3) **sincronização** da pasta local ↔ nuvem
  (mexeu no computador, reflete na nuvem e vice-versa).
- **Não funcionais:** 20 milhões de usuários; **15 GB grátis por usuário**; até 15 GB por upload;
  3 milhões de uploads/dia (média 50 MB); **uploads retomáveis**; HA 24/7.

## Estimativas
```
Armazenamento total: 20 mi × 15 GB            = 300 PB
Tráfego diário:      3 mi × 50 MB             = 150 TB/dia  (dimensiona REDE, não disco)
Escritas no banco:   3 mi / 24 / 60 / 60      ≈ 35 inserts/s  → trivial
```
> Lição: **não over-engineer**. 35 writes/s → **Postgres resolve**. Chegar escolhendo Cassandra
> aqui é erro que reprova em entrevista.

## Entidades
`file`, `folder`, `user` — e, separado, os **metadados** do arquivo. O **binário** (bytes do
arquivo) vai pro object storage (**S3**); os metadados (id, url, status, mime, descrição) vão
pro Postgres. Pastas aninhadas via **`parent_id`** (`null` = raiz do drive).

## Endpoints
```
POST /folders           { name, parent_id }
POST /files             { folder_id, name, mime, size }   (user_id vai no JWT, não no body)
GET  /files/{id}/download
GET  /files/changes?sync=<timestamp>                       (sincronização)
```
> Segurança: dados sensíveis (user_id) viajam no **JWT**, nunca no corpo da requisição.

## Upload de arquivo grande: mesmo problema do YouTube
Mandar 8 GB num POST HTTP → **413 Payload Too Large** ou **408 Timeout**, e os 150 TB/dia
passando pelo servidor o derrubariam. E não daria para **retomar** o upload.

## Solução: multipart upload direto pro S3
```
1. Front ─▶ API: só os METADADOS (folder_id, nome, mime, tamanho)
2. API grava metadados no Postgres e devolve uma URL de multipart upload do S3
3. Front envia o arquivo em PARTES direto pro S3 (desvia do servidor)
4. Caiu a internet no meio? Retoma da última parte concluída
```

## Sincronização (continuação)
Cliente local pede `/files/changes?sync=<ts>` periodicamente (delta sync): recebe só o que
mudou desde o último timestamp e reconcilia local ↔ nuvem.

## Relaciona com
YouTube, escolha de banco, S3/object storage, segurança (JWT).
