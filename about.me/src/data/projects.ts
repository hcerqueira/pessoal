import type { ComponentType, SVGProps } from 'react'
import { Archive, Bug, Code, Link, Lock, Script, Server, Shield } from 'pixelarticons/react'

// Case studies (candidatos do CLAUDE.md), apresentados como cartas de jogo.
// slug:   futuro endereço da página do case (/projetos/<slug>)
// kind:   "tipo" da carta (linha abaixo da arte)
// level:  cor da carta, mesma lógica das skills → green = produção, orange = lab/TCC, purple = em construção
// icon:   arte da carta (ícones em node_modules/pixelarticons/svg/)
// status: selo no canto da carta

export type ProjectStatus = 'em breve' | 'em construção' | 'publicado'
export type ProjectLevel = 'green' | 'orange' | 'purple'

export type Project = {
  slug: string
  title: string
  kind: string
  level: ProjectLevel
  icon: ComponentType<SVGProps<SVGSVGElement>>
  summary: string
  tags: string[]
  status: ProjectStatus
}

export const PROJECTS: Project[] = [
  // TCC em primeiro: é o projeto de automação mais completo
  {
    slug: 'tcc-ansible-vs-manual',
    title: 'TCC: Ansible vs deploy manual',
    kind: 'Automação · TCC',
    level: 'orange',
    icon: Script,
    summary: 'Comparação entre deploy manual e automatizado de uma stack LAMP em 3 VMs Ubuntu 22.04, com foco em idempotência.',
    tags: ['Ansible', 'Ubuntu', 'LAMP'],
    status: 'em breve',
  },
  {
    slug: 'migracao-dc-2012r2-2022',
    title: 'Migração de controladores de domínio',
    kind: 'Windows Server · Produção',
    level: 'green',
    icon: Server,
    summary: 'De Windows Server 2012 R2 para 2022: transferência dos papéis FSMO e migração do SYSVOL para DFSR.',
    tags: ['Windows Server', 'AD'],
    status: 'em breve',
  },
  {
    slug: 'trust-ad-entre-florestas',
    title: 'Trust entre florestas AD',
    kind: 'Active Directory · Produção',
    level: 'green',
    icon: Link,
    summary: 'Relação de confiança bidirecional entre duas florestas Active Directory, preparada para expansão ao Azure.',
    tags: ['AD', 'DNS'],
    status: 'em breve',
  },
  {
    slug: 'backup-3-2-1-systemd',
    title: 'Backup 3-2-1 com systemd',
    kind: 'Linux · Produção',
    level: 'green',
    icon: Archive,
    summary: 'Rotinas de backup em shell agendadas com systemd timers, em transição para Ansible.',
    tags: ['Linux', 'systemd', 'Ansible'],
    status: 'em breve',
  },
  {
    slug: 'wireguard-ansible',
    title: 'VPN WireGuard automatizada',
    kind: 'Redes · Lab',
    level: 'orange',
    icon: Lock,
    summary: 'VPN com WireGuard configurada à mão e depois convertida em playbook Ansible.',
    tags: ['WireGuard', 'Ansible'],
    status: 'em breve',
  },
  {
    slug: 'firewall-unifi-vs-fortigate',
    title: 'Firewall: UniFi vs FortiGate',
    kind: 'Segurança · Avaliação',
    level: 'green',
    icon: Shield,
    summary: 'Avaliação de independência do firewall, comparando as duas opções com análise de custo.',
    tags: ['Redes', 'Fortinet'],
    status: 'em breve',
  },
  {
    slug: 'troubleshooting-na-mao',
    title: 'Troubleshooting na mão',
    kind: 'Suporte · Dia a dia',
    level: 'green',
    icon: Bug,
    summary: 'Diagnósticos do dia a dia feitos manualmente, passo a passo: do sintoma à causa raiz.',
    tags: ['Windows', 'Linux'],
    status: 'em breve',
  },
  {
    slug: 'este-portfolio',
    title: 'Este portfólio',
    kind: 'Web · CI/CD',
    level: 'purple',
    icon: Code,
    summary: 'Vite + React + TypeScript, deploy automatizado com GitHub Actions, Lighthouse CI e gitleaks.',
    tags: ['React', 'GitHub Actions'],
    status: 'em construção',
  },
]
