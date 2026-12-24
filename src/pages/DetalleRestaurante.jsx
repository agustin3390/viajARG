import { Link, useParams } from 'react-router'
import restaurantes from '../features/restaurantes/restaurantes'
import styles from './Restaurantes.module.css'

function DetalleRestaurante() {
  const { id } = useParams()
  const restaurante = restaurantes.find((r) => r.id === Number(id))

  if (!restaurante) {
    return (
      <main className={styles.pagina}>
        <p>No encontramos ese lugar.</p>
        <Link to="/restaurantes">Volver a la lista</Link>
      </main>
    )
  }

  const destino = `${restaurante.direccion}, ${restaurante.barrio}, Buenos Aires, Argentina`
  const urlMapa = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}`

  return (
    <main className={styles.pagina}>
      <Link to="/restaurantes">Volver a la lista</Link>
      <h1>{restaurante.nombre}</h1>
      <p>{restaurante.tipo} en {restaurante.barrio}</p>
      <p>{restaurante.direccion}</p>
      <p>Precio: {restaurante.precio}</p>
      <a className={styles.boton} href={urlMapa} target="_blank" rel="noreferrer">
        Cómo llegar
      </a>
    </main>
  )
}

export default DetalleRestaurante