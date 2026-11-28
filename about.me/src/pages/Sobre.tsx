import Section from '../components/Section'
import { Cmd, Comment, Cursor, Entry, Out, Terminal } from '../components/Terminal'

// Itens do "ls ~/agora": o que estou fazendo/estudando no momento (atualizar de tempos em tempos)
const NOW = [
  'migrando rotinas de backup (shell + systemd) para Ansible',
  'estudando Terraform e Azure',
  'escrevendo os case studies deste site',
]

// Prévia dos case studies (por enquanto todos levam à seção Projetos)
const PROJECTS = ['tcc-ansible-vs-manual/', 'migracao-dc-2012r2-2022/', 'trust-ad-entre-dominios/', 'backup-3-2-1-systemd/']

// Sobre em formato de sessão de terminal: resumo + "atalhos" para o resto do site
function Sobre() {
  return (
    <Section id="sobre" title="Sobre">
      <Terminal window="sobre">
        <Cmd>whoami</Cmd>
        <Out>
          <p>
            <strong>Henrique Cerqueira</strong> · analista de infraestrutura de TI
            <br />
            certificações: Fortinet NSE 1, 2 e 3
          </p>
        </Out>

        <Cmd>cat sobre.txt</Cmd>
        <Out>
          <p>
            Cuido da infraestrutura de TI do IDSM, organização do terceiro setor que engloba o NEOJIBA, a FABAM e o
            MUSIÁ: Active Directory e GPOs, cerca de 30 VMs em 4 hosts VMware ESXi, servidores Linux, backup e monitoramento
            com Zabbix e Grafana. Também lidero uma sub-equipe.
          </p>
          <p>
            Sou de Santo Amaro, no Recôncavo Baiano, terra de Caetano e Bethânia, onde me formei técnico em
            informática pelo IFBA. Sou formado em Sistemas de Informação e trabalho com TI desde 2018.
          </p>
          <p>
            Meu foco agora é transformar o que faço no dia a dia em código: automação com Ansible, infraestrutura como
            código com Terraform e, depois, cloud. O caminho é DevOps; o destino, arquitetura de infraestrutura e
            cloud.
          </p>
        </Out>

        <Cmd>cat freela.txt</Cmd>
        <Out>
          <p>Também presto serviços como freelancer, via PJ.</p>
        </Out>

        <Cmd>ls ~/agora</Cmd>
        <Out>
          <ul className="terminal__list">
            {NOW.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Out>

        <Cmd>ls ~/projetos</Cmd>
        <Out>
          <div className="terminal__ls">
            {PROJECTS.map((p) => (
              <Entry key={p} to="projetos">
                {p}
              </Entry>
            ))}
          </div>
          <Comment>case studies: contexto, decisão, implementação e resultado</Comment>
        </Out>

        <Cmd>ls ~/</Cmd>
        <Out>
          <nav className="terminal__ls" aria-label="Seções do site">
            <Entry to="projetos">projetos/</Entry>
            <Entry to="skills">skills/</Entry>
            <Entry to="experiencia">experiencia/</Entry>
            <Entry to="escrita">escrita/</Entry>
            <Entry to="contato">contato.txt</Entry>
          </nav>
          <Comment>clique para abrir · ou role a página</Comment>
        </Out>

        <Cursor />
      </Terminal>
    </Section>
  )
}

export default Sobre
