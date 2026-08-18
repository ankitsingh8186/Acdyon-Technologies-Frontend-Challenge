import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductSandbox from './components/ProductSandbox';
import ArchitectureSection from './components/ArchitectureSection';
import HonestMetrics from './components/HonestMetrics';
import Footer from './components/Footer';
import EasterEggModal from './components/EasterEggModal';
import './styles/index.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('acdyon_theme') || 'dark';
  });

  const [easterEggOpen, setEasterEggOpen] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  // Konami Code Sequence: Up, Up, Down, Down, Left, Right, Left, Right, b, a
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 
    'ArrowDown', 'ArrowDown', 
    'ArrowLeft', 'ArrowRight', 
    'ArrowLeft', 'ArrowRight', 
    'b', 'a'
  ];

  // Theme effect
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('acdyon_theme', theme);
  }, [theme]);

  // Konami Code listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      if (key.toLowerCase() === konamiSequence[konamiProgress].toLowerCase()) {
        const nextProgress = konamiProgress + 1;
        if (nextProgress === konamiSequence.length) {
          setEasterEggOpen(true);
          setKonamiProgress(0);
        } else {
          setKonamiProgress(nextProgress);
        }
      } else {
        setKonamiProgress(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onTriggerEasterEgg={() => setEasterEggOpen(true)} 
      />

      <main style={{ flex: 1 }}>
        <Hero onTriggerEasterEgg={() => setEasterEggOpen(true)} />
        <ProductSandbox />
        <ArchitectureSection />
        <HonestMetrics />
      </main>

      <Footer onTriggerEasterEgg={() => setEasterEggOpen(true)} />

      <EasterEggModal 
        isOpen={easterEggOpen} 
        onClose={() => setEasterEggOpen(false)} 
      />
    </div>
  );
}
