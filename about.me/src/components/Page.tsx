import { useEffect, type ReactNode } from 'react'

type PageProps = {
  title: string
  children?: ReactNode
}

// Molde de página: título + conteúdo. Também atualiza o título da aba do navegador.
function Page({ title, children }: PageProps) {
  useEffect(() => {
    document.title = `${title} · hcerqueira`
  }, [title])

  return (
    <article className="page">
      <h1>{title}</h1>
      {children}
    </article>
  )
}

export default Page
