import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'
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
  const ruta = `https://www.google.com/maps/dir/?api=1&origin=${origen.latitud},${origen.longitud}&destination=${posicion.join(',')}`
  const booking = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(lugar.nombre)}`
  const web = lugar.web && (/^https?:\/\//i.test(lugar.web) ? lugar.web : `https://${lugar.web}`)
  const horarios = lugar.horarios?.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off)\b/g, (d) => dias[d])
  const destino = { texto: lugar.nombre, punto: { lat: lugar.latitud, lon: lugar.longitud } }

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
        <Link className={styles.boton} to="/transporte?medio=colectivo" state={{ destino }}>
          Ver colectivos
        </Link>
        {categoria === 'hospedaje' && (
          <a className={styles.boton} href={booking} target="_blank" rel="noreferrer">Buscar en Booking</a>
        )}
      </p>
    </dialog>
  )
}

export default FichaLugar