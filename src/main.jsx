import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';
import ProveedorUbicacion from './features/ubicacion/ProveedorUbicacion.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProveedorUbicacion>
        <App />
      </ProveedorUbicacion>
    </BrowserRouter>
  </StrictMode>,
)
