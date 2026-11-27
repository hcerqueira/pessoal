import { Moon, Sun } from 'pixelarticons/react'
import { useTheme } from '../theme'
import './ThemeToggle.scss'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  // O texto descreve o que o botão FAZ (ativar o outro tema)
  const label = isDark ? 'Ativar tema claro' : 'Ativar tema escuro'

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      {/* No tema escuro mostra o sol (vai para o claro), e vice-versa */}
      {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  )
}

export default ThemeToggle
