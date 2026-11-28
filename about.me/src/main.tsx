import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
// Fontes pixel, hospedadas no próprio site (sem pedido ao Google Fonts).
// Só o subconjunto "latin": já cobre os acentos do português.
import '@fontsource/pixelify-sans/latin-600.css'
import '@fontsource/silkscreen/latin-400.css'
// Texto corrido: Hanken Grotesk (regular + seminegrito para destaques)
import '@fontsource/hanken-grotesk/latin-400.css'
import '@fontsource/hanken-grotesk/latin-600.css'
import './styles.scss'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* basename: todas as rotas ficam debaixo de /pessoal/about.me (vem do "base" do vite.config.ts).
        Sem a barra final, para funcionar tanto com ".../about.me" quanto com ".../about.me/" */}
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
