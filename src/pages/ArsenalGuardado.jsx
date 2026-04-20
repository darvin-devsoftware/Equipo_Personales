import React from 'react';
import { Link } from 'react-router-dom';

export default function ArsenalGuardado() {
  const savedItems = [
    { id: 'p1', name: 'Mochila Recon 45L', price: '$125.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ', status: 'Optimal' },
    { id: 'p2', name: 'Botas Vanguard Alpine', price: '$245.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAS3g68SFf97wqhZnm835uhNAYpTtHZ7IRXRFonbU05N9gamDrQbPB_2t-2V46SRLFONnC-UwKJ4E33zroNCxpZeiS9lncoENPfVPJqo1FbLECReB-QQkkyYVxQkj09MJBQmWOfRyvoc6NZqFxL8IekiRGFf2B8mf5ryYrxI30-VdBoQ2cEY32M5D5VnY-00nMf9lWYfHVGq9wX868OZH8MUe2m__8XHcJGRRNc5JWTtIRo9xqGq87oj567E-Hiht7GfbSuazgo7A', status: 'Critical' },
    { id: 'p3', name: 'Guantes K-9 Tactical', price: '$45.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw', status: 'Optimal' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
        <div className="flex items-center justify-between mb-8 border-b border-outline-variant/10 pb-4">
          <h3 className="font-headline text-xl font-bold uppercase flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">favorite</span>
            Arsenal Guardado
          </h3>
          <span className="font-label text-[10px] uppercase font-black tracking-widest text-on-surface-variant">3 Items en Reserva</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {savedItems.map((item) => (
            <div key={item.id} className="bg-surface group flex flex-col border border-outline-variant/10 rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300">
              <div className="relative aspect-square bg-surface-container-low overflow-hidden flex items-center justify-center p-6">
                <button className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-sm text-error hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
                <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute bottom-3 left-3 px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter border ${item.status === 'Optimal' ? 'bg-[#afd09d]/10 text-primary border-primary/20' : 'bg-error/10 text-error border-error/20'}`}>
                   Stock {item.status}
                </div>
              </div>
              
              <div className="p-4 flex flex-col flex-grow">
                <Link to={`/producto/${item.id}`} className="font-headline font-black text-sm text-on-surface uppercase mb-1 hover:text-primary transition-colors leading-tight">{item.name}</Link>
                <p className="font-mono font-black text-base text-primary mb-4">{item.price}</p>
                <button className="mt-auto w-full bg-on-surface text-surface py-3 px-4 font-label text-[10px] uppercase font-bold tracking-widest rounded-lg hover:bg-primary transition-all flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                  Requerir Ahora
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Sección de Recomendaciones Tácticas */}
      <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/10">
        <p className="font-label text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-4 flex items-center gap-2">
           <span className="material-symbols-outlined text-[16px] text-primary">lightbulb</span>
           Sugerencia de Inteligencia
        </p>
        <p className="font-body text-xs text-on-surface-variant leading-relaxed">
          Basado en tu arsenal guardado, el <strong className="text-on-surface">Cinto Táctico Gen-3</strong> podría ser esencial para tu configuración actual. <Link to="/catalogo" className="text-primary font-bold hover:underline">Ver detalles →</Link>
        </p>
      </div>
    </div>
  );
}
