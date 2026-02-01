
import React, { useState, useMemo } from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    title: "N3XO Platform",
    url: "https://www.n3xo.net",
    description: "Plataforma de conectividad y soluciones de red inteligentes diseñada para la escalabilidad global.",
    category: "Conectividad",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Cloud Computing", "AI Integration"],
    challenge: "Necesidad de gestionar miles de nodos de red simultáneos con latencia mínima.",
    solution: "Arquitectura micro-frontend con websockets optimizados y balanceo de carga predictivo.",
    metrics: [{label: "Disponibilidad", value: "99.99%"}, {label: "Nodos", value: "50k+"}]
  },
  {
    title: "COS-MAM",
    url: "https://www.cos-mam.com",
    description: "Sistema corporativo de gestión avanzada enfocado en la optimización operativa y control de procesos.",
    category: "Corporativo",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["Enterprise", "BPM", "Data Analytics"],
    challenge: "Centralización de flujos de trabajo dispersos en múltiples departamentos globales.",
    solution: "Implementación de un motor de procesos (BPM) personalizado con análisis de datos en tiempo real.",
    metrics: [{label: "Eficiencia", value: "+40%"}, {label: "Reportes", value: "Real-time"}]
  },
  {
    title: "The Traffic Guys",
    url: "https://www.thetrafficguys.net",
    description: "Ecosistema digital de alto rendimiento para la gestión de tráfico y estrategias de marketing de precisión.",
    category: "Marketing Tech",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800",
    tags: ["Big Data", "Real-time Ads", "Automation"],
    challenge: "Procesamiento de volúmenes masivos de datos para decisiones de pauta en milisegundos.",
    solution: "Data Lake escalable y algoritmos de filtrado de tráfico basados en comportamiento.",
    metrics: [{label: "Eventos/seg", value: "10k"}, {label: "ROI Medio", value: "x3.5"}]
  },
  {
    title: "Samyr Telecom ERP",
    url: "https://www.samyr-telecomunicaciones.com/ERP",
    description: "Arquitectura ERP de misión crítica diseñada específicamente para la industria de las telecomunicaciones.",
    category: "ERP",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800",
    tags: ["Back-office", "Resource Management", "Security"],
    challenge: "Gestión compleja de inventario técnico y facturación multi-zona.",
    solution: "Módulo centralizado de gestión de recursos con seguridad de grado bancario.",
    metrics: [{label: "Procesos", value: "Automatizados"}, {label: "Error Humano", value: "-90%"}]
  }
];

const categories = ["Todos", "Conectividad", "Corporativo", "Marketing Tech", "ERP"];

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return activeCategory === "Todos" 
      ? projects 
      : projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="py-12 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <div className="inline-flex px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-widest">
              Showcase Tecnológico
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              CASOS DE <span className="gradient-text">ÉXITO</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
              Arquitecturas robustas desplegadas con éxito. Explore nuestra capacidad de ejecución técnica en diversos sectores.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-900 rounded-2xl border border-slate-800 backdrop-blur-sm">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-cyan-500 text-slate-950' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {filteredProjects.map((project, i) => (
            <div 
              key={project.title} 
              className="group relative rounded-[3rem] overflow-hidden bg-slate-900 border border-slate-800 transition-all duration-500 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-70 group-hover:opacity-100"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-10">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest border border-white/20">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-4xl font-black text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm line-clamp-2 max-w-md group-hover:text-slate-200 transition-colors">
                    {project.description}
                  </p>
                  
                  <div className="flex space-x-4 pt-4">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all transform hover:scale-105"
                    >
                      Ver Detalle Técnico
                    </button>
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3.5 border border-white/20 text-white rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal (Technical Detail) */}
      {selectedProject && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl" onClick={() => setSelectedProject(null)}></div>
          
          <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[95vh] animate-in zoom-in slide-in-from-bottom-8">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 z-30 p-2.5 bg-slate-950/80 rounded-full text-slate-400 hover:text-white border border-white/10 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Visual Panel */}
            <div className="md:w-[45%] relative h-72 md:h-auto overflow-hidden">
              <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 right-12">
                 <div className="flex items-center space-x-3 mb-4">
                    <span className="w-10 h-[2px] bg-cyan-500"></span>
                    <span className="text-cyan-400 text-xs font-black uppercase tracking-tighter">Ficha de Ingeniería</span>
                 </div>
                 <h4 className="text-5xl font-black text-white">{selectedProject.title}</h4>
              </div>
            </div>

            {/* Content Panel */}
            <div className="md:w-[55%] p-12 overflow-y-auto custom-scrollbar bg-slate-900/50">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">El Desafío Técnico</h5>
                  <p className="text-xl text-slate-200 leading-relaxed font-medium">{selectedProject.challenge}</p>
                </div>

                <div className="space-y-4">
                  <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Nuestra Arquitectura</h5>
                  <p className="text-slate-400 leading-relaxed text-lg">{selectedProject.solution}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {selectedProject.metrics.map(m => (
                    <div key={m.label} className="bg-slate-950 border border-slate-800 p-6 rounded-3xl">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{m.label}</div>
                      <div className="text-2xl font-black text-cyan-500">{m.value}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-10 border-t border-slate-800 flex flex-wrap gap-3">
                  {selectedProject.tags.map(t => (
                    <span key={t} className="px-4 py-1.5 bg-slate-800 rounded-xl text-xs text-slate-400 font-mono border border-slate-700">{t}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6">
                   <a 
                     href={selectedProject.url} 
                     target="_blank" 
                     className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-sm uppercase transition-all shadow-xl shadow-indigo-600/20"
                   >
                     Visitar Plataforma Live
                   </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
