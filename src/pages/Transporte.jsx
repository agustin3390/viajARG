import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import useApi from '../features/api/useApi'
import useUbicacion from '../features/ubicacion/useUbicacion'
import styles from '../features/lugares/Lugares.module.css'
import BuscadorVuelos from '../features/vuelos/BuscadorVuelos'
import Viaje from '../features/transporte/Viaje'
import PasajesMicro from '../features/transporte/PasajesMicro'
import menu from './Transporte.module.css'

const medios = {
    colectivo: { icono: '🚌', titulo: 'Colectivo' },
    metro: { icono: '🚇', titulo: 'Metro' },
    tren: { icono: '🚆', titulo: 'Tren' },
    micro: { icono: '🚍', titulo: 'Micro' },
    avion: { icono: '✈️', titulo: 'Avión' },
}

const urbanos = ['colectivo', 'metro', 'tren']

function Lineas({ modo, ubicacion }) {
    const { datos, error, cargando } = useApi(
        `/api/transporte?modo=${modo}&lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
    )

    if (error) return <p role="alert">{error}</p>
    if (cargando || !datos) return <p>Buscando líneas…</p>
    if (datos.length === 0) return <p>No encontramos líneas de este tipo cerca.</p>

    return (
        <ul className={styles.lineas}>
            {datos.map((l) => (
                <li key={l.linea}>
                    <span className={styles.linea}>{l.linea}</span>
                    {l.destinos.length > 0 && ` Hacia ${l.destinos.join(' / ')}`}
                </li>
            ))}
        </ul>
    )
}

function Urbano({ modo }) {
    const [buscar, setBuscar] = useState(false)
    const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

    function buscarLineas() {
        setBuscar(true)
        pedirUbicacion()
    }

    return (
        <>
            <button type="button" className={styles.principal} onClick={buscarLineas} disabled={cargando}>
                {cargando ? 'Buscando…' : 'Ver líneas cerca de mí'}
            </button>
            {error && <p role="alert">{error}</p>}
            {buscar && !cargando && !error && ubicacion && (
                <Lineas modo={modo} ubicacion={ubicacion} />
            )}
            <Viaje modo={modo} />
            <p className={styles.detalle}>Datos de líneas © colaboradores de OpenStreetMap</p>
        </>
    )
}

function Transporte() {
    const [parametros] = useSearchParams()
    const pedido = parametros.get('medio') ?? ''
    const medio = Object.hasOwn(medios, pedido) ? pedido : null

    return (
        <main className={styles.pagina}>
            <h1>{medio ? medios[medio].titulo : 'Transporte'}</h1>

            {medio ? (
                <p><Link to="/transporte">← Todos los transportes</Link></p>
            ) : (
                <div className={menu.grilla}>
                    {Object.entries(medios).map(([valor, { icono, titulo }]) => (
                        <Link key={valor} to={`/transporte?medio=${valor}`} className={menu.tarjeta}>
                            <span className={menu.icono} aria-hidden="true">{icono}</span>
                            <strong>{titulo}</strong>
                        </Link>
                    ))}
                </div>
            )}

            {urbanos.includes(medio) && <Urbano key={medio} modo={medio} />}
            {medio === 'micro' && <PasajesMicro />}
            {medio === 'avion' && <BuscadorVuelos />}
        </main>
    )
}

export default Transporte