/** Serviços oferecidos pela CognosBR (lado institucional). Conteúdo separado do código. */

export interface Servico {
  icon: string
  title: string
  description: string
}

export const services: Servico[] = [
  {
    icon: '🤖',
    title: 'Soluções com IA e LLMs',
    description:
      'Assistentes e agentes sob medida: automação de atendimento no WhatsApp, RAG sobre os seus dados, classificação e extração de informação — integrados aos seus sistemas.',
  },
  {
    icon: '🧩',
    title: 'Desenvolvimento ponta a ponta',
    description:
      'Back-end, front-end, banco de dados e APIs no mesmo projeto. Você descreve a necessidade; a CognosBR entrega o sistema inteiro funcionando — React, TypeScript, Python e Node.',
  },
  {
    icon: '🚀',
    title: 'Infra e deploy (DevOps)',
    description:
      'Montamos tudo na sua VPS: servidor, banco, domínio, HTTPS, monitoramento e publicação. Entregamos no ar, pronto pra usar — sem você precisar entender de infraestrutura.',
  },
  {
    icon: '🎨',
    title: 'Identidade visual',
    description:
      'Se você já tem marca, a gente integra ao projeto. Se não tem, criamos — logo, cores e a cara do produto — pra tudo chegar coeso e profissional.',
  },
  {
    icon: '🔌',
    title: 'Integrações e automações',
    description:
      'Conectamos ferramentas e processos — WhatsApp, pagamentos, ERPs e serviços externos — pra tirar o trabalho repetitivo da mão das pessoas.',
  },
  {
    icon: '📦',
    title: 'Produtos prontos',
    description:
      'Além de projetos sob medida, a CognosBR tem produtos próprios — como o atendimento automatizado para clínicas — que você coloca pra rodar rápido.',
  },
]
