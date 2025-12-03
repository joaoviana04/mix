import React from 'react';
import { Music2, Instagram, Mail, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="flex items-center space-x-2 mb-8 md:mb-0">
            <Music2 className="text-indigo-500 w-8 h-8" />
            <span className="text-2xl font-bold tracking-tighter text-white">SONIC<span className="text-indigo-500">BRIDGE</span></span>
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Website"><Globe className="w-6 h-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Email"><Mail className="w-6 h-6" /></a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left border-t border-white/5 pt-12">
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">Estúdio</h4>
            <p className="text-gray-500 text-sm leading-loose">
              Los Angeles, CA<br />
              (Disponível Remotamente)<br />
              contact@sonicbridge.com
            </p>
          </div>
          
          <div>
             <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">Links</h4>
             <ul className="space-y-2 text-sm text-gray-500">
               <li><a href="#portfolio" className="hover:text-indigo-400 transition-colors">Portfólio</a></li>
               <li><a href="#consultoria" className="hover:text-indigo-400 transition-colors">Consultoria</a></li>
             </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">Legal</h4>
             <ul className="space-y-2 text-sm text-gray-500">
               <li><a href="#" className="hover:text-indigo-400 transition-colors">Termos de Serviço</a></li>
               <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacidade</a></li>
             </ul>
          </div>
        </div>

        <div className="mt-20 text-center text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} SonicBridge Audio Engineering. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;