import { Route, Routes } from 'react-router-dom'

import { MainLayout } from '@/layouts/MainLayout'
import { Bastidores } from '@/pages/Bastidores/Bastidores'
import { Clinicas } from '@/pages/Clinicas/Clinicas'
import { Conhecimentos } from '@/pages/Conhecimentos/Conhecimentos'
import { DomainPage } from '@/pages/Conhecimentos/DomainPage'
import { TopicPage } from '@/pages/Conhecimentos/TopicPage'
import { Contato } from '@/pages/Contato/Contato'
import { Home } from '@/pages/Home/Home'
import { Kit } from '@/pages/Kit/Kit'
import { NotFound } from '@/pages/NotFound'
import { Portfolio } from '@/pages/Portfolio/Portfolio'

import { ScrollToTop } from './ScrollToTop'

/** Definição central das rotas. */
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/conhecimentos" element={<Conhecimentos />} />
          <Route path="/conhecimentos/:slug" element={<DomainPage />} />
          <Route path="/conhecimentos/:slug/:topic" element={<TopicPage />} />
          <Route path="/kit" element={<Kit />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/clinicas" element={<Clinicas />} />
          <Route path="/bastidores" element={<Bastidores />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
