import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function Punto({ posicion, texto }) {
  return (
    <CircleMarker center={posicion} radius={9}
      pathOptions={{ color: '#14467a', fillColor: '#f6b40e', fillOpacity: 1 }}>
      <Tooltip permanent direction="top">{texto}</Tooltip>
    </CircleMarker>
  )
}

function MapaRecorrido({ linea }) {
  const puntos = [...linea.recorrido.flat(), ...linea.paradas]

  return (
    <div style={{ height: 320, margin: '0.75rem 0', position: 'relative', zIndex: 0 }}>
      <MapContainer bounds={puntos} style={{ height: '100%' }}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; colaboradores de OpenStreetMap" />
        <Polyline positions={linea.recorrido} pathOptions={{ color: '#14467a', weight: 4 }} />
        {linea.paradas.map((p, i) => (
          <CircleMarker key={i} center={p} radius={3} pathOptions={{ color: '#14467a' }} />
        ))}
        {linea.subida && <Punto posicion={linea.subida} texto="Subís acá" />}
        {linea.bajada && <Punto posicion={linea.bajada} texto="Bajás acá" />}
      </MapContainer>
    </div>
  )
}

export default MapaRecorrido