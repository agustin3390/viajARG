import { useState } from 'react'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import Colectivos from './Colectivos'
import styles from './Lugares.module.css'

const rubros = {
  restaurante: { todos: 'Todos', cena: 'Cena', cafeteria: 'Cafetería', heladeria: 'Heladería', pizzeria: 'Pizzería', bar: 'Bar' },
  actividad: { todos: 'Todos', museos: 'Museos', atracciones: 'Atracciones', miradores: 'Miradores' },
  hospedaje: { todos: 'Todos', hotel: 'Hotel', hostel: 'Hostel', hostal: 'Hostal', cabana: 'Cabaña', camping: 'Camping' },
}

function Resultados({ categoria, rubro, ubicacion }) {
  const { datos, error, cargando } = useApi(
    `/api/cercanos?categoria=${categoria}&rubro=${rubro}&lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
  )

  if (error) return <p role="alert">{error}</p>
  if (cargando || !datos) return <p>Buscando lugares…</p>
  if (datos.length === 0) return <p>No encontramos lugares de este rubro cerca. Probá con otro.</p>

  return datos.map((lugar) => {
    const ruta = `https://www.google.com/maps/dir/?api=1&destination=${lugar.latitud},${lugar.longitud}`
    const busqueda = `${lugar.nombre} ${lugar.direccion || `${lugar.latitud},${lugar.longitud}`}`
    const resenas = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`
    const booking = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(lugar.nombre)}`

    return (
      <article key={lugar.id} className={styles.tarjeta}>
        <h2 className={styles.nombre}>{lugar.nombre}</h2>
        {lugar.direccion && <p className={styles.detalle}>{lugar.direccion}</p>}
        <p className={styles.acciones}>
          <a className={styles.boton} href={ruta} target="_blank" rel="noreferrer">Cómo llegar</a>
          <a className={styles.boton} href={resenas} target="_blank" rel="noreferrer">Ver reseñas</a>
          {categoria === 'hospedaje' && (
            <a className={styles.boton} href={booking} target="_blank" rel="noreferrer">Buscar en Booking</a>
          )}
        </p>
        <Colectivos origen={ubicacion} destino={lugar} />
      </article>
    )
  })
}

function Lista({ titulo, categoria }) {
  const [rubro, setRubro] = useState('todos')
  const [buscar, setBuscar] = useState(false)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  function elegirRubro(valor) {
    if (valor === rubro) return
    setRubro(valor)
    setBuscar(false)
  }

  function buscarCerca() {
    setBuscar(true)
    pedirUbicacion()
  }

  return (
    <main className={styles.pagina}>
      <h1>{titulo}</h1>
      <div className={styles.rubros}>
        {Object.entries(rubros[categoria]).map(([valor, texto]) => (
          <button key={valor} type="button" className={styles.rubro}
            aria-pressed={rubro === valor} onClick={() => elegirRubro(valor)}>
            {texto}
          </button>
        ))}
      </div>
      <button type="button" className={styles.principal} onClick={buscarCerca} disabled={cargando}>
        {cargando ? 'Buscando…' : 'Buscar cerca de mí'}
      </button>
      {error && <p role="alert">{error}</p>}
      {buscar && !cargando && !error && ubicacion && (
        <Resultados categoria={categoria} rubro={rubro} ubicacion={ubicacion} />
      )}
      <p className={styles.detalle}>Datos © colaboradores de OpenStreetMap</p>
    </main>
  )
}

// La key reinicia la pantalla al cambiar de sección
function ListaCercanos(props) {
  return <Lista key={props.categoria} {...props} />
}

export default ListaCercanos
