import Header from './components/Header/Header'
import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
      </Routes>

    </>
  );
}

export default App