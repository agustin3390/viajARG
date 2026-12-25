import { Link, useParams } from 'react-router'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import styles from './Lugares.module.css'

function DetalleLugar({ base }) {
  const { id } = useParams()
  const { datos: lugar, error: errorApi, cargando: cargandoLugar } = useApi(`/api/lugares/${id}`)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  if (cargandoLugar || errorApi) {
    return (
      <main className={styles.pagina}>
        <p>{cargandoLugar ? 'Cargando…' : errorApi}</p>
        <Link to={base}>Volver a la lista</Link>
      </main>
    )
  }

  const destino = `${lugar.direccion}, ${lugar.barrio}, Buenos Aires, Argentina`
  let urlMapa = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`
  if (ubicacion) {
    urlMapa += `&origin=${ubicacion.latitud},${ubicacion.longitud}`
  }
  const urlColectivo = `${urlMapa}&travelmode=transit`

  return (
    <main className={styles.pagina}>
      <Link to={base}>Volver a la lista</Link>
      <h1>{lugar.nombre}</h1>
      <p>{lugar.tipo} en {lugar.barrio}</p>
      <p>{lugar.direccion}</p>
      {lugar.precio && <p>Precio: {lugar.precio}</p>}
      <p>
        <button type="button" onClick={pedirUbicacion} disabled={cargando}>
          {cargando ? 'Buscando…' : 'Usar mi ubicación'}
        </button>
      </p>
      {ubicacion && <p>Ubicación lista. El recorrido va a salir desde donde estás.</p>}
      {error && <p role="alert">{error}</p>}
      <div className={styles.acciones}>
        <a className={styles.boton} href={urlMapa} target="_blank" rel="noreferrer">
          Cómo llegar
        </a>
        <a className={styles.boton} href={urlColectivo} target="_blank" rel="noreferrer">
          Ir en colectivo
        </a>
      </div>
    </main>
  )
}

export default DetalleLugar