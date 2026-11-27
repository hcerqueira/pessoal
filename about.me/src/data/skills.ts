// Skills por NÍVEL DE EVIDÊNCIA (CLAUDE.md), sem porcentagem.
// Cada nível usa uma cor da paleta: verde = em produção, laranja = prática, roxo = estudando.

export type SkillLevel = 'green' | 'orange' | 'purple'

export const SKILL_GROUPS: { level: SkillLevel; title: string; hint: string; items: string[] }[] = [
  {
    level: 'green',
    title: 'em produção',
    hint: 'uso no dia a dia, em ambiente real',
    items: ['AD / GPO', 'DNS / DHCP', 'WSUS', 'File Server', 'VMware ESXi', 'Linux', 'Backup (shell + systemd)', 'Zabbix', 'Grafana'],
  },
  {
    level: 'orange',
    title: 'prática',
    hint: 'lab e TCC',
    items: ['Ansible', 'WireGuard', 'iptables / UFW'],
  },
  {
    level: 'purple',
    title: 'estudando',
    hint: 'em aprendizado agora',
    items: ['Terraform', 'Docker', 'Kubernetes', 'Azure', 'GCP', 'n8n'],
  },
]
