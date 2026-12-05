import type { ReactNode } from 'react'

import { Bullets, Callout, Lead, P, Section, Term } from '@/components/content/Content'

/** Conteúdo da seção Front-end. Chave = slug do tópico. Texto didático, 3ª pessoa. */
export const frontendContent: Record<string, ReactNode> = {
  'react-typescript': (
    <>
      <Lead>
        React é uma biblioteca para construir interfaces a partir de <Term>componentes</Term>: o
        estado muda e a interface se re-renderiza sozinha para refletir esse estado. TypeScript
        adiciona tipagem a props e estado.
      </Lead>

      <Section title="Os conceitos-base">
        <Bullets
          items={[
            'Componentes recebem dados por props e devolvem a UI (declarativa).',
            'Estado local com useState; efeitos colaterais com useEffect.',
            'Composição: telas são componentes montados a partir de componentes menores.',
            'Hooks encapsulam e reaproveitam lógica com estado.',
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <P>
          Componentes pequenos e com uma responsabilidade; estado no lugar certo (subir o estado
          quando dois componentes precisam dele); keys estáveis em listas; e evitar re-renders
          desnecessários.
        </P>
        <Callout variant="info" title="O ganho do TypeScript">
          Passar uma prop errada ou esquecer um campo vira erro em tempo de compilação, não um bug
          silencioso em produção.
        </Callout>
      </Section>
    </>
  ),

  vite: (
    <>
      <Lead>
        Vite é a ferramenta moderna de build e dev server para front-end: inicia o servidor de
        desenvolvimento quase instantaneamente e atualiza a tela na hora (HMR), enquanto gera um build
        de produção otimizado.
      </Lead>

      <Section title="Por que é rápido">
        <Bullets
          items={[
            'Em desenvolvimento, serve os módulos via ESM nativo do navegador — sem reempacotar tudo a cada mudança.',
            'Hot Module Replacement: a alteração aparece sem recarregar a página inteira.',
            'No build de produção, empacota e otimiza (tree-shaking, code splitting).',
            'Configuração mínima, com suporte a React, Vue, Svelte e outros.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Contexto">
        Virou o padrão para novos projetos React, substituindo o antigo Create React App por ser
        muito mais rápido no dia a dia.
      </Callout>
    </>
  ),

  'tanstack-start': (
    <>
      <Lead>
        TanStack Start é um framework full-stack para React, construído sobre o TanStack Router, com
        renderização no servidor (SSR), carregamento de dados por rota e funções de servidor — um
        concorrente moderno do Next.js.
      </Lead>

      <Section title="O que oferece">
        <Bullets
          items={[
            'Roteamento type-safe: as rotas e seus parâmetros são tipados.',
            'SSR e streaming para primeiro carregamento rápido e melhor SEO.',
            'Loaders de dados por rota, em vez de buscar tudo no componente.',
            'Server functions: chamar lógica de servidor direto do cliente, com tipos.',
          ]}
        />
      </Section>

      <Callout variant="info" title="Diferencial">
        Forte foco em type-safety de ponta a ponta e integração natural com o ecossistema TanStack
        (Query para dados, Router para navegação).
      </Callout>
    </>
  ),

  'padroes-web': (
    <>
      <Lead>
        Alguns padrões aparecem em todo front-end moderno, independentemente do framework.
      </Lead>

      <Section title="Os principais">
        <Bullets
          items={[
            <>
              <Term>SPA, SSR e SSG:</Term> renderizar no cliente, no servidor ou gerar estático —
              cada um com seu trade-off de performance e SEO.
            </>,
            <>
              <Term>Estado de servidor vs estado de UI:</Term> a maior parte do “estado global” é
              cache de dados do servidor (resolvido por TanStack Query/SWR), não um store global.
            </>,
            <>
              <Term>Acessibilidade (a11y):</Term> semântica, teclado e leitores de tela.
            </>,
            <>
              <Term>Performance:</Term> code splitting, lazy loading e Core Web Vitals.
            </>,
            <>
              <Term>Design system:</Term> componentes reutilizáveis e consistentes.
            </>,
          ]}
        />
      </Section>

      <Callout variant="tip" title="Erro comum">
        Jogar tudo num store global. Separar estado de servidor (dados que vêm da API) de estado de
        interface simplifica muito o código.
      </Callout>
    </>
  ),
}
