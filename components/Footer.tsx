
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded flex items-center justify-center font-bold text-white text-xs">S</div>
            <span className="text-lg font-bold">SAMYR <span className="text-cyan-400">GLOBALNET</span></span>
          </div>
          
          <div className="flex space-x-8 text-slate-500 text-sm">
            <a href="#" className="hover:text-cyan-400">LinkedIn</a>
            <a href="#" className="hover:text-cyan-400">Twitter</a>
            <a href="#" className="hover:text-cyan-400">Fremont HQ</a>
          </div>
          
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Samyr Globalnet. Todos los derechos reservados.
          </div>
        </div>
        
        <div className="mt-8 text-center">
           <p className="text-[10px] text-slate-700 uppercase tracking-widest font-bold">
             Engineering Excellence • Silicon Valley DNA • Global Impact
           </p>
        </div>
      </div>
    </footer>
  );
};
