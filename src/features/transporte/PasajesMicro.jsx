import styles from '../lugares/Lugares.module.css'

const sitios = {
  'Central de Pasajes': 'https://www.centraldepasajes.com.ar',
  'Plataforma 10': 'https://www.plataforma10.com.ar',
}

function PasajesMicro() {
  return (
    <section>
      <h2>Micro</h2>
      <p className={styles.detalle}>Pasajes de larga distancia en Argentina.</p>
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

export default PasajesMicro