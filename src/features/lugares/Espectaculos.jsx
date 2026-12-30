import MenuTarjetas from '../../components/MenuTarjetas/MenuTarjetas'
import styles from './Lugares.module.css'

const sitios = [
  { ruta: 'https://www.ticketek.com.ar', icono: '🎟️', titulo: 'Ticketek' },
  { ruta: 'https://www.passline.com', icono: '🎫', titulo: 'Passline' },
]

function Espectaculos() {
  return (
    <main className={styles.pagina}>
      <h1>🎤 ¡Que no te lo cuenten!</h1>
      <p>Elegí dónde sacar tu entrada.</p>
      <MenuTarjetas opciones={sitios} />
    </main>
  )
}

export default Espectaculos