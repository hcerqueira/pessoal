// Árvore de habilidades (skill tree de RPG), por NÍVEL DE EVIDÊNCIA (CLAUDE.md), sem porcentagem.
// Três "ramos", da esquerda para a direita, contam a trajetória:
//   on-prem (desbloqueado) → automação (em progresso) → cloud/devops (bloqueado: estudando)
// evidence: o que aparece ao clicar no nó. Só fatos; nada de exagero.

export type SkillState = 'unlocked' | 'progress' | 'locked'

// state (opcional): estado próprio da skill, diferente do ramo (ex.: Azure desbloqueado dentro de Cloud)
export type Skill = { name: string; evidence: string; state?: SkillState }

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
      { name: 'AD / GPO', evidence: 'Uso diário: gestão de identidade e acesso, usuários, grupos e privilégios. Base da migração de DCs e do trust entre domínios.' },
      { name: 'Windows Server', evidence: 'Administração de Windows Server 2016, 2019 e 2022 em produção.' },
      { name: 'DNS / DHCP', evidence: 'Uso diário na infraestrutura de rede da organização.' },
      { name: 'WSUS', evidence: 'Gerenciamento de atualizações Windows em produção.' },
      { name: 'File Server / SMB', evidence: 'Servidor de arquivos e compartilhamentos em produção.' },
      { name: 'VMware ESXi', evidence: 'Cerca de 30 VMs (Windows Server e Linux) em 4 hosts ESXi, numa estrutura multiunidades.' },
      { name: 'Linux', evidence: 'Administração de servidores Linux em produção: serviços, SSH, systemd.' },
      { name: 'Shell (Bash)', evidence: 'Scripts de backup e manutenção em produção, agendados com systemd.' },
      { name: 'Backup 3-2-1', evidence: 'Backups automatizados (shell + systemd timers), com log e notificação por e-mail.' },
      { name: 'Redes (VLAN / VPN)', evidence: 'Endereçamento, VLANs, VPN, switching, roteamento e troubleshooting em ambiente multiunidades.' },
      { name: 'WireGuard', evidence: 'Servidor VPN funcional, com diagnóstico em camadas (tcpdump, wg show, UFW). Conversão para Ansible em andamento.' },
      { name: 'UniFi (USG / WLAN)', evidence: 'Firewall Ubiquiti USG e redes WLAN configuradas no UniFi Controller, em produção. Base da avaliação de independência de firewall.' },
      { name: 'Zabbix / Grafana', evidence: 'Monitoramento da infraestrutura em produção.' },
      { name: 'ITIL / LGPD', evidence: 'Boas práticas ITIL e políticas de segurança da informação e proteção de dados aplicadas no dia a dia.' },
    ],
  },
  {
    state: 'progress',
    title: 'Automação',
    label: 'prática',
    color: 'orange',
    skills: [
      { name: 'Ansible', evidence: 'TCC: roles de LAMP, firewall, usuário deployer e MySQL 8.0 em 3 VMs Ubuntu 22.04 (1 controlador + 2 nós). Em andamento: converter o WireGuard e o backup para playbooks.' },
      { name: 'Python', evidence: 'Automação de tarefas administrativas.' },
      { name: 'iptables / UFW', evidence: 'Firewall em servidores Linux.' },
      { name: 'LAMP / Nginx', evidence: 'Apache, MySQL e PHP no TCC; Nginx como servidor web.' },
      { name: 'Bancos de dados', evidence: 'MySQL, PostgreSQL e SQL Server: instalação, backups, restauração e usuários.' },
      { name: 'Hyper-V / Proxmox', evidence: 'Criação e administração de VMs, snapshots e armazenamento.' },
      { name: 'Veeam Backup', evidence: 'Contato inicial.' },
    ],
  },
  {
    state: 'locked',
    title: 'Cloud / DevOps',
    label: 'estudando',
    color: 'purple',
    skills: [
      { name: 'Terraform', evidence: 'Em estudo: infraestrutura como código.' },
      { name: 'Azure', evidence: 'Primeira skill de cloud desbloqueada: DC réplica rodando no Azure, ligado à rede local por VPN site-to-site.', state: 'unlocked' },
      { name: 'Docker', evidence: 'Em estudo: containers.' },
      { name: 'Kubernetes', evidence: 'Em estudo: orquestração de containers.' },
      { name: 'GCP', evidence: 'Em estudo.' },
      { name: 'n8n', evidence: 'Em estudo: automação de fluxos.' },
    ],
  },
]

// Habilidades interpessoais (fora da árvore: não são uma "progressão", valem em todos os ramos).
// Fonte: bloco "Competências" do currículo + fatos da trajetória.
export const SOFT_SKILLS: Skill[] = [
  { name: 'Liderança', evidence: 'Lidero uma sub-equipe e iniciativas de evolução da infraestrutura, como a redundância entre controladores de domínio.' },
  { name: 'Comunicação', evidence: 'Palestrante em três edições da SNCT e no Seminário de Jogos Eletrônicos; suporte diário a usuários de todas as áreas.' },
  { name: 'Resolução de problemas', evidence: 'Suporte de alta complexidade e incidentes críticos, com diagnóstico em camadas (ex.: VPN WireGuard).' },
  { name: 'Documentação técnica', evidence: 'Inventário da infraestrutura, convenção de nomes de servidores e planos de migração em fases.' },
  { name: 'Trabalho em equipe', evidence: 'Atuação conjunta com a equipe de TI em uma estrutura multiunidades.' },
  { name: 'Melhoria contínua', evidence: 'Padronizei backups e manutenção com automação, reduzindo trabalho manual e aumentando a rastreabilidade.' },
]

// Fora da árvore (para não poluir), mas no currículo: aparecem numa linha discreta abaixo da legenda
export const ALSO_USE = {
  tools: ['Git / GitHub', 'Microsoft 365 Admin', 'Google Workspace Admin', 'CFTV (D-Guard)', 'VS Code', 'PuTTY', 'Remmina'],
  languages: ['Java', 'C#', '.NET', 'HTML', 'SQL', 'YAML', 'Next.js'],
}
