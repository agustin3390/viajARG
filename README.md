# ViajARG

App web para celular que ayuda a encontrar comida, actividades, hospedaje y transporte donde estés viajando.

## Funciones
- Lugares cercanos por rubro, con "Cómo llegar", "Ver reseñas" y "Ver colectivos".
- Búsqueda de hospedaje en Booking.
- Líneas de colectivo cercanas y recorridos directos con autocompletado.
- Búsqueda de vuelos en Turismocity, Aerolíneas Argentinas y JetSMART.

## Tecnologías
- **Front:** React, Vite, React Router, CSS Modules.
- **API:** Node.js, Express.
- **Datos:** OpenStreetMap (Overpass) y Photon.

## Cómo ejecutarlo
Necesita la API [viajARG-API](URL_DEL_REPOSITORIO) corriendo en el puerto 3001.

```bash
# En viajARG-API
npm install
node server.js

# En viajARG
npm install
npm run dev
```

## Capturas
![Inicio](capturas/inicio.png)
![Restaurantes](capturas/restaurantes.png)
![Transporte](capturas/transporte.png)

## Pendiente
Publicación con HTTPS, mapa propio, favoritos y combinaciones de colectivos.