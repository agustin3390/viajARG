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
- Front-end: React + Vite (JavaScript), React Router (`react-router`), CSS Modules
- Back-end: Node.js, Express, mysql2, cors, dotenv
- Base de datos: MySQL
- Git y GitHub

## Estructura
```text
React
src/
├── components/   Encabezado/, Menu/
├── features/
│   ├── api/        useApi.js
│   ├── lugares/    ListaLugares, TarjetaLugar, DetalleLugar, Lugares.module.css
│   └── ubicacion/  useUbicacion.js
├── pages/          Inicio, Restaurantes, Actividades, Hospedaje
├── App.jsx         rutas
└── main.jsx        BrowserRouter

viajarg-api/
├── server.js, db.js
├── .env (no se sube), env.example, .gitignore
└── viajarg.sql, lugares-ejemplo.sql
```

## Cómo ejecutar
1. MySQL encendido.
2. En `viajarg-api`: `node server.js` (puerto 3001).
3. En el proyecto de React: `npm run dev` (puerto 5173).

## Rutas
- `/`, `/restaurantes`, `/actividades`, `/hospedaje`
- `/restaurantes/:id`, `/actividades/:id`, `/hospedaje/:id`

## API
- `GET /api/lugares?categoria=restaurante|actividad|hospedaje`
- `GET /api/lugares/:id`

## Base de datos
Base `viajarg`, tabla `lugares`: id, categoria, nombre, barrio, tipo, precio,
direccion, latitud, longitud.

## Decisiones técnicas
- CSS propio con CSS Modules, para aprender diseño.
- Una sola tabla y componentes compartidos para las tres categorías.
- `useApi` maneja carga y errores; `useUbicacion` maneja la geolocalización.
- "Cómo llegar" abre Google Maps, sin API key.
- Nombres y textos en español. Commits: `chore`, `feat`, `fix`, `style`, `docs`.

## Hecho
- Navegación con menú.
- Lista y detalle de restaurantes.
- Botón "Cómo llegar" y ubicación del usuario.
- API y base de datos conectadas.
- Código y rutas de Actividades y Hospedaje.

## Pendiente
- Probar Actividades y Hospedaje, y borrar los archivos viejos de restaurantes.
- Colectivos (enlace a Google Maps en transporte público).
- Cargar datos reales y coordenadas.
- Diseño en el celular, README y publicación.
- Más adelante: mapa propio, favoritos, vuelos y otras ciudades.

## Pendiente antes de publicar

- [ ] Seguridad de MySQL: en `viajarg-api/db.js` se usa `allowPublicKeyRetrieval: true`
  solo para desarrollo local. Al publicar, quitarlo y conectar con `ssl`.
- [ ] Crear `lugares-ejemplo.sql` con los datos de ejemplo.