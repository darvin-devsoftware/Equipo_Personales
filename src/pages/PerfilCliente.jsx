import React from 'react';

export default function PerfilCliente() {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
      <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">settings_account_box</span>
        Parámetros del Operador
      </h3>

      <div className="max-w-2xl">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Nombre Clave (Nombre)</label>
              <input type="text" defaultValue="Darvin" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body" />
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Apellido</label>
              <input type="text" defaultValue="Rodríguez" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Comms (Email)</label>
            <input type="email" defaultValue="d.rodriguez@vanguard.com" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body" disabled />
            <p className="text-[10px] text-on-surface-variant">El correo de comunicación es inmutable por seguridad.</p>
          </div>

          <div className="space-y-2">
            <label className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Dirección Base de Extracción</label>
            <textarea rows="3" defaultValue="Base Central, Zona 4\nTijuana, B.C., México" className="w-full bg-surface-container-lowest border border-outline-variant/30 text-on-surface p-3 rounded focus:outline-none focus:border-primary transition-colors font-body"></textarea>
          </div>

          <div className="pt-4 border-t border-outline-variant/20 flex justify-end">
            <button type="button" className="bg-primary text-white font-headline text-sm font-bold uppercase tracking-widest px-6 py-3 rounded hover:bg-primary/90 transition-colors shadow-md">
              Guardar Parámetros
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
