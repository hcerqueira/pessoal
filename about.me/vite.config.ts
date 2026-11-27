import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// GitHub Pages não conhece as rotas do React: abrir /about.me/sobre direto daria 404.
// Truque: copiar o index.html para 404.html. O Pages serve o 404.html, o React carrega e mostra a página certa.
// Provisório: na fase 5 trocamos por pré-renderização (um HTML por página, melhor para SEO).
function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build', // só no build; o "npm run dev" já resolve as rotas sozinho
    closeBundle() {
      const dist = resolve(import.meta.dirname, 'dist')
      copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), githubPagesSpaFallback()],
  // Caminho onde o site fica no GitHub Pages: hcerqueira.github.io/pessoal/about.me/
  base: '/pessoal/about.me/',
})
