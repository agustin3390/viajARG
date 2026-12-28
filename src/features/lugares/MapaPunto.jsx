import { useEffect } from 'react'
import { MapContainer, TileLayer, Circle, CircleMarker, Popup, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function Controles({ lat, lon, onElegir }) {
  const mapa = useMap()

  useEffect(() => {
    if (lat != null) mapa.setView([lat, lon], Math.max(mapa.getZoom(), 14))
  }, [mapa, lat, lon])

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng.wrap()
      onElegir({ nombre: 'Punto marcado en el mapa', latitud: lat, longitud: lng })
    },
  })

  return null
}

function MapaPunto({ punto, radio, lugares = [], onElegir }) {
  const centro = punto ? [punto.latitud, punto.longitud] : [-34.6, -63.6]

  return (
    <MapContainer center={centro} zoom={punto ? 14 : 4}
      style={{ height: 320, margin: '0.75rem 0', borderRadius: '0.5rem', isolation: 'isolate' }}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© colaboradores de OpenStreetMap" />
      <Controles lat={punto?.latitud} lon={punto?.longitud} onElegir={onElegir} />

      {lugares.map((l) => (
        <CircleMarker key={l.id} center={[l.latitud, l.longitud]} radius={7} bubblingMouseEvents={false}
          pathOptions={{ color: '#15467a', fillOpacity: 0.8 }}>
          <Popup>{l.nombre}</Popup>
        </CircleMarker>
      ))}

      {punto && (
        <>
          {radio && <Circle center={centro} radius={Number(radio)} interactive={false}
            pathOptions={{ color: '#e8590c', fillOpacity: 0.05 }} />}
          <CircleMarker center={centro} radius={11} bubblingMouseEvents={false}
            pathOptions={{ color: '#fff', weight: 3, fillColor: '#e8590c', fillOpacity: 1 }}>
            <Tooltip permanent direction="top">Punto de referencia</Tooltip>
          </CircleMarker>
        </>
      )}
    </MapContainer>
  )
}

export default MapaPunto