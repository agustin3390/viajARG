import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function useApi(ruta) {
  const [resultado, setResultado] = useState({ ruta: null, datos: null, error: '' })

  useEffect(() => {
    const control = new AbortController()

    fetch(`${API_URL}${ruta}`, { signal: control.signal })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(
            respuesta.status === 404 ? 'No encontramos ese lugar.' : 'El servidor tuvo un problema.'
          )
        }
        return respuesta.json()
      })
      .then((datos) => setResultado({ ruta, datos, error: '' }))
      .catch((fallo) => {
        if (fallo.name === 'AbortError') return
        const error = fallo instanceof TypeError ? 'No pudimos conectar con la API.' : fallo.message
        setResultado({ ruta, datos: null, error })
      })

    return () => control.abort()
  }, [ruta])

  const cargando = resultado.ruta !== ruta
  return { datos: resultado.datos, error: resultado.error, cargando }
}

export default useApi