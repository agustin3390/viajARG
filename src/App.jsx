import { Routes, Route } from 'react-router';
import Header from './components/Header/Header';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import Activities from './pages/Activities';
import Lodging from './pages/Lodging';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/lodging" element={<Lodging />} />
      </Routes>
    </>
  );
}

export default App;