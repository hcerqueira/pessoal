import { useEffect, useState } from 'react'
import { Lock } from 'pixelarticons/react'
import Badge from '../components/Badge'
import Section from '../components/Section'
import { ALSO_USE, SKILL_TREE, SOFT_SKILLS, type Skill, type SkillBranch, type SkillState } from '../data/skills'
import './Skills.scss'

// Texto do estado de cada nó (para o leitor de tela e o painel de detalhes)
const STATE_TEXT: Record<SkillState, string> = {
  unlocked: 'desbloqueado',
  progress: 'em progresso',
  locked: 'bloqueado',
}

const AUTO_MS = 5000 // tempo entre uma habilidade e outra no inspect automático

// Todas as habilidades numa lista só (árvore + interpessoais), para o inspect automático percorrer.
// group: índice do ramo na árvore, ou 'soft' para as interpessoais.
type Pick = { group: number | 'soft'; index: number }
const ALL: Pick[] = [
  ...SKILL_TREE.flatMap((b, bi) => b.skills.map((_, si) => ({ group: bi, index: si }))),
  ...SOFT_SKILLS.map((_, si) => ({ group: 'soft' as const, index: si })),
]

const skillOf = (p: Pick): Skill => (p.group === 'soft' ? SOFT_SKILLS[p.index] : SKILL_TREE[p.group].skills[p.index])
const branchOf = (p: Pick): SkillBranch | null => (p.group === 'soft' ? null : SKILL_TREE[p.group])
const same = (a: Pick, b: Pick) => a.group === b.group && a.index === b.index

// Skills como árvore de habilidades de RPG + faixa de habilidades interpessoais.
// O painel "inspect" passeia sozinho pelas habilidades até a pessoa clicar numa.
function Skills() {
  const [selected, setSelected] = useState<Pick>(ALL[0])
  const [userPicked, setUserPicked] = useState(false) // depois do 1º clique, o automático para de vez
  const [paused, setPaused] = useState(false) // mouse em cima: pausa
  // Lido uma vez só: quem pede menos movimento não tem o inspect automático
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Inspect automático: avança para a próxima habilidade a cada AUTO_MS
  useEffect(() => {
    if (userPicked || paused || reduceMotion) return
    const id = setInterval(() => {
      setSelected((cur) => ALL[(ALL.findIndex((p) => same(p, cur)) + 1) % ALL.length])
    }, AUTO_MS)
    return () => clearInterval(id)
  }, [userPicked, paused, reduceMotion])

  const choose = (p: Pick) => {
    setUserPicked(true)
    setSelected(p)
  }

  const skill = skillOf(selected)
  const branch = branchOf(selected)
  const color = branch?.color ?? 'soft'
  // Estado do nó: o da própria skill, se tiver; senão, o do ramo
  const nodeState = skill.state ?? branch?.state
  const stateText = nodeState ? STATE_TEXT[nodeState] : 'interpessoal'

  // Botão de um nó (usado na árvore e na faixa de interpessoais).
  // Função comum, e não componente: assim o React não recria os botões a cada troca
  // do inspect automático (o que faria quem navega por Tab perder o foco).
  const renderNode = (pick: Pick, b: SkillBranch | null) => {
    const isSelected = same(selected, pick)
    const s = skillOf(pick)
    const state = s.state ?? b?.state // estado próprio da skill tem prioridade
    return (
      <button
        type="button"
        className={`skill-node${isSelected ? ' skill-node--selected' : ''}${s.state ? ` skill-node--${s.state}` : ''}`}
        onClick={() => choose(pick)}
        // aria-pressed: indica o nó escolhido; aria-controls: aponta para o painel de detalhes
        aria-pressed={isSelected}
        aria-controls="skill-detail"
      >
        {state === 'locked' ? (
          <Lock className="skill-node__lock" aria-hidden="true" />
        ) : (
          <span className="skill-node__mark" aria-hidden="true" />
        )}
        <span className="skill-node__name">{s.name}</span>
        <span className="visually-hidden"> ({state ? STATE_TEXT[state] : 'interpessoal'})</span>
      </button>
    )
  }

  return (
    <Section id="skills" title="Skills">
      <p className="section__intro">
        Uma árvore de habilidades: do que já uso em produção ao que estou desbloqueando. Clique numa habilidade para
        ver a evidência.
      </p>

      {/* Mouse em cima ou foco do teclado dentro da área: pausa o inspect automático */}
      <div
        className="skill-tree"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="skill-tree__branches">
          {SKILL_TREE.map((b, bi) => (
            <div key={b.title} className={`skill-branch skill-branch--${b.color} skill-branch--${b.state}`}>
              <div className="skill-branch__head">
                <h3 className="skill-branch__title">{b.title}</h3>
                <Badge color={b.color}>{b.label}</Badge>
              </div>
              <ul className="skill-branch__nodes">
                {b.skills.map((s, si) => (
                  <li key={s.name}>
                    {renderNode({ group: bi, index: si }, b)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Habilidades interpessoais: faixa neutra, fora da progressão */}
        <div className="skill-soft">
          <h3 className="skill-soft__title">Interpessoais</h3>
          <ul className="skill-soft__nodes">
            {SOFT_SKILLS.map((s, si) => (
              <li key={s.name}>
                {renderNode({ group: 'soft', index: si }, null)}
              </li>
            ))}
          </ul>
        </div>

        {/* Painel de detalhes. Só anuncia ao leitor de tela quando a PESSOA escolhe
            (no automático, ficaria falando a cada 5 segundos) */}
        <div id="skill-detail" className={`skill-detail skill-detail--${color}`} aria-live={userPicked ? 'polite' : 'off'}>
          <p className="skill-detail__prompt" aria-hidden="true">
            &gt; inspect{!userPicked && !reduceMotion && <span className="skill-detail__auto"> · automático</span>}
          </p>
          <p className="skill-detail__name">
            {skill.name}{' '}
            {branch ? <Badge color={branch.color}>{stateText}</Badge> : <span className="skill-detail__soft">interpessoal</span>}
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

        {/* O resto do currículo, em linha discreta */}
        <dl className="skill-also">
          <dt>também uso</dt>
          <dd>{ALSO_USE.tools.join(' · ')}</dd>
          <dt>linguagens (base acadêmica)</dt>
          <dd>{ALSO_USE.languages.join(' · ')}</dd>
        </dl>
      </div>
    </Section>
  )
}

export default Skills
