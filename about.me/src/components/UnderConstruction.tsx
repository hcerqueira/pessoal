import { Tools } from 'pixelarticons/react'
import './UnderConstruction.scss'

// Faixa "em obra" no topo do site. Para tirar quando o site estiver pronto: remova <UnderConstruction /> do App.tsx
function UnderConstruction() {
  return (
    <p className="under-construction" role="note">
      <Tools className="under-construction__icon" aria-hidden="true" />
      <span>
        <strong>Em obra:</strong> este site está em desenvolvimento, e o conteúdo pode mudar a qualquer momento.
      </span>
    </p>
  )
}

export default UnderConstruction
