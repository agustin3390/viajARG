import consultarOverpass from './overpass.js'

// modo: [tipos de recorrido en OpenStreetMap, radio en metros]
const modos = {
  colectivo: ['bus|trolleybus', 500],
  metro: ['subway|light_rail', 1500],
  tren: ['train', 3000],
}

export default async function transporte(req, res) {
  const modo = modos[req.query.modo]
  const lat = Number(req.query.lat)
  const lon = Number(req.query.lon)
  if (!modo || !req.query.lat || !req.query.lon || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    return res.status(400).json({ error: 'Datos de búsqueda incorrectos' })
  }

  try {
    const [tipos, radio] = modo
    const consulta = `[out:json][timeout:60];rel(around:${radio},${lat},${lon})["route"~"^(${tipos})$"];out tags;`
    const { elements } = await consultarOverpass(consulta)

    const lineas = new Map()
    for (const { tags } of elements) {
      const linea = tags.ref ?? tags.name
      if (!linea) continue
      if (!lineas.has(linea)) lineas.set(linea, { linea, destinos: new Set() })
      if (tags.to) lineas.get(linea).destinos.add(tags.to)
    }

    res.json(
      [...lineas.values()]
        .map((l) => ({ linea: l.linea, destinos: [...l.destinos] }))
        .sort((a, b) => a.linea.localeCompare(b.linea, 'es', { numeric: true }))
    )
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'No se pudieron buscar líneas. Probá de nuevo en un momento.' })
  }
}