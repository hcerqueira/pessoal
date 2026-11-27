// PÁGINA TEMPORÁRIA: laboratório da identidade visual (tipografia, paleta, ícones).
// Não aparece no menu. Acesse por /lab. Vai ser removida antes de publicar.
import Page from '../components/Page'
import './Lab.scss'

const UI_COLORS = [
  { name: '--bg', role: 'fundo' },
  { name: '--surface', role: 'superfície' },
  { name: '--hover', role: 'hover / ativo' },
  { name: '--border', role: 'bordas' },
  { name: '--muted', role: 'texto secundário' },
  { name: '--fg', role: 'texto' },
]

const ACCENTS = [
  { name: '--accent', role: 'verde · em produção' },
  { name: '--accent-warm', role: 'laranja · prática' },
  { name: '--accent-cool', role: 'roxo · estudando' },
]

const SPRITE = [
  '--px-bay',
  '--px-metal-dark',
  '--px-metal',
  '--px-metal-light',
  '--px-highlight',
  '--px-led-green',
  '--px-led-orange',
  '--px-led-purple',
]

function Swatch({ name, role }: { name: string; role?: string }) {
  return (
    <div className="swatch">
      <span className="swatch__color" style={{ background: `var(${name})` }} />
      <code>{name}</code>
      {role && <span className="swatch__role">{role}</span>}
    </div>
  )
}

function Lab() {
  return (
    <Page title="Lab">
      <p className="page__todo">🧪 Página temporária. Compare nos dois temas (botão no canto).</p>

      <section className="lab-block">
        <h2>Paleta</h2>

        <p className="lab-block__caption">Interface (muda com o tema)</p>
        <div className="swatches">
          {UI_COLORS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>

        <p className="lab-block__caption">Destaques (muda com o tema)</p>
        <div className="swatches">
          {ACCENTS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>

        <p className="lab-block__caption">Sprite (igual nos dois temas)</p>
        <div className="swatches">
          {SPRITE.map((name) => (
            <Swatch key={name} name={name} />
          ))}
        </div>
      </section>

      <section className="lab-block">
        <h2>Na prática</h2>

        <p className="lab-block__caption">Headline com separadores coloridos</p>
        <p className="lab-tagline">
          Infra <span className="dot dot--green">·</span> Linux <span className="dot dot--orange">·</span> Automação
        </p>

        <p className="lab-block__caption">Selos de nível de evidência (Skills / Projetos)</p>
        <div className="badges">
          <span className="badge badge--green">em produção</span>
          <span className="badge badge--orange">prática</span>
          <span className="badge badge--purple">estudando</span>
        </div>

        <p className="lab-block__caption">LEDs do rack</p>
        <div className="leds">
          <span className="led led--green" /> <span className="led led--orange" />{' '}
          <span className="led led--purple" /> <span className="led led--off" />
        </div>

        <p className="lab-block__caption">Texto com link</p>
        <p>
          Veja o <a href="#">case study do trust entre florestas</a> e o <a href="#">backup 3-2-1</a>.
        </p>
      </section>
    </Page>
  )
}

export default Lab
