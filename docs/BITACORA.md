# Bitácora

## Decisiones
- Los lugares vienen de APIs gratuitas, sin carga manual ni tarjeta.
- Se quitó MySQL porque las pantallas ya no usaban esos datos.
- Las consultas pasaron de la API propia al navegador: Overpass rechazaba
  las conexiones desde Render y el servicio gratuito se dormía.
- Overpass se consulta con servidores de respaldo, porque uno solo fallaba seguido.

## Avances (diciembre 2026)
- Pantalla de inicio y diseño para celular.
- Lugares cercanos, transporte y vuelos.
- Validación de fechas y KAYAK en lugar de JetSMART.
- Publicación en Render.
- Mapa con recorrido y paradas.
- Caché de búsquedas y filtro de moteles.
- La búsqueda de lugares se hace solo al apretar el botón.

## Próximo paso
Elegir el punto de referencia y el radio de búsqueda.