import { useEffect, useState } from 'react'
import useUbicacion from '../ubicacion/useUbicacion'
import styles from './Clima.module.css'

function describir(codigo) {
  if (codigo === 0) return ['☀️', 'Despejado']
  if (codigo <= 2) return ['🌤️', 'Parcialmente nublado']
  if (codigo === 3) return ['☁️', 'Nublado']
  if (codigo <= 48) return ['🌫️', 'Niebla']
  if (codigo <= 67) return ['🌧️', 'Lluvia']
  if (codigo <= 77) return ['❄️', 'Nieve']
  if (codigo <= 82) return ['🌦️', 'Chaparrones']
  if (codigo <= 86) return ['❄️', 'Nevadas']
  return ['⛈️', 'Tormenta']
}

function Pronostico({ lat, lon }) {
  const [datos, setDatos] = useState(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => {
    const control = new AbortController()
    const parametros = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,apparent_temperature,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
      timezone: 'auto',
      forecast_days: 4,
    })

    fetch(`https://api.open-meteo.com/v1/forecast?${parametros}`, { signal: control.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error())))
      .then(setDatos)
      .catch(() => !control.signal.aborted && setFallo(true))

    return () => control.abort()
  }, [lat, lon])

  if (fallo) return <p role="alert">No se pudo cargar el clima.</p>
  if (!datos) return <p>Cargando el clima…</p>

  const { current, daily } = datos
  const [icono, texto] = describir(current.weather_code)

  return (
    <div className={styles.tarjeta}>
      <p className={styles.actual}>
        {icono} <strong>{Math.round(current.temperature_2m)}°</strong> {texto}
      </p>
      <p>Sensación térmica: {Math.round(current.apparent_temperature)}°</p>
      <ul className={styles.dias}>
        {daily.time.slice(1).map((dia, i) => {
          const n = i + 1
          return (
            <li key={dia}>
              <span>{new Date(`${dia}T12:00`).toLocaleDateString('es-AR', { weekday: 'short' })}</span>
              <span>{describir(daily.weather_code[n])[0]}</span>
              <span>{Math.round(daily.temperature_2m_min[n])}° / {Math.round(daily.temperature_2m_max[n])}°</span>
              <span>💧 {daily.precipitation_probability_max[n] ?? 0}%</span>
            </li>
          )
        })}
      </ul>
      <p className={styles.fuente}>Datos: Open-Meteo</p>
    </div>
  )
}

function Clima() {
  const [ver, setVer] = useState(false)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  if (ver && ubicacion && !cargando && !error) {
    return <Pronostico lat={ubicacion.latitud} lon={ubicacion.longitud} />
  }

  return (
    <>
      <button type="button" className={styles.boton} disabled={cargando}
        onClick={() => { setVer(true); pedirUbicacion() }}>
        {cargando ? 'Buscando…' : '🌡️ Ver el clima'}
      </button>
      {ver && error && <p role="alert">{error}</p>}
    </>
  )
}

export default Clima