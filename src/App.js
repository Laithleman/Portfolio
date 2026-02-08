import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/responsive.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProjectsPage from './pages/projectsPage';
import AboutPage from './pages/AboutPage';
import CVPage from './pages/CVPage';

function App() {
  const [lang, setLang] = useState('en');

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'de' : 'en'));
  };

  return (
    <Router>
      <Navbar lang={lang} toggleLang={toggleLang} />

      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/about" element={<AboutPage lang={lang} />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/cv" element={<CVPage />} />
      </Routes>
    </Router>
  );
}

export default App;
