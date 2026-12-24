# Bitácora de ViajARG

## Objetivo y descripción
App web pensada para el celular que ayuda a organizar un viaje.
Primer escenario de uso: viajar a Buenos Aires, Argentina.
Es también un proyecto de aprendizaje de React.

## Forma de trabajo
- Ir más rápido: pasar el código completo de cada archivo y acomodarlo según el caso.
- Explicar brevemente qué se hace y por qué.
- Probar cada parte antes de seguir.

## Tecnologías
- React + Vite (JavaScript)
- React Router (paquete `react-router`)
- CSS propio con CSS Modules
- Git y GitHub

## Estructura del proyecto
```text
src/
├── components/
│   ├── Encabezado/   Encabezado.jsx, Encabezado.module.css
│   └── Menu/         Menu.jsx, Menu.module.css
├── pages/            Inicio, Restaurantes, Actividades, Hospedaje (.jsx)
├── App.jsx           rutas
└── main.jsx          BrowserRouter
```
La carpeta `features/` (una por función) se crea cuando haga falta.

## Componentes desarrollados
- Encabezado: barra superior con botón de menú (☰) y nombre de la app.
  Abre y cierra el menú con `useState`.
- Menu: menú desplegable con enlaces (`Link`); se cierra al elegir una opción.

## Rutas
- `/` → Inicio
- `/restaurantes` → Restaurantes
- `/actividades` → Actividades
- `/hospedaje` → Hospedaje

## Decisiones técnicas
- CSS propio con CSS Modules, en lugar de Bootstrap, para aprender diseño.
- Colores como variables CSS en `index.css`.
- Nombres de archivos y textos en español.
- Commits con prefijos: `chore`, `feat`, `fix`, `style`, `docs`.
- El estado del menú vive en Encabezado; Menu recibe `onSelect` por props.
- Colectivos: al principio, enlace a Google Maps (la API de la Ciudad requiere backend).

## Funcionalidades pendientes
- Lista de lugares para cenar (primero con datos de ejemplo).
- Ubicación del usuario.
- Detalle de cada lugar con "Cómo llegar".
- Contenido de Actividades y Hospedaje.
- Más adelante: mapa propio, favoritos, vuelos y otras ciudades.

## Último punto de trabajo
Navegación funcionando y archivos renombrados a español.
Próximo paso: lista de lugares para cenar.