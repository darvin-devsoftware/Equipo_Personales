import React from 'react';
import { Link } from 'react-router-dom';

export default function CentroMando() {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
       <span className="material-symbols-outlined absolute -top-8 -right-8 text-[150px] text-surface-variant opacity-20 pointer-events-none">history</span>
       
       <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2 relative z-10">
         <span className="material-symbols-outlined text-primary">airport_shuttle</span>
         Misiones Recientes
       </h3>

       {/* Orden Activa */}
       <div className="mb-8 border-2 border-primary/20 rounded-xl overflow-hidden relative z-10 bg-surface-container-lowest">
         <div className="bg-primary/5 p-4 border-b border-primary/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
           <div>
             <p className="font-label text-[10px] text-primary uppercase font-bold tracking-widest mb-1">Misión en progreso</p>
             <p className="font-headline font-bold text-lg text-on-surface">Orden #OP-8821</p>
           </div>
           <div className="flex gap-2">
             <span className="bg-primary text-white font-label text-[10px] uppercase tracking-widest px-3 py-1 rounded shadow-sm">En Tránsito</span>
           </div>
         </div>
         <div className="p-4 sm:p-6 flex flex-col md:flex-row gap-6 items-center">
           <div className="w-20 h-20 bg-surface border border-outline-variant/10 rounded-md shrink-0 p-1">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ" alt="Producto" className="w-full h-full object-cover mix-blend-multiply" />
           </div>
           <div className="flex-1 w-full text-center md:text-left">
             <h4 className="font-headline font-bold text-on-surface mb-1 uppercase text-sm">Mochila Táctica Recon 45L</h4>
             <p className="font-body text-xs text-on-surface-variant mb-4">ETA: 3 Octubre 2024 (2 días faltantes)</p>
             
             {/* Progress Bar Logística */}
             <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden mb-2">
                <div className="h-full bg-primary w-[70%] animate-pulse"></div>
             </div>
             <div className="flex justify-between font-label text-[9px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">
               <span>Procesado</span>
               <span>Bodega Central</span>
               <span className="text-primary">Tránsito</span>
               <span>Extracción</span>
             </div>
           </div>
           <Link to="/dashboard/cliente/rastreo/8821" className="shrink-0 font-label text-xs uppercase tracking-widest text-primary border border-primary hover:bg-primary hover:text-white transition-colors px-4 py-2 rounded">
             Rastrear
           </Link>
         </div>
       </div>

       {/* Órdenes Pasadas */}
       <div className="flex justify-between items-center border-b border-outline-variant/20 pb-2 mb-4 relative z-10">
         <h4 className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Despliegues Anteriores</h4>
         <Link to="/dashboard/cliente/pedidos" className="font-label text-[10px] uppercase font-bold text-primary hover:underline flex items-center gap-1">Ver todos <span className="material-symbols-outlined text-[14px]">arrow_forward</span></Link>
       </div>
       <div className="space-y-4 relative z-10">
         {/* Item Historial 1 */}
         <div className="p-4 border border-outline-variant/10 rounded-xl bg-surface hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row items-center justify-between gap-4">
           <div className="flex items-center gap-4 w-full sm:w-auto">
             <div className="w-12 h-12 bg-white rounded flex items-center justify-center border border-outline-variant/10 p-1 shrink-0">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw" alt="Guantes" className="w-full h-full object-cover mix-blend-multiply" />
             </div>
             <div>
               <p className="font-headline font-bold text-sm text-on-surface">Orden #OP-7102</p>
               <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Completado - 12 Sep 2024</p>
             </div>
           </div>
           <Link to="/dashboard/cliente/pedido/7102" className="text-on-surface-variant hover:text-primary transition-colors font-headline text-sm font-bold flex items-center gap-1">
             Detalles <span className="material-symbols-outlined text-sm">visibility</span>
           </Link>
         </div>
       </div>

    </div>
  );
}
