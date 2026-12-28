const servidores = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
]

export default async function consultarOverpass(consulta) {
  for (const url of servidores) {
    try {
      const respuesta = await fetch(url, {
        method: 'POST',
        body: new URLSearchParams({ data: consulta }),
        signal: AbortSignal.timeout(30000),
      })
      if (!respuesta.ok) throw new Error(`respondió ${respuesta.status}`)
      return await respuesta.json()
    } catch (error) {
      console.error(`Falló ${url}:`, error.message)
    }
  }
  throw new Error('Ningún servidor de Overpass respondió')
}