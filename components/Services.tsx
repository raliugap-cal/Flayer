
import React from 'react';

const services = [
  {
    title: "Desarrollo a Medida",
    description: "Diseñamos herramientas que se adaptan a su flujo de trabajo, no al revés.",
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    points: ["Equipo Multidisciplinario Senior", "Metodologías Ágiles", "Sello Silicon Valley"]
  },
  {
    title: "IA Aplicada",
    description: "Implementación de modelos de lenguaje y automatización inteligente.",
    icon: (
      <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    points: ["Optimización de Procesos", "Sistemas Evolutivos", "Análisis Predictivo"]
  },
  {
    title: "Consultoría Estratégica",
    description: "Analistas dedicados a maximizar el Retorno de Inversión (ROI).",
    icon: (
      <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    points: ["Oportunidades Ocultas", "Transformación Digital", "Socios Estratégicos"]
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">Capacidades de <span className="text-cyan-400">Próxima Generación</span></h2>
          <p className="text-slate-400 text-lg">No creemos en soluciones genéricas. Creamos el futuro de su empresa con precisión técnica.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="group p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2">
              <div className="mb-6 p-4 rounded-2xl bg-slate-800 inline-block group-hover:bg-cyan-500/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.points.map((point, j) => (
                  <li key={j} className="flex items-center text-sm text-slate-300 font-medium">
                    <svg className="w-4 h-4 text-cyan-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
