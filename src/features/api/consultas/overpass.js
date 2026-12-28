const servidores = [
  'https://overpass.private.coffee/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
]

const ESPERA_RESPALDO = 4000
const LIMITE_TOTAL = 30000

export default function consultarOverpass(consulta) {
  return new Promise((resolve, reject) => {
    const control = new AbortController()
    let siguiente = 0
    let pendientes = 0
    let terminado = false
    let respaldo

    const limite = setTimeout(
      () => terminar(new Error('Overpass tardó demasiado')),
      LIMITE_TOTAL
    )

    function terminar(error, datos) {
      if (terminado) return
      terminado = true
      clearTimeout(limite)
      clearTimeout(respaldo)
      control.abort() // cancela los pedidos que sigan abiertos
      if (error) reject(error)
      else resolve(datos)
    }

    async function probar() {
      clearTimeout(respaldo)
      if (terminado || siguiente >= servidores.length) return

      const url = servidores[siguiente++]
      pendientes++
      respaldo = setTimeout(probar, ESPERA_RESPALDO)

      try {
        const respuesta = await fetch(url, {
          method: 'POST',
          body: new URLSearchParams({ data: consulta }),
          signal: control.signal,
        })
        if (!respuesta.ok) throw new Error(`respondió ${respuesta.status}`)
        const datos = await respuesta.json()
        // Overpass puede responder 200 aunque la consulta haya fallado
        if (datos.remark?.includes('error')) throw new Error(datos.remark)
        terminar(null, datos)
      } catch (error) {
        if (terminado) return
        console.warn(`Falló ${url}:`, error.message)
        pendientes--
        if (siguiente < servidores.length) probar()
        else if (pendientes === 0) terminar(new Error('Ningún servidor de Overpass respondió'))
      }
    }

    probar()
  })
}