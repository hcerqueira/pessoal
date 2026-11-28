import type { ComponentType, SVGProps } from 'react'
import { Archive, Bug, Code, Link, Lock, Script, Server, Shield } from 'pixelarticons/react'

// Case studies (candidatos do CLAUDE.md), apresentados como cartas de jogo.
// slug:   futuro endereço da página do case (/projetos/<slug>)
// kind:   "tipo" da carta (linha abaixo da arte)
// level:  cor da carta, mesma lógica das skills → green = produção, orange = lab/TCC, purple = em construção
// icon:   arte da carta (ícones em node_modules/pixelarticons/svg/)
// status: selo no canto da carta
// difficulty: estrelas de dificuldade (1–5) — valores provisórios, ajustar com o Henrique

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
  difficulty: number
}

export const PROJECTS: Project[] = [
  // TCC em primeiro: é o projeto de automação mais completo
  {
    slug: 'tcc-ansible-vs-manual',
    difficulty: 4,
    title: 'TCC: Ansible vs deploy manual',
    kind: 'Automação · TCC',
    level: 'orange',
    icon: Script,
    summary: 'Stack LAMP com deploy manual vs. Ansible com apoio de IA, em 3 VMs Ubuntu 22.04: tempo, confiabilidade, reprodutibilidade e idempotência.',
    tags: ['Ansible', 'Ubuntu', 'MySQL 8.0'],
    status: 'em breve',
  },
  {
    slug: 'migracao-dc-2012r2-2022',
    difficulty: 4,
    title: 'Migração de controladores de domínio',
    kind: 'Windows Server · Produção',
    level: 'green',
    icon: Server,
    summary: 'Saída do Windows Server 2012 R2: novos DCs, transferência dos 5 papéis FSMO, SYSVOL replicado via DFSR e plano em fases até o nível funcional 2016.',
    tags: ['Windows Server', 'AD'],
    status: 'em breve',
  },
  {
    slug: 'trust-ad-entre-dominios',
    difficulty: 5,
    title: 'Trust AD entre domínios',
    kind: 'Active Directory · Produção',
    level: 'green',
    icon: Link,
    summary: 'External trust bidirecional entre dois domínios AD, com DNS via conditional forwarders e login validado nos dois sentidos. Próximo: DC réplica no Azure.',
    tags: ['AD', 'DNS', 'Azure'],
    status: 'em breve',
  },
  {
    slug: 'backup-3-2-1-systemd',
    difficulty: 3,
    title: 'Backup 3-2-1 com systemd',
    kind: 'Linux · Produção',
    level: 'green',
    icon: Archive,
    summary: 'Backups 3-2-1 com scripts shell e systemd timers, com log e notificação por e-mail ao final. Em transição para Ansible.',
    tags: ['Linux', 'systemd', 'Ansible'],
    status: 'em breve',
  },
  {
    slug: 'wireguard-ansible',
    difficulty: 3,
    title: 'VPN WireGuard',
    kind: 'Redes · Produção',
    level: 'green',
    icon: Lock,
    summary: 'Servidor WireGuard funcional, diagnosticado em camadas (porta, tcpdump, handshake, UFW). Próximo: playbooks Ansible e acesso fora de banda.',
    tags: ['WireGuard', 'UFW', 'Ansible'],
    status: 'em breve',
  },
  {
    slug: 'firewall-unifi-vs-fortigate',
    difficulty: 3,
    title: 'Independência de firewall',
    kind: 'Redes · Avaliação',
    level: 'green',
    icon: Shield,
    summary: 'Avaliação para deixar de depender do firewall de um parceiro: VLANs próprias, monitoramento, controle e alta disponibilidade, com análise de custo.',
    tags: ['UniFi', 'VLAN', 'Fortinet'],
    status: 'em breve',
  },
  {
    slug: 'troubleshooting-na-mao',
    difficulty: 3,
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
    difficulty: 3,
    title: 'Este portfólio',
    kind: 'Web · CI/CD',
    level: 'purple',
    icon: Code,
    summary: 'Vite + React + TypeScript, deploy automatizado com GitHub Actions, Lighthouse CI e gitleaks.',
    tags: ['React', 'GitHub Actions'],
    status: 'em construção',
  },
]
