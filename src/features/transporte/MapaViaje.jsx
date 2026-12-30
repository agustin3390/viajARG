import { useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function Enfocar({ origen, destino }) {
    const mapa = useMap()
    const a = origen && `${origen.lat},${origen.lon}`
    const b = destino && `${destino.lat},${destino.lon}`

    useEffect(() => {
        const puntos = [a, b].filter(Boolean).map((p) => p.split(',').map(Number))
        if (puntos.length) mapa.fitBounds(puntos, { padding: [50, 50], maxZoom: 15 })
    }, [mapa, a, b])

    return null
}

function Toque({ onMarcar }) {
    useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng.wrap()
            onMarcar({ lat, lon: lng })
        },
    })
    return null
}

function Marca({ punto, texto, color }) {
    if (!punto) return null
    return (
        <CircleMarker center={[punto.lat, punto.lon]} radius={10} interactive={false}
            pathOptions={{ color: '#fff', weight: 3, fillColor: color, fillOpacity: 1 }}>
            <Tooltip permanent direction="top">{texto}</Tooltip>
        </CircleMarker>
    )
}

function MapaViaje({ origen, destino, onMarcar }) {
    return (
        <MapContainer center={[-34.6, -63.6]} zoom={4}
            style={{ height: 320, margin: '0.75rem 0', borderRadius: '0.5rem', isolation: 'isolate' }}>
            <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© colaboradores de OpenStreetMap" />
            <Enfocar origen={origen} destino={destino} />
            <Toque onMarcar={onMarcar} />
            <Marca punto={origen} texto="Desde" color="#15467a" />
            <Marca punto={destino} texto="Hasta" color="#e8590c" />
        </MapContainer>
    )
}

export default MapaViaje