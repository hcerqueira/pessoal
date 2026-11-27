import { Link } from 'react-router'
import { SECTIONS, type SectionId } from '../sections'
import './Sidebar.scss'

type SidebarProps = {
  // Seção visível no momento (vem do scroll spy). null fora da página principal.
  active: SectionId | null
}

function Sidebar({ active }: SidebarProps) {
  return (
    <aside className="sidebar">
      {/* aria-label: nome da navegação para leitores de tela */}
      <nav className="rack" aria-label="Navegação principal">
        <ul className="rack__units">
          {SECTIONS.map((section) => {
            const isActive = section.id === active
            const Icon = section.icon
            return (
              <li key={section.id}>
                {/* Link para a âncora na página principal. Funciona também vindo de outra página (/lab, 404) */}
                <Link
                  to={{ pathname: '/', hash: `#${section.id}` }}
                  className={`rack__unit${isActive ? ' rack__unit--active' : ''}`}
                  // aria-current: avisa ao leitor de tela em qual seção a pessoa está
                  aria-current={isActive ? 'location' : undefined}
                >
                  <Icon className="rack__icon" aria-hidden="true" />
                  <span className="rack__led" aria-hidden="true" />
                  {/* Nome que aparece ao passar o mouse ou focar pelo teclado.
                      Continua no HTML, então o leitor de tela sempre lê. */}
                  <span className="rack__label">{section.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
