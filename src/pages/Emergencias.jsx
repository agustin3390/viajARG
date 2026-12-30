import { useEffect, useState } from 'react'
import consultarOverpass from '../features/api/consultas/overpass'
import useUbicacion from '../features/ubicacion/useUbicacion'
import styles from '../features/lugares/Lugares.module.css'
import { useSearchParams } from 'react-router'
import MenuTarjetas from '../components/MenuTarjetas/MenuTarjetas'
import Foto from '../features/lugares/Foto'
import FichaLugar from '../features/lugares/FichaLugar'

const tipos = {
    farmacia: { texto: 'Farmacias', filtro: '["amenity"="pharmacy"]', nombre: 'Farmacia' },
    hospital: { texto: 'Hospitales', filtro: '["amenity"~"^(hospital|clinic)$"]', nombre: 'Centro de salud' },
    comisaria: { texto: 'Comisarías', filtro: '["amenity"="police"]', nombre: 'Comisaría' },
}

const telefonos = { 911: 'Emergencias', 107: 'Ambulancia', 100: 'Bomberos', 101: 'Policía' }

function metros(lat1, lon1, lat2, lon2) {
    const rad = Math.PI / 180
    const x = (lon2 - lon1) * rad * Math.cos(((lat1 + lat2) * rad) / 2)
    const y = (lat2 - lat1) * rad
    return Math.round(Math.hypot(x, y) * 6371000)
}

function Cercanos({ tipo, lat, lon }) {
    const [lugares, setLugares] = useState(null)
    const [fallo, setFallo] = useState(false)
    const [elegido, setElegido] = useState(null)

    useEffect(() => {
        let vigente = true
        const { filtro, nombre } = tipos[tipo]

        consultarOverpass(`[out:json][timeout:25];nwr(around:5000,${lat},${lon})${filtro};out center;`)
            .then(({ elements }) => {
                const lista = elements.map((e) => {
                    const latitud = e.center?.lat ?? e.lat
                    const longitud = e.center?.lon ?? e.lon
                    return {
                        id: `${e.type}-${e.id}`,
                        nombre: e.tags.name ?? nombre,
                        direccion: [e.tags['addr:street'], e.tags['addr:housenumber']].filter(Boolean).join(' '),
                        tipo: e.tags.amenity,
                        telefono: e.tags.phone ?? e.tags['contact:phone'],
                        horarios: e.tags.opening_hours,
                        web: e.tags.website ?? e.tags['contact:website'],
                        commons: e.tags.wikimedia_commons,
                        wikidata: e.tags.wikidata,
                        wikipedia: e.tags.wikipedia,
                        latitud,
                        longitud,
                        distancia: metros(lat, lon, latitud, longitud),
                    }
                })
                if (vigente) setLugares(lista.sort((a, b) => a.distancia - b.distancia).slice(0, 10))
            })
            .catch(() => vigente && setFallo(true))

        return () => {
            vigente = false
        }
    }, [tipo, lat, lon])

    if (fallo) return <p role="alert">No se pudo buscar. Probá de nuevo.</p>
    if (!lugares) return <p>Buscando…</p>
    if (lugares.length === 0) return <p>No encontramos ninguno a menos de 5 km.</p>

    return (
        <>
            {lugares.map((l) => (
                <button key={l.id} type="button" className={styles.tarjetaFoto} onClick={() => setElegido(l)}>
                    <Foto lugar={l} />
                    <span>
                        <strong className={styles.nombre}>{l.nombre}</strong>
                        <span className={styles.detalle}>
                            {[l.direccion, `${l.distancia} m`].filter(Boolean).join(' · ')}
                        </span>
                        {l.horarios === '24/7' && <span className={styles.detalle}>🟢 Abierto las 24 h</span>}
                    </span>
                </button>
            ))}
            {elegido && (
                <FichaLugar lugar={elegido} categoria="emergencia" origen={{ latitud: lat, longitud: lon }}
                    onCerrar={() => setElegido(null)} />
            )}
        </>
    )
}

const menu = [
    { ruta: '?tipo=farmacia', icono: '💊', titulo: 'Farmacias' },
    { ruta: '?tipo=hospital', icono: '🏥', titulo: 'Hospitales' },
    { ruta: '?tipo=comisaria', icono: '👮', titulo: 'Comisarías' },
    { ruta: '?tipo=telefonos', icono: '📞', titulo: 'Teléfonos' },
]

function Busqueda({ tipo }) {
    const [buscar, setBuscar] = useState(false)
    const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

    return (
        <>
            <button type="button" className={styles.principal} disabled={cargando}
                onClick={() => { setBuscar(true); pedirUbicacion() }}>
                {cargando ? 'Buscando…' : 'Buscar cerca de mí'}
            </button>
            {error && <p role="alert">{error}</p>}
            {buscar && !cargando && !error && ubicacion && (
                <Cercanos key={`${ubicacion.latitud}-${ubicacion.longitud}`}
                    tipo={tipo} lat={ubicacion.latitud} lon={ubicacion.longitud} />
            )}
            <p className={styles.detalle}>Datos © colaboradores de OpenStreetMap</p>
        </>
    )
}

function Emergencias() {
    const [parametros] = useSearchParams()
    const tipo = parametros.get('tipo')
    const elegido = menu.find((o) => o.ruta === `?tipo=${tipo}`)

    return (
        <main className={styles.pagina}>
            <h1>{elegido ? elegido.titulo : 'Emergencias'}</h1>
            {!elegido && <MenuTarjetas opciones={menu} />}
            {tipo === 'telefonos' && (
                <MenuTarjetas opciones={Object.entries(telefonos).map(([numero, texto]) => (
                    { ruta: `tel:${numero}`, icono: '📞', titulo: `${numero} ${texto}` }
                ))} />
            )}
            {elegido && tipo !== 'telefonos' && <Busqueda key={tipo} tipo={tipo} />}
        </main>
    )
}

export default Emergencias