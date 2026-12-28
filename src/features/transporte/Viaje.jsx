import { useState } from 'react'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import panel from '../vuelos/BuscadorVuelos.module.css'
import styles from '../lugares/Lugares.module.css'
import CampoDireccion from './CampoDireccion'
import MapaRecorrido from './MapaRecorrido'

function Resultado({ url }) {
  const { datos, error, cargando } = useApi(url)
  const [abierta, setAbierta] = useState(null)

  if (error) return <p role="alert">{error}</p>
  if (cargando || !datos) return <p>Buscando recorridos…</p>
  if (datos.length === 0) return <p>No encontramos líneas directas en el mapa.</p>

  const total = (l) => (l.caminarSubida === null ? Infinity : l.caminarSubida + l.caminarBajada)
  const ordenadas = [...datos].sort((a, b) => total(a) - total(b))

  return (
    <ul className={styles.lineas}>
      {ordenadas.map((l) => (
        <li key={l.linea} style={{ flexWrap: 'wrap' }}>
          <span className={styles.linea}>{l.linea}</span>
          {l.caminarSubida === null
            ? ' Pasa cerca (sin datos de paradas)'
            : ` Parada a ${l.caminarSubida} m. Bajás a ${l.caminarBajada} m del destino.`}
          {l.recorrido?.length > 0 && (
            <div style={{ width: '100%' }}>
              <button type="button" className={styles.boton}
                onClick={() => setAbierta(abierta === l.linea ? null : l.linea)}>
                {abierta === l.linea ? 'Ocultar recorrido' : 'Ver recorrido'}
              </button>
              {abierta === l.linea && <MapaRecorrido linea={l} />}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
const vacio = { texto: '', punto: null }

function Viaje({ modo }) {
  const [desde, setDesde] = useState(vacio)
  const [hasta, setHasta] = useState(vacio)
  const [busqueda, setBusqueda] = useState(null)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  const origen = desde.punto ?? (!desde.texto && ubicacion
    ? { lat: ubicacion.latitud, lon: ubicacion.longitud }
    : null)

  const url = busqueda && `/api/colectivos?${new URLSearchParams({ modo, ...busqueda })}`

  const mapa = new URLSearchParams({ api: 1, destination: hasta.texto, travelmode: 'transit' })
  if (desde.texto) mapa.set('origin', desde.texto)

  return (
    <section>
      <h2>¿A dónde vas?</h2>
      <div className={panel.panel}>
        <CampoDireccion etiqueta="Desde" valor={desde} onChange={setDesde} cerca={ubicacion}
          placeholder={ubicacion ? 'Tu ubicación' : 'Calle y altura'} />
        <button type="button" className={panel.secundario} disabled={cargando}
          onClick={() => { setDesde(vacio); pedirUbicacion() }}>
          {cargando ? 'Buscando…' : 'Usar mi ubicación'}
        </button>
        <CampoDireccion etiqueta="Hasta" valor={hasta} onChange={setHasta} cerca={ubicacion}
          placeholder="Calle y altura" />
        <button type="button" className={panel.buscar} disabled={!origen || !hasta.punto}
          onClick={() => setBusqueda({
            lat: origen.lat, lon: origen.lon, destLat: hasta.punto.lat, destLon: hasta.punto.lon,
          })}>
          Buscar recorrido
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      {url && <Resultado key={url} url={url} />}
      {hasta.texto && (
        <p className={styles.acciones}>
          <a className={styles.boton} target="_blank" rel="noreferrer"
            href={`https://www.google.com/maps/dir/?${mapa}`}>
            Ver en Google Maps
          </a>
        </p>
      )}
    </section>
  )
}

export default Viaje