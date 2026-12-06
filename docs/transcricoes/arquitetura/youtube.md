# Arquitetando o YouTube (System Design)

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## Requisitos
- **Funcionais:** (1) upload de vídeo; (2) streaming (assistir). Tudo gira em torno desses dois.
- **Não funcionais:** 1 milhão de uploads/dia; até **256 GB** por vídeo; 100 milhões de usuários
  ativos/dia; média de 5 vídeos/usuário/dia; **baixa latência de streaming (<400 ms)** mesmo em
  banda ruim; HA 24/7.

## Estimativas
```
Visualizações: 100 mi usuários × 5 vídeos      = 500 milhões de views/dia
Armazenamento: 1 mi uploads × 256 GB           = 256 PB/dia
```

## Entidades (atenção ao detalhe)
```
usuário        → textual  → banco
metadados      → textual  → banco  (título, descrição, tags, mime, tamanho)
vídeo (bytes)  → binário  → NÃO vai no banco → object storage (S3)
```
Separar **metadados** (texto) do **binário** (o vídeo em si) é a sacada que a entrevista cobra.

## Banco: Cassandra
Volume e vazão altíssimos → precisa escalar **horizontalmente** via **sharding**. Colunar,
parecido com SQL de usar, mas escala "ad eternum". (O YouTube real usa Google Bigtable, também
colunar; o vídeo usa Cassandra para fugir do padrão.)

## Endpoints
```
POST /video            → upload
GET  /watch?v=<id>     → assistir   (igual youtube.com/watch?v=...)
```

## Upload: por que NÃO mandar o arquivo via HTTP/JSON
Intuição errada: mandar o vídeo num POST, convertendo os bytes em **base64** dentro de um JSON.
```
base64 infla o arquivo em +33%:  256 GB → ~341 GB
→ precisaria de ~341 GB de RAM livre para montar a string. Inviável.
```
Além disso: HTTP tem limite de payload (413) e timeout (408); e o requisito exige upload grande.

## Solução: multipart upload direto pro S3
```
1. Front ─▶ API: manda só os METADADOS do vídeo
2. API grava metadados no banco e pede ao S3 uma URL de multipart upload (presigned)
3. Front corta o vídeo em PARTES e envia cada parte DIRETO pro S3 (não passa no servidor)
4. S3 remonta as partes; API marca o vídeo como "pronto"
```
Vantagens: não sobrecarrega o servidor com 256 PB de tráfego, e o upload fica **retomável**
(reenvia só a parte que falhou).

## Streaming (continuação)
Transcodificação em várias resoluções/formatos + chunks; **CDN** perto do usuário; **adaptive
bitrate** (ajusta qualidade à banda) para os pixels aparecerem rápido mesmo com internet ruim.

## Relaciona com
Google Drive, escolha de banco, sharding, CDN, zero a 1 milhão.
