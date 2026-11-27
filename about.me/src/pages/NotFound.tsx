import { Link } from 'react-router'
import Page from '../components/Page'

// Qualquer endereço que não existe cai aqui
function NotFound() {
  return (
    <Page title="404">
      <p>
        <code>host unreachable</code>: essa página não existe.
      </p>
      <p>
        <Link to="/">Voltar para o início</Link>
      </p>
    </Page>
  )
}

export default NotFound
