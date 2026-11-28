import { BookOpen, Headphone, Mic, Trophy } from 'pixelarticons/react'
import CertCard from '../components/CertCard'
import Section from '../components/Section'
import Stars from '../components/Stars'
import { CERTIFICATES_URL, CERTIFICATIONS, EDUCATION, HIGHLIGHTS, JOBS, LANGUAGES, type HighlightKind } from '../data/experience'
import './Experiencia.scss'

// Ícone e texto (para leitor de tela) de cada tipo de destaque
const KIND = {
  award: { icon: Trophy, text: 'prêmio' },
  talk: { icon: Mic, text: 'palestra' },
  attendee: { icon: Headphone, text: 'participação' },
  course: { icon: BookOpen, text: 'cursos' },
} satisfies Record<HighlightKind, { icon: typeof Trophy; text: string }>

// Experiência: timeline enxuta + formação, idiomas, certificações, prêmios e eventos
function Experiencia() {
  return (
    <Section id="experiencia" title="Experiência">
      <div className="xp">
        {/* Timeline: cada item é uma "unidade" com LED; o emprego atual tem o LED verde aceso */}
        <ol className="timeline">
          {JOBS.map((job) => (
            <li key={`${job.period}-${job.role}`} className={`timeline__item${job.current ? ' timeline__item--current' : ''}`}>
              <span className="timeline__led" aria-hidden="true" />
              <p className="timeline__period">
                {job.period}
                {job.current && <span className="visually-hidden"> (emprego atual)</span>}
                {/* Estrelas: nível de responsabilidade (mostra a evolução) */}
                <Stars value={job.level} label="Nível de responsabilidade" />
              </p>
              <h3 className="timeline__role">{job.role}</h3>
              <p className="timeline__org">{job.org}</p>
              <p className="timeline__desc">{job.description}</p>
            </li>
          ))}
        </ol>

        <div className="xp__grid">
          <div>
            <h3 className="xp__subtitle">Formação</h3>
            <ul className="xp__list">
              {EDUCATION.map((e) => (
                <li key={e.title}>
                  <span className="xp__period">{e.period}</span>
                  <strong>{e.title}</strong>
                  <span className="xp__muted">{e.org}</span>
                  {e.detail && <span className="xp__detail">{e.detail}</span>}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="xp__subtitle">Idiomas</h3>
            <ul className="xp__list">
              {LANGUAGES.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Certificações e emblemas: cards com espaço para o badge oficial */}
        <h3 className="xp__subtitle">Certificações e emblemas</h3>
        <ul className="certs">
          {CERTIFICATIONS.map((c) => (
            <CertCard key={c.name} cert={c} />
          ))}
        </ul>

        <h3 className="xp__subtitle">Prêmios, eventos e cursos</h3>
        <ul className="xp__list">
          {HIGHLIGHTS.map((e) => {
            const { icon: Icon, text } = KIND[e.kind]
            return (
              <li key={e.title} className={`xp__highlight xp__highlight--${e.kind}`}>
                <span className="xp__period">
                  <Icon className="xp__kind-icon" aria-hidden="true" />
                  {e.period}
                  <span className="visually-hidden"> ({text})</span>
                </span>
                <strong>{e.title}</strong>
                <span className="xp__muted">{e.detail}</span>
              </li>
            )
          })}
        </ul>
        <p className="xp__more">
          <a href={CERTIFICATES_URL} target="_blank" rel="noopener noreferrer">
            Clique aqui para visualizar na íntegra
            <span className="visually-hidden"> os certificados (Google Drive, abre em nova aba)</span>
          </a>
        </p>
      </div>
    </Section>
  )
}

export default Experiencia
