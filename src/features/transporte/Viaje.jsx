import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import panel from '../vuelos/BuscadorVuelos.module.css'
import styles from '../lugares/Lugares.module.css'
import CampoDireccion from './CampoDireccion'
import MapaRecorrido from './MapaRecorrido'
import MapaViaje from './MapaViaje'
import sugerir from './buscarDirecciones'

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
  const { state } = useLocation()
  const destino = state?.destino
  const seccion = useRef(null)
  const [hasta, setHasta] = useState(destino ?? vacio)
  const [marcando, setMarcando] = useState('desde')
  const [busqueda, setBusqueda] = useState(null)
  const [aviso, setAviso] = useState('')
  const [preparando, setPreparando] = useState(false)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()
  // al llegar desde una ficha: pide la ubicación y muestra el formulario
  useEffect(() => {
    if (!destino) return
    if (!ubicacion && !cargando) pedirUbicacion()
    seccion.current.scrollIntoView()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const origen = desde.punto ?? (!desde.texto && ubicacion
    ? { lat: ubicacion.latitud, lon: ubicacion.longitud }
    : null)

  const url = busqueda && `/api/colectivos?${new URLSearchParams({ modo, ...busqueda })}`
  // busca cerca del origen elegido o, si no hay, de tu ubicación
  const cerca = desde.punto ? { latitud: desde.punto.lat, longitud: desde.punto.lon } : ubicacion
  const ubicar = () => { if (!ubicacion && !cargando) pedirUbicacion() }

  function cambiar(setter, valor) {
    setter(valor)
    setBusqueda(null)
  }

  function marcar(punto) {
    const valor = { texto: 'Punto marcado en el mapa', punto }
    if (marcando === 'desde') {
      cambiar(setDesde, valor)
      setMarcando('hasta')
    } else {
      cambiar(setHasta, valor)
    }
  }
  async function resolver(campo, setter, lat, lon) {
    if (campo.punto) return campo.punto
    const [primera] = await sugerir(campo.texto, lat, lon)
    if (!primera) throw new Error(`No encontramos "${campo.texto}". Marcalo en el mapa.`)
    setter(primera)
    return primera.punto
  }

  async function buscarRecorrido() {
    setAviso('')
    setBusqueda(null)
    setPreparando(true)
    try {
      const inicio = desde.texto
        ? await resolver(desde, setDesde, ubicacion?.latitud, ubicacion?.longitud)
        : origen
      const fin = await resolver(hasta, setHasta, inicio.lat, inicio.lon)
      setBusqueda({ lat: inicio.lat, lon: inicio.lon, destLat: fin.lat, destLon: fin.lon })
    } catch (fallo) {
      setAviso(fallo.message)
    } finally {
      setPreparando(false)
    }
  }
  const coordenadas = (p) => `${p.lat},${p.lon}`
  const mapa = new URLSearchParams({
    api: 1,
    destination: hasta.punto ? coordenadas(hasta.punto) : hasta.texto,
    travelmode: 'transit',
  })
  if (desde.punto) mapa.set('origin', coordenadas(desde.punto))
  else if (desde.texto) mapa.set('origin', desde.texto)

  return (
    <section ref={seccion}>
      <h2>¿A dónde vas?</h2>
      <div className={panel.panel}>
        <CampoDireccion etiqueta="Desde" valor={desde} onChange={(v) => cambiar(setDesde, v)} cerca={ubicacion} onFocus={ubicar}
          placeholder={ubicacion ? 'Tu ubicación' : 'Calle o lugar'} />
        <button type="button" className={panel.secundario} disabled={cargando}
          onClick={() => { cambiar(setDesde, vacio); setMarcando('hasta'); pedirUbicacion() }}>
          {cargando ? 'Buscando…' : 'Usar mi ubicación'}
        </button>
        <CampoDireccion etiqueta="Hasta" valor={hasta} onChange={(v) => cambiar(setHasta, v)} cerca={cerca} onFocus={ubicar}
          placeholder="Calle o lugar" />
        <button type="button" className={panel.buscar} onClick={buscarRecorrido}
          disabled={preparando || !hasta.texto || (!origen && !desde.texto)}>
          {preparando ? 'Ubicando…' : 'Buscar recorrido'}
        </button>
      </div>

      <p>O tocá el mapa para marcar:</p>
      <div className={styles.rubros}>
        {['desde', 'hasta'].map((campo) => (
          <button key={campo} type="button" className={styles.rubro}
            aria-pressed={marcando === campo} onClick={() => setMarcando(campo)}>
            {campo === 'desde' ? 'Desde' : 'Hasta'}
          </button>
        ))}
      </div>
      <MapaViaje origen={origen} destino={hasta.punto} onMarcar={marcar} />
      {aviso && <p role="alert">{aviso}</p>}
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