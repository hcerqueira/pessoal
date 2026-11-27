import type { ComponentType, SVGProps } from 'react'
import { Briefcase, Home, Mail, Notebook, Server, Terminal, User } from 'pixelarticons/react'

// Seções do site (seção 6 do CLAUDE.md). Cada uma vira uma "unidade" do rack.
// path: endereço da página (relativo à base /pessoal/about.me/)
// Para trocar um ícone: veja os nomes em node_modules/pixelarticons/svg/ (ex.: folder.svg → Folder)
export const SECTIONS = [
  { path: '/', label: 'Início', icon: Home },
  { path: '/sobre', label: 'Sobre', icon: User },
  { path: '/projetos', label: 'Projetos', icon: Server },
  { path: '/skills', label: 'Skills', icon: Terminal },
  { path: '/experiencia', label: 'Experiência', icon: Briefcase },
  { path: '/escrita', label: 'Escrita', icon: Notebook },
  { path: '/contato', label: 'Contato', icon: Mail },
] as const satisfies readonly {
  path: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}[]
