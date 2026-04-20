import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function RastreoEnvio() {
  const { id } = useParams();

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between mb-8 border-b border-outline-variant/20 pb-4">
        <h3 className="font-headline text-xl font-bold uppercase flex items-center gap-2 relative z-10">
          <Link to={`/dashboard/cliente/pedido/${id}`} className="text-on-surface-variant hover:text-primary transition-colors material-symbols-outlined">arrow_back</Link>
          Radar Logístico: OP-#{id}
        </h3>
        <span className="font-mono text-xs uppercase tracking-widest text-[#afd09d] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#afd09d] animate-pulse"></span>
          Señal Activa
        </span>
      </div>

      <div className="border border-outline-variant/10 rounded-xl bg-surface-container-lowest p-6 mb-8 relative overflow-hidden">
        {/* Decoración tipo grid radar */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(175,208,157,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(175,208,157,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-32 h-32 rounded-full border-2 border-[#afd09d]/30 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border-2 border-[#afd09d] border-t-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
            <span className="material-symbols-outlined text-4xl text-[#afd09d]">radar</span>
          </div>
          <div className="flex-1">
            <h4 className="font-headline text-lg font-bold uppercase text-on-surface mb-2">Unidad en Tránsito Local</h4>
            <p className="font-body text-sm text-on-surface-variant mb-6">El convoy de suministro ha abandonado la bodega y se dirige al punto de extracción.</p>
            
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-outline-variant/20 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-0 w-[60%] h-1 bg-primary -translate-y-1/2 shadow-[0_0_8px_rgba(25,116,59,0.8)]"></div>
              
              <div className="flex justify-between relative z-10">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-primary ring-2 ring-surface border-2 border-primary"></div>
                  <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">Autorizado</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-primary ring-2 ring-surface border-2 border-primary"></div>
                  <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">Preparación</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-primary ring-2 ring-surface border-2 border-primary animate-pulse shadow-[0_0_10px_rgba(25,116,59,0.5)] relative">
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 material-symbols-outlined text-primary text-sm">local_shipping</span>
                  </div>
                  <span className="font-label text-[9px] uppercase tracking-widest text-primary font-bold">Tránsito</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-surface ring-2 ring-surface border-2 border-outline-variant/30"></div>
                  <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">Extracción</span>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
