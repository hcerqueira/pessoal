import { Gamepad, Moon, Sun } from 'pixelarticons/react'
import { useMode, useTheme } from '../theme'
import './Toolbar.scss'

// Botões no canto superior direito: modo pixel art (liga/desliga) e tema claro/escuro
function Toolbar() {
  const { theme, toggleTheme } = useTheme()
  const { mode, toggleMode } = useMode()
  const isDark = theme === 'dark'
  const isPixel = mode === 'pixel'
  // O texto do botão de tema descreve o que ele FAZ (ativar o outro tema)
  const themeLabel = isDark ? 'Ativar tema claro' : 'Ativar tema escuro'

  return (
    <div className="toolbar">
      {/* aria-pressed: botão liga/desliga; o leitor de tela anuncia "ativado"/"desativado" */}
      <button
        type="button"
        className={`tool-btn${isPixel ? ' tool-btn--on' : ''}`}
        onClick={toggleMode}
        aria-pressed={isPixel}
        aria-label="Modo pixel art"
        title={isPixel ? 'Desligar modo pixel art' : 'Ligar modo pixel art'}
      >
        <Gamepad aria-hidden="true" />
      </button>

      <button type="button" className="tool-btn" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
        {/* No tema escuro mostra o sol (vai para o claro), e vice-versa */}
        {isDark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
    </div>
  )
}

export default Toolbar
