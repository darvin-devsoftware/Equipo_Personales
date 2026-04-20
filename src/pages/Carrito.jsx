import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_CART_ITEMS = [
  {
    id: 'cart-1',
    name: 'Mochila Táctica Recon 45L',
    brand: 'Vanguard',
    price: 145.00,
    color: 'Verde Olivo',
    size: 'Unica',
    stock: 'Inventario Confirmado',
    stockClass: 'bg-green-100 text-green-800 border-green-200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ',
    quantity: 1
  },
  {
    id: 'cart-2',
    name: 'Guantes de Combate K-9',
    brand: 'Vanguard',
    price: 45.00,
    color: 'Negro',
    size: 'L',
    stock: 'Quedan 3',
    stockClass: 'bg-orange-100 text-orange-800 border-orange-200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw',
    quantity: 1
  }
];

export default function Carrito() {
  const [items, setItems] = useState(MOCK_CART_ITEMS);

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQ = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQ };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <main className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-24 mt-16 flex-grow w-full relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      
      <header className="mb-12 border-b border-outline-variant/20 pb-8 flex justify-between items-end flex-wrap gap-4">
        <div>
          <p className="font-label text-xs uppercase tracking-widest text-primary font-bold mb-2 flex items-center gap-2">
            <span className="w-4 h-[2px] bg-primary"></span>
            Revisión de Loadout
          </p>
          <h1 className="font-headline text-4xl md:text-6xl font-black tracking-tight text-on-surface uppercase">
            Equipo Seleccionado
          </h1>
        </div>
        <Link to="/catalogo" className="font-label text-xs font-bold text-on-surface-variant hover:text-on-surface uppercase tracking-widest transition-colors flex items-center gap-2 border border-outline-variant/30 py-3 px-6 rounded-md hover:bg-black/5 bg-white">
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          Continuar Comprando
        </Link>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Items Section */}
        <div className="w-full lg:w-[65%] space-y-6">
          {items.map((item, index) => (
            <div key={item.id} className="group bg-white rounded-xl p-4 md:p-6 border border-outline-variant/20 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col sm:flex-row gap-6 items-center sm:items-stretch animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
              
              {/* Image Container */}
              <div 
                className="w-full sm:w-40 h-48 sm:h-auto bg-[#F3F4F3] rounded-lg bg-cover bg-center shrink-0 border border-outline-variant/10 group-hover:border-primary/30 transition-colors" 
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
              
              {/* Info Container */}
              <div className="flex-1 flex flex-col justify-between w-full">
                <div className="mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className={`inline-block px-3 py-1 font-label text-[9px] uppercase tracking-widest font-bold border rounded-sm mb-3 ${item.stockClass}`}>
                        {item.stock}
                      </div>
                      <h3 className="font-headline text-xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                      <p className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-wider">{item.brand}</p>
                    </div>
                    {/* Delete Button Mobile -> Top Right, Desktop -> Right align */}
                    <button onClick={() => removeItem(item.id)} aria-label="Remove item" className="absolute top-4 right-4 sm:static text-outline hover:text-error transition-colors p-2 hover:bg-error/10 rounded-full">
                      <span className="material-symbols-outlined text-[20px]">delete_outline</span>
                    </button>
                  </div>
                  
                  {/* Variants Grid */}
                  <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                    <div>
                      <span className="block font-label text-[10px] text-on-surface-variant uppercase mb-1">Color</span>
                      <span className="font-body text-sm font-semibold">{item.color}</span>
                    </div>
                    <div>
                      <span className="block font-label text-[10px] text-on-surface-variant uppercase mb-1">Talla</span>
                      <span className="font-body text-sm font-semibold">{item.size}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-outline-variant/10 pt-4 mt-auto">
                  {/* Quantity Control */}
                  <div className="flex items-center w-[120px] h-10 bg-surface-container-low border border-outline-variant/30 rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity" className="w-10 h-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors border-r border-outline-variant/20">
                      <span className="material-symbols-outlined text-[16px]">remove</span>
                    </button>
                    <span className="flex-grow font-headline font-bold text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity" className="w-10 h-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors border-l border-outline-variant/20">
                      <span className="material-symbols-outlined text-[16px]">add</span>
                    </button>
                  </div>
                  
                  {/* Price */}
                  <div className="text-right">
                    <span className="block font-label text-[10px] text-on-surface-variant uppercase pb-1">Subtotal Item</span>
                    <span className="font-headline font-black text-xl text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <div className="text-center py-20 px-6 bg-white border border-outline-variant/20 rounded-xl shadow-sm">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-30 mb-4 block">production_quantity_limits</span>
              <h2 className="font-headline text-2xl font-bold text-on-surface mb-2 uppercase">Centro de Carga Vacío</h2>
              <p className="font-body text-on-surface-variant mb-6">No has seleccionado ningún equipo táctico para tu inventario.</p>
              <Link to="/catalogo" className="inline-flex items-center gap-2 bg-on-surface text-surface px-8 py-4 rounded-lg font-headline text-sm uppercase tracking-widest font-bold hover:bg-primary transition-colors">
                Ingresar al Catálogo
                <span className="material-symbols-outlined text-[18px]">east</span>
              </Link>
            </div>
          )}
        </div>

        {/* Order Summary Section */}
        {items.length > 0 && (
        <div className="w-full lg:w-[35%]">
          <div className="bg-white rounded-2xl p-8 sticky top-[100px] border border-outline-variant/20 shadow-md">
            <h2 className="font-headline text-xl font-black text-on-surface mb-6 uppercase tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">receipt_long</span>
              Resumen Táctico
            </h2>
            
            {/* Discount Code */}
            <div className="mb-8 p-4 bg-surface-container-lowest border border-outline-variant/20 rounded-lg">
              <label className="block font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3" htmlFor="discount">Código Operativo (Cupón)</label>
              <div className="flex gap-2">
                <input type="text" id="discount" placeholder="Ej. BRAVO_24" className="w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary text-on-surface font-headline uppercase font-bold text-sm py-3 px-4 transition-colors" />
                <button className="bg-surface-container-high text-on-surface hover:bg-primary hover:text-white px-5 py-2 rounded font-label font-bold text-xs uppercase tracking-widest transition-colors border border-outline-variant/30">Aplicar</button>
              </div>
            </div>

            <div className="space-y-4 font-body text-sm mb-6 pb-6 border-b border-outline-variant/20">
              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Subtotal ({items.length} items)</span>
                <span className="font-headline font-bold text-on-surface">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Envío Logístico</span>
                <span className="font-headline font-bold text-on-surface">Calculado en Checkout</span>
              </div>
              <div className="flex justify-between items-center text-on-surface-variant">
                <span>Impuestos</span>
                <span className="font-headline font-bold text-on-surface">$0.00</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-8 bg-surface-container-lowest p-4 rounded-lg border border-primary/20">
              <span className="font-headline text-sm font-bold text-on-surface uppercase tracking-widest">Total Operación</span>
              <span className="font-headline text-4xl font-black text-primary">${subtotal.toFixed(2)}</span>
            </div>
            
            {/* Checkout Button */}
            <Link to="/checkout" className="w-full bg-on-surface text-surface hover:bg-primary hover:text-white font-headline font-black text-sm uppercase tracking-[0.1em] py-5 rounded-xl transition-all flex justify-center items-center gap-3 shadow-[0_10px_20px_rgba(0,0,0,0.1)] group">
              Proceder al Checkpoint
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span>
            </Link>

            <div className="mt-8 flex items-center justify-center gap-4 bg-green-50/50 p-4 rounded-lg border border-green-100">
              <span className="material-symbols-outlined text-green-700 text-3xl">verified_user</span>
              <p className="font-label text-[10px] uppercase text-green-800 tracking-wider font-bold">
                Carga Segura<br/><span className="text-green-600/80 normal-case font-body tracking-normal text-[11px] font-normal">Transacción encriptada AES-256</span>
              </p>
            </div>
          </div>
        </div>
        )}
      </div>
    </main>
  );
}
