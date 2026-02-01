
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AISection } from './components/AISection';
import { Portfolio } from './components/Portfolio';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

type View = 'landing' | 'ailab' | 'portfolio';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('landing');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  // Componente de Navegación Universal
  const Navbar = () => (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || currentView !== 'landing' ? 'bg-slate-950/80 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => setCurrentView('landing')}
          className="flex items-center space-x-2 group"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white group-hover:rotate-12 transition-transform">S</div>
          <span className="text-xl font-bold tracking-tight">SAMYR <span className="text-cyan-400">GLOBALNET</span></span>
        </button>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest text-slate-300">
          <button 
            onClick={() => setCurrentView('landing')}
            className={`hover:text-cyan-400 transition-colors ${currentView === 'landing' ? 'text-cyan-400' : ''}`}
          >
            Inicio
          </button>
          <button 
            onClick={() => setCurrentView('portfolio')}
            className={`hover:text-cyan-400 transition-colors ${currentView === 'portfolio' ? 'text-cyan-400' : ''}`}
          >
            Portafolio
          </button>
          <button 
            onClick={() => setCurrentView('ailab')} 
            className={`font-bold transition-colors ${currentView === 'ailab' ? 'text-cyan-400' : 'text-indigo-400 hover:text-white'}`}
          >
            AI Labs
          </button>
        </div>
        
        <button 
          onClick={openBooking}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
        >
          Agendar Demo
        </button>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500/30">
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      <Navbar />

      {currentView === 'landing' && (
        <main className="animate-in fade-in duration-700">
          <Hero 
            onBookingClick={openBooking} 
            onPortfolioClick={() => setCurrentView('portfolio')} 
          />
          <Services />
          {/* Preview del Portafolio en Landing */}
          <section className="py-20 bg-slate-900/20 border-y border-slate-900">
             <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
                <h2 className="text-3xl font-bold">Nuestra Ingeniería en Acción</h2>
                <button 
                  onClick={() => setCurrentView('portfolio')}
                  className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all border border-slate-700"
                >
                  Explorar Proyectos Completos
                </button>
             </div>
          </section>
          <CTA onBookingClick={openBooking} />
        </main>
      )}

      {currentView === 'portfolio' && (
        <main className="flex-grow pt-32 bg-slate-950 animate-in slide-in-from-right-8 duration-500">
          <Portfolio />
          <div className="pb-20 text-center">
            <button 
              onClick={() => setCurrentView('landing')}
              className="text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors"
            >
              ← Regresar al inicio
            </button>
          </div>
        </main>
      )}

      {currentView === 'ailab' && (
        <main className="flex-grow pt-32 bg-slate-950 animate-in slide-in-from-left-8 duration-500">
          <AISection />
          <div className="pb-20 text-center">
             <button 
              onClick={() => setCurrentView('landing')}
              className="text-slate-500 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors"
            >
              ← Salir del Laboratorio
            </button>
          </div>
        </main>
      )}

      <Footer />
    </div>
  );
};

export default App;
