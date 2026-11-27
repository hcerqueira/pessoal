import { useState } from 'react'

// Preferências visuais guardadas no localStorage (memória do navegador) e aplicadas
// como atributo no <html>. O script no index.html aplica as duas ANTES do React carregar,
// então a página não "pisca" com o visual errado.
//   tema: data-theme="dark|light"   · chave "theme"
//   modo: data-mode="pixel|minimal" · chave "mode"

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Navegação privada pode bloquear o localStorage: a escolha só não fica salva
  }
}

export type Theme = 'dark' | 'light'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next // o CSS troca as cores na hora
    save('theme', next)
    setTheme(next)
  }

  return { theme, toggleTheme }
}

export type Mode = 'pixel' | 'minimal'

export function useMode() {
  const [mode, setMode] = useState<Mode>(() =>
    document.documentElement.dataset.mode === 'minimal' ? 'minimal' : 'pixel',
  )

  function toggleMode() {
    const next: Mode = mode === 'pixel' ? 'minimal' : 'pixel'
    document.documentElement.dataset.mode = next // o CSS liga/desliga a camada pixel
    save('mode', next)
    setMode(next)
  }

  return { mode, toggleMode }
}
