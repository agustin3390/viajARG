import { Link } from 'react-router'
import styles from './TarjetaRestaurante.module.css'

function TarjetaRestaurante({ id, nombre, barrio, tipo, precio, direccion }) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.fila}>
        <h2 className={styles.nombre}>
          <Link to={`/restaurantes/${id}`}>{nombre}</Link>
        </h2>
        <span aria-label={`Nivel de precio ${precio.length} de 3`}>{precio}</span>
      </div>
      <p className={styles.detalle}>{tipo} en {barrio}</p>
      <p className={styles.detalle}>{direccion}</p>
    </article>
  )
}

export default TarjetaRestaurante