import { Link, useParams } from 'react-router'
import useApi from '../features/api/useApi'
import useUbicacion from '../features/ubicacion/useUbicacion'
import styles from './Restaurantes.module.css'

function DetalleRestaurante() {
  const { id } = useParams()
  const { datos: restaurante, error: errorApi, cargando: cargandoLugar } = useApi(`/api/lugares/${id}`)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  if (cargandoLugar || errorApi) {
    return (
      <main className={styles.pagina}>
        <p>{cargandoLugar ? 'Cargando…' : errorApi}</p>
        <Link to="/restaurantes">Volver a la lista</Link>
      </main>
    )
  }

  const destino = `${restaurante.direccion}, ${restaurante.barrio}, Buenos Aires, Argentina`
  let urlMapa = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`
  if (ubicacion) {
    urlMapa += `&origin=${ubicacion.latitud},${ubicacion.longitud}`
  }

  return (
    <main className={styles.pagina}>
      <Link to="/restaurantes">Volver a la lista</Link>
      <h1>{restaurante.nombre}</h1>
      <p>{restaurante.tipo} en {restaurante.barrio}</p>
      <p>{restaurante.direccion}</p>
      <p>Precio: {restaurante.precio}</p>
      <p>
        <button type="button" onClick={pedirUbicacion} disabled={cargando}>
          {cargando ? 'Buscando…' : 'Usar mi ubicación'}
        </button>
      </p>
      {ubicacion && <p>Ubicación lista. El recorrido va a salir desde donde estás.</p>}
      {error && <p role="alert">{error}</p>}
      <a className={styles.boton} href={urlMapa} target="_blank" rel="noreferrer">
        Cómo llegar
      </a>
    </main>
  )
}

export default DetalleRestaurante