// PÁGINA TEMPORÁRIA: laboratório da identidade visual (tipografia, paleta, ícones).
// Não aparece no menu. Acesse por /lab. Vai ser removida antes de publicar.
// Candidatas a fonte do texto corrido (só carregadas aqui, para comparar)
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/hanken-grotesk/latin-400.css'
import '@fontsource/hanken-grotesk/latin-600.css'
import '@fontsource/geist-sans/latin-400.css'
import '@fontsource/geist-sans/latin-600.css'
import '@fontsource/source-serif-4/latin-400.css'
import '@fontsource/source-serif-4/latin-600.css'
import Page from '../components/Page'
import './Lab.scss'

const BODY_FONTS = [
  { name: 'Atual · fonte do sistema', family: 'system-ui, sans-serif', note: 'Muda conforme o computador de quem visita.' },
  { name: 'Inter', family: "'Inter'", note: 'Neutra e muito legível. A mais usada em interfaces.' },
  { name: 'Hanken Grotesk', family: "'Hanken Grotesk'", note: 'Geométrica e amigável. A mais próxima do estilo da interface do Claude.' },
  { name: 'Geist Sans', family: "'Geist Sans'", note: 'Moderna e técnica, feita pela Vercel.' },
  { name: 'Source Serif 4', family: "'Source Serif 4'", note: 'Com serifa, para leitura longa. Lembra o texto das respostas do Claude.' },
]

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
        <h2>Fonte do texto corrido</h2>
        {BODY_FONTS.map((f) => (
          <div key={f.name} className="lab-body-font" style={{ fontFamily: f.family }}>
            <p className="lab-block__caption">
              {f.name} · {f.note}
            </p>
            <p className="lab-body-font__strong">Analista de Infraestrutura · Active Directory, VMware e Linux</p>
            <p>
              Cuido da infraestrutura on-premises de uma organização do terceiro setor: Active Directory e GPOs, cerca
              de 30 VMs em 4 hosts VMware ESXi, servidores Linux, backup e monitoramento com Zabbix e Grafana. Ação,
              configuração, produção: 0123456789.
            </p>
          </div>
        ))}
      </section>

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
