import { Bullets, Callout, Flow, Lead, P, Section, Term } from '@/components/content/Content'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { repos } from '@/config/site'

/** Marca do GitHub (SVG inline). */
function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 flex-none fill-current">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.42-1.305.762-1.605-2.665-.305-5.467-1.334-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.295 24 17.795 24 12.5 24 5.87 18.63.5 12 .5z" />
    </svg>
  )
}

interface RepoCardProps {
  href: string
  title: string
  description: string
  stack: string
}

/** Cartão de repositório no GitHub (link externo). */
function RepoCard({ href, title, description, stack }: RepoCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group flex flex-col rounded-2xl border border-white/10 bg-ink-800 p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-ink-700/60 hover:shadow-xl hover:shadow-brand-900/30"
    >
      <div className="flex items-center gap-3 text-white">
        <GitHubMark />
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="ml-auto text-brand-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>
      <p className="mt-4 font-mono text-xs text-slate-500">{stack}</p>
    </a>
  )
}

interface StackGroupProps {
  title: string
  items: string[]
}

/** Grupo de tecnologias (chips) de uma camada da stack. */
function StackGroup({ title, items }: StackGroupProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-ink-800 p-5">
      <p className="font-semibold text-white">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Bastidores() {
  return (
    <>
      <PageHeader
        eyebrow="Bastidores"
        title="Como este site foi construído"
        subtitle="Além de apresentar a CognosBR, este site é uma prova prática do que a gente faz. São duas partes, feitas como projetos profissionais e com o código aberto: o portal (o que você navega) e o Assistente CognosBR (a IA do chat no canto da tela)."
      />

      <section className="py-16">
        <Container className="max-w-4xl space-y-14">
          <Lead>
            Nada aqui é mágica: o portal é um site em React, o chat é um assistente de IA em Python,
            e tudo roda numa infraestrutura própria. Abaixo está, em linguagem acessível, cada peça
            e como elas se conectam — com os links para o código no GitHub no fim da página.
          </Lead>

          <Section title="Visão geral">
            <P>
              São dois projetos independentes que conversam entre si: um cuida da{' '}
              <Term>interface</Term> (o que você vê e clica) e o outro cuida da{' '}
              <Term>inteligência</Term> (as respostas do chat). Os dois ficam hospedados no mesmo
              servidor.
            </P>
            <Flow
              steps={[
                { title: 'Portal', desc: 'o site em React' },
                { title: 'Assistente', desc: 'a IA em Python' },
                { title: 'VPS', desc: 'onde tudo roda' },
              ]}
            />
          </Section>

          <Section title="O portal — a parte visual (frontend)">
            <P>
              É o site que você está navegando agora. Foi construído com as ferramentas que o
              mercado de frontend mais usa hoje, pensando em velocidade e organização.
            </P>
            <Bullets
              items={[
                <>
                  Feito em <Term>React 19</Term> com <Term>TypeScript</Term>, empacotado pelo{' '}
                  <Term>Vite</Term> — tudo tipado e com build rápido.
                </>,
                <>
                  Estilização com <Term>Tailwind CSS</Term>, usando um conjunto próprio de cores da
                  marca (o roxo e o laranja).
                </>,
                <>
                  Navegação entre páginas com <Term>React Router</Term>, com o conteúdo separado do
                  código (fica fácil editar textos sem mexer na lógica).
                </>,
                <>
                  Publicado como <Term>site estático</Term> (apenas HTML, CSS e JavaScript) —
                  rápido, seguro e barato de servir.
                </>,
              ]}
            />
          </Section>

          <Section title="O assistente — o cérebro do chat (backend e IA)">
            <P>
              É o serviço por trás do chat. Ele recebe sua pergunta, decide onde buscar a resposta e
              devolve o texto já formatado, aparecendo aos poucos na tela (como se estivesse
              digitando).
            </P>
            <Bullets
              items={[
                <>
                  API em <Term>FastAPI</Term> (Python), com respostas em <Term>streaming</Term> — o
                  texto surge conforme é gerado, sem esperar a resposta inteira.
                </>,
                <>
                  O agente de IA é montado com <Term>LangChain</Term> e <Term>LangGraph</Term>, no
                  padrão <Term>ReAct</Term>: o modelo raciocina e escolhe ferramentas para chegar à
                  resposta.
                </>,
                <>
                  Usa um modelo da <Term>OpenAI</Term> para conversar e para transformar o conteúdo
                  em vetores (os "embeddings" que tornam a busca por significado possível).
                </>,
                <>
                  <Term>RAG</Term>: todo o conteúdo sobre o Wagner, a CognosBR e o portal é indexado
                  numa base vetorial, de onde o assistente busca para responder com precisão (sem
                  inventar).
                </>,
              ]}
            />
          </Section>

          <Section title="Como uma pergunta do chat é respondida">
            <P>
              O assistente funciona em <Term>loop</Term>: a cada pergunta, ele decide qual
              ferramenta usar, busca a informação, lê o resultado e monta a resposta — podendo
              encadear passos quando precisa.
            </P>
            <Flow
              steps={[
                { title: 'Pergunta', desc: 'você escreve' },
                { title: 'Agente decide', desc: 'qual ferramenta' },
                { title: 'Busca', desc: 'base própria ou web' },
                { title: 'Resposta', desc: 'formatada, em streaming' },
              ]}
            />
            <Bullets
              items={[
                <>
                  🧠 <Term>Base própria (RAG)</Term> — busca no conteúdo indexado sobre o Wagner e a
                  CognosBR. É a fonte principal.
                </>,
                <>
                  🌐 <Term>Internet</Term> — quando a resposta não está na base, pesquisa na web
                  (notícias, informações atuais) e cita a fonte.
                </>,
                <>
                  📇 <Term>Leads</Term> — se você demonstrar interesse comercial, ele registra seu
                  contato para o Wagner retornar.
                </>,
                <>
                  💬 <Term>Memória</Term> — lembra do que já foi dito na conversa: contexto recente
                  no <Term>Redis</Term> e histórico completo no <Term>Postgres</Term>.
                </>,
              ]}
            />
          </Section>

          <Section title="A infraestrutura — onde tudo roda (VPS)">
            <P>
              Em vez de serviços gerenciados caros, tudo roda num único servidor próprio (VPS), o
              que mostra o domínio da parte de operação e deploy.
            </P>
            <Bullets
              items={[
                <>
                  Um servidor <Term>Linux (Ubuntu)</Term> cuida de tudo — site e assistente juntos.
                </>,
                <>
                  O <Term>nginx</Term> serve o portal estático; o assistente roda como serviço{' '}
                  <Term>(systemd)</Term>, sempre de pé e reiniciando sozinho se cair.
                </>,
                <>
                  <Term>PostgreSQL</Term> (com a extensão <Term>pgvector</Term> para a busca por
                  significado) e <Term>Redis</Term> rodam em contêineres <Term>Docker</Term>.
                </>,
                <>
                  O <Term>Cloudflare Tunnel</Term> expõe o site e o chat com HTTPS, sem precisar
                  abrir portas na internet — mais seguro.
                </>,
                <>
                  Endereços: <Term>cognosbr.com.br</Term> (o site) e{' '}
                  <Term>chat.cognosbr.com.br</Term> (o assistente).
                </>,
              ]}
            />
            <Callout variant="tip" title="Mesmo cérebro, vários canais">
              O assistente foi feito para atender por vários canais reusando o mesmo núcleo. Hoje
              responde aqui no site; a próxima etapa é conectá-lo também ao <Term>WhatsApp</Term>.
            </Callout>
          </Section>

          <Section title="Stack completa">
            <div className="grid gap-4 sm:grid-cols-2">
              <StackGroup
                title="Frontend"
                items={['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router']}
              />
              <StackGroup
                title="Backend e IA"
                items={['Python', 'FastAPI', 'LangChain', 'LangGraph', 'OpenAI']}
              />
              <StackGroup title="Dados e memória" items={['PostgreSQL', 'pgvector', 'Redis']} />
              <StackGroup
                title="Infra e deploy"
                items={['Ubuntu', 'nginx', 'Docker', 'Cloudflare Tunnel', 'systemd']}
              />
            </div>
          </Section>

          <Section title="Código aberto">
            <P>Os dois projetos estão no GitHub, abertos para quem quiser ver como foram feitos:</P>
            <div className="grid gap-5 sm:grid-cols-2">
              <RepoCard
                href={repos.portal}
                title="cognosbr-portal"
                description="O site institucional da CognosBR — este que você está navegando — incluindo o widget de chat."
                stack="React · TypeScript · Vite · Tailwind"
              />
              <RepoCard
                href={repos.assistant}
                title="cognosbr-assistant"
                description="O backend do Assistente CognosBR: API, agente de IA, RAG, memória e captura de leads."
                stack="Python · FastAPI · LangGraph · OpenAI · pgvector"
              />
            </div>
          </Section>
        </Container>
      </section>
    </>
  )
}
