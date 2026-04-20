import React from 'react';
import { Link } from 'react-router-dom';

export default function MisPedidos() {
  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
      <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2 relative z-10">
         <span className="material-symbols-outlined text-primary">inventory_2</span>
         Todos Mis Suministros (Pedidos)
       </h3>
       
       <div className="space-y-4 relative z-10">
         <div className="p-4 border border-outline-variant/10 rounded-xl bg-surface hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row items-center justify-between gap-4">
           <div className="flex items-center gap-4">
             <div>
               <p className="font-headline font-bold text-sm text-on-surface">Orden #OP-8821</p>
               <p className="font-label text-[10px] text-primary uppercase tracking-widest mt-1">En Tránsito</p>
             </div>
           </div>
           <div className="flex items-center gap-2">
             <Link to="/dashboard/cliente/rastreo/8821" className="text-on-surface-variant hover:text-primary transition-colors font-headline text-xs font-bold uppercase border border-outline-variant/20 px-3 py-1 rounded">Rastrear</Link>
             <Link to="/dashboard/cliente/pedido/8821" className="bg-primary text-white hover:bg-primary/90 transition-colors font-headline text-xs font-bold uppercase px-3 py-1 rounded">Detalles</Link>
           </div>
         </div>
       </div>
    </div>
  );
}
