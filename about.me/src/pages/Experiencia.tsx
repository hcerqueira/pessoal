import CertCard from '../components/CertCard'
import Section from '../components/Section'
import { CERTIFICATIONS, EDUCATION, EVENTS, JOBS, LANGUAGES } from '../data/experience'
import './Experiencia.scss'

// Experiência: timeline enxuta + formação, certificações, idiomas e eventos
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

        <h3 className="xp__subtitle">Palestras e eventos</h3>
        <ul className="xp__list">
          {EVENTS.map((e) => (
            <li key={e.title}>
              <span className="xp__period">{e.period}</span>
              <strong>{e.title}</strong>
              <span className="xp__muted">{e.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default Experiencia
