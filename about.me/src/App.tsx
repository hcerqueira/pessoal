import { Route, Routes, useLocation } from 'react-router'
import Sidebar from './components/Sidebar'
import Toolbar from './components/Toolbar'
import UnderConstruction from './components/UnderConstruction'
import Home from './pages/Home'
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

      {/* Faixa "em obra" (remover quando o site estiver pronto) */}
      <UnderConstruction />

      <Sidebar active={active} />
      <Toolbar />

      <main id="conteudo" className="content">
        <Routes>
          {/* Página única com todas as seções */}
          <Route path="/" element={<Home />} />
          {/* Futuro: <Route path="/projetos/:slug" element={<CaseStudy />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
