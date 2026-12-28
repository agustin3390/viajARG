import { useEffect, useState } from 'react'
import cercanos from './consultas/cercanos.js'
import colectivos from './consultas/colectivos.js'
import transporte from './consultas/transporte.js'

const rutas = {
  '/api/cercanos': cercanos,
  '/api/colectivos': colectivos,
  '/api/transporte': transporte,
}

// Imita el pedido y la respuesta de Express para reutilizar las mismas funciones
function consultar(ruta) {
  const { pathname, searchParams } = new URL(ruta, window.location.origin)

  return new Promise((resolve, reject) => {
    let estado = 200
    const res = {
      status(codigo) {
        estado = codigo
        return this
      },
      json(datos) {
        if (estado < 400) resolve(datos)
        else reject(new Error(datos.error))
      },
    }
    rutas[pathname]({ query: Object.fromEntries(searchParams) }, res).catch(reject)
  })
}

function useApi(ruta) {
  const [resultado, setResultado] = useState({ ruta: null, datos: null, error: '' })

  useEffect(() => {
    let vigente = true

    consultar(ruta)
      .then((datos) => vigente && setResultado({ ruta, datos, error: '' }))
      .catch((fallo) => vigente && setResultado({ ruta, datos: null, error: fallo.message }))

    return () => {
      vigente = false
    }
  }, [ruta])

  const cargando = resultado.ruta !== ruta
  return { datos: resultado.datos, error: resultado.error, cargando }
}

export default useApi