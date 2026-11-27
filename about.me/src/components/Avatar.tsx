import { User } from 'pixelarticons/react'
import { PROFILE_PHOTO } from '../profile'
import './Avatar.scss'

// Foto redonda do Início (como no site antigo). Sem foto configurada, mostra um espaço reservado.
function Avatar() {
  return (
    <div className={`avatar${PROFILE_PHOTO ? '' : ' avatar--empty'}`}>
      {PROFILE_PHOTO ? (
        // BASE_URL: o site fica em /pessoal/about.me/, então o caminho precisa desse prefixo
        <img src={`${import.meta.env.BASE_URL}${PROFILE_PHOTO}`} alt="Foto de Henrique Cerqueira" width={240} height={240} />
      ) : (
        <>
          <User className="avatar__icon" aria-hidden="true" />
          <span className="avatar__hint">sua foto aqui</span>
        </>
      )}
    </div>
  )
}

export default Avatar
