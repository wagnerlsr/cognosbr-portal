/**
 * Kit de Projeto CognosBR — gerador do prompt padrão de engenharia.
 * Conteúdo separado do componente: aqui ficam as ferramentas suportadas e a
 * montagem do Markdown final (prompt + arquivos de padrões) para cada agente.
 * A fonte editável completa está em docs/prompt-padroes-projeto.md.
 */

export interface AgentTool {
  key: string
  label: string
  emoji: string
  /** Arquivo que a ferramenta lê automaticamente. */
  agentFile: string
  /** Onde ficam os fatos descobertos do repositório. */
  steeringDir: string
  note?: string
}

export const agentTools: AgentTool[] = [
  {
    key: 'claude',
    label: 'Claude Code',
    emoji: '🟣',
    agentFile: 'CLAUDE.md',
    steeringDir: 'docs/engineering/steering',
    note: 'Claude lê o CLAUDE.md na raiz do repositório.',
  },
  {
    key: 'kiro',
    label: 'Kiro',
    emoji: '🟢',
    agentFile: '.kiro/steering/00-index.md',
    steeringDir: '.kiro/steering',
    note: 'Kiro lê o diretório .kiro/steering/ automaticamente.',
  },
  {
    key: 'copilot',
    label: 'GitHub Copilot',
    emoji: '🐙',
    agentFile: '.github/copilot-instructions.md',
    steeringDir: 'docs/engineering/steering',
    note: 'Copilot lê .github/copilot-instructions.md.',
  },
  {
    key: 'cursor',
    label: 'Cursor',
    emoji: '🔵',
    agentFile: '.cursor/rules/standards.mdc',
    steeringDir: 'docs/engineering/steering',
    note: 'Cursor lê as regras em .cursor/rules/.',
  },
  {
    key: 'codex',
    label: 'OpenAI Codex',
    emoji: '🟠',
    agentFile: 'AGENTS.md',
    steeringDir: 'docs/engineering/steering',
    note: 'Codex lê o AGENTS.md nativamente.',
  },
  {
    key: 'gemini',
    label: 'Gemini CLI',
    emoji: '🔷',
    agentFile: 'GEMINI.md',
    steeringDir: 'docs/engineering/steering',
    note: 'Gemini CLI lê o GEMINI.md.',
  },
  {
    key: 'generic',
    label: 'Genérico (AGENTS.md)',
    emoji: '🤖',
    agentFile: 'AGENTS.md',
    steeringDir: 'docs/engineering/steering',
    note: 'AGENTS.md é o padrão emergente lido por várias ferramentas.',
  },
]

/** Três crases como string normal — evita escapar backtick dentro de template. */
const TB = '```'
const fence = (body: string, lang = '') => `${TB}${lang}\n${body}\n${TB}`

const PRINCIPLES = `# Princípios de código

## SOLID
- **S — Responsabilidade única:** uma classe, um motivo para mudar.
- **O — Aberto/fechado:** estenda sem editar o existente (programe para interface — Strategy).
- **L — Liskov:** subtipo substitui o base sem quebrar quem usa. Herança ruim? Prefira composição.
- **I — Segregação de interface:** várias interfaces pequenas > uma "gorda".
- **D — Inversão de dependência:** regra de negócio depende de abstração, não de detalhe (Adapter).

## Clean Code
- Nomes expressivos; nada de abreviação ou magic number.
- Funções pequenas, uma responsabilidade. Sem comentário que só repete o código.
- Clareza > esperteza: legível por um colega sem contexto.

## Object Calisthenics (exercício, não lei — vale o trade-off)
- Um nível de indentação por método; sem \`else\` → cláusulas de guarda, fail fast, early return.
- Encapsule primitivos → e-mail, CPF, dinheiro viram objetos de valor que se validam.
- Um ponto por linha (Lei de Demeter); classes pequenas; até 2 parâmetros no construtor.
- Evite getters/setters indiscriminados → fuja do domínio anêmico (Tell, Don't Ask).

## YAGNI · KISS
- Não escreva código para um problema que ainda não tem ("muro antes do portão").
- Refatore só com motivo concreto; mantenha estupidamente simples.

## Regras de ouro
- Dinheiro nunca é \`float\` — use inteiro em centavos ou biblioteca decimal.
- DRY com parcimônia — não abstraia cedo demais.
- A entidade guarda as regras de negócio; não é tabela de banco.`

const PATTERNS = `# Design patterns

Padrões são ferramentas com trade-off, não troféu de "código perfeito". Aplique quando a dor
aparecer — não antes (ver YAGNI).

## Criacionais
- **Factory:** criar objeto sem acoplar ao \`new\` concreto.
- **Builder:** montar objeto genuinamente complexo passo a passo.
- **Singleton:** cautela — vira estado global e viola responsabilidade única; prefira injeção.

## Estruturais
- **Adapter:** encaixar interface externa na sua (casa com Inversão de Dependência).
- **Facade:** porta simples para um subsistema — cuidado para não virar objeto-deus.
- **Proxy / Decorator:** agregar comportamento sem tocar no original (log, cache, validação).

## Comportamentais
- **Strategy:** trocar algoritmo sem \`if\` (casa com Aberto/Fechado).
- **Observer:** notificar interessados sobre um evento (base de arquitetura orientada a eventos).
- **State:** comportamento muda com o estado, sem cadeia de \`if\`.
- **Template Method:** fixa o esqueleto; subclasses preenchem os passos.`

const TESTING = `# Testes

- Pirâmide: muita base rápida (unitário), pouco topo lento (E2E).
- Teste comportamento, não implementação interna.
- Nome descreve o cenário: deve_retornar_erro_quando_cpf_invalido.
- Integração prefere banco real a mock sempre que possível.
- Não mocke o que não precisa — mock esconde bug real.
- Cobertura mínima: caminho feliz + principais casos de borda. Não teste getter/setter trivial.
- Meça a cobertura: os testes devem cobrir a maior parte do código e as regras de negócio
  (foco nos caminhos principais, sem perseguir 100%).
- Se o projeto tiver SonarQube (ou análise estática equivalente), acompanhe cobertura, duplicação
  e code smells, e trate os apontamentos relevantes.`

const GIT_WORKFLOW = `# Git, PRs e code review

## Commits
- Imperativo, presente, foco no PORQUÊ.
  - Bom: Corrige timeout na consulta de CNPJs com muitos vínculos
  - Ruim: fix bug / alterações no serviço
- Branch antes de mexer na main. Nunca commitar segredos (.env, credenciais).

## Pull Requests
- Pequenos e focados em uma mudança lógica.
- Descrição: contexto do problema, solução adotada, como testar.

## Code review — ao FINAL de todo desenvolvimento, revise o diff antes de concluir/abrir o PR
Reporte em ordem de criticidade: Crítico → Importante → Sugestão
- Segurança: injeção SQL, XSS, command injection, exposição de dados sensíveis.
- Correção: casos de borda, validação de entrada nos limites (APIs, input do usuário).
- Legibilidade; Performance (N+1, alocação em loop, bloqueio); Consistência com o projeto.

## Changelog
- Keep a Changelog, só para mudanças relevantes (comportamento, contrato, config, segurança).`

function buildPrompt(tool: AgentTool): string {
  return `Você é um agente de engenharia trabalhando neste repositório com a ferramenta ${tool.label}.
Sua tarefa: criar ou atualizar a documentação essencial do projeto e garantir que ela
adote os padrões de engenharia da equipe.

ANTES de alterar qualquer arquivo:
- verifique se ele já existe; preserve conteúdo válido;
- atualize apenas o que estiver incorreto ou incompleto; crie somente o que não existir;
- não invente informações — marque o incerto como "Não confirmado".

Analise README, build, configurações, estrutura de diretórios, código e testes.

── 1. STEERING (fatos deste repositório) ──
Crie ou atualize em ${tool.steeringDir}:
- product.md: finalidade, usuários, funcionalidades, regras de negócio, limites do produto.
- tech.md: linguagens/frameworks/versões, bibliotecas, build, testes, banco, mensageria,
  observabilidade, infraestrutura e os COMANDOS reais de execução, build e teste.
- structure.md: módulos e responsabilidades, arquitetura, pontos de entrada, organização de
  diretórios, nomenclatura, onde ficam os testes, direção das dependências.

── 2. STANDARDS (padrões da equipe) ──
Em docs/engineering/standards/ devem existir principles.md, patterns.md, testing.md e
git-workflow.md (incluídos neste arquivo). São a FONTE DA VERDADE dos padrões — NÃO os
reescreva nem reinvente; trate o conteúdo como obrigatório.

── 3. ORQUESTRADOR ──
Crie ou atualize o AGENTS.md (modelo no fim deste arquivo). Para esta ferramenta, crie também o
stub ${tool.agentFile} com uma linha apontando: "Leia AGENTS.md e docs/engineering/ antes de
qualquer mudança." Não duplique conteúdo nos stubs.

── 4. README.md ──
Valide e ajuste só o relevante: descrição, requisitos, configuração, execução, build, testes.

── 5. CHANGELOG.md ──
Formato Keep a Changelog (Added, Changed, Fixed, Deprecated, Removed, Security sob
[Unreleased]). Não invente versões; registre só mudanças relevantes. Projeto novo: só o esqueleto.

── PROCESSO ──
1. Analise o repositório. 2. Resumo curto do que encontrou. 3. Liste o que será criado/atualizado.
4. Faça as alterações. 5. Revise contra código e configs. 6. Liste criados, atualizados e
pontos "Não confirmado".

── REGRAS FINAIS ──
- não altere código, testes ou dependências nesta tarefa;
- não invente comandos, versões ou arquitetura;
- evite duplicação entre README, AGENTS.md e steering;
- preserve o idioma e o estilo da documentação existente.`
}

function buildAgentsMd(tool: AgentTool): string {
  return `# AGENTS.md

Guia dos agentes de IA neste repositório.

## Ordem de leitura (obrigatória antes de qualquer mudança)
1. docs/engineering/standards/ — como o código deve ser escrito.
2. ${tool.steeringDir} — o que este projeto é (produto, stack, estrutura).
3. O código em volta da mudança.

## Regras
- Preserve regras de negócio e contratos existentes.
- Mudanças pequenas e dentro do escopo. Nada destrutivo sem autorização explícita.
- Ao finalizar, faça um code review do diff contra os standards (correção, segurança, legibilidade, performance, consistência).
- Rode os testes e garanta que cobrem os caminhos principais da mudança; se houver SonarQube/análise estática, rode e trate os apontamentos.
- Atualize steering/README/CHANGELOG quando a mudança for relevante.
- O que não puder confirmar no código, marque como "Não confirmado".

## Stubs
O arquivo nativo de cada ferramenta (ex.: ${tool.agentFile}) apenas aponta para este arquivo.`
}

/** Monta o Markdown completo, pronto para rodar, para a ferramenta escolhida. */
export function buildKitMarkdown(tool: AgentTool): string {
  return [
    `# 🚀 Kit de Projeto CognosBR — ${tool.label}`,
    '',
    `> Padrão de engenharia agnóstico, pronto para **${tool.label}**. Rode o prompt no início do`,
    '> projeto (ou numa alteração) e mantenha os arquivos de padrões abaixo. O mesmo padrão em',
    '> todo projeto: mesma documentação, mesmo jeito de alterar, mesmo code review.',
    '',
    '## ⚙️ Valores desta ferramenta',
    `- **Ferramenta:** ${tool.label}`,
    `- **Arquivo nativo:** \`${tool.agentFile}\``,
    `- **Steering (fatos do repo):** \`${tool.steeringDir}\``,
    tool.note ? `- ${tool.note}` : '',
    '',
    '## 📝 Prompt — cole e rode no seu projeto',
    fence(buildPrompt(tool), 'text'),
    '',
    '## 📐 Arquivos de padrões — copie para `docs/engineering/standards/`',
    '',
    '### principles.md',
    fence(PRINCIPLES, 'markdown'),
    '',
    '### patterns.md',
    fence(PATTERNS, 'markdown'),
    '',
    '### testing.md',
    fence(TESTING, 'markdown'),
    '',
    '### git-workflow.md',
    fence(GIT_WORKFLOW, 'markdown'),
    '',
    '## 🧭 AGENTS.md — orquestrador',
    fence(buildAgentsMd(tool), 'markdown'),
    '',
    '---',
    '_Gerado pelo Kit de Projeto — cognosbr.com.br_',
    '',
  ].join('\n')
}
