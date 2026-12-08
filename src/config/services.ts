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
      'Assistentes e agentes sob medida: RAG sobre seus dados, automação de atendimento no WhatsApp, classificação e extração de informação — integrados aos seus sistemas.',
  },
  {
    icon: '🧩',
    title: 'Desenvolvimento full-stack',
    description:
      'Aplicações web e APIs do back-end ao front-end, com código limpo, testes e foco em manutenção — React, TypeScript, Python e Node.',
  },
  {
    icon: '🏗️',
    title: 'Arquitetura e cloud',
    description:
      'Sistemas confiáveis, observáveis e escaláveis: mensageria, bancos de dados, filas e deploy em AWS, Azure e GCP.',
  },
  {
    icon: '🔌',
    title: 'Integrações e automações',
    description:
      'Conecta ferramentas e processos — WhatsApp, pagamentos, ERPs e serviços externos — para tirar tarefas repetitivas da mão das pessoas.',
  },
]
