import { useState } from 'react'
import styles from './Lugares.module.css'

function PuntoBusqueda({ onElegir }) {
  const [texto, setTexto] = useState('')
  const [opciones, setOpciones] = useState([])
  const [mensaje, setMensaje] = useState('')
  const [cargando, setCargando] = useState(false)

  async function buscar(e) {
    e.preventDefault()
    if (!texto.trim() || cargando) return
    setCargando(true)
    setMensaje('')
    setOpciones([])
    try {
      const parametros = new URLSearchParams({ q: texto, format: 'jsonv2', limit: 5, 'accept-language': 'es' })
      const respuesta = await fetch(`https://nominatim.openstreetmap.org/search?${parametros}`)
      if (!respuesta.ok) throw new Error()
      const datos = await respuesta.json()
      setOpciones(datos)
      if (datos.length === 0) setMensaje('No encontramos ese lugar.')
    } catch {
      setMensaje('No se pudo buscar. Probá de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  function elegir(o) {
    onElegir({ nombre: o.display_name, latitud: Number(o.lat), longitud: Number(o.lon) })
    setOpciones([])
    setTexto('')
  }

  return (
    <div>
      <form className={styles.campos} onSubmit={buscar}>
        <label>
          Buscar en otro lugar
          <input value={texto} placeholder="Ej: Florencia, Italia" onChange={(e) => setTexto(e.target.value)} />
        </label>
        <button type="submit" className={styles.boton} disabled={cargando}>
          {cargando ? 'Buscando…' : 'Buscar lugar'}
        </button>
      </form>
      {mensaje && <p role="alert">{mensaje}</p>}
      <ul className={styles.lineas}>
        {opciones.map((o) => (
          <li key={o.place_id}>
            <button type="button" className={styles.boton} style={{ width: '100%', padding: '0.5rem 1rem' }}
              onClick={() => elegir(o)}>
              {o.display_name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default PuntoBusqueda