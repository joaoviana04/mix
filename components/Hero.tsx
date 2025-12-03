import React from 'react';
import { ChevronDown, Activity } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Abstract Background - Optimized with Slow Zoom */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 animate-slow-zoom will-change-transform"
            style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop')"
            }}
        ></div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <div 
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 backdrop-blur-sm opacity-0 animate-fade-in-down hover:bg-white/10 transition-colors cursor-default"
          style={{ animationDelay: '0.1s' }}
        >
          <Activity className="w-4 h-4 text-indigo-500 animate-pulse" />
          <span className="text-indigo-300 text-sm font-medium tracking-wide">QUALIDADE DE ÁUDIO INCOMPARÁVEL</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight tracking-tight drop-shadow-2xl">
          <span className="block opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>Sua Visão.</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-indigo-400 block opacity-0 animate-fade-in-up bg-[length:200%_auto] animate-shimmer" style={{ animationDelay: '0.5s' }}>
            Nossa Sônica.
          </span>
        </h1>
        
        <p 
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed text-shadow-sm opacity-0 animate-fade-in-up" 
          style={{ animationDelay: '0.7s' }}
        >
          Engenharia de mixagem de classe mundial que transforma suas demos cruas em discos de platina. 
          A ponte definitiva entre sua criatividade e os ouvidos do mundo.
        </p>

        <div 
          className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.9s' }}
        >
          <a 
            href="#portfolio" 
            className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-all transform hover:scale-105 active:scale-95 w-full md:w-auto shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]"
          >
             <span className="relative z-10 group-hover:text-indigo-900 transition-colors">Ouvir Portfólio</span>
             <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-white to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          
          <a 
            href="#consultoria" 
            className="group px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/5 transition-all w-full md:w-auto hover:border-white/80 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            <span className="group-hover:text-indigo-300 transition-colors">Falar com Assistente</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float text-white/50 will-change-transform cursor-pointer hover:text-white transition-colors hover:scale-110">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;