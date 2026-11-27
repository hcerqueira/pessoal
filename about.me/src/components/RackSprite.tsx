import './RackSprite.scss'

// Cena em pixel art: um rack de servidores e um técnico fazendo manutenção, desenhados em SVG.
// Grade de 46 × 48 "pixels" (rack: colunas 0–31; técnico: 31–45).
// Cada retângulo é 1 pixel (ou uma faixa de pixels da mesma cor).
// As cores vêm da paleta de sprite em styles.scss (--px-*).

const W = 46
const H = 48

const C = {
  bay: 'var(--px-bay)',
  dark: 'var(--px-metal-dark)',
  metal: 'var(--px-metal)',
  light: 'var(--px-metal-light)',
  highlight: 'var(--px-highlight)',
  skin: 'var(--px-skin)',
  skinShade: 'var(--px-skin-shade)',
  hair: 'var(--px-hair)',
  hairLight: 'var(--px-hair-light)',
  shirt: 'var(--px-shirt)',
  shirtShade: 'var(--px-shirt-shade)',
  pants: 'var(--px-pants)',
  pantsShade: 'var(--px-pants-shade)',
  badge: 'var(--px-led-green)',
}

// Tipos de LED:
// power    → verde, quase sempre aceso (servidor ligado)
// activity → pisca rápido e irregular (atividade de disco/rede)
// pulse    → roxo, "respira" devagar
type LedKind = 'power' | 'activity' | 'pulse'
type LedColor = 'green' | 'orange' | 'purple'

type Pixel = { x: number; y: number; w: number; h: number; fill: string }
type Led = { x: number; y: number; kind: LedKind; color: LedColor; delay: number }

function buildRack() {
  const pixels: Pixel[] = []
  const leds: Led[] = []
  const px = (x: number, y: number, w: number, h: number, fill: string) => pixels.push({ x, y, w, h, fill })

  // Atrasos "aleatórios", mas fixos: cada LED pisca num ritmo diferente, sempre igual a cada carregamento
  const delays = [0, 0.37, 0.81, 0.15, 1.12, 0.58, 0.94, 0.26, 1.37, 0.69, 0.08, 1.21, 0.46, 0.99]
  let n = 0
  const led = (x: number, y: number, kind: LedKind, color: LedColor) =>
    leds.push({ x, y, kind, color, delay: delays[n++ % delays.length] })

  // ── Gabinete ──────────────────────────────────────────────
  px(1, 0, 30, 46, C.dark) // contorno
  px(2, 1, 28, 44, C.metal) // moldura
  px(2, 1, 28, 1, C.highlight) // brilho no topo
  px(2, 1, 1, 44, C.light) // brilho na lateral esquerda
  px(29, 2, 1, 43, C.dark) // sombra na lateral direita
  px(4, 3, 24, 41, C.bay) // interior (fundo escuro)
  for (let y = 4; y <= 42; y += 3) {
    px(3, y, 1, 1, C.bay) // furos dos trilhos
    px(28, y, 1, 1, C.bay)
  }
  px(3, 46, 3, 2, C.dark) // pés
  px(26, 46, 3, 2, C.dark)

  // Frente de um equipamento: corpo + brilho em cima + sombra embaixo + "orelhas" de fixação
  const face = (y: number, h: number) => {
    px(4, y, 24, h, C.metal)
    px(4, y, 24, 1, C.light)
    px(4, y + h - 1, 24, 1, C.dark)
    px(4, y, 1, h, C.light)
    px(27, y, 1, h, C.dark)
  }

  // ── Equipamentos (de cima para baixo) ─────────────────────
  // Switch (1U): portas com LED de atividade em cima de cada uma
  const sw = (y: number) => {
    face(y, 4)
    led(6, y + 1, 'power', 'green')
    for (let i = 0; i < 8; i++) {
      const x = 10 + i * 2
      px(x, y + 2, 1, 1, C.bay) // porta
      led(x, y + 1, 'activity', i % 3 === 0 ? 'orange' : 'green')
    }
  }

  // Servidor 1U: power + atividade + grade de ventilação
  const server1u = (y: number) => {
    face(y, 4)
    led(6, y + 1, 'power', 'green')
    led(8, y + 1, 'activity', 'orange')
    for (let x = 12; x <= 24; x += 2) px(x, y + 2, 1, 1, C.bay)
  }

  // Servidor 2U: 4 baias de disco, cada uma com LED de atividade
  const server2u = (y: number) => {
    face(y, 8)
    led(6, y + 2, 'power', 'green')
    led(6, y + 4, 'activity', 'orange')
    for (let i = 0; i < 4; i++) {
      const x = 10 + i * 4
      px(x, y + 1, 3, 6, C.dark) // gaveta do disco
      px(x, y + 3, 3, 1, C.light) // puxador
      led(x + 1, y + 5, 'activity', 'orange')
    }
  }

  // Storage 2U: LED roxo de destaque + grade em xadrez
  const storage = (y: number) => {
    face(y, 8)
    led(6, y + 2, 'pulse', 'purple')
    led(6, y + 4, 'power', 'green')
    for (let yy = y + 2; yy <= y + 5; yy++) {
      for (let x = 10 + (yy % 2); x <= 25; x += 2) px(x, yy, 1, 1, C.dark)
    }
  }

  sw(4)
  server1u(9)
  server2u(14)
  server1u(23)
  storage(28)
  face(37, 2) // painel cego (tampa um espaço vazio)
  server1u(40)

  return { pixels, leds }
}

// ── Técnico ─────────────────────────────────────────────────
// Desenhado como "mapa de caracteres": cada letra é a cor de 1 pixel, "." é transparente.
// Visto de lado, olhando para a esquerda (para o rack). O braço fica de fora: ele é animado.
const PERSON_MAP = [
  // Cabelo black power: volume arredondado em cima e atrás; "k" = fios mais claros (textura)
  '.....kHkHk....',
  '...kHHHHHHHk..',
  '..kHHHkHHHHHk.',
  '..HHHHHHHHkHHk',
  '..HHkHHHHHHHHH',
  '..HSSSHHHHHkHH',
  '...SESSHHHHHH.',
  '..SSSSSSsHHHk.',
  '...SSSSSSHHH..',
  '....SSSSSs....',
  '......sss.....',
  '.....TTTTTt...',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....TTGTTTTt..',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....TTTTTTTt..',
  '....DDDDDDDD..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '.....PPp.PPp..',
  '....BBBB.BBB..',
  '...BBBBB.BBBB.',
]

const PERSON_COLORS: Record<string, string> = {
  H: C.hair,
  k: C.hairLight, // fios mais claros do black power
  S: C.skin,
  s: C.skinShade,
  E: C.bay, // olho
  T: C.shirt,
  t: C.shirtShade,
  G: C.badge, // crachá
  D: C.dark, // cinto
  P: C.pants,
  p: C.pantsShade,
  B: C.dark, // sapatos (cinza escuro: preto sumiria no tema escuro)
}

// Converte o mapa em retângulos, juntando pixels vizinhos da mesma cor na mesma linha
function fromMap(map: string[], colors: Record<string, string>, ox: number, oy: number) {
  const out: Pixel[] = []
  map.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let len = 1
      while (row[x + len] === ch) len++
      if (ch !== '.') out.push({ x: ox + x, y: oy + y, w: len, h: 1, fill: colors[ch] })
      x += len
    }
  })
  return out
}

// Pé no chão (linha 47), começando na coluna 31
const PERSON_X = 31
const PERSON_Y = H - PERSON_MAP.length

// Braço em 2 quadros (frames), alternados pela animação:
// A: braço esticado, mão segurando a "orelha" do servidor
// B: braço puxando de volta, mão um pouco mais baixa
const ARM_A: Pixel[] = [
  { x: 32, y: 23, w: 3, h: 2, fill: C.shirt }, // manga
  { x: 29, y: 23, w: 3, h: 2, fill: C.skin }, // antebraço
  { x: 28, y: 23, w: 1, h: 3, fill: C.skin }, // mão
  { x: 29, y: 25, w: 3, h: 1, fill: C.skinShade }, // sombra do braço
]
const ARM_B: Pixel[] = [
  { x: 33, y: 24, w: 2, h: 2, fill: C.shirt },
  { x: 31, y: 25, w: 2, h: 2, fill: C.skin },
  { x: 30, y: 25, w: 1, h: 3, fill: C.skin },
  { x: 31, y: 27, w: 2, h: 1, fill: C.skinShade },
]

// Calculado uma vez só (o desenho não muda)
const { pixels, leds } = buildRack()
const person = fromMap(PERSON_MAP, PERSON_COLORS, PERSON_X, PERSON_Y)

function RackSprite() {
  return (
    <svg
      className="rack-sprite"
      viewBox={`0 0 ${W} ${H}`}
      // crispEdges: sem suavização nas bordas, cada pixel fica um quadrado nítido
      shapeRendering="crispEdges"
      role="img"
      aria-labelledby="rack-sprite-title"
    >
      <title id="rack-sprite-title">
        Ilustração em pixel art de um técnico fazendo manutenção em um rack de servidores com LEDs piscando
      </title>
      {pixels.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} style={{ fill: p.fill }} />
      ))}
      {leds.map((l, i) => (
        <rect
          key={`led-${i}`}
          className={`rack-led rack-led--${l.kind} rack-led--${l.color}`}
          x={l.x}
          y={l.y}
          width={1}
          height={1}
          style={{ animationDelay: `${l.delay}s` }}
        />
      ))}

      {/* Técnico: corpo parado + braço alternando entre 2 quadros */}
      {person.map((p, i) => (
        <rect key={`p-${i}`} x={p.x} y={p.y} width={p.w} height={p.h} style={{ fill: p.fill }} />
      ))}
      {[ARM_A, ARM_B].map((frame, f) => (
        <g key={`arm-${f}`} className={`tech-arm tech-arm--${f === 0 ? 'a' : 'b'}`}>
          {frame.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} style={{ fill: p.fill }} />
          ))}
        </g>
      ))}
    </svg>
  )
}

export default RackSprite
