# ViajARG

App web para celular que ayuda a encontrar comida, actividades, hospedaje y transporte donde estés viajando.

**Probala:** https://viajarg.onrender.com

## Funciones
- Lugares cercanos por rubro, con cómo llegar, reseñas y colectivos.
- Búsqueda de hospedaje en Booking.
- Líneas cercanas y recorridos directos, con mapa y paradas.
- Búsqueda de vuelos en Turismocity, Aerolíneas Argentinas y KAYAK.

## Tecnologías
React, Vite, React Router, CSS Modules, Leaflet, OpenStreetMap (Overpass) y Photon.

## Detalles técnicos
- Servidores de respaldo de Overpass: si uno tarda o falla, responde otro.
- Caché de un día en el navegador para las búsquedas de lugares.

## Capturas
<p>
  <img src="capturas/inicio.jpeg" alt="Inicio" width="240">
  <img src="capturas/restaurantes.jpeg" alt="Restaurantes" width="240">
  <img src="capturas/actividades.jpeg" alt="Actividades" width="240">
  <img src="capturas/hospedaje.jpeg" alt="Hospedaje" width="240">
  <img src="capturas/recorrido.jpeg" alt="Recorrido en el mapa" width="240">
</p>

## Cómo ejecutarlo
```bash
npm install
npm run dev
```

## Pendiente
Elegir el punto y el radio de búsqueda, mapa con todos los lugares, fichas con fotos, instalación como PWA, favoritos y combinaciones de colectivos.