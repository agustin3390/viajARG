import consultarOverpass from './overpass.js'

// rubro: [filtro de OpenStreetMap, radio en metros]
const rubros = {
  restaurante: {
    todos: ['["amenity"~"^(restaurant|cafe|bar|ice_cream)$"]', 2000],
    cena: ['["amenity"="restaurant"]', 2000],
    cafeteria: ['["amenity"="cafe"]', 2000],
    heladeria: ['["amenity"="ice_cream"]', 3000],
    pizzeria: ['["amenity"~"^(restaurant|fast_food)$"]["cuisine"~"pizza"]', 3000],
    bar: ['["amenity"~"^(bar|pub)$"]', 2000],
  },
  actividad: {
    todos: ['["tourism"~"^(museum|attraction|viewpoint)$"]', 3000],
    museos: ['["tourism"="museum"]', 5000],
    atracciones: ['["tourism"="attraction"]', 5000],
    miradores: ['["tourism"="viewpoint"]', 10000],
  },
  hospedaje: {
    todos: ['["tourism"~"^(hotel|hostel|guest_house|chalet|camp_site)$"]', 5000],
    hotel: ['["tourism"="hotel"]', 3000],
    hostel: ['["tourism"="hostel"]', 5000],
    hostal: ['["tourism"="guest_house"]', 5000],
    cabana: ['["tourism"="chalet"]', 30000],
    camping: ['["tourism"="camp_site"]', 30000],
  },
}

const UN_DIA = 24 * 60 * 60 * 1000

function leerCache(clave) {
  try {
    const guardado = JSON.parse(localStorage.getItem(clave))
    return guardado && Date.now() - guardado.fecha < UN_DIA ? guardado.lugares : null
  } catch {
    return null
  }
}

function guardarCache(clave, lugares) {
  try {
    localStorage.setItem(clave, JSON.stringify({ fecha: Date.now(), lugares }))
  } catch {
    // sin espacio o bloqueado: se sigue sin cache
  }
}

function distancia(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180
  const x = (lon2 - lon1) * rad * Math.cos(((lat1 + lat2) * rad) / 2)
  const y = (lat2 - lat1) * rad
  return Math.round(Math.hypot(x, y) * 6371000)
}

export default async function cercanos(req, res) {
  const { categoria, rubro = 'todos' } = req.query
  const lat = Number(req.query.lat)
  const lon = Number(req.query.lon)
  const elegido = rubros[categoria]?.[rubro]
  if (!elegido || !req.query.lat || !req.query.lon || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    return res.status(400).json({ error: 'Datos de búsqueda incorrectos' })
  }

  const [filtro, radioSugerido] = elegido
  const pedido = Number(req.query.radio)
  const radio = [1000, 3000, 5000, 10000].includes(pedido) ? pedido : radioSugerido

  const clave = `cercanos:v5:${categoria}:${rubro}:${radio}:${lat.toFixed(3)}:${lon.toFixed(3)}`
  const enCache = leerCache(clave)
  if (enCache) return res.json(enCache)

  try {
    const consulta = `[out:json][timeout:25];nwr(around:${radio},${lat},${lon})${filtro}["name"];out center 2000;`
    const { elements } = await consultarOverpass(consulta)

    const lugares = elements
      .filter((e) => !/\bmotel\b/i.test(e.tags.name))
      .map((e) => {
        const latitud = e.center?.lat ?? e.lat
        const longitud = e.center?.lon ?? e.lon
        return {
          id: `${e.type}-${e.id}`,
          nombre: e.tags.name,
          direccion: [e.tags['addr:street'], e.tags['addr:housenumber']].filter(Boolean).join(' '),
          latitud,
          longitud,
          distancia: distancia(lat, lon, latitud, longitud),
          tipo: e.tags.amenity || e.tags.tourism,
          telefono: e.tags.phone || e.tags['contact:phone'],
          horarios: e.tags.opening_hours,
          web: e.tags.website || e.tags['contact:website'],
          commons: e.tags.wikimedia_commons,
          wikidata: e.tags.wikidata,
          wikipedia: e.tags.wikipedia,
        }
      })
      .sort((a, b) => a.distancia - b.distancia)
      .slice(0, 100)
    guardarCache(clave, lugares)
    res.json(lugares)
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'No se pudieron buscar lugares. Probá de nuevo en un momento.' })
  }
}