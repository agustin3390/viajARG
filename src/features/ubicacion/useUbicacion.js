import { useContext } from 'react'
import { ContextoUbicacion } from './contexto'

function useUbicacion() {
  return useContext(ContextoUbicacion)
}

export default useUbicacion