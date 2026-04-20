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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Telemetría Section */}
        <div className="bg-surface rounded-xl border border-outline-variant/20 p-6 flex flex-col min-h-[300px]">
          <h4 className="font-headline font-bold uppercase tracking-widest text-xs flex items-center gap-2 text-primary mb-4">
            <span className="material-symbols-outlined text-[16px]">sensors</span>
            Telemetría de Misión
          </h4>
          <div className="flex-1 font-mono text-[10px] uppercase tracking-wider space-y-3 opacity-80 overflow-y-auto max-h-[250px] p-4 bg-black/5 rounded-lg">
            <p><span className="text-secondary">[12:44:02]</span> SEÑAL: GPS Enlazado - Satélite VNG-04</p>
            <p><span className="text-secondary">[12:44:15]</span> LOC: Lat 32.5149 / Lon -117.0382</p>
            <p><span className="text-white">[12:45:10]</span> STATUS: Unidad moviéndose a 45km/h</p>
            <p><span className="text-white">[12:46:22]</span> ZONA: Saliendo de Bodega Central Tij</p>
            <p><span className="text-primary font-black">[12:48:05]</span> EVENTO: Punto de control Alpha superado</p>
            <p><span className="text-white opacity-40">[12:50:00]</span> PRÓXIMO: Intersección Delta en 5km</p>
          </div>
        </div>

        {/* Detalles de Carga Section */}
        <div className="bg-surface rounded-xl border border-outline-variant/20 p-6">
          <h4 className="font-headline font-bold uppercase tracking-widest text-xs flex items-center gap-2 text-primary mb-6">
            <span className="material-symbols-outlined text-[16px]">inventory_2</span>
            Manifiesto de Carga
          </h4>
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded border border-outline-variant/20 p-1">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ" alt="Pro" className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                <div>
                  <p className="font-headline font-bold text-xs text-on-surface uppercase leading-none mb-1">Mochila Recon 45L</p>
                  <p className="font-label text-[9px] text-on-surface-variant uppercase tracking-widest leading-none">QTY: 01</p>
                </div>
              </div>
              <p className="font-mono font-black text-sm text-on-surface">$125.00</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                <p className="font-label text-[9px] uppercase text-on-surface-variant tracking-widest mb-1">Destino Final</p>
                <p className="font-headline font-bold text-[10px] text-on-surface leading-snug">Base Tijuana Z-4</p>
              </div>
              <div className="p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                <p className="font-label text-[9px] uppercase text-on-surface-variant tracking-widest mb-1">Prioridad</p>
                <p className="font-headline font-bold text-[10px] text-secondary leading-snug uppercase">Tactical Fast-Lane</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
