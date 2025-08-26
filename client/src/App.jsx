// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Gallery from './pages/Gallery.jsx';
import Convert from './pages/Convert.jsx';
import Auth from './pages/Auth.jsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/convert" element={<Convert />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </Router>
  );
}
