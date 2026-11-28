import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Avatar from '../components/Avatar'
import ContactList from '../components/ContactList'
import { HelloWorld, Joke } from '../components/Greeting'
import RackSprite from '../components/RackSprite'
import Contato from './Contato'
import Escrita from './Escrita'
import Experiencia from './Experiencia'
import Projetos from './Projetos'
import Skills from './Skills'
import Sobre from './Sobre'

// Página única: todas as seções em sequência; rolar passa por elas
function Home() {
  const { hash, key } = useLocation()

  useEffect(() => {
    document.title = 'hcerqueira · Infra · Linux · Automação'
  }, [])

  // Ao clicar num ícone da sidebar (ou abrir um link com #secao), rola até a seção.
  // "key" muda a cada clique: clicar de novo no mesmo ícone também rola.
  useEffect(() => {
    if (!hash) return
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash, key])

  return (
    <>
      {/* hero--center: layout escolhido (centralizado). Sem essa classe, o Início fica no canto esquerdo */}
      <section id="inicio" className="hero hero--center" aria-label="Início">
        {/* Foto e cena do rack lado a lado */}
        <div className="hero__visual">
          <Avatar />
          <RackSprite />
        </div>
        <HelloWorld />
        <h1 className="hero__nick">hcerqueira</h1>
        <p className="hero__name">Henrique Cerqueira</p>
        <p className="hero__tagline">
          {/* aria-hidden: o leitor de tela não precisa ler os pontos */}
          Infra <span className="dot dot--green" aria-hidden="true">·</span> Linux{' '}
          <span className="dot dot--orange" aria-hidden="true">·</span> Automação
        </p>
        {/* Piada de infra que muda a cada visita */}
        <Joke />
        {/* Contatos: só ícones; o dado aparece ao passar o mouse */}
        <div className="hero__info">
          <ContactList />
        </div>
      </section>

      <Sobre />
      <Projetos />
      <Skills />
      <Experiencia />
      <Escrita />
      <Contato />
    </>
  )
}

export default Home
