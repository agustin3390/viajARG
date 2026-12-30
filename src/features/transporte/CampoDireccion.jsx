import { useEffect, useState } from 'react'
import panel from '../vuelos/BuscadorVuelos.module.css'
import sugerir from './buscarDirecciones'


function CampoDireccion({ etiqueta, valor, onChange, placeholder, cerca, onFocus }) {
  const [resultado, setResultado] = useState({ texto: '', lista: [], mensaje: '' })
  const { texto, punto } = valor
  const lat = cerca?.latitud
  const lon = cerca?.longitud
  const vigente = !punto && resultado.texto === texto

  useEffect(() => {
    if (punto || texto.trim().length < 3) return

    const control = new AbortController()
    const espera = setTimeout(async () => {
      try {
        const lista = await sugerir(texto, lat, lon, control.signal)
        setResultado({ texto, lista, mensaje: lista.length ? '' : 'No lo encontramos. Marcalo en el mapa.' })
      } catch {
        if (!control.signal.aborted) {
          setResultado({ texto, lista: [], mensaje: 'No se pudo buscar. Probá de nuevo.' })
        }
      }
    }, 250)

    return () => {
      clearTimeout(espera)
      control.abort()
    }
  }, [texto, punto, lat, lon])

  return (
    <div>
      <label className={panel.campo}>
        <span>{etiqueta}</span>
        <input value={texto} placeholder={placeholder} autoComplete="off" onFocus={onFocus}
          onChange={(e) => onChange({ texto: e.target.value, punto: null })} />
      </label>
      {vigente && resultado.mensaje && <p role="alert" style={{ color: '#fff' }}>{resultado.mensaje}</p>}
      {vigente && resultado.lista.length > 0 && (
        <ul className={panel.sugerencias}>
          {resultado.lista.map((o) => (
            <li key={o.texto}>
              <button type="button" onClick={() => onChange(o)}>{o.texto}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CampoDireccion