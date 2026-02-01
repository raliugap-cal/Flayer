
import React from 'react';

interface CTAProps {
  onBookingClick: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onBookingClick }) => {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-[3rem] bg-gradient-to-br from-cyan-600 to-indigo-800 p-12 lg:p-20 text-center overflow-hidden shadow-2xl">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white">
              ¿Listo para dar el siguiente salto tecnológico?
            </h2>
            <p className="text-xl text-cyan-50 max-w-2xl mx-auto opacity-90">
              Contáctenos hoy y descubra cómo la tecnología de Samyr Globalnet puede potenciar su empresa con el sello de calidad de Silicon Valley.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
              <button 
                onClick={onBookingClick}
                className="px-10 py-5 bg-white text-indigo-900 font-bold text-lg rounded-2xl hover:bg-slate-100 transition-all shadow-xl transform hover:scale-105 active:scale-95"
              >
                Contactar Ahora
              </button>
              <button 
                onClick={onBookingClick}
                className="px-10 py-5 bg-slate-950/20 text-white border border-white/30 font-bold text-lg rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                Agendar Consultoría Gratuita
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
