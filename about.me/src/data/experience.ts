// Dados da seção Experiência. Edite aqui: o layout lê destes arquivos.
// REGRA (CLAUDE.md): organização atual genérica até confirmar com o IDSM o que pode ser divulgado.

export type Job = {
  period: string
  role: string
  org: string
  description: string
  current?: boolean // LED verde aceso no emprego atual
}

export const JOBS: Job[] = [
  {
    period: '2024 – atual',
    role: 'Analista de Infraestrutura de TI',
    org: 'Organização do terceiro setor',
    description:
      'Responsável pela infraestrutura on-premises: AD/GPO, DNS/DHCP, WSUS, file server, cerca de 30 VMs em 4 hosts VMware ESXi, servidores Linux, backup e monitoramento com Zabbix e Grafana. Lidero uma sub-equipe.',
    current: true,
  },
  {
    period: '2023 – 2024',
    role: 'Analista de Infraestrutura (PJ/MEI)',
    org: 'Organização do terceiro setor',
    description: 'Prestação de serviços de infraestrutura de TI para a organização, como pessoa jurídica.',
  },
  {
    period: '2021 – 2022',
    role: 'Estagiário de Infraestrutura',
    org: 'Organização do terceiro setor',
    description: 'Apoio às rotinas de infraestrutura e suporte técnico.',
  },
  {
    period: '2019 – 2021',
    role: 'Jovem Aprendiz e Estagiário de TI',
    org: 'Login Informática',
    description: 'Atuação no setor de sistemas, implementando melhorias na aplicação da empresa.',
  },
  {
    period: '2018',
    role: 'Estágio curricular',
    org: 'Prefeitura de Santo Amaro · Secretaria de Educação',
    description: 'Manutenção de computadores, configuração de redes e suporte técnico.',
  },
]

export const EDUCATION = [
  { period: '2026', title: 'Bacharelado em Sistemas de Informação', org: 'Iniciado na UNEB, concluído na UNIJORGE' },
  { period: '2014 – 2018', title: 'Técnico em Informática (integrado ao ensino médio)', org: 'IFBA · Campus Santo Amaro' },
]

// Certificações. Para mostrar o badge oficial (ex.: baixado do Credly):
//   1. salve a imagem em about.me/public/badges/  (ex.: nse1.png)
//   2. preencha badge: 'badges/nse1.png'
//   3. (opcional) verifyUrl: link público de verificação da credencial
// Sem badge, aparece um escudo pixel no lugar.
export type Certification = { name: string; issuer: string; badge?: string; verifyUrl?: string }

export const CERTIFICATIONS: Certification[] = [
  { name: 'NSE 1 · Network Security Associate', issuer: 'Fortinet' },
  { name: 'NSE 2 · Network Security Associate', issuer: 'Fortinet' },
  { name: 'NSE 3 · Network Security Associate', issuer: 'Fortinet' },
  // Emblemas (badges de curso) da Cisco Networking Academy
  { name: 'Introdução à Cibersegurança', issuer: 'Cisco Networking Academy' },
  { name: 'Introdução à IoT e à Transformação Digital', issuer: 'Cisco Networking Academy' },
]

export const LANGUAGES = ['Português: nativo', 'Inglês: intermediário (leitura técnica)']

export const EVENTS = [
  {
    period: '2017',
    title: 'Palestrante · XII Seminário Jogos Eletrônicos, Educação e Comunicação',
    detail: 'Salvador-BA · apresentação do jogo educativo "Hélio e os Alcanos"',
  },
  {
    period: '2017',
    title: 'Participante · ERBASE (XVII Escola Regional de Computação BA-AL-SE)',
    detail: 'Feira de Santana-BA',
  },
  {
    period: '2014 – 2016',
    title: 'Palestrante · Semana Nacional de Ciência e Tecnologia (SNCT)',
    detail: 'IFBA · palestras de divulgação científica em três edições',
  },
]
