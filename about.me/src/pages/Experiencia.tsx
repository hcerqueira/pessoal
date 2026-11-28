import { BookOpen, Headphone, Mic, Trophy } from 'pixelarticons/react'
import CertCard from '../components/CertCard'
import Section from '../components/Section'
import XpBar from '../components/XpBar'
import { CERTIFICATES_URL, CERTIFICATIONS, EDUCATION, HIGHLIGHTS, LANGUAGES, type HighlightKind } from '../data/experience'
import './Experiencia.scss'

// Ícone e texto (para leitor de tela) de cada tipo de destaque
const KIND = {
  award: { icon: Trophy, text: 'prêmio' },
  talk: { icon: Mic, text: 'palestra' },
  attendee: { icon: Headphone, text: 'participação' },
  course: { icon: BookOpen, text: 'cursos' },
} satisfies Record<HighlightKind, { icon: typeof Trophy; text: string }>

// Experiência: barra de XP da carreira + formação, idiomas, certificações, prêmios e eventos
function Experiencia() {
  return (
    <Section id="experiencia" title="Experiência">
      <div className="xp">
        {/* Carreira como barra de XP: cada cargo é um nível */}
        <XpBar />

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
