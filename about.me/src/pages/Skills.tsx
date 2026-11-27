import { useState } from 'react'
import { Lock } from 'pixelarticons/react'
import Badge from '../components/Badge'
import Section from '../components/Section'
import { SKILL_TREE, type SkillState } from '../data/skills'
import './Skills.scss'

// Texto do estado de cada nó (para o leitor de tela e o painel de detalhes)
const STATE_TEXT: Record<SkillState, string> = {
  unlocked: 'desbloqueado',
  progress: 'em progresso',
  locked: 'bloqueado',
}

// Skills como árvore de habilidades de RPG.
// Clicar num nó mostra a evidência no painel abaixo.
function Skills() {
  // Nó selecionado: [índice do ramo, índice da skill]. Começa no primeiro.
  const [selected, setSelected] = useState<[number, number]>([0, 0])
  const branch = SKILL_TREE[selected[0]]
  const skill = branch.skills[selected[1]]

  return (
    <Section id="skills" title="Skills">
      <p className="section__intro">Uma árvore de habilidades: do que já uso em produção ao que estou desbloqueando.</p>

      <div className="skill-tree">
        <div className="skill-tree__branches">
          {SKILL_TREE.map((b, bi) => (
            <div key={b.title} className={`skill-branch skill-branch--${b.color} skill-branch--${b.state}`}>
              <div className="skill-branch__head">
                <h3 className="skill-branch__title">{b.title}</h3>
                <Badge color={b.color}>{b.label}</Badge>
              </div>

              <ul className="skill-branch__nodes">
                {b.skills.map((s, si) => {
                  const isSelected = selected[0] === bi && selected[1] === si
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        className={`skill-node${isSelected ? ' skill-node--selected' : ''}`}
                        onClick={() => setSelected([bi, si])}
                        // aria-pressed: indica o nó escolhido; aria-controls: aponta para o painel de detalhes
                        aria-pressed={isSelected}
                        aria-controls="skill-detail"
                      >
                        {/* Marcador do estado: quadrado cheio, meio cheio ou cadeado */}
                        {b.state === 'locked' ? (
                          <Lock className="skill-node__lock" aria-hidden="true" />
                        ) : (
                          <span className="skill-node__mark" aria-hidden="true" />
                        )}
                        <span className="skill-node__name">{s.name}</span>
                        <span className="visually-hidden"> ({STATE_TEXT[b.state]})</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Painel de detalhes. aria-live: o leitor de tela lê a evidência quando o nó muda */}
        <div id="skill-detail" className={`skill-detail skill-detail--${branch.color}`} aria-live="polite">
          <p className="skill-detail__prompt" aria-hidden="true">
            &gt; inspect
          </p>
          <p className="skill-detail__name">
            {skill.name} <Badge color={branch.color}>{STATE_TEXT[branch.state]}</Badge>
          </p>
          <p className="skill-detail__evidence">
            <span className="skill-detail__label">evidência:</span> {skill.evidence}
          </p>
        </div>

        {/* Legenda */}
        <ul className="skill-legend" aria-label="Legenda">
          <li>
            <span className="skill-legend__mark skill-legend__mark--unlocked" aria-hidden="true" /> desbloqueado
          </li>
          <li>
            <span className="skill-legend__mark skill-legend__mark--progress" aria-hidden="true" /> em progresso
          </li>
          <li>
            <Lock className="skill-legend__lock" aria-hidden="true" /> bloqueado (estudando)
          </li>
        </ul>
      </div>
    </Section>
  )
}

export default Skills
