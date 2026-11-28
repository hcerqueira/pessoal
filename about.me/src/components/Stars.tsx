import './Stars.scss'

// Estrelas pixel de nível (1 a 5). Usadas na Experiência (nível de responsabilidade)
// e nas cartas de Projetos (dificuldade).
// Estrela desenhada numa grade 7×7: cada "#" é um pixel.
const STAR = ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '##...##']

const RECTS = STAR.flatMap((row, y) =>
  [...row].map((ch, x) => (ch === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null)),
)

type StarsProps = {
  value: number // quantas estrelas cheias
  label: string // o que a nota mede (ex.: "Dificuldade"), para o leitor de tela
  max?: number
}

function Stars({ value, label, max = 5 }: StarsProps) {
  return (
    // role="img" + aria-label: o leitor de tela lê "Dificuldade: 4 de 5" em vez de 5 desenhos
    <span className="stars" role="img" aria-label={`${label}: ${value} de ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <svg
          key={i}
          className={`stars__star${i < value ? ' stars__star--on' : ''}`}
          viewBox="0 0 7 7"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {RECTS}
        </svg>
      ))}
    </span>
  )
}

export default Stars
