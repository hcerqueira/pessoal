import { CONTACTS } from '../contacts'
import './ContactList.scss'

// Contatos: só os ícones, lado a lado. O dado aparece no hover/foco (mesmo estilo da sidebar).
function ContactList() {
  return (
    <ul className="contact-list">
      {CONTACTS.map(({ label, handle, href, icon: Icon }) => {
        const isMail = href.startsWith('mailto:')
        return (
          <li key={label}>
            <a
              className="contact-list__item"
              href={href}
              // E-mail abre o programa de e-mail; os outros abrem em nova aba
              {...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <Icon className="contact-list__icon" aria-hidden="true" />
              {/* Balão com o dado: visível no hover/foco e sempre lido pelo leitor de tela */}
              <span className="contact-list__tip">
                {label}: {handle}
                {!isMail && <span className="visually-hidden"> (abre em nova aba)</span>}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default ContactList
