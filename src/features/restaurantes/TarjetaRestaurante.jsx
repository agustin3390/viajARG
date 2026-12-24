import styles from './TarjetaRestaurante.module.css'

function TarjetaRestaurante({ nombre, barrio, tipo, precio, direccion }) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.fila}>
        <h2 className={styles.nombre}>{nombre}</h2>
        <span aria-label={`Nivel de precio ${precio.length} de 3`}>{precio}</span>
      </div>
      <p className={styles.detalle}>{tipo} en {barrio}</p>
      <p className={styles.detalle}>{direccion}</p>
    </article>
  )
}

export default TarjetaRestaurante