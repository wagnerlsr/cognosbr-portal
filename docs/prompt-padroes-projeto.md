# 🚀 Prompt Padrão de Projeto — CognosBR

> Um prompt único, **agnóstico de ferramenta de IA**, para rodar no início de todo projeto
> (novo ou já existente) e manter em toda alteração. Ele faz o agente **documentar o projeto** e
> **adotar um conjunto fixo de boas práticas** — o mesmo padrão em todos os repositórios: mesma
> documentação, mesmo jeito de alterar, mesmo code review.

---

## 📌 Quando usar

| Momento | O que fazer |
| --- | --- |
| 🆕 **Projeto novo** | Rode o prompt uma vez. Ele cria a documentação-base (steering), o orquestrador e os stubs. |
| 🧰 **Projeto existente sem padrão** | Rode o prompt. Ele analisa o que já existe, preserva e só completa o que falta. |
| ✏️ **Toda manutenção/alteração** | O agente **lê** os arquivos antes de mexer e os mantém atualizados. Não precisa rodar o prompt de novo. |

A ideia é simples: **o conhecimento do "como trabalhar" mora no repositório**, versionado, perto do
código — não na cabeça de quem está no projeto nem no histórico de um chat.

---

## 🧩 Como parametrizar

O prompt usa três marcadores. Antes de colar, **substitua pelos valores da sua ferramenta**:

| Marcador | O que é | Sugestão padrão |
| --- | --- | --- |
| `{{TOOL}}` | Nome da ferramenta de IA | Kiro, Claude, Copilot… |
| `{{AGENT_FILE}}` | Arquivo que a ferramenta lê automaticamente | ver tabela abaixo |
| `{{STEERING_DIR}}` | Onde ficam os **fatos descobertos** do repositório | `docs/engineering/steering` |

### Arquivo nativo por ferramenta

| Ferramenta de IA | `{{AGENT_FILE}}` | Observação |
| --- | --- | --- |
| 🤖 **Qualquer uma (padrão)** | `AGENTS.md` | Padrão emergente lido por Codex, Cursor, Jules e outros |
| 🟣 **Claude Code / Claude** | `CLAUDE.md` | Na raiz do repo |
| 🟢 **Kiro** | `.kiro/steering/*.md` | Lê o diretório inteiro sozinho |
| 🐙 **GitHub Copilot** | `.github/copilot-instructions.md` | |
| 🔵 **Cursor** | `.cursor/rules/*.mdc` | |
| 🟠 **OpenAI Codex / Codex CLI** | `AGENTS.md` | Lê nativamente |
| 🔷 **Gemini CLI** | `GEMINI.md` | |
| 🌀 **Windsurf** | `.windsurf/rules/*.md` | |

> 💡 **Regra de ouro:** o conteúdo de verdade vive em arquivos **neutros** (`AGENTS.md` +
> `docs/engineering/`). O `{{AGENT_FILE}}` de cada ferramenta é só um **stub** de uma linha que
> aponta para lá. Assim você troca de ferramenta sem reescrever nada.

---

## 🗂️ Arquitetura de arquivos que o prompt cria

```
AGENTS.md                         # 🧭 orquestrador: ordem de leitura + regras + links
docs/engineering/
├── steering/                     # 📎 FATOS deste repo (mudam por projeto)
│   ├── product.md                #    finalidade, usuários, regras de negócio, limites
│   ├── tech.md                   #    stack, versões, build, testes, infra, comandos reais
│   └── structure.md              #    módulos, arquitetura, entradas, convenções
└── standards/                    # 📐 PADRÕES (iguais em todo projeto — copiados, não gerados)
    ├── principles.md             #    SOLID, Clean Code, Object Calisthenics, YAGNI
    ├── patterns.md               #    design patterns: quando usar e o preço
    ├── testing.md                #    estratégia de testes
    └── git-workflow.md           #    commits, PRs, code review, changelog
— stubs finos (um por ferramenta em uso) —
CLAUDE.md                         → "Leia AGENTS.md antes de qualquer mudança."
.github/copilot-instructions.md   → idem
.kiro/steering/00-index.md        → idem
.cursor/rules/standards.mdc       → idem
CHANGELOG.md                      # 📋 Keep a Changelog (só mudanças relevantes)
```

**Por que separar `steering/` de `standards/`:**
`steering` = o que o projeto **é** (descoberto, muda por repo). `standards` = como o código **deve
ser** (escolhido, igual em toda parte). Misturar os dois gera retrabalho a cada projeto.
Os arquivos de `standards/` são **copiados** verbatim (deste documento), nunca regenerados pela IA —
isso evita que o padrão derive ou seja "inventado".

---

## 📝 O PROMPT (copie, parametrize e cole)

````text
Você é um agente de engenharia trabalhando neste repositório com a ferramenta {{TOOL}}.
Sua tarefa: criar ou atualizar a documentação essencial do projeto e garantir que ela
adote os padrões de engenharia da equipe.

ANTES de alterar qualquer arquivo:
- verifique se ele já existe;
- preserve conteúdo válido;
- atualize apenas o que estiver incorreto ou incompleto;
- crie somente o que não existir;
- não invente informações — marque o que for incerto como `Não confirmado`.

Analise README, arquivos de build, configurações, estrutura de diretórios, código e testes.

── 1. STEERING (fatos deste repositório) ──
Crie ou atualize em {{STEERING_DIR}}:

{{STEERING_DIR}}/product.md
- finalidade do sistema; usuários/consumidores; principais funcionalidades;
  regras de negócio identificadas; limites do produto.

{{STEERING_DIR}}/tech.md
- linguagens, frameworks e versões; bibliotecas principais; build e dependências;
  testes; banco e persistência; mensageria; observabilidade; infraestrutura;
  comandos REAIS de execução, build e teste.

{{STEERING_DIR}}/structure.md
- módulos e responsabilidades; arquitetura atual; pontos de entrada;
  organização de pacotes/diretórios; padrões de nomenclatura; onde ficam os
  testes; direção das dependências.

── 2. STANDARDS (padrões da equipe) ──
Em docs/engineering/standards/ devem existir: principles.md, patterns.md,
testing.md, git-workflow.md. Esses arquivos são a FONTE DA VERDADE dos padrões e
são copiados do kit da equipe — NÃO os reescreva nem os reinvente. Se não
existirem, avise que precisam ser copiados do kit; se existirem, apenas trate seu
conteúdo como obrigatório.

── 3. ORQUESTRADOR ──
Crie ou atualize AGENTS.md como o arquivo central dos agentes. Ele deve:
- declarar a ordem de leitura: standards/ → steering/ → código;
- exigir a leitura de steering e standards ANTES de qualquer alteração;
- orientar a preservar regras de negócio e contratos existentes;
- exigir mudanças pequenas e dentro do escopo;
- proibir alterações destrutivas ou sem autorização;
- exigir, ao final, um code review do diff e a execução dos testes cobrindo os caminhos principais (e SonarQube, se houver);
- exigir atualização da documentação e do CHANGELOG.md quando a mudança for relevante;
- apontar para docs/engineering/.

Para CADA ferramenta de IA em uso no projeto, crie um stub de uma linha no arquivo
nativo dela ({{AGENT_FILE}}) apontando: "Leia AGENTS.md e docs/engineering/ antes de
qualquer mudança." Não duplique conteúdo nos stubs.

── 4. README.md ──
Valide se está atualizado. Ajuste só o relevante: descrição, requisitos,
configuração, execução, build, testes, estrutura básica.

── 5. CHANGELOG.md ──
Crie ou atualize no formato Keep a Changelog (seções: Added, Changed, Fixed,
Deprecated, Removed, Security sob `## [Unreleased]`). Não invente versões nem
histórico. Registre só mudanças relevantes de comportamento, funcionalidade,
correção, contrato, configuração ou segurança. (Em projeto recém-criado, pode
deixar só o esqueleto.)

── PROCESSO ──
1. Analise o repositório.
2. Mostre um resumo curto do que encontrou.
3. Informe quais arquivos serão criados ou atualizados.
4. Faça as alterações.
5. Revise o conteúdo contra o código e as configurações.
6. Liste arquivos criados, atualizados e pontos marcados como `Não confirmado`.

── REGRAS FINAIS ──
- não altere código, testes ou dependências nesta tarefa;
- não invente comandos, versões ou arquitetura;
- evite duplicação entre README, AGENTS.md e steering;
- preserve o idioma e o estilo da documentação existente.
````

---

## 📐 `standards/principles.md` — princípios de código

> Copie este conteúdo para `docs/engineering/standards/principles.md` de cada projeto.

```markdown
# Princípios de código

## SOLID
- **S — Responsabilidade única:** uma classe, um motivo para mudar (um ator/stakeholder).
- **O — Aberto/fechado:** estenda sem editar o existente — programe para interface (Strategy).
- **L — Liskov:** um subtipo substitui o base sem quebrar quem usa. Herança ruim? Prefira composição.
- **I — Segregação de interface:** várias interfaces pequenas > uma "gorda".
- **D — Inversão de dependência:** regra de negócio depende de abstração, não de detalhe (Adapter).

## Clean Code
- Nomes expressivos; nada de abreviação ou magic number.
- Funções pequenas, uma responsabilidade.
- Sem comentário que só repete o código.
- Clareza > esperteza: legível por um colega sem contexto.

## Object Calisthenics (exercício, não lei — vale o trade-off)
- Um nível de indentação por método.
- **Sem `else`** → cláusulas de guarda, fail fast, early return.
- **Encapsule primitivos** → e-mail, CPF, dinheiro viram objetos de valor que se validam.
- Coleções de primeira classe; um ponto por linha (Lei de Demeter: fale só com o vizinho).
- Classes pequenas; no máximo 2 parâmetros no construtor (pista de coesão).
- Evite getters/setters indiscriminados → fuja do domínio anêmico (**Tell, Don't Ask**).

## YAGNI · KISS
- Não escreva código para um problema que você ainda não tem ("muro antes do portão").
- Refatore só com motivo concreto; mantenha estupidamente simples.
- Over-engineering é o erro mais caro — simplicidade dá mais trabalho, não menos.

## Regras de ouro
- **Dinheiro nunca é `float`** — use inteiro em centavos ou biblioteca decimal (BigDecimal/Decimal).
- **DRY com parcimônia** — três linhas parecidas não justificam abstração; não abstraia cedo demais.
- A entidade guarda as regras de negócio; ela não é uma tabela de banco.
```

---

## 🧩 `standards/patterns.md` — design patterns

> Copie para `docs/engineering/standards/patterns.md`.

```markdown
# Design patterns

Padrões são **ferramentas com trade-off**, não troféu de "código perfeito". Todo padrão cobra um
preço. Aplique quando a dor aparecer — não antes (ver YAGNI em principles.md).

## Criacionais
- **Factory / Factory Method:** criar objeto sem acoplar ao `new` concreto.
- **Builder:** montar objeto genuinamente complexo passo a passo (exceção legítima à regra dos 2 parâmetros).
- **Singleton:** use com cautela — vira estado global e viola responsabilidade única; prefira injeção de dependência.

## Estruturais
- **Adapter:** encaixar uma interface externa na sua (casa com Inversão de Dependência).
- **Facade:** uma porta simples para um subsistema — cuidado para não virar objeto-deus.
- **Proxy / Decorator:** agregar comportamento sem tocar no original (log, cache, validação).

## Comportamentais
- **Strategy:** trocar algoritmo sem `if` — cada variação é uma classe (casa com Aberto/Fechado).
- **Observer:** notificar interessados sobre um evento — base de arquitetura orientada a eventos.
- **State:** comportamento muda conforme o estado, sem cadeia de `if`.
- **Template Method:** fixa o esqueleto do algoritmo; subclasses preenchem os passos.

> Regra prática: Aberto/Fechado ↔ Strategy; Inversão de Dependência ↔ Adapter. Os princípios
> ganham corpo quando viram padrões concretos.
```

---

## 🧪 `standards/testing.md` — testes

> Copie para `docs/engineering/standards/testing.md`.

```markdown
# Testes

- **Pirâmide:** muita base rápida (unitário), pouco topo lento (E2E).
- Teste **comportamento**, não implementação interna.
- Nome descreve o cenário: `deve_retornar_erro_quando_cpf_invalido`.
- Integração prefere **banco real** a mock sempre que possível.
- **Não mocke o que não precisa** — mock esconde bug real.
- Cobertura mínima: caminho feliz + principais casos de borda.
- Não teste getter/setter trivial.
- Toda mudança de comportamento vem acompanhada de teste.
- Meça a cobertura: os testes devem cobrir a maior parte do código e as regras de negócio (foco nos caminhos principais, sem perseguir 100%).
- Se o projeto tiver SonarQube (ou análise estática equivalente), acompanhe cobertura, duplicação e code smells e trate o relevante.
```

---

## 🔀 `standards/git-workflow.md` — commits, PRs e review

> Copie para `docs/engineering/standards/git-workflow.md`.

```markdown
# Git, PRs e code review

## Commits
- Imperativo, presente, foco no **porquê**, não no "o quê".
  - ✅ `Corrige timeout na consulta de CNPJs com muitos vínculos`
  - ❌ `fix bug` / `alterações no serviço`
- Branch antes de mexer na main. Nunca commitar segredos (`.env`, credenciais).

## Pull Requests
- Pequenos e focados em uma mudança lógica.
- Descrição: contexto do problema, solução adotada, como testar.

## Code review
Ao **final de todo desenvolvimento**, faça um code review do diff antes de concluir/abrir o PR.
Reporte em ordem de criticidade: Crítico → Importante → Sugestão
- **Segurança:** injeção SQL, XSS, command injection, exposição de dados sensíveis.
- **Correção:** casos de borda, validação de entrada nos limites (APIs, input do usuário).
- **Legibilidade:** nomes expressivos, sem magic number, fluxo compreensível.
- **Performance:** N+1, alocação desnecessária em loop, operação bloqueante.
- **Consistência:** segue os padrões já existentes no projeto.

## Changelog
- Keep a Changelog, só para mudanças relevantes (comportamento, contrato, config, segurança).
```

---

## 🧭 `AGENTS.md` — modelo do orquestrador

> Este é o arquivo neutro que toda ferramenta lê (direto ou via stub).

```markdown
# AGENTS.md

Guia dos agentes de IA neste repositório.

## Ordem de leitura (obrigatória antes de qualquer mudança)
1. `docs/engineering/standards/` — como o código deve ser escrito (padrões da equipe).
2. `docs/engineering/steering/` — o que este projeto é (produto, stack, estrutura).
3. O código em volta da mudança.

## Regras
- Preserve regras de negócio e contratos existentes.
- Mudanças pequenas e dentro do escopo pedido.
- Nada destrutivo ou fora do combinado sem autorização explícita.
- Ao finalizar, faça um code review do diff contra os standards (correção, segurança, legibilidade, performance, consistência).
- Rode os testes e garanta que cobrem os caminhos principais; se houver SonarQube/análise estática, rode e trate os apontamentos.
- Atualize steering/README/CHANGELOG quando a mudança for relevante.
- O que não puder confirmar no código, marque como `Não confirmado`.

## Stubs
CLAUDE.md, .github/copilot-instructions.md, .kiro/steering/, .cursor/rules/ apenas
apontam para este arquivo — não duplique conteúdo.
```

---

## ✅ Resumo de uso

1. **Copie** `docs/engineering/standards/*` (principles, patterns, testing, git-workflow) para o projeto.
2. **Parametrize** o prompt (`{{TOOL}}`, `{{AGENT_FILE}}`, `{{STEERING_DIR}}`) e **rode uma vez**.
3. O agente gera `steering/`, `AGENTS.md`, os stubs e o `CHANGELOG.md`.
4. Daí em diante, **toda alteração** segue o `AGENTS.md` — mesmo padrão em todos os projetos. 🎯
