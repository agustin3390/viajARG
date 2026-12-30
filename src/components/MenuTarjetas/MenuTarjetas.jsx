import { Link } from 'react-router'
import styles from './MenuTarjetas.module.css'

function Contenido({ icono, titulo }) {
  return (
    <>
      <span className={styles.icono} aria-hidden="true">{icono}</span>
      <strong>{titulo}</strong>
    </>
  )
}

function MenuTarjetas({ opciones }) {
  return (
    <div className={styles.grilla}>
      {opciones.map((o) =>
        o.ruta.startsWith('?') ? (
          <Link key={o.ruta} to={o.ruta} className={styles.tarjeta}><Contenido {...o} /></Link>
        ) : (
          <a key={o.ruta} href={o.ruta} className={styles.tarjeta} rel="noreferrer"
            target={o.ruta.startsWith('http') ? '_blank' : undefined}>
            <Contenido {...o} />
          </a>
        )
      )}
    </div>
  )
}

export default MenuTarjetas