import CardDeck from '../components/CardDeck'
import Section from '../components/Section'
import { PROJECTS } from '../data/projects'

// Projetos: baralho de cartas de jogo. Clique numa carta para ver o resumo no verso.
function Projetos() {
  return (
    <Section id="projetos" title="Projetos">
      <p className="section__intro">
        Clique numa carta para ver o resumo. Os detalhes do ambiente real (nomes, IPs, topologia) são sempre
        substituídos por exemplos genéricos.
      </p>

      {/* Começa em leque e se abre em grade quando aparece na tela */}
      <CardDeck projects={PROJECTS} />
    </Section>
  )
}

export default Projetos
