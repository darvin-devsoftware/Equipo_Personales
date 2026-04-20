import React from 'react';
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';

export default function DashboardCliente() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('vanguard_logged_in');
    localStorage.removeItem('vanguard_role');
    navigate('/');
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen pt-24 pb-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Header del Dashboard */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/20">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#afd09d] animate-pulse"></span>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] font-bold text-primary">Sesión Activa</span>
            </div>
            <h1 className="font-headline text-3xl md:text-5xl font-black tracking-tight text-on-surface uppercase">
              Mi <span className="text-primary">Cuenta</span>
            </h1>
          </div>
          <button onClick={handleLogout} className="inline-flex items-center gap-2 px-4 py-2 border border-outline-variant/30 text-on-surface hover:text-[#c44545] hover:border-[#c44545]/50 transition-colors font-label font-bold uppercase tracking-widest text-xs rounded-md">
            Desconectar <span className="material-symbols-outlined text-[16px]">logout</span>
          </button>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Panel Lateral: Perfil */}
          <aside className="w-full lg:w-[320px] flex flex-col gap-6">
            <div className="bg-surface-container-low p-6 border border-outline-variant/10 rounded-xl shadow-sm relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
               <div className="flex items-center gap-4 mb-6 relative z-10">
                 <div className="w-16 h-16 bg-surface-container-highest border border-outline-variant/30 rounded-lg flex items-center justify-center">
                   <span className="material-symbols-outlined text-3xl text-on-surface-variant">person</span>
                 </div>
                 <div>
                   <h2 className="font-headline font-bold text-lg text-on-surface uppercase leading-none mb-1">D. Rodríguez</h2>
                   <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">ID: VNG-94812</p>
                 </div>
               </div>
               <div className="space-y-3 font-body text-sm border-t border-outline-variant/10 pt-4 relative z-10">
                 <div className="flex justify-between items-center">
                   <span className="text-on-surface-variant uppercase text-[10px] font-bold tracking-widest">Estado</span>
                   <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">Autorizado</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-on-surface-variant uppercase text-[10px] font-bold tracking-widest">Nivel</span>
                   <span className="text-on-surface font-headline font-bold">Plata (T2)</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-on-surface-variant uppercase text-[10px] font-bold tracking-widest">Despliegues Totales</span>
                   <span className="text-on-surface font-headline font-bold">14</span>
                 </div>
               </div>
            </div>

            <nav className="bg-surface-container-low border border-outline-variant/10 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <NavLink end to="/dashboard/cliente" className={({isActive}) => `flex items-center gap-3 p-4 font-headline text-sm font-bold uppercase tracking-wider border-l-4 transition-colors ${isActive ? 'bg-surface-container text-primary border-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface border-transparent'}`}>
                <span className="material-symbols-outlined text-lg">dashboard</span>
                Resumen General
              </NavLink>
              <NavLink to="/dashboard/cliente/pedidos" className={({isActive}) => `flex items-center gap-3 p-4 font-headline text-sm font-bold uppercase tracking-wider border-l-4 transition-colors ${isActive ? 'bg-surface-container text-primary border-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface border-transparent'}`}>
                <span className="material-symbols-outlined text-lg">inventory_2</span>
                Mis Pedidos
              </NavLink>
              <NavLink to="/dashboard/cliente/guardado" className={({isActive}) => `flex items-center gap-3 p-4 font-headline text-sm font-bold uppercase tracking-wider border-l-4 transition-colors ${isActive ? 'bg-surface-container text-primary border-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface border-transparent'}`}>
                <span className="material-symbols-outlined text-lg">favorite</span>
                Favoritos
              </NavLink>
              <NavLink to="/dashboard/cliente/perfil" className={({isActive}) => `flex items-center gap-3 p-4 font-headline text-sm font-bold uppercase tracking-wider border-l-4 transition-colors ${isActive ? 'bg-surface-container text-primary border-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface border-transparent'}`}>
                <span className="material-symbols-outlined text-lg">settings</span>
                Ajustes
              </NavLink>
            </nav>
          </aside>

          {/* Panel Principal */}
          <main className="flex-1">
             <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
