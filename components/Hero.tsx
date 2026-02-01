
import React from 'react';

interface HeroProps {
  onBookingClick: () => void;
  onPortfolioClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookingClick, onPortfolioClick }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-bold tracking-widest uppercase">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 mr-2 animate-pulse"></span>
              Fremont, California Tech Hub
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
              Diseñamos el <span className="gradient-text">Software</span> que Escala el Mañana
            </h1>
            
            <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
              Ingeniería de clase mundial aplicada a soluciones empresariales de misión crítica. La excelencia técnica es nuestro estándar operativo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onBookingClick}
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1"
              >
                Iniciar Proyecto
              </button>
              <button 
                onClick={onPortfolioClick}
                className="px-8 py-4 border border-slate-700 hover:bg-slate-800 font-bold rounded-xl transition-all"
              >
                Explorar Portafolio
              </button>
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-slate-700 shadow-2xl animate-float">
               <img 
                 src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" 
                 alt="Software Engineering Silicon Valley" 
                 className="w-full h-auto"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
               <div className="absolute bottom-8 left-8 right-8 p-6 bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10">
                 <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center font-bold text-slate-950">99%</div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tasa de Éxito</p>
                      <p className="text-sm font-bold text-white">Proyectos Entregados</p>
                    </div>
                 </div>
               </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-20 blur-3xl -z-10 rounded-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
