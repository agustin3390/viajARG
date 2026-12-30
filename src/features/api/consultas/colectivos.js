import consultarOverpass from './overpass.js'

// modo: tipos de recorrido, radio de búsqueda y distancia máxima a la parada
const modos = {
  colectivo: ['bus|trolleybus', 800, 900],
  metro: ['subway|light_rail', 1500, 1500],
  tren: ['train', 3000, 3000],
}

function metros(a, b) {
  const rad = Math.PI / 180
  const x = (b.lon - a.lon) * rad * Math.cos(((a.lat + b.lat) / 2) * rad)
  const y = (b.lat - a.lat) * rad
  return Math.round(Math.hypot(x, y) * 6371000)
}

function masCercana(paradas, punto) {
  let mejor = { indice: -1, distancia: Infinity }
  paradas.forEach((p, indice) => {
    const distancia = metros(p, punto)
    if (distancia < mejor.distancia) mejor = { indice, distancia }
  })
  return mejor
}

export async function buscarLineas(origen, destino, modo = 'colectivo') {
  const [tipos, radio, maximo] = modos[modo]
  const consulta = `[out:json][timeout:60];
    rel(around:${radio},${origen.lat},${origen.lon})["route"~"^(${tipos})$"];
    rel._(around:${radio},${destino.lat},${destino.lon});
    out geom;`
  const { elements } = await consultarOverpass(consulta)

  const lineas = new Map()
  for (const ruta of elements) {
    const paradas = ruta.members
      .filter((m) => /^(stop|platform)/.test(m.role))
      .map((m) => (m.type === 'node' ? m : m.geometry?.[0]))
      .filter(Boolean)
    const subida = masCercana(paradas, origen)
    const bajada = masCercana(paradas, destino)
    const hayParadas = subida.distancia <= maximo && bajada.distancia <= maximo
    if (hayParadas && subida.indice >= bajada.indice) continue

    const linea = ruta.tags.ref ?? ruta.tags.name
    const recorrido = ruta.members
      .filter((m) => m.type === 'way' && m.geometry && !/^(stop|platform)/.test(m.role))
      .map((m) => m.geometry.map((p) => [p.lat, p.lon]))

    const nueva = {
      linea,
      caminarSubida: hayParadas ? subida.distancia : null,
      caminarBajada: hayParadas ? bajada.distancia : null,
      paradas: paradas.map((p) => [p.lat, p.lon]),
      subida: hayParadas ? [paradas[subida.indice].lat, paradas[subida.indice].lon] : null,
      bajada: hayParadas ? [paradas[bajada.indice].lat, paradas[bajada.indice].lon] : null,
      recorrido,
    }
    if (!lineas.has(linea) || hayParadas) lineas.set(linea, nueva)
  }
  return [...lineas.values()]
}

const guardadas = new Map()

export default async function colectivos(req, res) {
  const nombres = ['lat', 'lon', 'destLat', 'destLon']
  const [lat, lon, destLat, destLon] = nombres.map((n) => Number(req.query[n]))
  if (nombres.some((n) => !req.query[n]) || ![lat, lon, destLat, destLon].every(Number.isFinite)) {
    return res.status(400).json({ error: 'Faltan coordenadas' })
  }
  const modo = ['metro', 'tren'].includes(req.query.modo) ? req.query.modo : 'colectivo'
  const clave = [modo, ...[lat, lon, destLat, destLon].map((n) => n.toFixed(4))].join(':')
  if (guardadas.has(clave)) return res.json(guardadas.get(clave))

  try {
    const lineas = await buscarLineas({ lat, lon }, { lat: destLat, lon: destLon }, modo)
    guardadas.set(clave, lineas)
    res.json(lineas)
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'No se pudieron buscar colectivos' })
  }
}