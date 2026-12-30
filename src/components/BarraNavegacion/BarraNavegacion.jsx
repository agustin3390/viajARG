import { Link, useLocation, useNavigate } from 'react-router'
import styles from './BarraNavegacion.module.css'

function BarraNavegacion() {
  const { pathname, key } = useLocation()
  const navegar = useNavigate()

  if (pathname === '/') return null

  // key es "default" cuando se entró directo y no hay página anterior en la app
  const volver = () => (key === 'default' ? navegar('/') : navegar(-1))

  return (
    <nav className={styles.barra}>
      <button type="button" onClick={volver}>← Volver</button>
      <Link to="/">🏠 Inicio</Link>
    </nav>
  )
}

export default BarraNavegacion