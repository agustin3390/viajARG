import { Routes, Route } from 'react-router';
import Encabezado from './components/Encabezado/Encabezado';
import Inicio from './pages/Inicio/Inicio';
import Restaurantes from './pages/Restaurantes';
import Actividades from './pages/Actividades';
import Hospedaje from './pages/Hospedaje';
import Transporte from './pages/Transporte';
import EstadoApi from './components/EstadoApi/EstadoApi';

function App() {
  return (
    <>
      <Encabezado />
      <EstadoApi />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/restaurantes" element={<Restaurantes />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/hospedaje" element={<Hospedaje />} />
        <Route path="/transporte" element={<Transporte />} />
      </Routes>
    </>
  );
}

export default App;