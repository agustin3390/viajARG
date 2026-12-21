import styles from './Header.module.css'
import { useState } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className={styles.header}>
      <button className={styles.menuButton} onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-expanded={isMenuOpen}
        aria-label="Abrir o cerrar menú">
        ☰
      </button>
      <h1 className={styles.title}>ViajARG</h1>
      {isMenuOpen && <p>Menú abierto</p>}
    </header>
  )
}

export default Header