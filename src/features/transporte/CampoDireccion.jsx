import { useEffect, useState } from 'react'
import panel from '../vuelos/BuscadorVuelos.module.css'

function nombrar(p) {
  const calle = [p.street ?? p.name, p.housenumber].filter(Boolean).join(' ')
  const lugar = p.street && p.name !== p.street ? p.name : null
  return [...new Set([lugar, calle, p.city ?? p.county, p.state].filter(Boolean))].join(', ')
}

function CampoDireccion({ etiqueta, valor, onChange, placeholder, cerca }) {
  const [resultado, setResultado] = useState({ texto: '', lista: [] })
  const { texto, punto } = valor
  const lat = cerca?.latitud
  const lon = cerca?.longitud
  const opciones = !punto && resultado.texto === texto ? resultado.lista : []

  useEffect(() => {
    
    if (punto || texto.trim().length < 4) return

    const control = new AbortController()
    const espera = setTimeout(async () => {
      const parametros = new URLSearchParams({ q: texto, limit: 8, bbox: '-73.6,-55.1,-53.6,-21.8' })
      if (lat) {
        parametros.set('lat', lat)
        parametros.set('lon', lon)
      }
      try {
        const respuesta = await fetch(`https://photon.komoot.io/api/?${parametros}`, { signal: control.signal })
        if (!respuesta.ok) return
        const { features } = await respuesta.json()
        const lista = features
          .filter((f) => f.properties.countrycode === 'AR')
          .map((f) => ({
            texto: nombrar(f.properties),
            punto: { lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1] },
          }))
        setResultado({ texto, lista: [...new Map(lista.map((o) => [o.texto, o])).values()] })
      } catch {
        // búsqueda cancelada o sin conexión
      }
    }, 400)

    return () => {
      clearTimeout(espera)
      control.abort()
    }
  }, [texto, punto, lat, lon])

  return (
    <div>
      <label className={panel.campo}>
        <span>{etiqueta}</span>
        <input value={texto} placeholder={placeholder} autoComplete="off"
          onChange={(e) => onChange({ texto: e.target.value, punto: null })} />
      </label>
      {opciones.length > 0 && (
        <ul className={panel.sugerencias}>
          {opciones.map((o) => (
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