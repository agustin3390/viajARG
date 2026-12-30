import { useState } from 'react'
import styles from './PasajesMicro.module.css'

const ciudades = ['Rosario', 'Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza', 'Mar del Plata', 'Paraná', 'Salta', 'Tucumán', 'Bariloche', 'Neuquén', 'Puerto Iguazú']

const slug = (texto) =>
  texto.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\s+/g, '-')

function PasajesMicro() {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')

  function buscar(e) {
    e.preventDefault()
    const url = `https://www.plataforma10.com.ar/pasajes-en-micro/${encodeURIComponent(slug(origen))}/${encodeURIComponent(slug(destino))}`
    window.open(url, '_blank', 'noopener')
  }

  return (
    <section>
      <h2>Micro</h2>
      <form className={styles.panel} onSubmit={buscar}>
        <label className={styles.campo}>
          <span>Desde</span>
          <input list="ciudades-micro" required value={origen} placeholder="Ciudad"
            onChange={(e) => setOrigen(e.target.value)} />
        </label>
        <label className={styles.campo}>
          <span>Hasta</span>
          <input list="ciudades-micro" required value={destino} placeholder="Ciudad"
            onChange={(e) => setDestino(e.target.value)} />
        </label>
        <datalist id="ciudades-micro">
          {ciudades.map((c) => <option key={c} value={c} />)}
        </datalist>
        <button type="submit" className={styles.buscar}>Buscar pasajes</button>
      </form>
      <p>
        <a href="https://www.centraldepasajes.com.ar" target="_blank" rel="noreferrer">
          También en Central de Pasajes
        </a>
      </p>
    </section>
  )
}

export default PasajesMicro