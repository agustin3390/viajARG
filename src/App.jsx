import { Routes, Route } from 'react-router';
import Encabezado from './components/Encabezado/Encabezado';
import Inicio from './pages/Inicio';
import Restaurantes from './pages/Restaurantes';
import Actividades from './pages/Actividades';
import Hospedaje from './pages/Hospedaje';

function App() {
  return (
    <>
      <Encabezado />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/restaurantes" element={<Restaurantes />} />
        <Route path="/actividades" element={<Actividades />} />
        <Route path="/hospedaje" element={<Hospedaje />} />
      </Routes>
    </>
  );
}

export default App;