import { useEffect, useState } from 'react'
import consultarOverpass from '../features/api/consultas/overpass'
import useUbicacion from '../features/ubicacion/useUbicacion'
import styles from '../features/lugares/Lugares.module.css'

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
                        telefono: e.tags.phone ?? e.tags['contact:phone'],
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

    return lugares.map((l) => (
        <article key={l.id} className={styles.tarjeta}>
            <h2 className={styles.nombre}>{l.nombre}</h2>
            <p className={styles.detalle}>{[l.direccion, `${l.distancia} m`].filter(Boolean).join(' · ')}</p>
            <p className={styles.acciones}>
                <a className={styles.boton} target="_blank" rel="noreferrer"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${l.latitud},${l.longitud}`}>
                    Cómo llegar
                </a>
                {l.telefono && <a className={styles.boton} href={`tel:${l.telefono.split(';')[0]}`}>Llamar</a>}
            </p>
        </article>
    ))
}

function Emergencias() {
    const [tipo, setTipo] = useState('farmacia')
    const [buscar, setBuscar] = useState(false)
    const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

    return (
        <main className={styles.pagina}>
            <h1>Emergencias</h1>

            <div className={styles.acciones}>
                {Object.entries(telefonos).map(([numero, texto]) => (
                    <a key={numero} className={styles.boton} href={`tel:${numero}`}>📞 {numero} {texto}</a>
                ))}
            </div>

            <div className={styles.rubros}>
                {Object.entries(tipos).map(([valor, { texto }]) => (
                    <button key={valor} type="button" className={styles.rubro} aria-pressed={tipo === valor}
                        onClick={() => { setTipo(valor); setBuscar(false) }}>
                        {texto}
                    </button>
                ))}
            </div>

            <button type="button" className={styles.principal} disabled={cargando}
                onClick={() => { setBuscar(true); pedirUbicacion() }}>
                {cargando ? 'Buscando…' : 'Buscar cerca de mí'}
            </button>
            {error && <p role="alert">{error}</p>}
            {buscar && !cargando && !error && ubicacion && (
                <Cercanos key={`${tipo}-${ubicacion.latitud}-${ubicacion.longitud}`}
                    tipo={tipo} lat={ubicacion.latitud} lon={ubicacion.longitud} />
            )}
            <p className={styles.detalle}>Datos © colaboradores de OpenStreetMap. Teléfonos de Argentina.</p>
        </main>
    )
}

export default Emergencias