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

const puntos = (t) =>
  (t.wikidata || t.wikipedia ? 3 : 0) +
  (t.website || t['contact:website'] ? 1 : 0) +
  (t.phone || t['contact:phone'] ? 1 : 0) +
  (t.opening_hours ? 1 : 0)

export default async function cercanos(req, res) {
  const { categoria, rubro = 'todos' } = req.query
  const lat = Number(req.query.lat)
  const lon = Number(req.query.lon)
  const elegido = rubros[categoria]?.[rubro]
  if (!elegido || !req.query.lat || !req.query.lon || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    return res.status(400).json({ error: 'Datos de búsqueda incorrectos' })
  }

  try {
    const [filtro, radio] = elegido
    const consulta = `[out:json][timeout:25];nwr(around:${radio},${lat},${lon})${filtro}["name"];out center;`
    const { elements } = await consultarOverpass(consulta)

    const lugares = elements
      .sort((a, b) => puntos(b.tags) - puntos(a.tags))
      .slice(0, 20)
      .map((e) => ({
        id: `${e.type}-${e.id}`,
        nombre: e.tags.name,
        direccion: [e.tags['addr:street'], e.tags['addr:housenumber']].filter(Boolean).join(' '),
        latitud: e.center?.lat ?? e.lat,
        longitud: e.center?.lon ?? e.lon,
      }))
    res.json(lugares)
  } catch (error) {
    console.error(error)
    res.status(502).json({ error: 'No se pudieron buscar lugares. Probá de nuevo en un momento.' })
  }
}