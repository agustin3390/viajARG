import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <button className={styles.menuButton} aria-label="Abrir menú">
        ☰
      </button>
      <h1 className={styles.title}>ViajARG</h1>
    </header>
  )
}

export default Header