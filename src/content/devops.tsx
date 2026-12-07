import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { Bullets, Callout, Flow, Lead, P, Section, Term } from '@/components/content/Content'

const brandLink = 'font-medium text-brand-400 hover:text-brand-300'

/** Conteúdo da seção DevOps & Observabilidade. Chave = slug do tópico. Texto didático, 3ª pessoa. */
export const devopsContent: Record<string, ReactNode> = {
  cicd: (
    <>
      <Lead>
        CI/CD automatiza o caminho do código até produção. <Term>CI</Term> (integração contínua): a
        cada push, build e testes automáticos. <Term>CD</Term> (entrega/deploy contínuo): promover o
        que passou, de forma automática e segura.
      </Lead>

      <Section title="O pipeline">
        <Flow
          steps={[
            { title: 'Push', desc: 'código no Git' },
            { title: 'Build', desc: 'compila/empacota' },
            { title: 'Testes', desc: 'automáticos' },
            { title: 'Deploy', desc: 'canário → produção' },
          ]}
        />
        <Bullets
          items={[
            'Jenkins: veterano, muitos plugins, normalmente self-hosted.',
            'GitLab CI e GitHub Actions: pipeline declarado em YAML no próprio repositório.',
            'Azure DevOps Pipelines: forte em ambientes Microsoft.',
          ]}
        />
      </Section>

      <Callout variant="info" title="O ganho">
        Feedback rápido e releases pequenas e frequentes — cada deploy carrega menos mudança, então
        tem menos risco e é mais fácil de reverter.
      </Callout>
    </>
  ),

  'docker-kubernetes': (
    <>
      <Lead>
        Docker empacota a aplicação com tudo que ela precisa em um <Term>container</Term> — “roda
        igual em qualquer lugar”. Kubernetes (K8s) orquestra muitos containers em produção.
      </Lead>

      <Section title="Docker">
        <Bullets
          items={[
            'Imagem é a receita; container é a instância em execução.',
            'Dockerfile descreve como construir a imagem.',
            'Isolamento e portabilidade: some o “na minha máquina funciona”.',
          ]}
        />
      </Section>

      <Section title="Kubernetes">
        <Flow
          steps={[
            { title: 'Imagem', desc: 'no registry' },
            { title: 'Deployment', desc: 'estado desejado' },
            { title: 'Pods', desc: 'réplicas rodando' },
            { title: 'Service', desc: 'expõe e balanceia' },
          ]}
        />
        <Bullets
          items={[
            'Escala automática e self-healing (recria o que cai).',
            'Rolling updates: troca de versão sem derrubar o serviço.',
            'Helm: gerenciador de pacotes do K8s (charts e templates).',
          ]}
        />
      </Section>

      <Callout variant="warn" title="Nem sempre precisa">
        K8s resolve escala e resiliência, mas tem curva de aprendizado íngreme. Muitos projetos
        pequenos vivem melhor sem ele.
      </Callout>
    </>
  ),

  gitops: (
    <>
      <Lead>
        GitOps usa o Git como fonte única da verdade da infraestrutura: o estado desejado do
        ambiente fica declarado em arquivos no repositório, e uma ferramenta reconcilia o cluster
        para que ele bata com o que está no Git.
      </Lead>

      <Section title="Como funciona">
        <Bullets
          items={[
            'Tudo declarativo e versionado: a configuração é código.',
            'Deploy = merge no Git; rollback = reverter o commit.',
            'Ferramentas (Argo CD, Flux) observam o repo e aplicam as mudanças.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Auditabilidade total">
        O que está no Git é o que está rodando. Mudança manual no cluster é detectada e “corrigida”
        de volta para o estado declarado.
      </Callout>
    </>
  ),

  'monorepo-trunk': (
    <>
      <Lead>
        Dois padrões de organização muito pedidos — um sobre onde o código mora, outro sobre como
        ele é integrado.
      </Lead>

      <Section title="Monorepo">
        <P>
          Um único repositório para vários projetos/serviços, compartilhando código e padronizando o
          build (com Nx, Turborepo). O oposto é o polyrepo (um repo por projeto).
        </P>
      </Section>

      <Section title="Trunk-based development">
        <P>
          Todos integram em uma branch principal com frequência, usando branches de vida curta
          (horas ou poucos dias). Depende de CI forte e de feature flags. O oposto são branches
          longas (estilo Git Flow), que acumulam conflitos de merge.
        </P>
      </Section>

      <Callout variant="info" title="A combinação vencedora">
        Trunk-based + feature flags é a base de quem faz deploy muitas vezes por dia com segurança.
      </Callout>
    </>
  ),

  'feature-flags': (
    <>
      <Lead>
        Feature flags (ou feature toggles) ligam e desligam funcionalidades em tempo de execução,
        sem novo deploy — separando “entregar o código” de “liberar a funcionalidade”.
      </Lead>

      <Section title="Para que servem">
        <Bullets
          items={[
            'Deploy desacoplado de release: o código vai para produção desligado.',
            'Rollout gradual (canário por porcentagem de usuários).',
            'Kill switch: desligar na hora uma funcionalidade problemática.',
            'Testes A/B e liberação por segmento de usuário.',
          ]}
        />
      </Section>

      <Callout variant="warn" title="O lado ruim">
        Flag que vira permanente é dívida técnica. Tenha um processo para remover as antigas depois
        que a funcionalidade estabiliza.
      </Callout>
    </>
  ),

  observabilidade: (
    <>
      <Lead>
        Observabilidade é conseguir entender o que acontece dentro do sistema a partir do que ele
        emite. Os três pilares são logs, métricas e traces.
      </Lead>

      <Section title="Os três pilares">
        <Bullets
          items={[
            <>
              <Term>Logs:</Term> eventos discretos — “o que aconteceu” em um ponto no tempo.
            </>,
            <>
              <Term>Métricas:</Term> números agregados ao longo do tempo (latência, taxa de erro,
              throughput) — boas para alertas e dashboards.
            </>,
            <>
              <Term>Traces:</Term> o caminho de uma requisição atravessando vários serviços —
              mostram onde está o gargalo.
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="A diferença">
        Monitoramento responde “está quebrado?”. Observabilidade responde “por quê?”. OpenTelemetry
        é o padrão aberto para instrumentar os três pilares de uma vez.
      </Callout>
    </>
  ),

  'dynatrace-grafana': (
    <>
      <Lead>As ferramentas que materializam a observabilidade em painéis e alertas.</Lead>

      <Section title="As principais">
        <Bullets
          items={[
            <>
              <Term>Prometheus:</Term> coleta e armazena métricas (modelo pull, linguagem PromQL).
            </>,
            <>
              <Term>Grafana:</Term> dashboards e visualização sobre várias fontes de dados.
            </>,
            <>
              <Term>Dynatrace:</Term> APM comercial “tudo em um”, com IA para detectar anomalias.
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="Stack open source típica">
        Prometheus (métricas) + Grafana (visualização) + Loki (logs) + Tempo ou Jaeger (traces).
      </Callout>
    </>
  ),

  'consul-vault': (
    <>
      <Lead>
        Dois produtos da HashiCorp que resolvem configuração e segredos em sistemas distribuídos.
      </Lead>

      <Section title="Consul">
        <Bullets
          items={[
            'Service discovery: os serviços se encontram dinamicamente, sem IP fixo.',
            'Health checking e KV store para configuração.',
            'Service mesh para comunicação segura entre serviços.',
          ]}
        />
      </Section>

      <Section title="Vault">
        <Bullets
          items={[
            'Gestão centralizada e auditada de segredos (senhas, chaves, tokens).',
            'Segredos dinâmicos: credenciais criadas sob demanda, com validade (TTL).',
            'Criptografia como serviço.',
          ]}
        />
      </Section>

      <Callout variant="tip" title="A regra">
        Segredo não fica em arquivo de configuração nem no Git. Fica no Vault, acessado em runtime
        com a menor permissão possível.
      </Callout>
    </>
  ),

  aws: (
    <>
      <Lead>
        AWS é a maior nuvem pública. Além de computação e armazenamento, oferece serviços
        gerenciados que aparecem muito em arquitetura de software.
      </Lead>

      <Section title="Serviços que surgem com frequência">
        <Bullets
          items={[
            <>
              <Term>Step Functions:</Term> orquestração serverless — uma máquina de estados que
              coordena Lambdas e serviços, com retry e tratamento de erro embutidos.
            </>,
            <>
              <Term>CloudWatch:</Term> observabilidade na AWS — logs, métricas e alarmes.
            </>,
            <>
              <Term>O entorno:</Term> Lambda (funções), S3 (arquivos), SQS (filas), RDS (bancos) e
              Bedrock (IA).
            </>,
          ]}
        />
      </Section>

      <Callout variant="info" title="Analogias úteis">
        Step Functions é orquestração visual e serverless (parente do Camunda, mas nativo da AWS).
        CloudWatch é o painel central de tudo que roda na AWS.
      </Callout>
    </>
  ),

  harness: (
    <>
      <Lead>
        Harness (harness.io) é uma plataforma de <Term>entrega de software</Term> (DevOps) — não
        confundir com o "agent harness" de IA, que é outra coisa. Ela automatiza o caminho do código
        até a nuvem: build, testes, deploy, GitOps e mais, num lugar só, com forte uso de IA.
      </Lead>

      <Section title="Módulos principais">
        <Bullets
          items={[
            <>
              <Term>CI</Term> (build e testes) e <Term>CD e GitOps</Term> (deploy).
            </>,
            <>
              <Term>Feature Flags:</Term> liga/desliga funcionalidade sem novo deploy.
            </>,
            <>
              <Term>IaC Management:</Term> gerencia Terraform/OpenTofu.
            </>,
            <>
              <Term>Cloud Cost Management:</Term> acompanha e corta custo de nuvem.
            </>,
            <>
              <Term>Security Testing</Term>, <Term>Chaos Engineering</Term> e portal do
              desenvolvedor.
            </>,
          ]}
        />
      </Section>

      <Section title="Como se encaixa na AWS">
        <P>
          Harness <Term>não é um serviço da AWS</Term>: é um SaaS de terceiro que faz o deploy e
          gerencia a sua infraestrutura na nuvem. Você instala um <Term>delegate</Term> (um agente)
          dentro do seu ambiente AWS, e é ele que executa os pipelines e fala com a nuvem.
        </P>
        <Flow
          steps={[
            { title: 'Push', desc: 'código no Git' },
            { title: 'Harness CI', desc: 'build + testes' },
            { title: 'Harness CD', desc: 'deploy / GitOps' },
            { title: 'AWS', desc: 'EKS, ECS, Lambda, EC2' },
          ]}
        />
      </Section>

      <Section title="Onde ele entra">
        <P>
          É uma alternativa a montar tudo na mão com{' '}
          <Link to="/conhecimentos/devops/cicd" className={brandLink}>
            Jenkins/GitLab CI
          </Link>
          ,{' '}
          <Link to="/conhecimentos/devops/gitops" className={brandLink}>
            ArgoCD (GitOps)
          </Link>{' '}
          e{' '}
          <Link to="/conhecimentos/devops/feature-flags" className={brandLink}>
            feature flags
          </Link>{' '}
          separados — e concorre, em parte, com o CodePipeline/CodeDeploy da própria{' '}
          <Link to="/conhecimentos/devops/aws" className={brandLink}>
            AWS
          </Link>
          . A proposta é unificar pipeline, GitOps, flags, IaC e custo numa plataforma só.
        </P>
      </Section>

      <Callout variant="info" title="Dois “harness” diferentes">
        <Term>Harness</Term> (esta plataforma, de DevOps) não tem relação com{' '}
        <Term>agent harness</Term> (o runtime em volta de um agente de IA). Mesmo nome, mundos
        diferentes.
      </Callout>
    </>
  ),
}
