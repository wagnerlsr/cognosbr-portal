import { Navigate, Route, Routes } from 'react-router-dom'

import { MainLayout } from '@/layouts/MainLayout'
import { Bastidores } from '@/pages/Bastidores/Bastidores'
import { Clinicas } from '@/pages/Clinicas/Clinicas'
import { Conhecimentos } from '@/pages/Conhecimentos/Conhecimentos'
import { DomainPage } from '@/pages/Conhecimentos/DomainPage'
import { TopicPage } from '@/pages/Conhecimentos/TopicPage'
import { Contato } from '@/pages/Contato/Contato'
import { FeiraDemo } from '@/pages/FeiraDemo/FeiraDemo'
import { Home } from '@/pages/Home/Home'
import { Intranet } from '@/pages/Intranet/Intranet'
import { Kit } from '@/pages/Kit/Kit'
import { NotFound } from '@/pages/NotFound'
import { Portfolio } from '@/pages/Portfolio/Portfolio'
import { QuantIA } from '@/pages/Portfolio/QuantIA'
import { Servicos } from '@/pages/Servicos/Servicos'

import { ScrollToTop } from './ScrollToTop'

/** No subdomínio portfolio.* a raiz abre direto o portfólio. */
const noSubdominioPortfolio =
  typeof window !== 'undefined' && window.location.hostname.startsWith('portfolio.')

/** Definição central das rotas. */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Intranet e demo de feira: fora do layout público (sem header/rodapé/chat). */}
        <Route path="/intranet" element={<Intranet />} />
        <Route path="/feira/:id" element={<FeiraDemo />} />
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={noSubdominioPortfolio ? <Navigate to="/portfolio" replace /> : <Home />}
          />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/conhecimentos" element={<Conhecimentos />} />
          <Route path="/conhecimentos/:slug" element={<DomainPage />} />
          <Route path="/conhecimentos/:slug/:topic" element={<TopicPage />} />
          <Route path="/kit" element={<Kit />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/quantia" element={<QuantIA />} />
          <Route path="/clinicas" element={<Clinicas />} />
          <Route path="/bastidores" element={<Bastidores />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
