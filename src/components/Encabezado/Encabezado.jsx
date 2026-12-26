import { useState } from 'react'
import { Link } from 'react-router'
import Menu from '../Menu/Menu'
import styles from './Encabezado.module.css'

function Encabezado() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header className={styles.encabezado}>
      <button type="button" className={styles.botonMenu} onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto} aria-label="Abrir o cerrar menú">
        ☰
      </button>
      <Link to="/" className={styles.titulo} onClick={() => setAbierto(false)}>ViajARG</Link>
      {abierto && <Menu onSelect={() => setAbierto(false)} />}
    </header>
  )
}

export default Encabezado