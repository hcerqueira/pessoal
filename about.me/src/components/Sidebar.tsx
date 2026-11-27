import { NavLink } from 'react-router'
import { SECTIONS } from '../sections'
import './Sidebar.scss'

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* aria-label: nome da navegação para leitores de tela */}
      <nav className="rack" aria-label="Navegação principal">
        <ul className="rack__units">
          {SECTIONS.map((section, index) => {
            const Icon = section.icon
            return (
              <li key={section.path}>
                {/* NavLink sabe sozinho se a página está ativa e já põe aria-current="page".
                    end: o Início (/) só fica ativo na própria página inicial */}
                <NavLink
                  to={section.path}
                  end={section.path === '/'}
                  className={({ isActive }) => `rack__unit${isActive ? ' rack__unit--active' : ''}`}
                >
                  <span className="rack__u" aria-hidden="true">
                    U{index + 1}
                  </span>
                  <Icon className="rack__icon" aria-hidden="true" />
                  <span className="rack__led" aria-hidden="true" />
                  {/* Nome que aparece ao passar o mouse ou focar pelo teclado.
                      Continua no HTML, então o leitor de tela sempre lê. */}
                  <span className="rack__label">{section.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
