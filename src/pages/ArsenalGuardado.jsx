import React from 'react';
import { Link } from 'react-router-dom';

export default function ArsenalGuardado() {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
      <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2">
         <span className="material-symbols-outlined text-primary">favorite</span>
         Arsenal Guardado
       </h3>
       
       <p className="font-body text-sm text-on-surface-variant mb-6">Listado de suministros marcados para futura requisición.</p>

       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
         {/* Item Guardado */}
         <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden hover:border-primary/50 transition-colors group">
           <div className="aspect-square bg-surface relative overflow-hidden p-4 flex items-center justify-center">
             <span className="material-symbols-outlined absolute top-2 right-2 text-[#c44545] text-xl cursor-pointer hover:scale-110 transition-transform">favorite</span>
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ" alt="Producto" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
           </div>
           <div className="p-4">
             <h4 className="font-headline font-bold text-sm text-on-surface uppercase mb-1">Mochila Táctica Recon 45L</h4>
             <p className="font-bold text-primary mb-3">$125.00</p>
             <button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors border border-primary/20 font-label text-[10px] uppercase font-bold tracking-widest py-2 rounded">
               Añadir al Carrito
             </button>
           </div>
         </div>
       </div>
    </div>
  );
}
