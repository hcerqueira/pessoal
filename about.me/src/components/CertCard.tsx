import type { Certification } from '../data/experience'
import './CertCard.scss'

// Card de certificação: badge (imagem oficial ou emblema pixel único) + nome + emissor + verificação
function CertCard({ cert }: { cert: Certification }) {
  const Icon = cert.emblem.icon
  return (
    <li className="cert">
      {cert.badge ? (
        <div className="cert__slot">
          {/* BASE_URL: o site fica em /pessoal/about.me/, então o caminho da imagem precisa desse prefixo */}
          <img src={`${import.meta.env.BASE_URL}${cert.badge}`} alt={`Badge ${cert.name}`} width={64} height={64} />
        </div>
      ) : (
        // Emblema pixel: moldura na cor do emissor, ícone do tema e faixa com o código
        <div className={`cert__slot emblem emblem--${cert.emblem.brand}`} aria-hidden="true">
          <Icon className="emblem__icon" />
          <span className="emblem__code">{cert.emblem.code}</span>
        </div>
      )}
      <div className="cert__info">
        <span className="cert__issuer">{cert.issuer}</span>
        <strong className="cert__name">{cert.name}</strong>
        {cert.verifyUrl && (
          <a className="cert__verify" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
            verificar<span className="visually-hidden"> credencial {cert.name} (abre em nova aba)</span>
          </a>
        )}
      </div>
    </li>
  )
}

export default CertCard
