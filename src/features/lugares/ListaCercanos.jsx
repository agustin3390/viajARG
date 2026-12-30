import { useState } from 'react'
import useApi from '../api/useApi'
import useUbicacion from '../ubicacion/useUbicacion'
import FichaLugar from './FichaLugar'
import Foto from './Foto'
import PuntoBusqueda from './PuntoBusqueda'
import styles from './Lugares.module.css'
import MapaPunto from './MapaPunto'
import Espectaculos from './Espectaculos'
import { useSearchParams } from 'react-router'
import MenuTarjetas from '../../components/MenuTarjetas/MenuTarjetas'

const rubros = {
  restaurante: { todos: 'Todos', cena: 'Cena', cafeteria: 'Cafetería', heladeria: 'Heladería', pizzeria: 'Pizzería', bar: 'Bar' },
  actividad: { todos: 'Todos', museos: 'Museos', atracciones: 'Atracciones', miradores: 'Miradores' },
  hospedaje: { todos: 'Todos', hotel: 'Hotel', hostel: 'Hostel', hostal: 'Hostal', cabana: 'Cabaña', camping: 'Camping' },
}

// Se recuerda el punto elegido al cambiar de sección
let puntoGuardado = null

function Resultados({ categoria, rubro, radio, ubicacion, onElegir }) {
  const [visibles, setVisibles] = useState(20)
  const [elegido, setElegido] = useState(null)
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
        const distancia = lugar.distancia < 1000
          ? `${lugar.distancia} m`
          : `${(lugar.distancia / 1000).toFixed(1)} km`

        return (
          <button key={lugar.id} type="button" className={styles.tarjetaFoto} onClick={() => setElegido(lugar)}>
            <Foto lugar={lugar} />
            <span>
              <strong className={styles.nombre}>{lugar.nombre}</strong>
              <span className={styles.detalle}>{[lugar.direccion, distancia].filter(Boolean).join(' · ')}</span>
            </span>
          </button>
        )
      })}

      {visibles < lista.length && (
        <p>
          <button type="button" className={styles.principal} onClick={() => setVisibles(visibles + 20)}>
            Ver más
          </button>
        </p>
      )}
      {elegido && (
        <FichaLugar lugar={elegido} categoria={categoria} origen={ubicacion} onCerrar={() => setElegido(null)} />
      )}
    </>
  )
}

const iconos = {
  todos: '⭐', cena: '🍽️', cafeteria: '☕', heladeria: '🍦', pizzeria: '🍕', bar: '🍺',
  museos: '🏛️', atracciones: '🎡', miradores: '🌄',
  hotel: '🏨', hostel: '🛏️', hostal: '🏠', cabana: '🛖', camping: '⛺',
}

function Busqueda({ categoria, rubro, titulo }) {
  const [radio, setRadio] = useState('')
  const [punto, setPunto] = useState(puntoGuardado)
  const [buscar, setBuscar] = useState(false)
  const { ubicacion, error, cargando, pedirUbicacion } = useUbicacion()

  const origen = punto ?? (!cargando && !error ? ubicacion : null)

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
        <Resultados key={`${radio}-${origen.latitud}-${origen.longitud}`}
          categoria={categoria} rubro={rubro} radio={radio} ubicacion={origen} onElegir={elegirPunto} />
      ) : (
        (punto ?? ubicacion) && (
          <MapaPunto punto={punto ?? ubicacion} radio={radio} onElegir={elegirPunto} />
        )
      )}
      <p className={styles.detalle}>Datos © colaboradores de OpenStreetMap</p>
    </main>
  )
}

function ListaCercanos({ titulo, categoria }) {
  const [parametros] = useSearchParams()
  const pedido = parametros.get('tipo')

  const opciones = Object.entries(rubros[categoria]).map(([valor, texto]) => ({
    valor, titulo: valor === 'todos' ? 'Ver todos' : texto, icono: iconos[valor],
  }))
  if (categoria === 'actividad') {
    opciones.push({ valor: 'espectaculos', titulo: 'Espectáculos', icono: '🎤' })
  }
  const elegido = opciones.find((o) => o.valor === pedido)

  if (!elegido) {
    return (
      <main className={styles.pagina}>
        <h1>{titulo}</h1>
        <MenuTarjetas opciones={opciones.map((o) => ({ ...o, ruta: `?tipo=${o.valor}` }))} />
      </main>
    )
  }
  if (pedido === 'espectaculos') return <Espectaculos />

  return (
    <Busqueda key={`${categoria}-${pedido}`} categoria={categoria} rubro={pedido}
      titulo={pedido === 'todos' ? titulo : elegido.titulo} />
  )
}

export default ListaCercanos