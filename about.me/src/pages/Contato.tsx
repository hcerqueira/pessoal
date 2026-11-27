import ContactList from '../components/ContactList'
import Section from '../components/Section'

function Contato() {
  return (
    <Section id="contato" title="Contato">
      <div className="contact-box">
        <ContactList />
      </div>
      {/* CV fica no final, como combinado */}
      <p className="section__todo">🚧 Vai aqui: botão para baixar o CV em PDF.</p>
    </Section>
  )
}

export default Contato
