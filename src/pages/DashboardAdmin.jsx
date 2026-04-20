import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DashboardAdmin() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Santiago',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(time);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-container-highest text-on-surface font-body antialiased">
      
      {/* Barra Lateral (Aside) */}
      <aside className="w-64 bg-[#111111] border-r border-outline-variant/10 hidden md:flex flex-col shrink-0 text-white">
        <div className="h-16 flex items-center px-6 border-b border-white/10 bg-black/50">
          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">security</span>
            <span className="font-headline font-bold uppercase tracking-widest text-sm">Vanguard<span className="text-primary">Sys</span></span>
          </Link>
        </div>
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="font-label text-[10px] uppercase tracking-widest text-[#afd09d]/70 mb-4 ml-2">Módulos de Comando</p>
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary border-l-2 border-primary font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors">
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              Métricas Core
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-white/60 hover:bg-white/5 hover:text-white border-l-2 border-transparent font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors">
              <span className="material-symbols-outlined text-[20px]">inventory_2</span>
              Inventario Activo
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-white/60 hover:bg-white/5 hover:text-white border-l-2 border-transparent font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors">
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
              Despliegues (OPs)
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-white/60 hover:bg-white/5 hover:text-white border-l-2 border-transparent font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors">
              <span className="material-symbols-outlined text-[20px]">group</span>
              Operadores Registrados
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-white/60 hover:bg-white/5 hover:text-white border-l-2 border-transparent font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors">
              <span className="material-symbols-outlined text-[20px]">settings_suggest</span>
              Logística Global
            </button>
          </nav>
        </div>
        <div className="p-4 border-t border-white/10 bg-black/40">
           <Link to="/login" className="w-full flex justify-center items-center gap-2 px-4 py-3 font-label font-bold uppercase tracking-widest text-[10px] text-error hover:bg-error/10 hover:text-error-container rounded transition-colors border border-error/20">
             Cerrar Sesión Sistema <span className="material-symbols-outlined text-[14px]">logout</span>
           </Link>
        </div>
      </aside>

      {/* Contenido Principal */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Header superior móvil / utilidades */}
        <div className="h-16 flex items-center justify-between px-6 bg-surface border-b border-outline-variant/20 shrink-0 md:justify-end">
          <div className="flex md:hidden items-center gap-2">
            <span className="material-symbols-outlined text-primary">security</span>
            <span className="font-headline font-bold uppercase tracking-widest text-sm">Vanguard<span className="text-primary">Sys</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-on-surface-variant font-bold hidden sm:block">CLT: {formattedTime}</span>
            <div className="flex items-center gap-2 border-l border-outline-variant/30 pl-4 ml-2">
              <span className="material-symbols-outlined text-primary text-[18px]">admin_panel_settings</span>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface">Admin_Root</span>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 md:px-8 py-8">
          
          <header className="mb-8 flex flex-col gap-2">
            <h1 className="font-headline text-3xl md:text-4xl font-black tracking-tight text-on-surface uppercase drop-shadow-md">
              Comando <span className="text-primary">Central</span>
            </h1>
            <p className="font-label text-xs uppercase text-on-surface-variant tracking-widest">Monitoreo de estado operativo y transacciones netas.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
             {/* Metric Cards */}
             <div className="bg-surface p-6 border-l-4 border-primary rounded shadow-sm relative overflow-hidden group">
               <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">monitoring</span>
               <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Ingresos Globales</p>
               <p className="font-mono text-3xl font-black text-on-surface">$14,280<span className="text-sm text-primary ml-1">.00</span></p>
               <p className="font-label text-[10px] text-primary mt-2 uppercase tracking-wider">+12% vs ciclo anterior</p>
             </div>
             
             <div className="bg-surface p-6 border-l-4 border-secondary rounded shadow-sm relative overflow-hidden group">
               <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">local_shipping</span>
               <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Despliegues Activos</p>
               <p className="font-mono text-3xl font-black text-on-surface">34</p>
               <p className="font-label text-[10px] text-on-surface-variant mt-2 uppercase tracking-wider">Unidades en tránsito</p>
             </div>

             <div className="bg-surface p-6 border-l-4 border-[#afd09d] rounded shadow-sm relative overflow-hidden group">
               <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">inventory_2</span>
               <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Nuevos Operadores</p>
               <p className="font-mono text-3xl font-black text-on-surface">128</p>
               <p className="font-label text-[10px] text-primary mt-2 uppercase tracking-wider">Alistamientos recientes</p>
             </div>

             <div className="bg-[#2a1717] p-6 border-l-4 border-[#c44545] rounded shadow-sm relative overflow-hidden group text-error-container">
               <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-error/10 group-hover:scale-110 transition-transform">warning</span>
               <p className="font-label text-xs uppercase font-bold text-error/80 tracking-widest mb-1">Alertas de Suministro</p>
               <p className="font-mono text-3xl font-black text-error">3</p>
               <p className="font-label text-[10px] text-error/80 mt-2 uppercase tracking-wider">SKUs en estado crítico</p>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Tabla Principal: Órdenes Recientes */}
             <div className="lg:col-span-2 space-y-6">
                <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
                   <div className="p-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low">
                     <h3 className="font-headline font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                       <span className="material-symbols-outlined text-primary text-[18px]">list_alt</span>
                       Registro de Operaciones
                     </h3>
                     <button className="text-[10px] font-label font-bold uppercase tracking-widest px-3 py-1 bg-surface-container border border-outline-variant/20 rounded hover:bg-surface-container-highest transition-colors">
                       Ver Todo
                     </button>
                   </div>
                   <div className="overflow-x-auto">
                     <table className="w-full text-left font-body text-sm min-w-[600px]">
                       <thead className="bg-surface-container-lowest font-label text-[10px] uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/20">
                         <tr>
                           <th className="p-4 font-bold">ID Transacción</th>
                           <th className="p-4 font-bold">Operador</th>
                           <th className="p-4 font-bold">Estado</th>
                           <th className="p-4 font-bold">Total</th>
                           <th className="p-4 font-bold text-center">Acción</th>
                         </tr>
                       </thead>
                       <tbody className="divide-y divide-outline-variant/10">
                         <tr className="hover:bg-primary/5 transition-colors group">
                           <td className="p-4 font-mono font-bold text-on-surface">#OP-9942</td>
                           <td className="p-4 font-bold text-on-surface">j.doe@vanguard.com</td>
                           <td className="p-4"><span className="bg-secondary/20 text-secondary border border-secondary/30 px-2 py-1 text-[9px] uppercase font-bold tracking-wider rounded">Procesando</span></td>
                           <td className="p-4 font-mono font-bold text-primary">$450.00</td>
                           <td className="p-4 text-center">
                             <button className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px]">edit_document</button>
                           </td>
                         </tr>
                         <tr className="hover:bg-primary/5 transition-colors group">
                           <td className="p-4 font-mono font-bold text-on-surface">#OP-9941</td>
                           <td className="p-4 font-bold text-on-surface">m.torres@vanguard.com</td>
                           <td className="p-4"><span className="bg-primary/10 text-primary border border-primary/20 px-2 py-1 text-[9px] uppercase font-bold tracking-wider rounded">En Tránsito</span></td>
                           <td className="p-4 font-mono font-bold text-primary">$120.50</td>
                           <td className="p-4 text-center">
                             <button className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px]">edit_document</button>
                           </td>
                         </tr>
                         <tr className="hover:bg-primary/5 transition-colors group opacity-70">
                           <td className="p-4 font-mono font-bold text-on-surface">#OP-9940</td>
                           <td className="p-4 font-bold text-on-surface">r.smith@vanguard.com</td>
                           <td className="p-4"><span className="bg-surface-container-high text-on-surface-variant border border-outline-variant/30 px-2 py-1 text-[9px] uppercase font-bold tracking-wider rounded">Completado</span></td>
                           <td className="p-4 font-mono font-bold text-primary">$890.00</td>
                           <td className="p-4 text-center">
                             <button className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px]">edit_document</button>
                           </td>
                         </tr>
                         <tr className="hover:bg-primary/5 transition-colors group opacity-70">
                           <td className="p-4 font-mono font-bold text-on-surface">#OP-9939</td>
                           <td className="p-4 font-bold text-on-surface">d.rodriguez@vanguard.com</td>
                           <td className="p-4"><span className="bg-surface-container-high text-on-surface-variant border border-outline-variant/30 px-2 py-1 text-[9px] uppercase font-bold tracking-wider rounded">Completado</span></td>
                           <td className="p-4 font-mono font-bold text-primary">$190.00</td>
                           <td className="p-4 text-center">
                             <button className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px]">edit_document</button>
                           </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                </div>
             </div>

             {/* Sidebar Admin Interna: Inventario & Logs */}
             <aside className="space-y-6">
               
               {/* Inventario Crítico */}
               <div className="bg-surface rounded-xl border border-[#c44545]/20 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-[#c44545]/10 bg-[#c44545]/5">
                    <h3 className="font-headline font-bold uppercase tracking-wider text-xs flex items-center gap-2 text-[#c44545]">
                      <span className="material-symbols-outlined text-[16px]">warning</span>
                      Suministros en Riesgo
                    </h3>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-headline font-bold text-sm text-on-surface leading-none">Mochila Recon 45L</p>
                        <p className="font-label text-[10px] uppercase text-on-surface-variant tracking-widest mt-1">Gris Urbano</p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-black text-lg text-[#c44545]">02</span>
                        <p className="font-label text-[9px] uppercase text-on-surface-variant tracking-wider">Unidades</p>
                      </div>
                    </div>
                    <div className="w-full h-px bg-outline-variant/10"></div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-headline font-bold text-sm text-on-surface leading-none">Alpha LT Jacket</p>
                        <p className="font-label text-[10px] uppercase text-on-surface-variant tracking-widest mt-1">Multicam - Talla L</p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-black text-lg text-[#c44545]">00</span>
                        <p className="font-label text-[9px] uppercase text-on-surface-variant tracking-wider">AGOTADO</p>
                      </div>
                    </div>
                    
                    <button className="w-full bg-surface-container text-on-surface font-label text-[10px] font-bold uppercase tracking-widest py-2 hover:bg-surface-container-high transition-colors border border-outline-variant/30 rounded mt-2">
                      Solicitar Reabastecimiento
                    </button>
                  </div>
               </div>

               {/* System Logs / Actividad */}
               <div className="bg-[#1c1c1c] rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden text-surface flex flex-col max-h-[300px]">
                  <div className="p-4 border-b border-surface/10 bg-black/40 shrink-0">
                    <h3 className="font-headline font-bold uppercase tracking-wider text-xs flex items-center gap-2 text-[#afd09d]">
                      <span className="material-symbols-outlined text-[16px]">terminal</span>
                      Terminal de Actividad
                    </h3>
                  </div>
                  <div className="p-4 font-mono text-[10px] uppercase tracking-wider space-y-3 opacity-80 overflow-y-auto flex-1">
                    <p><span className="text-[#afd09d]">[12:44:02]</span> AUTH: Admin access granted (IP: 192.168.1.4)</p>
                    <p><span className="text-[#afd09d]">[12:30:15]</span> SYSTEM: Automated backup completed.</p>
                    <p><span className="text-white">[12:15:00]</span> ORDER: #OP-9942 payment verified (Stripe).</p>
                    <p><span className="text-white">[12:01:22]</span> USER: New operator registered (v.stone@vanguard.com).</p>
                    <p><span className="text-[#c44545]">[11:45:10]</span> ALERT: Product Alpha LT Jacket inventory depleted.</p>
                    <p><span className="text-white">[11:10:05]</span> ORDER: #OP-9941 shipped via standard tactical.</p>
                  </div>
               </div>

             </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
