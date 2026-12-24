import { useState } from 'react'

function useUbicacion() {
  const [ubicacion, setUbicacion] = useState(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  function pedirUbicacion() {
    if (!navigator.geolocation) {
      setError('Tu navegador no permite obtener la ubicación.')
      return
    }

    setCargando(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        setUbicacion({
          latitud: posicion.coords.latitude,
          longitud: posicion.coords.longitude,
        })
        setCargando(false)
      },
      (fallo) => {
        setError(
          fallo.code === fallo.PERMISSION_DENIED
            ? 'No diste permiso para usar tu ubicación. Podés habilitarlo en el navegador.'
            : 'No pudimos obtener tu ubicación. Probá de nuevo.'
        )
        setCargando(false)
      },
      { timeout: 10000 }
    )
  }

  return { ubicacion, error, cargando, pedirUbicacion }
}

export default useUbicacion