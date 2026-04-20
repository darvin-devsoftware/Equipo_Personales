import React from 'react';
import { Link } from 'react-router-dom';

export default function MisPedidos() {
  const orders = [
    { id: '8821', status: 'En Tránsito', date: '20 Oct 2024', total: '$125.00', items: 1, type: 'active' },
    { id: '7102', status: 'Completado', date: '12 Sep 2024', total: '$45.00', items: 1, type: 'past' },
    { id: '7085', status: 'Completado', date: '05 Sep 2024', total: '$1,200.00', items: 4, type: 'past' },
    { id: '6992', status: 'Cancelado', date: '15 Ago 2024', total: '$89.00', items: 2, type: 'cancelled' },
  ];

  return (
    <div className="space-y-6">
      {/* Filtros Tácticos */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['Todos', 'Activos', 'Completados', 'Archivados'].map((filter) => (
          <button key={filter} className={`px-4 py-2 rounded-full font-label text-[10px] uppercase font-black tracking-widest border transition-all ${filter === 'Todos' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-surface text-on-surface-variant border-outline-variant/30 hover:border-primary/50'}`}>
            {filter}
          </button>
        ))}
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
        <h3 className="font-headline text-xl font-bold uppercase mb-8 flex items-center gap-2 relative z-10">
           <span className="material-symbols-outlined text-primary">inventory_2</span>
           Manifiestos de Suministros
        </h3>
        
        <div className="space-y-4 relative z-10">
          {orders.map((order) => (
            <div key={order.id} className="p-5 border border-outline-variant/10 rounded-xl bg-surface hover:bg-surface-container-low transition-all flex flex-col md:flex-row items-center justify-between gap-6 group">
              <div className="flex items-center gap-6 w-full md:w-auto">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${order.type === 'active' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-surface-container-high text-on-surface-variant border-outline-variant/20'}`}>
                  <span className="material-symbols-outlined">{order.type === 'active' ? 'local_shipping' : 'package_2'}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-headline font-black text-base text-on-surface uppercase leading-none">ORDEN #OP-{order.id}</p>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${order.status === 'En Tránsito' ? 'text-primary border-primary/20 bg-primary/5' : order.status === 'Completado' ? 'text-[#afd09d] border-[#afd09d]/20 bg-[#afd09d]/5' : 'text-error border-error/20 bg-error/5'}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-2">{order.date} • {order.items} Item(s)</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between w-full md:w-auto md:justify-end gap-6 border-t md:border-transparent pt-4 md:pt-0">
                <div className="text-right">
                  <p className="font-label text-[9px] uppercase text-on-surface-variant tracking-widest leading-none mb-1">Costo Operativo</p>
                  <p className="font-mono font-black text-lg text-on-surface">{order.total}</p>
                </div>
                <div className="flex items-center gap-2">
                  {order.type === 'active' && (
                    <Link to={`/dashboard/cliente/rastreo/${order.id}`} className="text-primary hover:bg-primary/10 transition-colors font-headline text-[10px] font-black uppercase border border-primary/20 px-4 py-2 rounded-lg">Rastrear</Link>
                  )}
                  <Link to={`/dashboard/cliente/pedido/${order.id}`} className="bg-surface-container-highest text-on-surface hover:bg-on-surface hover:text-surface transition-all font-headline text-[10px] font-black uppercase px-4 py-2 rounded-lg border border-outline-variant/20">Detalles</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
