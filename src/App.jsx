import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BackgroundCanvas from './components/layout/BackgroundCanvas';
import CustomCursor from './components/layout/CustomCursor';
import ScrollProgress from './components/layout/ScrollProgress';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CommandPalette from './components/layout/CommandPalette';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { useCommandPalette } from './hooks/useCommandPalette';
import './styles/global.scss';

export default function App() {
  const { isOpen, setIsOpen, toggle } = useCommandPalette();

  return (
    <Router>
      <div style={{ position: 'relative', background: '#07090e', minHeight: '100vh', color: '#f3f4f6' }}>
        <BackgroundCanvas />
        <CustomCursor />
        <ScrollProgress />
        <Navbar onOpenCommandPalette={toggle} />
        <CommandPalette isOpen={isOpen} onClose={() => setIsOpen(false)} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
