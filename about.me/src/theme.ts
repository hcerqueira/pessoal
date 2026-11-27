import { useState } from 'react'

export type Theme = 'dark' | 'light'

// Chave usada no localStorage (memória do navegador). A mesma do script no index.html.
const STORAGE_KEY = 'theme'

// O script do index.html já colocou data-theme="dark|light" no <html> antes do React carregar.
function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next // o CSS troca as cores na hora
    try {
      localStorage.setItem(STORAGE_KEY, next) // lembra a escolha na próxima visita
    } catch {
      // Navegação privada pode bloquear o localStorage: o tema só não fica salvo
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
