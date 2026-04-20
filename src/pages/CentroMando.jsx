import React from 'react';
import { Link } from 'react-router-dom';

export default function CentroMando() {
  return (
    <div className="space-y-8">
      {/* Resumen Superior */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] group-hover:scale-125 transition-transform"></div>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Misiones Activas</p>
          <div className="flex items-end gap-2">
            <p className="font-mono text-4xl font-black text-on-surface">01</p>
            <p className="font-label text-[10px] text-primary font-bold mb-1 uppercase">En Proceso</p>
          </div>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-[100px] group-hover:scale-125 transition-transform"></div>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Total Suministros</p>
          <div className="flex items-end gap-2">
            <p className="font-mono text-4xl font-black text-on-surface">14</p>
            <p className="font-label text-[10px] text-on-surface-variant font-bold mb-1 uppercase">Entregados</p>
          </div>
        </div>
        <div className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#afd09d]/5 rounded-bl-[100px] group-hover:scale-125 transition-transform"></div>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Nivel Operador</p>
          <div className="flex items-end gap-2">
            <p className="font-mono text-4xl font-black text-on-surface">T2</p>
            <p className="font-label text-[10px] text-[#afd09d] font-bold mb-1 uppercase">Estatus Plata</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
        <span className="material-symbols-outlined absolute -top-8 -right-8 text-[150px] text-surface-variant opacity-20 pointer-events-none">history</span>
        
        <h3 className="font-headline text-xl font-bold uppercase mb-6 flex items-center gap-2 relative z-10">
          <span className="material-symbols-outlined text-primary">airport_shuttle</span>
          Flujo de Suministro Activo
        </h3>

        {/* Orden Activa */}
        <div className="mb-8 border-2 border-primary/20 rounded-xl overflow-hidden relative z-10 bg-surface-container-lowest transition-all hover:border-primary/40">
          <div className="bg-primary/5 p-4 border-b border-primary/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-label text-[10px] text-primary uppercase font-bold tracking-widest mb-1">Cargamento en tránsito</p>
              <div className="flex items-center gap-3">
                <p className="font-headline font-bold text-lg text-on-surface">Orden #OP-8821</p>
                <span className="animate-ping w-2 h-2 rounded-full bg-primary opacity-75"></span>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="bg-primary text-white font-label text-[10px] uppercase tracking-widest px-3 py-1 rounded shadow-sm border border-white/10">GPS ACTIVO</span>
            </div>
          </div>
          <div className="p-4 sm:p-6 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-24 h-24 bg-surface border border-outline-variant/10 rounded-xl shrink-0 p-2 shadow-inner">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ" alt="Producto" className="w-full h-full object-cover mix-blend-multiply" />
            </div>
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-headline font-bold text-on-surface mb-1 uppercase text-base">Mochila Táctica Recon 45L</h4>
                  <p className="font-body text-xs text-on-surface-variant">Llegada estimada: 24h aprox.</p>
                </div>
                <p className="font-mono text-xl font-black text-primary">$125<span className="text-xs">.00</span></p>
              </div>
              
              {/* Progress Bar Logística */}
              <div className="space-y-3">
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[75%] shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]"></div>
                </div>
                <div className="flex justify-between font-label text-[9px] uppercase tracking-[0.2em] font-bold">
                  <span className="text-on-surface">Origen</span>
                  <span className="text-on-surface">Bodega</span>
                  <span className="text-primary">En Ruta</span>
                  <span className="text-on-surface-variant opacity-40">Destino</span>
                </div>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 bg-surface-container-low border-t border-outline-variant/10 flex justify-end">
            <Link to="/dashboard/cliente/rastreo/8821" className="font-label text-[10px] uppercase tracking-widest font-black text-primary hover:text-primary/80 flex items-center gap-2">
              Ver Telemetría <span className="material-symbols-outlined text-[14px]">sensors</span>
            </Link>
          </div>
        </div>

        {/* Órdenes Pasadas */}
        <div className="flex justify-between items-center border-b border-outline-variant/20 pb-2 mb-6 relative z-10">
          <h4 className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest">Manifiestos de Misión Anteriores</h4>
          <Link to="/dashboard/cliente/pedidos" className="font-label text-[10px] uppercase font-bold text-primary hover:underline flex items-center gap-1 transition-all">
            Historial Completo <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          {[
            { id: '7102', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw', date: '12 SEP 2024', status: 'Completado' },
            { id: '7085', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQj8y0V5DkU_k9339Z5W7-L0vXjP-_r6UfP-m_uXNf8n9r0s0Vf-H-H-I', date: '05 SEP 2024', status: 'Completado' }
          ].map((order) => (
            <div key={order.id} className="p-4 border border-outline-variant/10 rounded-xl bg-surface hover:bg-surface-container-low transition-all group flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center border border-outline-variant/10 p-1 shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <img src={order.img} alt={`Order ${order.id}`} className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              <div className="flex-1">
                <p className="font-headline font-black text-sm text-on-surface">ORDEN #OP-{order.id}</p>
                <p className="font-label text-[9px] text-on-surface-variant uppercase tracking-widest mt-0.5">{order.date} • {order.status}</p>
              </div>
              <Link to={`/dashboard/cliente/pedido/${order.id}`} className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary/10">
                <span className="material-symbols-outlined text-xl font-bold">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
