
import React, { useState, useEffect } from 'react';
import { Menu, X, Music2 } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Portfólio', 'Sobre', 'Consultoria'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 will-change-transform ${isScrolled ? 'bg-black/90 backdrop-blur-xl py-4 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative">
            <Music2 className="text-indigo-500 w-8 h-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12 relative z-10" />
            <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white group-hover:text-indigo-100 transition-colors">SONIC<span className="text-indigo-500 group-hover:text-indigo-400 transition-colors">BRIDGE</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} 
              className="text-gray-300 hover:text-white text-sm uppercase tracking-widest transition-colors font-medium relative group py-2"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{item}</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button 
            onClick={onOpenBooking}
            className="relative overflow-hidden bg-indigo-600 text-white px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.6)] group"
          >
            <span className="relative z-10 group-hover:text-white transition-colors">Iniciar Projeto</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-neutral-900/95 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex flex-col space-y-4 shadow-2xl animate-fade-in-down">
          {menuItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} 
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-300 hover:text-white text-lg font-medium py-3 border-b border-white/5 hover:border-indigo-500/50 hover:pl-2 transition-all"
            >
              {item}
            </a>
          ))}
          <button 
             onClick={() => {
               setIsMenuOpen(false);
               onOpenBooking();
             }}
             className="text-indigo-400 font-bold text-lg py-3 hover:text-indigo-300 text-left"
          >
            Iniciar Projeto
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;
