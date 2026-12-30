import { Routes, Route } from 'react-router';
import Encabezado from './components/Encabezado/Encabezado';
import Inicio from './pages/Inicio/Inicio';
import Restaurantes from './pages/Restaurantes';
import Actividades from './pages/Actividades';
import Hospedaje from './pages/Hospedaje';
import Transporte from './pages/Transporte';
import Emergencias from './pages/Emergencias';

function App() {
  return (
    <>
      <Encabezado />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/restaurantes" element={<Restaurantes />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/hospedaje" element={<Hospedaje />} />
        <Route path="/transporte" element={<Transporte />} />
        <Route path="/emergencias" element={<Emergencias />} />
      </Routes>
    </>
  );
}

export default App;