import type { ComponentType, SVGProps } from 'react'
import { Eye, Fire, Lock, Shield, Wifi } from 'pixelarticons/react'

// Dados da seção Experiência. Edite aqui: o layout lê destes arquivos.
// Nomes das instituições liberados pelo Henrique (2026-11-27). Dados técnicos (domínios, IPs, hostnames) continuam genéricos.

export type Job = {
  period: string
  role: string
  org: string
  description: string
  level: number // estrelas (1–5): nível de responsabilidade, mostra a evolução na carreira
  current?: boolean // LED verde aceso no emprego atual
}

// Fonte: currículo de 2026-07 (CV___Carlos_Henrique). Do mais recente para o mais antigo.
export const JOBS: Job[] = [
  {
    period: '2024 – atual',
    role: 'Analista de TI / Infraestrutura',
    level: 5,
    org: 'IDSM (NEOJIBA, FABAM e MUSIÁ)', // o IDSM engloba as demais
    description:
      'Responsável pela infraestrutura de TI de uma estrutura multiunidades: cerca de 30 VMs em 4 hosts VMware ESXi (Windows Server e Linux), redes, serviços críticos, Active Directory/GPO, segurança da informação e boas práticas ITIL. Lidero a evolução do ambiente, como a redundância entre controladores de domínio, e padronizei backups e manutenção com automação (shell + systemd, em transição para Ansible), reduzindo trabalho manual e aumentando a rastreabilidade.',
    current: true,
  },
  {
    // CONFIRMAR o período exato com o Henrique (depois do PJ, antes de subir para analista)
    period: '2024',
    role: 'Assistente de TI (CLT)',
    level: 4,
    org: 'IDSM (NEOJIBA)',
    description: 'Contratação CLT após o período como PJ, mantendo a infraestrutura do NEOJIBA, até a promoção a analista.',
  },
  {
    period: '2023 – 2024',
    role: 'Analista de Infraestrutura (PJ/MEI)',
    level: 3,
    org: 'IDSM (NEOJIBA)',
    description: 'Prestação de serviços como analista de infraestrutura na mesma organização em que fui estagiário.',
  },
  {
    period: '2021 – 2022',
    role: 'Estagiário de Infraestrutura',
    level: 3,
    org: 'IDSM (NEOJIBA)',
    description:
      'Responsabilidades equivalentes às de um analista: suporte e manutenção de servidores e data center, criação de usuários e gestão de grupos e privilégios no AD, implantação de servidores e suporte aos usuários.',
  },
  {
    period: '2020 – 2021',
    role: 'Estagiário de TI',
    level: 2,
    org: 'Login Informática',
    description: 'Transição para infraestrutura: configuração de máquinas, endereçamento de rede e suporte interno aos usuários.',
  },
  {
    period: '2019 – 2020',
    role: 'Jovem Aprendiz',
    level: 1,
    org: 'Login Informática',
    description: 'Setor de sistemas: desenvolvimento de soluções, testes de aplicações e suporte técnico.',
  },
  {
    period: 'ago – set 2018',
    role: 'Estágio curricular',
    level: 1,
    org: 'Prefeitura de Santo Amaro · Secretaria de Educação',
    description: 'Manutenção de computadores, configuração de redes e suporte técnico.',
  },
]

// Próximo nível da barra de XP (bloco trancado no fim): o objetivo de carreira
export const NEXT_LEVEL = {
  title: 'Cloud / DevOps',
  description:
    'Próximo nível: infraestrutura como código e cloud. Estudando Terraform, Docker e Kubernetes; o primeiro DC no Azure já está rodando.',
}

export type Education = { period: string; title: string; org: string; detail?: string }

export const EDUCATION: Education[] = [
  {
    period: '2019 – 2026',
    title: 'Bacharelado em Sistemas de Informação',
    org: 'UNEB (2019–2025) e UNIJORGE (2025–2026)',
    detail:
      'TCC: Infraestrutura como código para ambientes Linux: estudo comparativo entre Ansible com apoio de IA e deploy manual',
  },
  {
    period: '2014 – 2018',
    title: 'Técnico em Informática (integrado ao ensino médio)',
    org: 'IFBA · Campus Santo Amaro',
  },
]

// Prêmios, eventos e cursos. kind define o ícone: award = troféu, talk = microfone,
// attendee = fone (participante), course = livro
export type HighlightKind = 'award' | 'talk' | 'attendee' | 'course'
export type Highlight = { period: string; title: string; detail: string; kind: HighlightKind }

// Pasta pública com os certificados na íntegra (Google Drive)
export const CERTIFICATES_URL =
  'https://drive.google.com/drive/folders/0BxsDzBM9uETqOVZqT0ZiaEpCbTg?resourcekey=0-FLhN9klDyVnsnKX8zCSWkg&usp=sharing'

export const HIGHLIGHTS: Highlight[] = [
  {
    period: '2017',
    title: 'Melhor Jogo pelo Voto Popular',
    detail:
      'Jogo "Hélio e os Alcanos" na Mostra de Games do XII Seminário de Jogos Eletrônicos, Educação e Comunicação (UNEB)',
    kind: 'award',
  },
  {
    period: '2017',
    title: 'Participante · ERBASE (XVII Escola Regional de Computação BA-AL-SE)',
    detail: 'Feira de Santana-BA',
    kind: 'attendee',
  },
  {
    period: '2014',
    title: '2º lugar · Semana Nacional de Ciência e Tecnologia (SNCT)',
    detail: 'IFBA · Campus Santo Amaro',
    kind: 'award',
  },
  {
    period: '2014 – 2016',
    title: 'Palestrante · Semana Nacional de Ciência e Tecnologia (SNCT)',
    detail: 'IFBA · palestras de divulgação científica em três edições',
    kind: 'talk',
  },
  {
    period: '2014 – 2026',
    title: 'Mais de 40 cursos, treinamentos e eventos',
    detail:
      'Segurança da informação e LGPD, redes e automação (Python, SD-WAN, troubleshooting, workshops da RNP/PoP-BA), cloud, IoT e cibersegurança (Cisco Networking Academy), Active Directory e Windows Server, metodologias ágeis e liderança',
    kind: 'course',
  },
]

// Certificações. Para mostrar o badge oficial (ex.: baixado do Credly):
//   1. salve a imagem em about.me/public/badges/  (ex.: nse1.png)
//   2. preencha badge: 'badges/nse1.png'
//   3. (opcional) verifyUrl: link público de verificação da credencial
// Sem badge, aparece um emblema pixel ÚNICO (ícone + código + cor do emissor), definido em "emblem".
export type Certification = {
  name: string
  issuer: string
  emblem: {
    icon: ComponentType<SVGProps<SVGSVGElement>> // ícone que representa o tema
    code: string // texto curto na faixa do emblema
    brand: 'fortinet' | 'cisco' // cor do emissor
  }
  badge?: string
  verifyUrl?: string
}

export const CERTIFICATIONS: Certification[] = [
  // NSE 1: panorama de ameaças → olho
  { name: 'NSE 1 · Network Security Associate', issuer: 'Fortinet', emblem: { icon: Eye, code: 'NSE 1', brand: 'fortinet' } },
  // NSE 2: soluções de segurança → escudo
  { name: 'NSE 2 · Network Security Associate', issuer: 'Fortinet', emblem: { icon: Shield, code: 'NSE 2', brand: 'fortinet' } },
  // NSE 3: produtos Fortinet (firewall) → fogo
  { name: 'NSE 3 · Network Security Associate', issuer: 'Fortinet', emblem: { icon: Fire, code: 'NSE 3', brand: 'fortinet' } },
  // Emblemas (badges de curso) da Cisco Networking Academy
  {
    name: 'Introdução à Cibersegurança',
    issuer: 'Cisco Networking Academy',
    emblem: { icon: Lock, code: 'CYBER', brand: 'cisco' },
  },
  {
    name: 'Introdução à IoT e à Transformação Digital',
    issuer: 'Cisco Networking Academy',
    emblem: { icon: Wifi, code: 'IoT', brand: 'cisco' },
  },
]

export const LANGUAGES = ['Português: nativo', 'Inglês: intermediário (leitura técnica)']
