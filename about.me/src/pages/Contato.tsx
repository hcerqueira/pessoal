import { Download } from 'pixelarticons/react'
import ContactList from '../components/ContactList'
import Section from '../components/Section'

// Versão do CV para o site: sem telefone e sem o link do repositório do TCC (ver private/ e .gitignore)
const CV_FILE = 'cv-henrique-cerqueira.pdf'

function Contato() {
  return (
    <Section id="contato" title="Contato">
      <div className="contact-box">
        <ContactList />
      </div>

      {/* CV no final, como combinado. download: o navegador baixa em vez de abrir */}
      <p className="cv-download">
        <a className="cv-download__btn" href={`${import.meta.env.BASE_URL}${CV_FILE}`} download>
          <Download className="cv-download__icon" aria-hidden="true" />
          Baixar CV <span className="cv-download__meta">(PDF)</span>
        </a>
      </p>
    </Section>
  )
}

export default Contato
