import React, { useState } from 'react';

export default function Soporte() {
  const [activeAuthTab, setActiveAuthTab] = useState('login');

  return (
    <main className="flex-grow flex flex-col lg:flex-row w-full min-h-[calc(100vh-64px)] bg-[#070b09] text-stone-100 relative overflow-hidden font-body">
      
      {/* Intense Background Mesh & Image */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
        <img alt="HQ" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLRK61GhfqSW1b7WIXb-t82bpaq4OJfej1IA_1si5uu1WtethqZbZlKLQeOFGAhagTu5lJpTMvRilPlL2JdiBrLxukXrWkerxsEoEotncXA94FgiGfon1s6WBAXzZtk5DZrqZKV1bwv3HRNyk1yMP37O0AIMomJLj4pO1zYOgz74yuuwmzUmsQsdc4NpHVYflAHg_SSzJofvl7P1lKijXMuxu54LRtTLgoYm-1pfn0dK1qvu8SmP_ps6h7ObT1Dhfgwgue54ypfw" className="w-full h-full object-cover filter grayscale opacity-20" />
      </div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-[#070b09]/90 to-[#070b09] pointer-events-none"></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>

      {/* Left Column: Authentication (Glassmorphism) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-16 xl:p-24 z-10 relative">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-10">
            <div className="inline-flex items-center justify-center bg-white/5 border border-white/10 text-[#afd09d] text-xs font-bold uppercase tracking-widest px-4 py-1.5 mb-6 rounded shadow-[0_0_15px_rgba(175,208,157,0.1)] backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#afd09d] mr-2 animate-pulse"></span>
              Portal de Acceso
            </div>
            <h1 className="font-headline text-5xl font-black text-white mb-4 tracking-tighter uppercase leading-none">
              Identificación <br/><span className="text-[#afd09d]">Operativa</span>
            </h1>
            <p className="text-stone-400 font-label text-sm max-w-sm leading-relaxed">
              Sistema de alta seguridad. Ingrese sus credenciales o solicite un nuevo perfil de acceso al inventario clasificado.
            </p>
          </div>

          {/* Premium Auth Card */}
          <div className="bg-white/[0.02] backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#afd09d] to-transparent opacity-50"></div>
            
            {/* Tabs */}
            <div className="flex border-b border-white/10">
              <button 
                onClick={() => setActiveAuthTab('login')}
                className={`w-1/2 py-5 font-headline font-bold uppercase tracking-widest text-xs transition-all ${activeAuthTab === 'login' ? 'text-white bg-white/5 border-b-2 border-[#afd09d] box-content -mb-[1px]' : 'text-stone-500 hover:text-stone-300'}`}
              >
                Ingresar
              </button>
              <button 
                onClick={() => setActiveAuthTab('register')}
                className={`w-1/2 py-5 font-headline font-bold uppercase tracking-widest text-xs transition-all ${activeAuthTab === 'register' ? 'text-white bg-white/5 border-b-2 border-[#afd09d] box-content -mb-[1px]' : 'text-stone-500 hover:text-stone-300'}`}
              >
                Solicitar Acceso
              </button>
            </div>

            {/* Login Tab Content */}
            {activeAuthTab === 'login' && (
              <div className="p-8 pb-10">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2" htmlFor="login-email">ID Electrónico</label>
                    <div className="relative group">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none material-symbols-outlined text-stone-500 group-focus-within:text-[#afd09d] transition-colors">fingerprint</span>
                      <input className="w-full bg-black/40 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white placeholder-stone-600 focus:ring-1 focus:ring-[#afd09d] focus:border-[#afd09d] transition-all font-body text-sm outline-none shadow-inner" id="login-email" placeholder="operador@comando.com" type="email" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400" htmlFor="login-password">Clave de Seguridad</label>
                      <button type="button" className="font-label text-xs text-[#afd09d] font-medium hover:text-white transition-colors">¿Reestablecer?</button>
                    </div>
                    <div className="relative group">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none material-symbols-outlined text-stone-500 group-focus-within:text-[#afd09d] transition-colors">key</span>
                      <input className="w-full bg-black/40 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white placeholder-stone-600 focus:ring-1 focus:ring-[#afd09d] focus:border-[#afd09d] transition-all font-body text-sm outline-none shadow-inner" id="login-password" placeholder="••••••••" type="password" />
                    </div>
                  </div>
                  <button className="w-full bg-[#afd09d] text-[#070b09] font-headline font-black uppercase tracking-[0.2em] py-4 px-6 rounded-lg hover:bg-white hover:shadow-[0_0_20px_rgba(175,208,157,0.4)] transition-all flex justify-center items-center gap-3 mt-8 shadow-lg">
                    Autorizar Acceso
                    <span className="material-symbols-outlined text-sm">lock_open</span>
                  </button>
                </form>
              </div>
            )}

            {/* Register Tab Content */}
            {activeAuthTab === 'register' && (
              <div className="p-8 pb-10">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2" htmlFor="reg-name">Nombre de Operador</label>
                    <div className="relative group">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none material-symbols-outlined text-stone-500 group-focus-within:text-[#afd09d] transition-colors">badge</span>
                      <input className="w-full bg-black/40 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white placeholder-stone-600 focus:ring-1 focus:ring-[#afd09d] focus:border-[#afd09d] transition-all font-body text-sm outline-none shadow-inner" id="reg-name" placeholder="Rango / Nombre" type="text" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-label text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2" htmlFor="reg-email">Canal Seguro (Email)</label>
                    <div className="relative group">
                      <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none material-symbols-outlined text-stone-500 group-focus-within:text-[#afd09d] transition-colors">radar</span>
                      <input className="w-full bg-black/40 border border-white/10 rounded-lg pl-12 pr-4 py-3.5 text-white placeholder-stone-600 focus:ring-1 focus:ring-[#afd09d] focus:border-[#afd09d] transition-all font-body text-sm outline-none shadow-inner" id="reg-email" placeholder="operador@comando.com" type="email" />
                    </div>
                  </div>
                  <button className="w-full bg-transparent border border-[#afd09d] text-[#afd09d] font-headline font-black uppercase tracking-[0.2em] py-4 px-6 rounded-lg hover:bg-[#afd09d] hover:text-[#070b09] transition-all flex justify-center items-center gap-3 mt-8">
                    Solicitar Validación
                    <span className="material-symbols-outlined text-sm">security</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Contact Info & Support */}
      <div className="w-full lg:w-1/2 relative z-10 flex flex-col justify-center p-8 lg:p-16 xl:p-24 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-20">
        
        <div className="max-w-md mx-auto lg:mx-0 w-full relative">
          <div className="mb-12">
            <h3 className="font-headline text-3xl font-bold text-white mb-3 uppercase tracking-wider flex items-center gap-3">
              <span className="material-symbols-outlined text-[#afd09d] text-4xl">headphones</span> Comms
            </h3>
            <p className="font-body text-stone-400 text-sm leading-relaxed">
              Establezca contacto directo con el Cuartel General. Nuestras líneas operan encriptadas garantizando absoluta confidencialidad en requerimientos tácticos mayores.
            </p>
          </div>

          <div className="space-y-4 mb-12">
            {/* Contact Item */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-5 hover:bg-white/10 hover:border-[#afd09d]/30 transition-all group">
              <div className="p-3 rounded-lg bg-black/40 text-[#afd09d] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-xl">satellite_alt</span>
              </div>
              <div>
                <h4 className="font-headline text-xs font-bold text-white uppercase tracking-[0.1em] mb-1">Coordenadas Base</h4>
                <p className="font-body text-sm text-stone-400">Sector Industrial Alpha<br/>450 Avenida Táctica, ZC 10001</p>
              </div>
            </div>
            
            {/* Contact Item */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-5 hover:bg-white/10 hover:border-[#afd09d]/30 transition-all group">
              <div className="p-3 rounded-lg bg-black/40 text-[#afd09d] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-xl">settings_phone</span>
              </div>
              <div>
                <h4 className="font-headline text-xs font-bold text-white uppercase tracking-[0.1em] mb-1">Frecuencia Directa</h4>
                <p className="font-body text-sm text-stone-400">
                  Urgencias 24/7 (Cuentas Verificadas)<br/>
                  <span className="text-[#afd09d]">+1 (555) 890-1234</span>
                </p>
              </div>
            </div>
          </div>

          {/* Secure Transmission Box */}
          <div className="relative">
             <div className="absolute -left-4 top-4 bottom-4 w-1 bg-[#afd09d] rounded-r opacity-50"></div>
             <form className="space-y-4 pl-4" onSubmit={(e) => e.preventDefault()}>
               <h4 className="font-headline text-sm font-bold text-white uppercase tracking-widest mb-4">Transmisión Clasificada</h4>
               <input className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-[#afd09d] focus:bg-black/50 transition-all outline-none" placeholder="Su Canal (Correo)" type="email" />
               <textarea className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-[#afd09d] focus:bg-black/50 transition-all outline-none resize-none h-24" placeholder="Reporte de situación..."></textarea>
               <button className="text-xs font-headline font-bold uppercase tracking-[0.2em] text-[#afd09d] flex items-center gap-2 hover:text-white transition-colors" type="submit">
                 Despachar Mensaje
                 <span className="material-symbols-outlined text-sm">east</span>
               </button>
             </form>
          </div>

        </div>
      </div>
    </main>
  );
}
