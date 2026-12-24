import restaurantes from '../features/restaurantes/restaurantes'
import TarjetaRestaurante from '../features/restaurantes/TarjetaRestaurante'
import styles from './Restaurantes.module.css'

function Restaurantes() {
  return (
    <main className={styles.pagina}>
      <h1>Lugares para cenar</h1>
      {restaurantes.map((restaurante) => (
        <TarjetaRestaurante key={restaurante.id} {...restaurante} />
      ))}
    </main>
  )
}

export default Restaurantes