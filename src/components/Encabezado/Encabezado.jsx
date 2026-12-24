import styles from './Encabezado.module.css'
import { useState } from 'react';
import Menu from '../Menu/Menu';

function Encabezado() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className={styles.Encabezado}>
      <button className={styles.menuButton} onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-label="Abrir o cerrar menú">
        ☰
      </button>
      <h1 className={styles.title}>ViajARG</h1>
      {isMenuOpen && <Menu />}
    </header>
  )
}

export default Encabezado