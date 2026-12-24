import useApi from '../api/useApi'
import TarjetaLugar from './TarjetaLugar'
import styles from './Lugares.module.css'

function ListaLugares({ titulo, categoria, base }) {
  const { datos, error, cargando } = useApi(`/api/lugares?categoria=${categoria}`)

  return (
    <main className={styles.pagina}>
      <h1>{titulo}</h1>
      {cargando && <p>Cargando…</p>}
      {!cargando && error && <p role="alert">{error}</p>}
      {!cargando && !error && datos.map((lugar) => (
        <TarjetaLugar key={lugar.id} base={base} {...lugar} />
      ))}
    </main>
  )
}

export default ListaLugares