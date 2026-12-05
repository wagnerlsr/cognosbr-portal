# CognosBR — Portal / Site institucional

Site da empresa **CognosBR** (de Wagner Rodrigues): página inicial + futuro portfólio,
serviços e informações de TI/IA. Feito em **React** como vitrine profissional E como
projeto de estudo (padrões de mercado de frontend).

> Preferências globais de trabalho (idioma PT-BR, estilo direto, etc.) estão em
> `~/.claude/CLAUDE.md` e valem automaticamente aqui também — não repetidas neste arquivo.

## Como rodar

```bash
npm install          # primeira vez
npm run dev          # dev server → http://localhost:5173
npm run build        # gera dist/ (tsc -b && vite build)
npm run lint         # oxlint
npx prettier --write "src/**/*.{ts,tsx,css}"   # formatar
```

Ambiente: **Node 20**, **npm 10**. Editor: Wagner usa **WebStorm**.

## Stack (padrões de mercado — escolha proposital)

- **Vite 8 + React 19 + TypeScript 7** — base moderna, build rápido, tipagem.
- **React Router 7** — navegação SPA.
- **Tailwind CSS 4** — estilização utilitária (config via CSS, `@theme` no `index.css`;
  plugin `@tailwindcss/vite`, sem `tailwind.config.js`).
- **oxlint** (linter, veio no template) + **Prettier** (formatação).
- **Alias `@/` → `src/`** (configurado em `vite.config.ts` e `tsconfig.app.json`).
  Atenção: TS 7 removeu `baseUrl`; os paths usam `./src/*`.

## Arquitetura (pastas por responsabilidade)

```
src/
├── config/        CONTEÚDO separado do código (site.ts, services.ts)
├── components/
│   ├── ui/        reutilizáveis: Button (variantes), Container, SectionTitle
│   └── layout/    Header, Footer
├── layouts/       MainLayout (Header + <Outlet/> + Footer)
├── pages/
│   ├── Home/      Home.tsx + sections/ (Hero, Services, About)
│   └── NotFound.tsx
├── routes/        AppRoutes.tsx (todas as rotas centralizadas)
└── assets/        logo.png (512px, otimizado)
```

**Padrões aplicados:** conteúdo fora do componente (`config/`); componentes de UI com
variantes; layout com `<Outlet/>`; página = composição de seções; tipagem com
`interface`/`import type` (tsconfig usa `verbatimModuleSyntax`, então imports de tipo
PRECISAM de `import type`); rotas centralizadas.

## Marca / identidade

- Logo: `src/assets/logo.png` (cérebro + circuito, gradiente roxo→laranja em fundo escuro).
  Original em `/home/wagner/work/Cognos/Docs/logo_5.png` (1024px). Favicon em `public/logo.png` (128px).
- Cores (definidas no `@theme` do `src/index.css`):
  - **brand** = roxo/violeta (`#8b5cf6` base) — cor principal.
  - **accent** = laranja/coral (`#f97316` base) — destaque.
  - **ink** = fundo escuro (`#0a0810`…).
- Dados da empresa/textos: editar em `src/config/site.ts` (nome, tagline, email `contato@cognosbr.com.br`, ano de fundação 2015).

## Deploy (VPS) — JÁ NO AR ✅

Site **estático** publicado em **https://cognosbr.com.br** (e `www.`), servido por **nginx**
na VPS e exposto pela internet via **Cloudflare Tunnel** (Opção A).

**Como refazer o deploy:** `./deploy.sh` (faz `npm run build` + `rsync` do `dist/` pra VPS).
nginx serve os arquivos na hora — não precisa reiniciar nada.

**Como está montado:**
- **VPS:** Hostinger KVM4 (4c/16GB, Ubuntu 24.04). IP **187.7.66.147**.
  SSH: `ssh -i ~/.ssh/id_ed25519_cognosbr root@187.7.66.147`. Tailscale: `quantia-de`.
  ⚠️ **Nunca** mover a VPS pros EUA (bloqueio da Binance no projeto Quantia que roda nela).
- **nginx** (1.24): serve `/var/www/cognosbr-portal` na **porta 8081**.
  Config: `/etc/nginx/sites-available/cognosbr-portal` (cópia em `/tmp/.../cognosbr-portal.nginx`
  local, versão em scratchpad). Tem `try_files ... /index.html` pra SPA. Logs:
  `/var/log/nginx/cognosbr-portal.{access,error}.log`. Serviço `enabled` (sobe no boot).
- **Cloudflare Tunnel** (serviço `cloudflared`, tunnel `quantia` = `fd9662ac-...`):
  `/etc/cloudflared/config.yml` tem ingress: `app.` → `:8080` (Quantia), `cognosbr.com.br` e
  `www.cognosbr.com.br` → `:8081` (portal), fallback 404. Backup do config em
  `/etc/cloudflared/config.yml.bak.AAAAMMDD`. DNS: CNAMEs proxied criados via
  `cloudflared tunnel route dns quantia <host>`.
- **DNS:** Cloudflare, domínio **cognosbr.com.br**. Apex e www = CNAME pro tunnel.
  **MX do Zoho intacto** (e-mail não afetado — CNAME e MX coexistem).
- **E-mail:** Zoho Workplace Professional (trial 15 dias). Contas `wagner@`/`contato@cognosbr.com.br`.
  IMAP: `imappro.zoho.com:993`.

**Cuidado ao mexer:** não remover as regras `app.` nem os registros MX; ao editar o
`config.yml` do cloudflared, manter o fallback 404 por último e rodar `cloudflared tunnel ingress validate` antes de `systemctl restart cloudflared`.

## Contexto maior (por que este site existe)

Wagner (dev full-stack sênior, 30+ anos, foco em IA) está: (1) procurando vaga
CLT/PJ em engenharia de software/IA, (2) pegando freelances pra gerar renda. Este portal
é a vitrine profissional dele — portfólio pra entrevistas e captação de clientes pela CognosBR.

Arquivos relacionados (fora deste repo):
- CV: `/home/wagner/work/Cognos/CV/` (PT e EN: `CV_WAGNER_IA_2026*`, `*_EN.*`).
- Controle de freelance: `/home/wagner/freelance/` (propostas 99Freelas, vagas).
- Projeto **Quantia**: `/home/wagner/work/AI/investimentos/develop/` — plataforma própria de
  trading com IA (trading de cripto). **No portfólio será mostrada SANITIZADA** (sem acessos de
  corretora, com conta fictícia pra demo), como prova de experiência em IA/RAG/full-stack.

## Backlog / próximos passos

- [x] Deploy na VPS (nginx + Cloudflare Tunnel) — no ar em https://cognosbr.com.br.
- [ ] Página `/portfolio` (lugar já comentado em `AppRoutes.tsx`).
- [ ] Página/seção de serviços detalhados.
- [ ] Showcase do Quantia sanitizado (demo com conta fictícia, código, parte de IA).
- [ ] Conteúdo útil de TI/IA (Wagner está transcrevendo vídeos pra isso).
- [ ] SEO/meta tags, Open Graph; avaliar migrar pra Next.js se precisar de SSR/SEO forte.
