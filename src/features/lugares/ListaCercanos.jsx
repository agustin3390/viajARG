import { useState } from 'react'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import Colectivos from './Colectivos'
import PuntoBusqueda from './PuntoBusqueda'
import styles from './Lugares.module.css'
import MapaPunto from './MapaPunto'

const rubros = {
  restaurante: { todos: 'Todos', cena: 'Cena', cafeteria: 'Cafetería', heladeria: 'Heladería', pizzeria: 'Pizzería', bar: 'Bar' },
  actividad: { todos: 'Todos', museos: 'Museos', atracciones: 'Atracciones', miradores: 'Miradores' },
  hospedaje: { todos: 'Todos', hotel: 'Hotel', hostel: 'Hostel', hostal: 'Hostal', cabana: 'Cabaña', camping: 'Camping' },
}

// Se recuerda el punto elegido al cambiar de sección
let puntoGuardado = null

function Resultados({ categoria, rubro, radio, ubicacion, onElegir }) {
  const [visibles, setVisibles] = useState(20)
  const { datos, error, cargando } = useApi(
    `/api/cercanos?categoria=${categoria}&rubro=${rubro}&radio=${radio}&lat=${ubicacion.latitud}&lon=${ubicacion.longitud}`
  )

    const lista = datos ?? []

  return (
    <>
      <MapaPunto punto={ubicacion} radio={radio} lugares={lista.slice(0, visibles)} onElegir={onElegir} />
      {error && <p role="alert">{error}</p>}
      {!error && (cargando || !datos) && <p>Buscando lugares…</p>}
      {datos?.length === 0 && <p>No encontramos lugares. Probá con otro rubro o un radio más grande.</p>}
      {lista.slice(0, visibles).map((lugar) => {
        const ruta = `https://www.google.com/maps/dir/?api=1&destination=${lugar.latitud},${lugar.longitud}`
        const busqueda = `${lugar.nombre} ${lugar.direccion || `${lugar.latitud},${lugar.longitud}`}`
        const resenas = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`
        const booking = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(lugar.nombre)}`
        const distancia = lugar.distancia < 1000
          ? `${lugar.distancia} m`
          : `${(lugar.distancia / 1000).toFixed(1)} km`

        return (
          <article key={lugar.id} className={styles.tarjeta}>
            <h2 className={styles.nombre}>{lugar.nombre}</h2>
            <p className={styles.detalle}>{[lugar.direccion, distancia].filter(Boolean).join(' · ')}</p>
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
      })}
      {visibles < lista.length && (
        <p>
          <button type="button" className={styles.principal} onClick={() => setVisibles(visibles + 20)}>
            Ver más
          </button>
        </p>
      )}
    </>
  )
}

function Lista({ titulo, categoria }) {
  const [rubro, setRubro] = useState('todos')
  const [radio, setRadio] = useState('')
  const [punto, setPunto] = useState(puntoGuardado)
  const [buscar, setBuscar] = useState(false)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  const origen = punto ?? (!cargando && !error ? ubicacion : null)

  function elegirRubro(valor) {
    if (valor === rubro) return
    setRubro(valor)
    setBuscar(false)
  }

  function elegirPunto(nuevo) {
    puntoGuardado = nuevo
    setPunto(nuevo)
    setBuscar(false)
  }

  function buscarCerca() {
    setBuscar(true)
    if (!punto) pedirUbicacion()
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

      <PuntoBusqueda onElegir={elegirPunto} />
      {punto && (
        <p>
          Punto elegido: <strong>{punto.nombre}</strong>{' '}
          <button type="button" className={styles.rubro} onClick={() => elegirPunto(null)}>
            Usar mi ubicación
          </button>
        </p>
      )}

      <div className={styles.campos}>
        <label>
          Radio de búsqueda
          <select value={radio} onChange={(e) => { setRadio(e.target.value); setBuscar(false) }}>
            <option value="">Sugerido</option>
            <option value="1000">1 km</option>
            <option value="3000">3 km</option>
            <option value="5000">5 km</option>
            <option value="10000">10 km</option>
          </select>
        </label>
      </div>

      <p>
        <button type="button" className={styles.principal} onClick={buscarCerca} disabled={!punto && cargando}>
          {punto ? 'Buscar cerca del punto' : cargando ? 'Buscando…' : 'Buscar cerca de mí'}
        </button>
      </p>
      {!punto && error && <p role="alert">{error}</p>}
            {buscar && origen ? (
        <Resultados key={`${rubro}-${radio}-${origen.latitud}-${origen.longitud}`}
          categoria={categoria} rubro={rubro} radio={radio} ubicacion={origen} onElegir={elegirPunto} />
      ) : (
        <MapaPunto punto={punto ?? ubicacion} radio={radio} onElegir={elegirPunto} />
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