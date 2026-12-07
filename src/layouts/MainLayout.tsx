import { Outlet } from 'react-router-dom'

import { ChatWidget } from '@/components/chat/ChatWidget'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'

/**
 * Layout principal: cabeçalho + conteúdo da rota (<Outlet/>) + rodapé.
 * Todas as páginas que usam este layout herdam header e footer.
 */
export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
