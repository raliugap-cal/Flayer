
import React, { useState, useRef, useEffect } from 'react';
import { generateVisionImage, chatWithLabAI } from '../services/geminiService';

const DEFAULT_PROMPT = "A futuristic server room in Fremont California with advanced cooling systems and blue neon lights, highly detailed, photorealistic 8k, silicon valley tech aesthetic.";

export const AISection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vision' | 'logic'>('vision');
  
  // Vision Lab State
  const [visionLoading, setVisionLoading] = useState(false);
  const [visionUrl, setVisionUrl] = useState<string | null>(null);
  const [visionError, setVisionError] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');

  // Logic Lab State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
    { role: 'ai', content: "PROTOCOLO DE ENLACE: ACTIVO. Soy la interfaz inteligente de Samyr Globalnet. Mi arquitectura ha sido optimizada para resolver desafíos complejos de ingeniería y estrategia. ¿En qué proyecto de alto nivel estamos trabajando hoy?" }
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleVisualize = async (prompt?: string) => {
    setVisionLoading(true);
    setVisionError(null);
    try {
      const url = await generateVisionImage(prompt || customPrompt || DEFAULT_PROMPT);
      setVisionUrl(url);
    } catch (err: any) {
      setVisionError("Error de generación. Verifique la API Key o el prompt.");
    } finally {
      setVisionLoading(false);
    }
  };

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userMsg = chatInput;
    setChatInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setChatLoading(true);

    try {
      const response = await chatWithLabAI(userMsg);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "ERROR_STACK: Falla en la neurona de procesamiento lógico." }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter">
              LABS<span className="text-cyan-500">.CORE</span>
            </h1>
            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
              Samyr Globalnet Intelligence Environment v2.5.0
            </p>
          </div>
          <div className="flex items-center space-x-6">
             <div className="text-right hidden sm:block">
               <div className="text-xs font-bold text-slate-400 uppercase">Ubicación del Nodo</div>
               <div className="text-sm font-mono text-cyan-400">Fremont, CA (37.5483° N, 121.9886° W)</div>
             </div>
             <div className="h-10 w-[1px] bg-slate-800 hidden sm:block"></div>
             <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 shadow-inner">
                <button 
                  onClick={() => setActiveTab('vision')}
                  className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'vision' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                >
                  VISION
                </button>
                <button 
                  onClick={() => setActiveTab('logic')}
                  className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'logic' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  LOGIC
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Panel Lateral de Estado */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Métricas del Lab</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-500">GPU_LOAD</span>
                    <span className="text-cyan-400">42%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-[42%]"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-500">AI_COHERENCE</span>
                    <span className="text-indigo-400">99.8%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[99%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Quick Presets</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => handleVisualize("A futuristic dashboard showing telecom data analytics, deep blue tones, high tech")}
                  className="w-full text-left p-3 rounded-lg border border-slate-800 text-[10px] font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all uppercase"
                >
                  Dashboards Telecom
                </button>
                <button 
                  onClick={() => handleVisualize("Close up of a microchip with glowing neural networks, tech city background, 8k")}
                  className="w-full text-left p-3 rounded-lg border border-slate-800 text-[10px] font-bold text-slate-400 hover:bg-slate-800 hover:text-white transition-all uppercase"
                >
                  Hardware de IA
                </button>
              </div>
            </div>
          </div>

          {/* Área Principal del Experimento */}
          <div className="lg:col-span-9">
            <div className="bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden flex flex-col h-[600px] shadow-2xl relative">
              
              {activeTab === 'vision' ? (
                <div className="flex-grow flex flex-col p-8">
                  <div className="flex-grow relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center group">
                    {visionUrl ? (
                      <img src={visionUrl} className="w-full h-full object-cover" alt="Generado por IA" />
                    ) : (
                      <div className="text-center space-y-4">
                        <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto border border-slate-800">
                          <svg className="w-8 h-8 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Esperando comando de renderización...</p>
                      </div>
                    )}

                    {visionLoading && (
                      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center z-20">
                        <div className="relative w-24 h-24 mb-6">
                           <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
                           <div className="absolute inset-0 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                        <div className="text-cyan-400 font-mono text-xs animate-pulse">GENERATING_VISUAL_DATA_PACKETS...</div>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex gap-4">
                    <input 
                      type="text"
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      placeholder="Describa la infraestructura que desea visualizar..."
                      className="flex-grow bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 text-white font-mono text-sm focus:outline-none focus:border-cyan-500"
                    />
                    <button 
                      onClick={() => handleVisualize()}
                      disabled={visionLoading}
                      className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 rounded-xl transition-all disabled:opacity-50 flex items-center space-x-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <span>Generar</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col">
                   <div className="bg-slate-950/50 p-4 border-b border-slate-800 flex items-center justify-between">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">SSH REMOTE_HANDSHAKE: ESTABLISHED</div>
                   </div>

                   <div className="flex-grow p-8 overflow-y-auto custom-scrollbar font-mono text-sm space-y-6">
                      {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-indigo-600/20 border border-indigo-500/30 p-4 rounded-2xl text-indigo-100' : 'text-slate-300'}`}>
                            {msg.role === 'ai' && <span className="text-cyan-500 mr-2 font-black">SAMYR_AI ></span>}
                            {msg.role === 'user' && <span className="text-indigo-400 mr-2 font-black">USER ></span>}
                            <span className="leading-relaxed">{msg.content}</span>
                          </div>
                        </div>
                      ))}
                      {chatLoading && (
                        <div className="flex justify-start items-center space-x-2 text-cyan-500">
                          <span className="font-black animate-pulse">PROCESSING...</span>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                   </div>

                   <form onSubmit={handleChat} className="p-8 bg-slate-950/30 border-t border-slate-800 flex gap-4">
                      <input 
                        required
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Inyectar comando de consulta..."
                        className="flex-grow bg-transparent border-b border-slate-700 py-2 text-white font-mono focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                      <button 
                        type="submit"
                        disabled={chatLoading}
                        className="text-indigo-400 hover:text-white transition-colors"
                      >
                         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7m0 0l-7 7m7-7H3" />
                         </svg>
                      </button>
                   </form>
                </div>
              )}

              {/* Marca de Agua de Labs */}
              <div className="absolute top-4 right-8 pointer-events-none opacity-20">
                 <div className="text-[10px] font-mono text-slate-500 text-right">
                   SECURITY_LEVEL: 4<br/>
                   ENCRYPTION: AES-256
                 </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
