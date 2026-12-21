# Bitácora de ViajARG

## Objetivo y descripción
App web pensada para el celular que ayuda a organizar un viaje.
Primer escenario de uso: viajar a Buenos Aires, Argentina.
Es también un proyecto de aprendizaje de React.

## Tecnologías
- React + Vite (JavaScript)
- CSS propio con CSS Modules
- Git y GitHub

## Estructura del proyecto
```text
src/
├── components/   piezas reutilizables
│   └── Header/
├── features/     una carpeta por función (restaurants, activities, lodging)
├── pages/        pantallas
├── App.jsx
└── main.jsx
```
Las carpetas se crean cuando hacen falta.

## Componentes desarrollados
- Header: barra superior con botón de menú (☰) y nombre de la app.
  El botón todavía no hace nada.

## Decisiones técnicas
- CSS propio con CSS Modules, en lugar de Bootstrap, para aprender cómo se arma el diseño.
- Colores definidos como variables CSS en `index.css`.
- Estructura por funciones (`features`) para que el proyecto pueda crecer.
- Nombres del código en inglés y textos de la app en español.
- Commits con prefijos: `chore`, `feat`, `fix`, `style`, `docs`.
- Para colectivos: al principio, enlace a Google Maps (la API de la Ciudad requiere backend).

## Funcionalidades pendientes
- Menú desplegable con: Lugares para cenar, Actividades y Hospedaje.
- Navegación entre pantallas (React Router).
- Pantalla de lugares para cenar: ubicación, lista y detalle con "Cómo llegar".
- Actividades y Hospedaje.

## Último punto de trabajo
Header terminado y subido a GitHub. Próximo paso: menú desplegable.