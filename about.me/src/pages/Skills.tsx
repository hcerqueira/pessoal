import Badge from '../components/Badge'
import Section from '../components/Section'
import { SKILL_GROUPS } from '../data/skills'
import './Skills.scss'

// Skills por nível de evidência, como um inventário de RPG:
// cada grupo é um painel, cada skill é um "slot" com moldura pixel e LED na cor do nível
function Skills() {
  return (
    <Section id="skills" title="Skills">
      <p className="skills__intro">Agrupadas pelo que consigo provar, e não por porcentagem.</p>

      <div className="skills">
        {SKILL_GROUPS.map((group) => (
          <div key={group.level} className={`skills__panel skills__panel--${group.level}`}>
            <div className="skills__head">
              <Badge color={group.level}>{group.title}</Badge>
              <span className="skills__hint">{group.hint}</span>
              {/* Contador estilo inventário */}
              <span className="skills__count" aria-hidden="true">
                [{group.items.length}]
              </span>
            </div>
            <ul className="skills__slots">
              {group.items.map((item) => (
                <li key={item} className="skills__slot">
                  <span className="skills__led" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
