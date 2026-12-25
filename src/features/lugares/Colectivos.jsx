import { useState } from 'react'
import useApi from '../api/useApi'
import styles from './Lugares.module.css'

function Lineas({ origen, destino }) {
  const { datos, error, cargando } = useApi(
    `/api/colectivos?lat=${origen.latitud}&lon=${origen.longitud}&destLat=${destino.latitud}&destLon=${destino.longitud}`
  )

  if (error) return <p role="alert">{error}</p>
  if (cargando || !datos) return <p>Buscando colectivos…</p>
  if (datos.length === 0) return <p>No encontramos líneas directas en el mapa.</p>

  return (
    <ul className={styles.lineas}>
      {datos.map((l) => (
        <li key={l.linea}>
          <span className={styles.linea}>{l.linea}</span>
          {l.caminarSubida === null
            ? ' Pasa cerca (sin datos de paradas)'
            : ` Parada a ${l.caminarSubida} m. Bajás a ${l.caminarBajada} m del lugar.`}
        </li>
      ))}
    </ul>
  )
}

function Colectivos({ origen, destino }) {
  const [abierto, setAbierto] = useState(false)

  return (
    <div>
      <button type="button" className={styles.boton} onClick={() => setAbierto(!abierto)}>
        {abierto ? 'Ocultar colectivos' : 'Ver colectivos'}
      </button>
      {abierto && <Lineas origen={origen} destino={destino} />}
    </div>
  )
}

export default Colectivos