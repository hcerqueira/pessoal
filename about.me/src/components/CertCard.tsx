import { Shield } from 'pixelarticons/react'
import type { Certification } from '../data/experience'
import './CertCard.scss'

// Card de certificação: slot do badge (imagem oficial ou escudo pixel) + nome + emissor + verificação
function CertCard({ cert }: { cert: Certification }) {
  return (
    <li className="cert">
      <div className={`cert__slot${cert.badge ? '' : ' cert__slot--empty'}`}>
        {cert.badge ? (
          // BASE_URL: o site fica em /pessoal/about.me/, então o caminho da imagem precisa desse prefixo
          <img src={`${import.meta.env.BASE_URL}${cert.badge}`} alt={`Badge ${cert.name}`} width={64} height={64} />
        ) : (
          <Shield aria-hidden="true" />
        )}
      </div>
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
