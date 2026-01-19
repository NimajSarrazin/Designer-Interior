import { useState, useEffect } from 'react';
import ClientOnly from './components/ClientOnly';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Menu from './components/Menu';
import Hero from './components/Hero';
import StatsBanner from './components/StatsBanner';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fallback: ensure loading completes after max 5 seconds
  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(fallbackTimer);
  }, []);

  const handlePreloaderComplete = () => {
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <ClientOnly>
        {loading && <Preloader onComplete={handlePreloaderComplete} />}
        
        {!loading && (
          <div className="opacity-0 animate-fadeIn">
            <Navbar scrolled={scrolled} menuOpen={menuOpen} onMenuToggle={() => setMenuOpen(!menuOpen)} />
            <Menu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
            <Hero />
            <StatsBanner />
          </div>
        )}
      </ClientOnly>
    </div>
  );
}
