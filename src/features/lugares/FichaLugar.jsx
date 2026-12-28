import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'
import Colectivos from './Colectivos'
import Foto from './Foto'
import styles from './Lugares.module.css'

const dias = { Mo: 'Lun', Tu: 'Mar', We: 'Mié', Th: 'Jue', Fr: 'Vie', Sa: 'Sáb', Su: 'Dom', PH: 'Feriados', off: 'cerrado' }

function FichaLugar({ lugar, categoria, origen, onCerrar }) {
  const dialogo = useRef(null)
  const [abierta, setAbierta] = useState(false)

   useEffect(() => {
    dialogo.current.showModal()
    // el mapa se crea en el cuadro siguiente, con la ficha ya visible
    const cuadro = requestAnimationFrame(() => setAbierta(true))
    return () => cancelAnimationFrame(cuadro)
  }, [])

  const posicion = [lugar.latitud, lugar.longitud]
  const ruta = `https://www.google.com/maps/dir/?api=1&destination=${lugar.latitud},${lugar.longitud}`
  const busqueda = `${lugar.nombre} ${lugar.direccion || posicion.join(',')}`
  const resenas = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busqueda)}`
  const booking = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(lugar.nombre)}`
  const web = lugar.web && (/^https?:\/\//i.test(lugar.web) ? lugar.web : `https://${lugar.web}`)
  const horarios = lugar.horarios?.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off)\b/g, (d) => dias[d])

  return (
    <dialog ref={dialogo} className={styles.ficha} onClose={onCerrar}>
      <button type="button" className={styles.boton} onClick={onCerrar}>← Volver</button>
      <Foto lugar={lugar} grande conCredito />
      <h2 className={styles.nombre}>{lugar.nombre}</h2>
      {lugar.direccion && <p>📍 {lugar.direccion}</p>}
      {lugar.telefono && <p>📞 <a href={`tel:${lugar.telefono.split(';')[0]}`}>{lugar.telefono}</a></p>}
      {horarios && <p>🕒 {horarios}</p>}
      {web && <p>🌐 <a href={web} target="_blank" rel="noreferrer">Sitio web</a></p>}

      {abierta && (
        <MapContainer center={posicion} zoom={16} style={{ height: 220, borderRadius: '0.5rem' }}>
          <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© colaboradores de OpenStreetMap" />
          <CircleMarker center={posicion} radius={10} pathOptions={{ color: '#15467a', fillOpacity: 0.8 }} />
        </MapContainer>
      )}

      <p className={styles.acciones}>
        <a className={styles.boton} href={ruta} target="_blank" rel="noreferrer">Cómo llegar</a>
        <a className={styles.boton} href={resenas} target="_blank" rel="noreferrer">Ver reseñas</a>
        {categoria === 'hospedaje' && (
          <a className={styles.boton} href={booking} target="_blank" rel="noreferrer">Buscar en Booking</a>
        )}
      </p>
      <Colectivos origen={origen} destino={lugar} />
    </dialog>
  )
}

export default FichaLugar