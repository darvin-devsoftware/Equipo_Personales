import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function PedidoDetalle() {
  const { id } = useParams();

  const mockOrder = {
    id: id || 'ORD-9928-VX',
    date: '20 Oct 2026',
    status: 'En Tránsito',
    statusLine: 'Fase de Extracción Logística 3/4',
    tracking: 'TRK-ALFA-90921-X',
    items: [
      { id: 1, name: 'Mochila Táctica Recon 45L', price: 125.00, qty: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ' },
      { id: 2, name: 'Guantes K-9 Tactical', price: 45.00, qty: 2, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw' }
    ],
    billing: {
      subtotal: 215.00,
      shipping: 15.00,
      total: 230.00,
      method: 'Tarjeta Fiduciaria (**** 9021)'
    },
    shipping: {
      address: 'Calle de los Insurgentes Sur 1234, Ciudad de México',
      coordinates: '19.4326° N, 99.1332° W'
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header del Pedido */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <nav className="flex text-[10px] font-label uppercase tracking-[0.2em] text-on-surface-variant mb-2">
            <Link to="/dashboard/cliente/pedidos" className="hover:text-primary">Misiones</Link>
            <span className="mx-2">/</span>
            <span className="text-on-surface font-bold">Manifiesto {mockOrder.id}</span>
          </nav>
          <h1 className="font-headline text-3xl font-black text-on-surface uppercase tracking-tight">Manifiesto de Suministros</h1>
        </div>
        <Link to={`/dashboard/cliente/rastreo/${mockOrder.id}`} className="bg-primary text-white font-headline text-[10px] uppercase font-bold tracking-widest px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-all shadow-md">
           <span className="material-symbols-outlined text-[18px]">satellite_alt</span>
           Rastreo en Tiempo Real
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna Principal: Items y Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tarjeta de Status */}
          <div className="bg-surface-container-low border border-primary/20 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
               <span className="material-symbols-outlined text-8xl">package_2</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                 <span className="material-symbols-outlined">local_shipping</span>
               </div>
               <div>
                  <p className="font-label text-[10px] uppercase font-black text-primary tracking-widest">Estado de Despliegue</p>
                  <h3 className="font-headline text-xl font-black text-on-surface uppercase">{mockOrder.status}</h3>
               </div>
            </div>
            <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-label uppercase font-bold text-on-surface-variant mb-1">
                  <span>Progreso de Ruta</span>
                  <span>75% Completado</span>
               </div>
               <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-3/4 rounded-full animate-pulse shadow-[0_0_10px_rgba(47,74,35,0.5)]"></div>
               </div>
               <p className="font-body text-xs text-on-surface-variant pt-2">{mockOrder.statusLine}</p>
            </div>
          </div>

          {/* Listado de Items */}
          <div className="bg-white border border-outline-variant/20 rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 bg-surface-container-lowest border-b border-outline-variant/10">
               <h4 className="font-label text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Inventario del Manifiesto</h4>
            </div>
            <div className="divide-y divide-outline-variant/10">
              {mockOrder.items.map((item) => (
                <div key={item.id} className="p-6 flex items-center gap-6 group hover:bg-surface-container-lowest transition-colors">
                  <div className="w-20 h-20 bg-surface-container-low rounded border border-outline-variant/10 p-2 shrink-0">
                     <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-grow">
                     <h5 className="font-headline font-black text-sm text-on-surface uppercase group-hover:text-primary transition-colors">{item.name}</h5>
                     <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Cantidad: {item.qty} unidades</p>
                  </div>
                  <div className="text-right">
                     <p className="font-mono font-black text-sm text-on-surface">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Columna Lateral: Detalles Logísticos y Pago */}
        <div className="space-y-6">
           {/* Resumen de Inversión */}
           <div className="bg-on-surface text-surface rounded-xl p-6 shadow-xl border border-white/10 relative overflow-hidden">
             <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
             <h4 className="font-headline text-sm font-black uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Desglose Fiscal</h4>
             <dl className="space-y-4 font-body text-sm">
               <div className="flex justify-between items-center opacity-70">
                 <dt>Subtotal Suministros</dt>
                 <dd>${mockOrder.billing.subtotal.toFixed(2)}</dd>
               </div>
               <div className="flex justify-between items-center opacity-70">
                 <dt>Cuota de Extracción</dt>
                 <dd>${mockOrder.billing.shipping.toFixed(2)}</dd>
               </div>
               <div className="flex justify-between items-center pt-4 border-t border-white/20 text-primary">
                 <dt className="font-black uppercase tracking-widest">Inversión Total</dt>
                 <dd className="font-headline text-2xl font-black">${mockOrder.billing.total.toFixed(2)}</dd>
               </div>
             </dl>
             <div className="mt-8 p-4 bg-white/5 rounded border border-white/5">
                <p className="text-[10px] font-label uppercase text-white/50 mb-1">Método de Transferencia</p>
                <p className="font-headline text-xs font-bold text-white uppercase">{mockOrder.billing.method}</p>
             </div>
           </div>

           {/* Coordenadas de Entrega */}
           <div className="bg-white border border-outline-variant/20 rounded-xl p-6">
              <h4 className="font-headline text-xs font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary text-lg">pin_drop</span>
                 Punto de Entrega
              </h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                 {mockOrder.shipping.address}
              </p>
              <div className="bg-surface-container-lowest p-3 rounded font-mono text-[10px] text-primary flex items-center gap-2 border border-outline-variant/10">
                 <span className="material-symbols-outlined text-sm">location_searching</span>
                 {mockOrder.shipping.coordinates}
              </div>
           </div>

           <button className="w-full py-4 border border-outline-variant/40 rounded-xl text-on-surface-variant font-headline text-[10px] uppercase font-black tracking-[0.2em] hover:bg-surface-container-high hover:text-on-surface transition-all flex justify-center items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">download</span>
              Descargar Manifiesto PDF
           </button>
        </div>
      </div>
    </div>
  );
}
