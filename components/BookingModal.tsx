
import React, { useState } from 'react';
import { BookingData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BookingData>({
    name: '',
    email: '',
    company: '',
    date: '',
    time: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulación de envío de correos y lógica de backend
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log("Email enviado a cliente:", formData.email);
    console.log("Email enviado a administración: admon@samyr-telecomunicaciones.com");
    
    setLoading(false);
    setStep('success');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {step === 'form' ? (
          <div className="p-8 md:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Agendar <span className="text-cyan-400">Demo Técnica</span></h2>
              <p className="text-slate-400">Seleccione el momento ideal para explorar cómo podemos potenciar su infraestructura.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Nombre Completo</label>
                  <input 
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Ej. Juan Pérez"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Correo Corporativo</label>
                  <input 
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    type="email" 
                    placeholder="juan@empresa.com"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Empresa</label>
                <input 
                  required
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="Nombre de su organización"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Fecha de la Cita</label>
                  <input 
                    required
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    type="date" 
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Horario Preferente</label>
                  <select 
                    required
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  >
                    <option value="">Seleccione hora</option>
                    <option value="09:00">09:00 AM (PST)</option>
                    <option value="11:00">11:00 AM (PST)</option>
                    <option value="13:00">01:00 PM (PST)</option>
                    <option value="15:00">03:00 PM (PST)</option>
                    <option value="17:00">05:00 PM (PST)</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                    <span>Procesando Reserva...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Confirmar y Agendar</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="p-12 text-center space-y-8 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-cyan-500/20 text-cyan-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">¡Reserva Exitosa!</h2>
              <p className="text-slate-300 max-w-md mx-auto leading-relaxed">
                Hemos enviado una confirmación a <span className="text-cyan-400 font-bold">{formData.email}</span>.
                Nuestro equipo administrativo en <span className="text-indigo-400">admon@samyr-telecomunicaciones.com</span> ha sido notificado y preparará el entorno para su demo.
              </p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-left space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Resumen de la cita</div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fecha:</span>
                <span className="font-bold">{formData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Hora:</span>
                <span className="font-bold">{formData.time} PST</span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
            >
              Cerrar Ventana
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
