# A Armadilha dos Microsserviços — Monolito Modular Primeiro + DDD

> Fonte de estudo: vídeo do canal **Mapa do Arquiteto** (Renato Augusto). Resumo próprio,
> reescrito para referência — não é cópia da transcrição.

## A ideia em uma linha
Microsserviço é **ferramenta**, não objetivo. Começar um projeto já quebrado em muitos
serviços quase sempre dá errado. A abordagem madura é **monolito modular primeiro**, e
extrair serviços só quando (e se) houver necessidade real.

## Por que NÃO começar com microsserviços
1. **Complexidade no dia 1** — mensageria, CI/CD por serviço, observabilidade, um banco por serviço, DevOps. YAGNI: no começo você nem sabe se o produto vale.
2. **Não é pra qualquer software** — microsserviço serve pra escalar **times e sistemas grandes**. 10 devs num sistema? Não faz sentido fragmentar.
3. **Falta de conhecimento do domínio** — no início as regras ainda estão sendo descobertas; você modela fronteiras erradas e refatora tudo depois (muda serviços, bancos, comunicação).

> **Monolith first (Martin Fowler):** quase toda história de sucesso com microsserviços
> começou num monolito que cresceu e foi dividido; quase todo sistema que já nasceu em
> microsserviços teve problemas sérios. (Até a Amazon Prime Video voltou parte pra monolito
> e cortou ~90% de custo.)

## Os dois caminhos
```
  ┌─ direto pra microsserviços ─────────────▶  🐉🐉🐉 (dragões: complexidade + domínio incerto)
  │
Início
  │
  └─ monolito MODULAR ─▶ domínio maduro ─▶ necessidade ─▶ strangler ─▶ microsserviço
     ✅ (caminho seguro: a arquitetura evolui junto com o conhecimento)
```

## Monolito modular (≠ "big ball of mud")
Não é o monolito bagunçado e acoplado. É um **bloco único, mas organizado em módulos** bem
definidos — cada um com suas entidades, regras e até seu schema, mesmo compartilhando a conexão.
```
┌──────────────── Monolito modular ────────────────┐
│ [Catálogo] [Pedidos] [Carrinho] [Clientes] [Pgto] │  ← cada módulo = bounded context
│  cada um: aplicação / domínio / infra / testes    │     (DDD + Clean Architecture)
└───────────────────────────────────────────────────┘
```

## O papel do DDD
Domain-Driven Design **não** é arquitetura nem estrutura de pastas: é colocar o **domínio do
negócio** no centro. Ajuda a identificar os **bounded contexts** (contextos delimitados) e a
**linguagem ubíqua**. É olhando pros contextos **já claros** que se decide o que virar serviço.

## A regra prática
Quando o monolito modular amadurece a ponto de você "bater o olho" e enxergar cada bounded
context, **e** houver necessidade grave (escala de carga ou dividir muitos times), aí sim
**estrangula** o módulo e extrai pra microsserviço. Na maioria esmagadora dos casos, o
monolito modular bem feito já basta.

## Referências citadas
*Migrando Sistemas Monolíticos para Microsserviços* e *Criando Microsserviços 2ª ed.* (Sam
Newman); *Domain-Driven Design* (Eric Evans — o "livro azul").

## Relaciona com
Event-Driven Architecture (precisa de DDD pra modelar eventos), Saga, sistemas distribuídos.
