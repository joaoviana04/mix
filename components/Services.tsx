import React from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="serviços" className="py-24 bg-black text-white border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Invista na Sua Arte</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Pacotes transparentes para artistas independentes e gravadoras. Sem taxas ocultas, apenas resultados de alto nível.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className={`relative rounded-3xl p-8 transition-all duration-300 group hover:-translate-y-2 ${service.recommended ? 'bg-neutral-900 border-2 border-indigo-600 shadow-[0_0_50px_rgba(79,70,229,0.15)]' : 'bg-neutral-950 border border-white/10 hover:border-white/20'}`}
            >
              {service.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold uppercase tracking-widest py-1.5 px-6 rounded-full shadow-lg">
                  Recomendado
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-indigo-400 transition-colors">{service.name}</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-bold text-white">{service.price}</span>
                <span className="text-gray-500 ml-2 text-sm">/faixa</span>
              </div>

              <ul className="space-y-5 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className={`p-1 rounded-full mr-3 mt-0.5 ${service.recommended ? 'bg-indigo-500/20' : 'bg-gray-800'}`}>
                      <Check className={`w-3 h-3 ${service.recommended ? 'text-indigo-400' : 'text-gray-400'}`} />
                    </div>
                    <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold tracking-wide transition-all duration-300 ${service.recommended ? 'bg-white text-black hover:bg-indigo-50 hover:scale-[1.02] shadow-lg' : 'bg-transparent border border-white/20 text-white hover:bg-white/5'}`}>
                Selecionar
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;