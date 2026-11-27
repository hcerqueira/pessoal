// Árvore de habilidades (skill tree de RPG), por NÍVEL DE EVIDÊNCIA (CLAUDE.md), sem porcentagem.
// Três "ramos", da esquerda para a direita, contam a trajetória:
//   on-prem (desbloqueado) → automação (em progresso) → cloud/devops (bloqueado: estudando)
// evidence: o que aparece ao clicar no nó. Só fatos; nada de exagero.

export type SkillState = 'unlocked' | 'progress' | 'locked'

export type Skill = { name: string; evidence: string }

export type SkillBranch = {
  state: SkillState
  title: string
  label: string // texto do selo
  color: 'green' | 'orange' | 'purple'
  skills: Skill[]
}

export const SKILL_TREE: SkillBranch[] = [
  {
    state: 'unlocked',
    title: 'On-prem',
    label: 'em produção',
    color: 'green',
    skills: [
      { name: 'AD / GPO', evidence: 'Uso diário. Usado na migração de DCs (2012 R2 → 2022) e no trust entre florestas.' },
      { name: 'DNS / DHCP', evidence: 'Uso diário na infraestrutura de rede da organização.' },
      { name: 'WSUS', evidence: 'Gerenciamento de atualizações Windows em produção.' },
      { name: 'File Server', evidence: 'Servidor de arquivos em produção.' },
      { name: 'VMware ESXi', evidence: 'Cerca de 30 VMs em 4 hosts ESXi.' },
      { name: 'Linux', evidence: 'Servidores Linux em produção e rotinas de backup.' },
      { name: 'Backup (systemd)', evidence: 'Backup 3-2-1 com scripts shell e systemd timers.' },
      { name: 'Zabbix / Grafana', evidence: 'Monitoramento da infraestrutura em produção.' },
    ],
  },
  {
    state: 'progress',
    title: 'Automação',
    label: 'prática',
    color: 'orange',
    skills: [
      { name: 'Ansible', evidence: 'TCC: deploy de stack LAMP em 3 VMs Ubuntu 22.04. Também usado na VPN WireGuard.' },
      { name: 'WireGuard', evidence: 'VPN montada em lab e depois convertida em playbook Ansible.' },
      { name: 'iptables / UFW', evidence: 'Regras de firewall em lab.' },
    ],
  },
  {
    state: 'locked',
    title: 'Cloud / DevOps',
    label: 'estudando',
    color: 'purple',
    skills: [
      { name: 'Terraform', evidence: 'Em estudo: infraestrutura como código.' },
      { name: 'Docker', evidence: 'Em estudo: containers.' },
      { name: 'Kubernetes', evidence: 'Em estudo: orquestração de containers.' },
      { name: 'Azure', evidence: 'Em estudo. Plano: estender o Active Directory para o Azure.' },
      { name: 'GCP', evidence: 'Em estudo.' },
      { name: 'n8n', evidence: 'Em estudo: automação de fluxos.' },
    ],
  },
]
