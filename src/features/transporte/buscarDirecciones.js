const guardadas = new Map()

function nombrar(p) {
  const calle = [p.street ?? p.name, p.housenumber].filter(Boolean).join(' ')
  const lugar = p.street && p.name !== p.street ? p.name : null
  return [...new Set([lugar, calle, p.district, p.city ?? p.county].filter(Boolean))].join(', ')
}

async function sugerir(texto, lat, lon, signal) {
  const parametros = new URLSearchParams({ q: texto, limit: 8, bbox: '-73.6,-55.1,-53.6,-21.8' })
  if (lat != null) {
    // solo resultados a unos 20 km
    parametros.set('bbox', `${lon - 0.2},${lat - 0.2},${lon + 0.2},${lat + 0.2}`)
    parametros.set('lat', lat)
    parametros.set('lon', lon)
  }
  const url = `https://photon.komoot.io/api/?${parametros}`
  if (guardadas.has(url)) return guardadas.get(url)

  const respuesta = await fetch(url, { signal })
  if (!respuesta.ok) throw new Error()
  const { features } = await respuesta.json()
  const todas = features
    .filter((f) => f.properties.countrycode === 'AR')
    .map((f) => ({
      texto: nombrar(f.properties),
      punto: { lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1] },
    }))
  const lista = [...new Map(todas.map((o) => [o.texto, o])).values()]
  guardadas.set(url, lista)
  return lista
}

export default sugerir