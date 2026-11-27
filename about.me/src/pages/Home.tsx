import { useEffect } from 'react'

// Tela principal: nick em destaque, nome completo pequeno e headline
function Home() {
  useEffect(() => {
    document.title = 'hcerqueira · Infra · Linux · Automação'
  }, [])

  return (
    <header className="hero">
      <h1 className="hero__nick">hcerqueira</h1>
      <p className="hero__name">Henrique Cerqueira</p>
      <p className="hero__tagline">Infra · Linux · Automação</p>
    </header>
  )
}

export default Home
