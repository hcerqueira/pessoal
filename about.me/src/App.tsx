import { Route, Routes } from 'react-router'
import Sidebar from './components/Sidebar'
import ThemeToggle from './components/ThemeToggle'
import Contato from './pages/Contato'
import Escrita from './pages/Escrita'
import Experiencia from './pages/Experiencia'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Projetos from './pages/Projetos'
import Skills from './pages/Skills'
import Sobre from './pages/Sobre'

function App() {
  return (
    <div className="layout">
      {/* Link "pular para o conteúdo": aparece ao apertar Tab, ajuda quem usa teclado */}
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Sidebar />
      <ThemeToggle />

      <main id="conteudo" className="content">
        {/* Cada endereço mostra uma página. Os caminhos batem com src/sections.ts */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experiencia" element={<Experiencia />} />
          <Route path="/escrita" element={<Escrita />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
