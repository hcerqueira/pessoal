import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Project } from '../data/projects'
import GameCard from './GameCard'

// Baralho: as cartas começam juntas em leque no centro e se espalham em grade
// quando a seção aparece na tela.
//
// Como funciona:
// 1. As cartas estão SEMPRE na grade (layout normal).
// 2. Medimos a posição de cada uma e calculamos o deslocamento até o centro + uma rotação.
// 3. No estado "leque", o CSS aplica esse deslocamento (transform).
// 4. Para abrir, tiramos o deslocamento: o CSS anima cada carta de volta ao seu lugar na grade.

type Fan = { dx: number; dy: number; rot: number }

// Sem leque para quem pede menos movimento ou em telas estreitas (uma coluna só)
function startOpen() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 640
}

function CardDeck({ projects }: { projects: Project[] }) {
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(startOpen)
  const [fan, setFan] = useState<Fan[]>([])

  // Mede as posições na grade e calcula o leque. Refaz se a largura mudar.
  useLayoutEffect(() => {
    const ul = listRef.current
    if (!ul) return

    const measure = () => {
      const items = Array.from(ul.children) as HTMLElement[]
      const centerX = ul.clientWidth / 2
      const centerY = ul.clientHeight / 2
      const mid = (items.length - 1) / 2
      setFan(
        items.map((el, i) => {
          const offset = i - mid // negativo à esquerda do meio, positivo à direita
          return {
            // offsetLeft/offsetTop ignoram o transform: dão a posição real na grade
            dx: centerX - (el.offsetLeft + el.offsetWidth / 2) + offset * 26,
            dy: centerY - (el.offsetTop + el.offsetHeight / 2) + Math.abs(offset) * 8, // arco: pontas mais baixas
            rot: offset * 7, // graus
          }
        }),
      )
    }

    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(ul)
    return () => resize.disconnect()
  }, [projects.length])

  // Abre o leque quando a seção entra na tela (uma vez só)
  useEffect(() => {
    if (open || !listRef.current) return
    let timer: number | undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setOpen(true), 700) // pausa: dá tempo de ver o leque antes de abrir
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(listRef.current)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [open])

  return (
    <ul
      ref={listRef}
      className={`game-cards${open ? '' : ' game-cards--fan'}`}
      // Clique ou Tab numa carta ainda em leque: abre o leque em vez de virar a carta
      onClickCapture={(e) => {
        if (!open) {
          e.stopPropagation()
          setOpen(true)
        }
      }}
      onFocusCapture={() => setOpen(true)}
    >
      {projects.map((p, i) => {
        const f = fan[i]
        const style = {
          '--i': i, // ordem da cascata
          '--dx': `${f?.dx ?? 0}px`,
          '--dy': `${f?.dy ?? 0}px`,
          '--rot': `${f?.rot ?? 0}deg`,
        } as CSSProperties
        return <GameCard key={p.slug} project={p} number={i + 1} total={projects.length} style={style} />
      })}
    </ul>
  )
}

export default CardDeck
