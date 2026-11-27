import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
// Fonte do terminal: JetBrains Mono (feita para código), hospedada no próprio site
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-700.css'
import './Terminal.scss'

// Janela de terminal para apresentar texto "como se fosse" uma sessão de shell.
// O conteúdo continua sendo texto normal (pesquisável, lido pelo leitor de tela).

const PROMPT_USER = 'hcerqueira@infra'
const CAREER_START = 2018 // para o "uptime" da barra de status

// Relógio da barra de status (atualiza a cada 30 s)
function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}

type TerminalProps = {
  // Nome da "janela" na barra de status (estilo tmux)
  window: string
  children: ReactNode
}

export function Terminal({ window: windowName, children }: TerminalProps) {
  const now = useClock()
  const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })
  const uptime = now.getFullYear() - CAREER_START

  return (
    <div className="terminal">
      {/* Barra de título da janela */}
      <div className="terminal__bar" aria-hidden="true">
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__dot terminal__dot--orange" />
        <span className="terminal__dot terminal__dot--purple" />
        <span className="terminal__title">{PROMPT_USER}: ~ — bash — 80×24</span>
      </div>

      <div className="terminal__body">
        {/* Linha de "último login". O IP é da faixa 198.51.100.0/24 (RFC 5737, reservada para documentação) */}
        <p className="terminal__login" aria-hidden="true">
          Último login: {date} {time} de 198.51.100.7 em pts/0
        </p>
        {children}
      </div>

      {/* Barra de status estilo tmux */}
      <div className="terminal__status" aria-hidden="true">
        <span className="terminal__status-session">[portfolio]</span>
        <span className="terminal__status-window">0:{windowName}*</span>
        <span className="terminal__status-right">
          uptime {uptime} anos · {time}
        </span>
      </div>
    </div>
  )
}

// Monta o prompt "hcerqueira@infra:~$ "
function Prompt() {
  return (
    <>
      <span className="terminal__user">{PROMPT_USER}</span>
      <span className="terminal__sep">:</span>
      <span className="terminal__path">~</span>
      <span className="terminal__sep">$ </span>
    </>
  )
}

// Linha de comando: prompt + comando digitado.
// aria-hidden: o leitor de tela pula o "hcerqueira@infra:~$ cat ..." e lê só as respostas.
export function Cmd({ children }: { children: ReactNode }) {
  return (
    <p className="terminal__cmd" aria-hidden="true">
      <Prompt />
      {children}
    </p>
  )
}

// Saída do comando (o conteúdo de verdade)
export function Out({ children }: { children: ReactNode }) {
  return <div className="terminal__out">{children}</div>
}

// Comentário de shell: "# texto"
export function Comment({ children }: { children: ReactNode }) {
  return <p className="terminal__comment"># {children}</p>
}

// Item clicável de um "ls": pasta (termina com /) ou arquivo. Leva à seção da página.
export function Entry({ to, children }: { to: string; children: ReactNode }) {
  const isDir = String(children).endsWith('/')
  return (
    <Link
      to={{ pathname: '/', hash: `#${to}` }}
      className={`terminal__entry terminal__entry--${isDir ? 'dir' : 'file'}`}
    >
      {children}
    </Link>
  )
}

// Prompt final com cursor piscando
export function Cursor() {
  return (
    <p className="terminal__cmd" aria-hidden="true">
      <Prompt />
      <span className="terminal__cursor" />
    </p>
  )
}
