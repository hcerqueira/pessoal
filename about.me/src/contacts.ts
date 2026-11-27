import type { ComponentType, SVGProps } from 'react'
import { Github, Instagram, Linkedin, Mail } from 'pixelarticons/react'

// Contatos públicos. REGRA (CLAUDE.md): sem telefone e sem endereço, nunca.
export const CONTACTS: {
  label: string
  handle: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}[] = [
  { label: 'GitHub', handle: 'hcerqueira', href: 'https://github.com/hcerqueira', icon: Github },
  {
    label: 'LinkedIn',
    handle: 'euhenriquecerqueira',
    href: 'https://www.linkedin.com/in/euhenriquecerqueira',
    icon: Linkedin,
  },
  {
    label: 'E-mail',
    handle: 'henriquecerqueira789@gmail.com',
    href: 'mailto:henriquecerqueira789@gmail.com',
    icon: Mail,
  },
  {
    label: 'Instagram',
    handle: '__henriquecerqueira',
    href: 'https://www.instagram.com/__henriquecerqueira/',
    icon: Instagram,
  },
]
