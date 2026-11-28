import { useState, type CSSProperties } from 'react'
import Badge, { type BadgeColor } from './Badge'
import Stars from './Stars'
import type { Project, ProjectStatus } from '../data/projects'
import './GameCard.scss'

// Cor do selo de cada status
const STATUS_COLOR: Record<ProjectStatus, BadgeColor> = {
  'em breve': 'purple',
  'em construção': 'orange',
  publicado: 'green',
}

type GameCardProps = {
  project: Project
  number: number // número da carta na coleção (#01, #02...)
  total: number
  style?: CSSProperties // variáveis do leque (--dx, --dy, --rot, --i), vindas do CardDeck
}

// Carta de jogo que gira ao clicar: frente = arte + título; verso = resumo.
// É um <button>: funciona com mouse, toque e teclado (Enter/Espaço).
function GameCard({ project, number, total, style }: GameCardProps) {
  const [flipped, setFlipped] = useState(false)
  const Icon = project.icon
  const id = String(number).padStart(2, '0')

  return (
    <li className={`game-card game-card--${project.level}`} style={style}>
      <button
        type="button"
        className={`game-card__inner${flipped ? ' game-card__inner--flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        // aria-pressed: o leitor de tela anuncia se a carta está virada.
        // Sem aria-label: assim ele lê o conteúdo da face visível (inclusive o resumo do verso)
        aria-pressed={flipped}
      >
        {/* FRENTE */}
        <span className="game-card__face game-card__face--front" aria-hidden={flipped}>
          <span className="game-card__top">
            <span className="game-card__number">
              #{id}/{String(total).padStart(2, '0')}
            </span>
            <Badge color={STATUS_COLOR[project.status]}>{project.status}</Badge>
          </span>

          {/* "Arte" da carta: ícone pixel grande sobre fundo quadriculado */}
          <span className="game-card__art">
            <Icon className="game-card__icon" aria-hidden="true" />
          </span>

          <span className="game-card__meta">
            <span className="game-card__kind">{project.kind}</span>
            {/* Estrelas de dificuldade, na cor da carta */}
            <Stars value={project.difficulty} label="Dificuldade" />
          </span>
          <span className="game-card__title">{project.title}</span>
          <span className="game-card__hint" aria-hidden="true">
            ↻ clique para virar
          </span>
        </span>

        {/* VERSO */}
        <span className="game-card__face game-card__face--back" aria-hidden={!flipped}>
          <span className="game-card__back-title">{project.title}</span>
          <span className="game-card__summary">{project.summary}</span>
          <span className="game-card__tags">
            {project.tags.map((t) => (
              <span key={t} className="game-card__tag">
                {t}
              </span>
            ))}
          </span>
          <span className="game-card__status">
            {project.status === 'publicado' ? 'case study disponível' : `case study ${project.status}`}
          </span>
          <span className="game-card__hint" aria-hidden="true">
            ↻ clique para voltar
          </span>
        </span>
      </button>
    </li>
  )
}

export default GameCard
