import { useState } from 'react'
import { Lock } from 'pixelarticons/react'
import { JOBS, NEXT_LEVEL } from '../data/experience'
import Stars from './Stars'
import './XpBar.scss'

// Carreira como uma barra de XP de jogo: cada cargo é um nível (da esquerda para a direita).
// Regra do layout: cada cargo tem a SUA coluna, de largura igual, e o texto nunca sai dela
// (nada se sobrepõe, nenhuma linha cruza outra).

// JOBS está do mais recente para o mais antigo; a barra vai do mais antigo para o atual
const LEVELS = [...JOBS].reverse()
const NEXT = LEVELS.length // índice do bloco "próximo nível"

function XpBar() {
  // Começa no cargo atual
  const [selected, setSelected] = useState(() => {
    const current = LEVELS.findIndex((j) => j.current)
    return current >= 0 ? current : LEVELS.length - 1
  })

  const isNext = selected === NEXT
  const job = isNext ? null : LEVELS[selected]

  return (
    <div className="xp-bar">
      <p className="xp-bar__hint" aria-hidden="true">
        ← arraste para ver todos os níveis →
      </p>

      <div className="xp-bar__scroll">
        <ol className="xp-bar__levels" style={{ gridTemplateColumns: `repeat(${LEVELS.length + 1}, 1fr)` }}>
          {LEVELS.map((j, i) => (
            <li key={j.role + j.period}>
              <button
                type="button"
                className={[
                  'xp-level',
                  selected === i ? 'xp-level--selected' : '',
                  j.current ? 'xp-level--current' : '',
                ].join(' ')}
                // Intensidade do verde cresce a cada nível (0,35 → 1)
                style={{ ['--fill' as string]: 0.35 + (0.65 * i) / Math.max(1, LEVELS.length - 1) }}
                onClick={() => setSelected(i)}
                aria-pressed={selected === i}
                aria-controls="xp-detail"
              >
                <span className="xp-level__lv">LV {i + 1}</span>
                <span className="xp-level__block" aria-hidden="true" />
                <span className="xp-level__role">{j.role}</span>
                <span className="xp-level__period">
                  {j.period}
                  {j.current && <span className="visually-hidden"> (atual)</span>}
                </span>
              </button>
            </li>
          ))}

          {/* Próximo nível: trancado */}
          <li>
            <button
              type="button"
              className={`xp-level xp-level--next${isNext ? ' xp-level--selected' : ''}`}
              onClick={() => setSelected(NEXT)}
              aria-pressed={isNext}
              aria-controls="xp-detail"
            >
              <span className="xp-level__lv">
                LV {NEXT + 1} <Lock className="xp-level__lock" aria-hidden="true" />
              </span>
              <span className="xp-level__block" aria-hidden="true" />
              <span className="xp-level__role">{NEXT_LEVEL.title}</span>
              <span className="xp-level__period">próximo nível</span>
            </button>
          </li>
        </ol>
      </div>

      {/* Detalhes do nível escolhido. aria-live: o leitor de tela lê quando muda */}
      <div id="xp-detail" className={`xp-detail${isNext ? ' xp-detail--next' : ''}`} aria-live="polite">
        {job ? (
          <>
            <p className="xp-detail__top">
              <span className="xp-detail__lv">LV {selected + 1}</span>
              <span className="xp-detail__period">{job.period}</span>
              <Stars value={job.level} label="Nível de responsabilidade" />
            </p>
            <p className="xp-detail__role">{job.role}</p>
            <p className="xp-detail__org">{job.org}</p>
            <p className="xp-detail__desc">{job.description}</p>
          </>
        ) : (
          <>
            <p className="xp-detail__top">
              <span className="xp-detail__lv">LV {NEXT + 1}</span>
              <span className="xp-detail__period">próximo nível</span>
            </p>
            <p className="xp-detail__role">{NEXT_LEVEL.title}</p>
            <p className="xp-detail__desc">{NEXT_LEVEL.description}</p>
          </>
        )}
      </div>
    </div>
  )
}

export default XpBar
