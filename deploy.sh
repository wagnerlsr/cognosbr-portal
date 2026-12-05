#!/usr/bin/env bash
# Deploy do portal CognosBR: build local -> VPS.
# nginx serve /var/www/cognosbr-portal na porta 8081; o Cloudflare Tunnel (serviço
# "quantia", config em /etc/cloudflared/config.yml) expõe cognosbr.com.br e www.
# Uso: ./deploy.sh
set -euo pipefail

VPS="root@187.7.66.147"
KEY="$HOME/.ssh/id_ed25519_cognosbr"
DIR="$(cd "$(dirname "$0")" && pwd)"

echo "==> Build de produção..."
npm run build

echo "==> Enviando dist/ para a VPS..."
rsync -az --delete -e "ssh -i $KEY" "$DIR/dist/" "$VPS:/var/www/cognosbr-portal/"

echo "==> Deploy concluído: https://cognosbr.com.br"
