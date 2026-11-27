import type { ReactNode } from 'react'
import './Badge.scss'

// Selo de status/nível. Cor: verde = em produção, laranja = prática, roxo = estudando/em breve
export type BadgeColor = 'green' | 'orange' | 'purple'

function Badge({ color, children }: { color: BadgeColor; children: ReactNode }) {
  return <span className={`badge badge--${color}`}>{children}</span>
}

export default Badge
