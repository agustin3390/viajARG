import styles from './Lugares.module.css'

const sitios = {
  Ticketek: 'https://www.ticketek.com.ar',
  Passline: 'https://www.passline.com',
}

function Espectaculos() {
  return (
    <section>
      <h2>Espectáculos</h2>
      <p className={styles.detalle}>Recitales, teatro y eventos en Argentina.</p>
      <p className={styles.acciones}>
        {Object.entries(sitios).map(([nombre, url]) => (
          <a key={nombre} className={styles.boton} href={url} target="_blank" rel="noreferrer">
            {nombre}
          </a>
        ))}
      </p>
    </section>
  )
}

export default Espectaculos