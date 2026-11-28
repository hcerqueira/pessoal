import { useState } from 'react'
import './Greeting.scss'

// Piadas de infra (algumas com referência ao Guia do Mochileiro das Galáxias).
// Uma aparece a cada visita; o botão ↻ mostra outra. Para adicionar, é só incluir na lista.
const JOKES = [
  'Não entre em pânico. Provavelmente é DNS.',
  'A resposta é 42. A pergunta quase sempre é sobre DNS.',
  'Já tentou desligar e ligar de novo?',
  'Funciona na minha máquina. E em mais 30 VMs.',
  'A nuvem é só o computador de outra pessoa.',
  'Sempre leve uma toalha. E um backup testado.',
  'Não é bug, é feature não documentada.',
]

const randomIndex = (except?: number) => {
  let i = Math.floor(Math.random() * JOKES.length)
  if (i === except) i = (i + 1) % JOKES.length // evita repetir a mesma ao clicar
  return i
}

// Saudação "Hello, World!" em estilo terminal (fica acima do nick)
export function HelloWorld() {
  return (
    <p className="hello-world">
      <span className="hello-world__prompt" aria-hidden="true">
        ${' '}
      </span>
      echo &quot;Hello, World!&quot;
    </p>
  )
}

// Piada que muda a cada visita (fica abaixo da headline)
export function Joke() {
  const [index, setIndex] = useState(() => randomIndex())

  return (
    <p className="joke">
      {/* aria-live: ao trocar a piada, o leitor de tela lê a nova */}
      <span className="joke__text" aria-live="polite">
        {JOKES[index]}
      </span>
      <button
        type="button"
        className="joke__next"
        onClick={() => setIndex((i) => randomIndex(i))}
        aria-label="Mostrar outra piada"
        title="Outra piada"
      >
        ↻
      </button>
    </p>
  )
}
