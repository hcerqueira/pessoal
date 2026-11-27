import { useEffect, useState } from 'react'

// "Scroll spy": descobre qual seção está no meio da tela enquanto a pessoa rola.
// Usa IntersectionObserver (o navegador avisa quando um elemento entra numa faixa da tela),
// que é mais leve do que ficar medindo tudo a cada movimento da rolagem.
export function useScrollSpy<T extends string>(ids: readonly T[], enabled: boolean) {
  const [active, setActive] = useState<T | null>(null)

  useEffect(() => {
    if (!enabled) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as T)
        }
      },
      // Faixa fina no meio da tela: a seção que cruza essa faixa é a "ativa"
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids, enabled])

  return enabled ? active : null
}
