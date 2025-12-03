import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-neutral-900 text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center opacity-0 animate-fade-in-up">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="h-0.5 w-12 bg-indigo-600"></div>
            <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Assistente Virtual</span>
            <div className="h-0.5 w-12 bg-indigo-600"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;