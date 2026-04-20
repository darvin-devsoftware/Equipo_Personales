import React from 'react';

export default function PerfilCliente() {
  return (
    <div className="space-y-6">
      {/* Nivel de Seguridad y Estatus */}
      <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full pointer-events-none"></div>
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-surface-container-highest border-2 border-primary/30 flex items-center justify-center p-2">
            <span className="material-symbols-outlined text-6xl text-primary font-black">shield_person</span>
          </div>
          <span className="absolute -bottom-2 -right-2 bg-[#afd09d] text-primary font-black text-[8px] px-2 py-0.5 rounded border border-primary/20">VERIFIED</span>
        </div>
        <div className="flex-1 text-center md:text-left">
           <p className="font-label text-[10px] uppercase font-bold text-primary tracking-[0.3em] mb-1">Clearance Nivel 2 (Silver)</p>
           <h3 className="font-headline font-black text-2xl text-on-surface uppercase mb-3">Operador Especial Rodríguez</h3>
           <div className="flex flex-wrap justify-center md:justify-start gap-3">
             <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-outline-variant/20">Acceso a Zonas Restringidas</span>
             <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-outline-variant/20">Prioridad Vanguard S2</span>
           </div>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
        <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">settings_account_box</span>
          Parámetros del Operador
        </h3>

        <div className="max-w-2xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Nombre Clave</label>
                <input type="text" defaultValue="Darvin" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body" />
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Apellido</label>
                <input type="text" defaultValue="Rodríguez" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Comms (Email)</label>
              <input type="email" defaultValue="d.rodriguez@vanguard.com" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body opacity-60" disabled />
              <p className="text-[9px] text-primary font-bold uppercase tracking-widest mt-1 italic">Canal de comunicación encriptado de punto a punto.</p>
            </div>

            <div className="space-y-2">
              <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Dirección Base de Extracción</label>
              <textarea rows="3" defaultValue="Base Central, Zona 4\nTijuana, B.C., México" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body"></textarea>
            </div>

            <div className="pt-4 border-t border-outline-variant/20 flex flex-col sm:flex-row gap-4 justify-between items-center">
              <p className="text-[10px] text-on-surface-variant font-medium">Última sincronización con Vanguard Cloud: Hace 12m</p>
              <button type="button" className="w-full sm:w-auto bg-primary text-white font-headline text-sm font-bold uppercase tracking-[0.15em] px-8 py-3 rounded-lg hover:bg-primary/90 transition-all shadow-[0_4px_14px_rgba(25,116,59,0.3)] shadow-primary/20">
                Guardar Parámetros
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Protocolos Activos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm">
           <h4 className="font-headline font-bold text-xs uppercase text-on-surface-variant tracking-widest flex items-center gap-2 mb-4">
             <span className="material-symbols-outlined text-[18px]">verified_user</span>
             Protocolos Biométricos
           </h4>
           <div className="flex items-center justify-between p-3 bg-surface-container-low rounded border border-outline-variant/10">
              <span className="text-xs font-bold text-on-surface">Autenticación facial</span>
              <div className="w-8 h-4 bg-primary/20 rounded-full relative">
                <div className="absolute right-0 w-4 h-4 bg-primary rounded-full shadow-sm"></div>
              </div>
           </div>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm">
           <h4 className="font-headline font-bold text-xs uppercase text-on-surface-variant tracking-widest flex items-center gap-2 mb-4">
             <span className="material-symbols-outlined text-[18px]">notifications_active</span>
             Alertas Operativas
           </h4>
           <div className="flex items-center justify-between p-3 bg-surface-container-low rounded border border-outline-variant/10">
              <span className="text-xs font-bold text-on-surface">Notificaciones de misión</span>
              <div className="w-8 h-4 bg-primary/20 rounded-full relative">
                <div className="absolute right-0 w-4 h-4 bg-primary rounded-full shadow-sm"></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
