import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import styles from './Lugares.module.css'
import Colectivos from './Colectivos'

function Resultados({ categoria, ubicacion }) {
  const { datos, error, cargando } = useApi(
    `/api/cercanos?categoria=${categoria}&lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
  )

  if (error) return <p role="alert">{error}</p>
  if (cargando || !datos) return <p>Buscando lugares…</p>
  if (datos.length === 0) return <p>No encontramos lugares cerca.</p>

  return datos.map((lugar) => {
    const ruta = `https://www.google.com/maps/dir/?api=1&destination=${lugar.latitud},${lugar.longitud}`
    const busqueda = `${lugar.nombre} ${lugar.direccion || `${lugar.latitud},${lugar.longitud}`}`
    const resenas = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`

    return (
      <article key={lugar.id} className={styles.tarjeta}>
        <h2 className={styles.nombre}>{lugar.nombre}</h2>
        {lugar.direccion && <p className={styles.detalle}>{lugar.direccion}</p>}
        <p className={styles.acciones}>
          <a className={styles.boton} href={ruta} target="_blank" rel="noreferrer">Cómo llegar</a>
          <a className={styles.boton} href={resenas} target="_blank" rel="noreferrer">Ver reseñas</a>
        </p>
        <Colectivos origen={ubicacion} destino={lugar} />
      </article>
    )
  })
}

function ListaCercanos({ titulo, categoria }) {
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  return (
    <main className={styles.pagina}>
      <h1>{titulo}</h1>
      <button type="button" className={styles.principal} onClick={pedirUbicacion} disabled={cargando}>
        {cargando ? 'Buscando…' : 'Buscar cerca de mí'}
      </button>
      {error && <p role="alert">{error}</p>}
      {ubicacion && <Resultados categoria={categoria} ubicacion={ubicacion} />}
      <p className={styles.detalle}>Datos © colaboradores de OpenStreetMap</p>
    </main>
  )
}

export default ListaCercanos