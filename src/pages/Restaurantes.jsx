import useApi from '../features/api/useApi'
import TarjetaRestaurante from '../features/restaurantes/TarjetaRestaurante'
import styles from './Restaurantes.module.css'

function Restaurantes() {
  const { datos, error, cargando } = useApi('/api/lugares?categoria=restaurante')

  return (
    <main className={styles.pagina}>
      <h1>Lugares para cenar</h1>
      {cargando && <p>Cargando…</p>}
      {!cargando && error && <p role="alert">{error}</p>}
      {!cargando && !error && datos.map((restaurante) => (
        <TarjetaRestaurante key={restaurante.id} {...restaurante} />
      ))}
    </main>
  )
}

export default Restaurantes