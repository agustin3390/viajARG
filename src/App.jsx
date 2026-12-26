import { Routes, Route } from 'react-router';
import Encabezado from './components/Encabezado/Encabezado';
import Inicio from './pages/Inicio';
import Restaurantes from './pages/Restaurantes';
import Actividades from './pages/Actividades';
import Hospedaje from './pages/Hospedaje';
import DetalleLugar from './features/lugares/DetalleLugar'
import Transporte from './pages/Transporte'

function App() {
  return (
    <>
      <Encabezado />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/restaurantes" element={<Restaurantes />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/hospedaje" element={<Hospedaje />} />
        <Route path="/restaurantes/:id" element={<DetalleLugar base="/restaurantes" />} />
        <Route path="/actividades/:id" element={<DetalleLugar base="/actividades" />} />
        <Route path="/hospedaje/:id" element={<DetalleLugar base="/hospedaje" />} />
        <Route path="/transporte" element={<Transporte />} />
      </Routes>
    </>
  );
}

export default App;