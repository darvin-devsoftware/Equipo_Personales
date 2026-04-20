import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNextStep = () => {
    setStep(Math.min(3, step + 1));
  };

  const handlePrevStep = () => {
    setStep(Math.max(1, step - 1));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    Swal.fire({
      title: 'Transacción Confirmada',
      text: 'Equipo asegurado. Tu orden táctica ha sido procesada con éxito.',
      icon: 'success',
      confirmButtonText: 'Entendido',
      background: '#fcf9f8',
      color: '#1c1c1c',
      confirmButtonColor: '#2F4A23',
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.setItem('vanguard_logged_in', 'true');
        localStorage.setItem('vanguard_role', 'cliente');
        navigate('/dashboard/cliente');
      }
    });
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col pt-16">
      
      {/* Redesigned Header for Checkout */}
      <header className="bg-white border-b border-outline-variant/20 w-full py-4 px-6 fixed top-0 z-50">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
             <img src="/vanguard-logo.png" alt="Vanguard Logo" className="h-8 w-auto mix-blend-multiply" />
          </Link>
          <div className="flex items-center text-primary bg-primary/5 px-4 py-2 rounded-md border border-primary/20">
            <span className="material-symbols-outlined mr-2 text-[18px]">lock</span>
            <span className="font-label text-xs font-bold uppercase tracking-widest">Protocolo Seguro O-1</span>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-[1440px] mx-auto w-full px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-surface-container-lowest to-transparent pointer-events-none -z-10"></div>
        
        <div className="lg:col-span-8 space-y-10">
          
          <header className="mb-8">
            <p className="font-label text-[10px] uppercase tracking-widest text-primary font-bold mb-2 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-primary"></span>
              Checkpoint {step} de 3
            </p>
            <h1 className="font-headline text-3xl md:text-5xl font-black tracking-tight text-on-surface uppercase border-none text-left">
              {step === 1 ? 'Identificación del Operador' : step === 2 ? 'Destino de Despliegue' : 'Confirmación Transaccional'}
            </h1>
          </header>

          {/* Progress Bar (Technical Style) */}
          <nav aria-label="Progress" className="mb-12">
            <ol className="flex items-center" role="list">
              {/* Step 1 */}
              <li className="relative pr-8 md:pr-24">
                <div aria-hidden="true" className="absolute inset-0 flex items-center">
                  <div className={`h-0.5 w-full relative ${step >= 1 ? 'bg-primary' : 'bg-outline-variant/40'}`}>
                    {step === 1 && <div className="absolute inset-y-0 left-0 w-full bg-primary/20 animate-pulse"></div>}
                  </div>
                </div>
                <div className={`relative flex h-8 w-8 items-center justify-center rounded-sm z-10 ${step > 1 ? 'bg-primary border-2 border-primary shadow-[0_0_15px_rgba(47,74,35,0.5)]' : step === 1 ? 'bg-surface border-2 border-primary' : 'bg-surface-container border border-outline-variant/30'}`}>
                  {step > 1 ? <span className="material-symbols-outlined text-white text-sm">check</span> : <span className={`font-headline font-bold text-sm ${step === 1 ? 'text-primary' : 'text-on-surface-variant'}`}>1</span>}
                </div>
                <span className={`absolute -bottom-7 left-3 md:left-4 -translate-x-1/2 font-label text-[10px] uppercase tracking-widest whitespace-nowrap ${step >= 1 ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>Identificación</span>
              </li>
              {/* Step 2 */}
              <li className="relative pr-8 md:pr-24">
                <div aria-hidden="true" className="absolute inset-0 flex items-center">
                  <div className={`h-[1px] w-full border-t border-dashed ${step >= 2 ? 'border-primary' : 'border-outline-variant/40'}`}></div>
                </div>
                <div className={`relative flex h-8 w-8 items-center justify-center rounded-sm z-10 ${step > 2 ? 'bg-primary border-2 border-primary shadow-[0_0_15px_rgba(47,74,35,0.5)]' : step === 2 ? 'bg-surface border-2 border-primary' : 'bg-surface-container border border-outline-variant/30'}`}>
                  {step > 2 ? <span className="material-symbols-outlined text-white text-sm">check</span> : <span className={`font-headline font-bold text-sm ${step === 2 ? 'text-primary' : 'text-on-surface-variant'}`}>2</span>}
                </div>
                <span className={`absolute -bottom-7 left-3 md:left-4 -translate-x-1/2 font-label text-[10px] uppercase tracking-widest whitespace-nowrap ${step >= 2 ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>Coordenadas</span>
              </li>
              {/* Step 3 */}
              <li className="relative">
                <div className={`relative flex h-8 w-8 items-center justify-center rounded-sm z-10 ${step === 3 ? 'bg-surface border-2 border-primary' : 'bg-surface-container border border-outline-variant/30'}`}>
                  <span className={`font-headline font-medium text-sm ${step === 3 ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>3</span>
                </div>
                <span className={`absolute -bottom-7 left-3 md:left-4 -translate-x-1/2 font-label text-[10px] uppercase tracking-widest whitespace-nowrap ${step === 3 ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>Transacción</span>
              </li>
            </ol>
          </nav>

          <section className="bg-white p-6 md:p-10 rounded-2xl border border-outline-variant/20 shadow-sm relative">
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); if(step < 3) handleNextStep(); else handlePayment(e); }}>
              
              {/* STEP 1: Identificación */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h2 className="font-headline text-xl font-bold tracking-tight mb-8 uppercase flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                    <span className="material-symbols-outlined text-primary">badge</span>
                    Datos de la Unidad
                  </h2>
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Nombre del Operador</label>
                        <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface" type="text" defaultValue="Darvin"/>
                      </div>
                      <div>
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Apellidos</label>
                        <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface" type="text" defaultValue="Rodríguez"/>
                      </div>
                    </div>
                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Canal de Comunicación (Email)</label>
                      <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-on-surface" type="email" placeholder="ejemplo@comando.com"/>
                    </div>
                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Enlace Directo (Teléfono)</label>
                      <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-on-surface" type="tel" placeholder="+52 55 1234 5678"/>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Coordenadas */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h2 className="font-headline text-xl font-bold tracking-tight mb-8 uppercase flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                    <span className="material-symbols-outlined text-primary">pin_drop</span>
                    Coordenadas Logísticas
                  </h2>
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 space-y-6">
                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Línea Principal (Calle, Nro)</label>
                      <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface" placeholder="Ej. Av. de los Insurgentes Sur 1234" type="text" />
                    </div>

                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Datos Complementarios (Apt, Int)</label>
                      <input className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-on-surface" type="text"/>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="sm:col-span-1">
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Código Postal</label>
                        <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface tracking-wider" type="text"/>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Ciudad/Sede</label>
                        <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface" type="text"/>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Estado/Provincia</label>
                        <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface" type="text"/>
                      </div>
                      <div>
                        <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Territorio</label>
                        <select className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm text-on-surface appearance-none">
                          <option>México</option>
                          <option>Estados Unidos</option>
                          <option>Canadá</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <h3 className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Método de Extracción</h3>
                    <label className="flex items-center justify-between p-4 border-2 border-primary rounded-xl cursor-pointer bg-primary/5">
                      <div className="flex items-center gap-4">
                        <input type="radio" name="shipping" className="text-primary focus:ring-primary" defaultChecked />
                        <div>
                          <p className="font-headline font-bold text-on-surface">Transporte Táctico Estándar</p>
                          <p className="font-body text-xs text-on-surface-variant">Entrega estimada en 3-5 días (Vía Aérea)</p>
                        </div>
                      </div>
                      <span className="font-headline font-black text-lg text-primary">$15.00</span>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 3: Pago */}
              {step === 3 && (
                <div className="animate-fade-in">
                  <h2 className="font-headline text-xl font-bold tracking-tight mb-8 uppercase flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                    <span className="material-symbols-outlined text-primary">credit_card</span>
                    Credenciales de Pago
                  </h2>
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <label className="flex items-center gap-3 p-4 border border-outline-variant/40 rounded-lg cursor-pointer bg-white hover:border-primary transition-colors">
                          <input type="radio" name="paymentMethod" defaultChecked className="text-primary focus:ring-primary" />
                          <span className="font-headline font-bold text-sm uppercase">Tarjeta Fiduciaria</span>
                          <span className="material-symbols-outlined ml-auto text-on-surface-variant">payment</span>
                        </label>
                        <label className="flex items-center gap-3 p-4 border border-outline-variant/40 rounded-lg cursor-pointer bg-white hover:border-primary transition-colors">
                          <input type="radio" name="paymentMethod" className="text-primary focus:ring-primary" />
                          <span className="font-headline font-bold text-sm uppercase">PayPal / Digital</span>
                          <span className="material-symbols-outlined ml-auto text-on-surface-variant">account_balance_wallet</span>
                        </label>
                    </div>

                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Número de Tarjeta (Mock)</label>
                      <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm tracking-widest placeholder:tracking-normal" type="text" placeholder="0000 0000 0000 0000" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                       <div>
                         <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Caducidad</label>
                         <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm tracking-widest placeholder:tracking-normal" type="text" placeholder="MM/YY" />
                       </div>
                       <div>
                         <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">CVV (Código Seguridad)</label>
                         <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm tracking-widest placeholder:tracking-normal" type="password" placeholder="•••" maxLength="4" />
                       </div>
                    </div>
                    <div>
                      <label className="block font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Nombre Válido (Como aparece en tarjeta)</label>
                      <input required className="block w-full bg-white border border-outline-variant/30 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline font-bold text-sm uppercase" type="text" />
                    </div>
                  </div>
                </div>
              )}

              {/* Botones de Navegación del Wizard */}
              <div className="pt-8 flex flex-col sm:flex-row justify-between items-center border-t border-outline-variant/20 gap-4 mt-8">
                 {step > 1 ? (
                   <button type="button" onClick={handlePrevStep} className="text-on-surface-variant font-label text-xs uppercase tracking-widest font-bold hover:text-primary transition-colors flex items-center gap-1 group">
                     <span className="material-symbols-outlined text-[16px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                     Retrocender Checkpoint
                   </button>
                 ) : (
                   <Link to="/carrito" className="text-on-surface-variant font-label text-xs uppercase tracking-widest font-bold hover:text-primary transition-colors flex items-center gap-1 group">
                     <span className="material-symbols-outlined text-[16px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                     Volver a Inventario
                   </Link>
                 )}
                 
                 <button type="submit" className="w-full sm:w-auto bg-on-surface text-surface font-headline font-black text-sm uppercase tracking-widest py-4 px-10 rounded-xl hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(0,0,0,0.1)] group">
                   {step < 3 ? 'Avanzar Checkpoint' : 'Confirmar y Pagar'}
                   {step < 3 ? <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span> : <span className="material-symbols-outlined">shield_locked</span>}
                 </button>
              </div>
            </form>
          </section>
        </div>

        {/* Sidebar Summary */}
        <aside className="lg:col-span-4 relative">
          <div className="sticky top-24 bg-surface-container-low rounded-2xl p-6 md:p-8 border border-outline-variant/10 shadow-sm">
            <h3 className="font-headline text-lg font-black tracking-tight mb-6 uppercase border-b border-outline-variant/20 pb-4">
              Orden Emitida
            </h3>
            
            <ul className="space-y-4 mb-6" role="list">
              <li className="flex items-center gap-4 bg-white p-3 rounded-xl border border-outline-variant/10">
                <div className="h-16 w-16 rounded-md overflow-hidden bg-[#F3F4F3] shrink-0 border border-outline-variant/5">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXj5iLw659UQdF59ao7-0ljLw4Ub0y72JK8lwS8vZci-KbH_4yCRuZ4hm5NYyaouvsqzAO-ktnvchnc_ZGRkysZLbsIjnUXNt25WTtG8yXXG4W9hiLoEzDCAnt_TgGvdqEjChm35ZWEwXrpyUEY6zGOCNOMumMYWZE2qADBkTuv1JYUp83jB-tu7kERKtPt6NSb8TXhkqVOWp-7Q_MoaZhOteIZOetWcoSJamugVGz_hUum9j5eIDrLKSBI0DoUb0ZqXstoRU_BQ" alt="Tactical backpack" className="h-full w-full object-cover mix-blend-multiply p-1" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h4 className="font-headline font-bold text-xs uppercase text-on-surface line-clamp-1">Mochila Táctica Recon 45L</h4>
                  <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-wider mb-1">Verde Olivo</p>
                  <p className="font-headline font-bold text-sm text-primary">$145.00</p>
                </div>
              </li>
              <li className="flex items-center gap-4 bg-white p-3 rounded-xl border border-outline-variant/10">
                <div className="h-16 w-16 rounded-md overflow-hidden bg-[#F3F4F3] shrink-0 border border-outline-variant/5">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3qYaa9eQl6FxEBSAPDEBViKkylFn_j_l__plfg1iJoJj0e-ueWKstdM4DdCla5RaHJzNPMKzfoCWl4OxVBNmF1mwwcL8n0TjW4dMXulmSsUobQdSIqikmgG0JI3yKPXoCD45pvTbP4vUAqEDhXShM2HC64PcX9Wy-qoB-JCxj5PfbLCgydrrBpSlhpvh8OXHsTTlele-m6amytrUL5nu2r96eUCaKSXizTqDjGnA8VQnFdtghalTQvXn0kMgvHF23eJrsaiIIGw" alt="Tactical gloves" className="h-full w-full object-cover mix-blend-multiply p-1" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h4 className="font-headline font-bold text-xs uppercase text-on-surface line-clamp-1">Guantes K-9</h4>
                  <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-wider mb-1">Talla L</p>
                  <p className="font-headline font-bold text-sm text-primary">$45.00</p>
                </div>
              </li>
            </ul>

            <div className="bg-white rounded-xl p-5 border border-outline-variant/10">
              <dl className="space-y-3 text-sm text-on-surface font-body">
                <div className="flex items-center justify-between">
                  <dt className="text-on-surface-variant text-xs uppercase tracking-wider font-label font-bold">Subtotal</dt>
                  <dd className="font-headline font-bold">$190.00</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-on-surface-variant text-xs uppercase tracking-wider font-label font-bold">Envío</dt>
                  <dd className="font-headline font-bold">${step >= 2 ? '15.00' : '---'}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-on-surface-variant text-xs uppercase tracking-wider font-label font-bold">Impuestos</dt>
                  <dd className="font-headline font-bold">$15.20</dd>
                </div>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-outline-variant/20">
                  <dt className="font-headline font-black text-sm uppercase tracking-widest text-primary">Inversión Total</dt>
                  <dd className="font-headline font-black text-2xl text-primary">${step >= 2 ? '220.20' : '205.20'}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex gap-3 bg-surface p-4 rounded-xl border border-outline-variant/10">
               <span className="material-symbols-outlined text-green-600 text-xl">shield_locked</span>
               <div>
                 <p className="font-label text-[10px] uppercase font-bold text-on-surface tracking-widest mb-1">Red Segura Militar</p>
                 <p className="font-body text-[11px] text-on-surface-variant leading-tight">Su transacción está protegida por encriptación AES-256 bit de punto a punto.</p>
               </div>
            </div>
            
          </div>
        </aside>
      </main>
    </div>
  );
}
