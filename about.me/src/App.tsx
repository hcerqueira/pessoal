import { Route, Routes, useLocation } from 'react-router'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import Lab from './pages/Lab'
import NotFound from './pages/NotFound'
import { SECTION_IDS } from './sections'
import { useScrollSpy } from './useScrollSpy'

function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // Qual seção está no meio da tela (só faz sentido na página principal)
  const active = useScrollSpy(SECTION_IDS, isHome)

  return (
    <div className="layout">
      {/* Link "pular para o conteúdo": aparece ao apertar Tab, ajuda quem usa teclado */}
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Sidebar active={active} />
      <ThemeToggle />

      <main id="conteudo" className="content">
        <Routes>
          {/* Página única com todas as seções */}
          <Route path="/" element={<Home />} />
          {/* Temporária: laboratório visual. Remover antes de publicar */}
          <Route path="/lab" element={<Lab />} />
          {/* Futuro: <Route path="/projetos/:slug" element={<CaseStudy />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
