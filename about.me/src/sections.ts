import type { ComponentType, SVGProps } from 'react'
import { Briefcase, Home, Mail, Notebook, Server, Terminal, User } from 'pixelarticons/react'

// Seções do site, na ordem em que aparecem ao rolar a página. Cada uma vira uma "unidade" do rack.
// id: âncora da seção na página (ex.: /about.me/#sobre)
// Para trocar um ícone: veja os nomes em node_modules/pixelarticons/svg/ (ex.: folder.svg → Folder)
export const SECTIONS = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'sobre', label: 'Sobre', icon: User },
  { id: 'projetos', label: 'Projetos', icon: Server },
  { id: 'skills', label: 'Skills', icon: Terminal },
  { id: 'experiencia', label: 'Experiência', icon: Briefcase },
  { id: 'escrita', label: 'Escrita', icon: Notebook },
  { id: 'contato', label: 'Contato', icon: Mail },
] as const satisfies readonly {
  id: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}[]

export type SectionId = (typeof SECTIONS)[number]['id']

export const SECTION_IDS = SECTIONS.map((s) => s.id)
