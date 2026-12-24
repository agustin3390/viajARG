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

  return (
    <main className={styles.pagina}>
      <Link to="/restaurantes">Volver a la lista</Link>
      <h1>{restaurante.nombre}</h1>
      <p>{restaurante.tipo} en {restaurante.barrio}</p>
      <p>{restaurante.direccion}</p>
      <p>Precio: {restaurante.precio}</p>
    </main>
  )
}

export default DetalleRestaurante