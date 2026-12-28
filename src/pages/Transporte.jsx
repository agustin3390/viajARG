import { useState } from 'react'
import useApi from '../features/api/useApi'
import useUbicacion from '../features/ubicacion/useUbicacion'
import styles from '../features/lugares/Lugares.module.css'
import BuscadorVuelos from '../features/vuelos/BuscadorVuelos'
import Viaje from '../features/transporte/Viaje'
import PasajesMicro from '../features/transporte/PasajesMicro'

const modos = { colectivo: 'Colectivo', metro: 'Metro', tren: 'Tren' }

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

function Transporte() {
    const [modo, setModo] = useState('colectivo')
    const [buscar, setBuscar] = useState(false)
    const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

    function elegirModo(valor) {
        if (valor === modo) return
        setModo(valor)
        setBuscar(false)
    }

    function buscarLineas() {
        setBuscar(true)
        pedirUbicacion()
    }

    return (
        <main className={styles.pagina}>
            <h1>Transporte</h1>
            <div className={styles.rubros}>
                {Object.entries(modos).map(([valor, texto]) => (
                    <button key={valor} type="button" className={styles.rubro}
                        aria-pressed={modo === valor} onClick={() => elegirModo(valor)}>
                        {texto}
                    </button>
                ))}
            </div>
            <button type="button" className={styles.principal} onClick={buscarLineas} disabled={cargando}>
                {cargando ? 'Buscando…' : 'Ver líneas cerca de mí'}
            </button>
            {error && <p role="alert">{error}</p>}
            {buscar && !cargando && !error && ubicacion && (
                <Lineas modo={modo} ubicacion={ubicacion} />
            )}
            <Viaje modo={modo} />
            <PasajesMicro />
            <BuscadorVuelos />
            <p className={styles.detalle}>Datos de líneas © colaboradores de OpenStreetMap</p>
        </main>
    )
}

export default Transporte