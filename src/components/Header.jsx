import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('vanguard_logged_in') === 'true');
  const userRole = localStorage.getItem('vanguard_role');

  const handleLogout = () => {
    localStorage.removeItem('vanguard_logged_in');
    localStorage.removeItem('vanguard_role');
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalogo?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <>
    <header className="fixed top-0 w-full z-50 bg-[#fcf9f8] backdrop-blur-md flex justify-between items-center px-4 md:px-8 h-16 max-w-full border-b border-outline-variant/10">
      {/* Sección Izquierda */}
      <div className="flex items-center gap-4 md:gap-8 flex-1 md:flex-none">
        {/* Menu Icon Mobile */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden flex items-center justify-center text-stone-900 focus:outline-none"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        {/* Centrado Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center justify-center">
          <img src="/vanguard-logo.png" alt="Vanguard Tactical Logo" className="h-[28px] md:h-10 w-auto mix-blend-multiply" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <NavLink 
            to="/" 
            className={({ isActive }) => `font-headline tracking-tight text-[11px] uppercase font-bold transition-colors ${isActive ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Inicio
          </NavLink>
          <div className="relative group">
            <button className="font-headline tracking-tight text-[11px] uppercase text-on-surface-variant group-hover:text-primary transition-colors flex items-center gap-1 cursor-pointer font-bold">
              Productos <span className="material-symbols-outlined text-sm transition-transform group-hover:rotate-180">expand_more</span>
            </button>
            <div className="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-white border border-outline-variant/30 shadow-xl rounded-sm py-3 flex flex-col">
                <Link to="/catalogo?categoria=outdoor" className="px-5 py-2 text-[10px] font-label uppercase tracking-widest text-on-surface hover:bg-primary/10 hover:text-primary transition-colors">Tactical Armor</Link>
                <Link to="/catalogo?categoria=camping" className="px-5 py-2 text-[10px] font-label uppercase tracking-widest text-on-surface hover:bg-primary/10 hover:text-primary transition-colors">Extracción</Link>
                <Link to="/catalogo?categoria=calzado" className="px-5 py-2 text-[10px] font-label uppercase tracking-widest text-on-surface hover:bg-primary/10 hover:text-primary transition-colors">Calzado Ops</Link>
                <Link to="/catalogo" className="px-5 py-2 text-[10px] font-label uppercase tracking-widest font-black text-primary border-t border-outline-variant/10 mt-2 pt-3">Despliegue Full</Link>
              </div>
            </div>
          </div>
          <NavLink 
            to="/blog" 
            className={({ isActive }) => `font-headline tracking-tight text-[11px] uppercase font-bold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Blogs
          </NavLink>
          <NavLink 
            to="/soporte" 
            className={({ isActive }) => `font-headline tracking-tight text-[11px] uppercase font-bold transition-colors ${isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Contáctanos
          </NavLink>
        </nav>
      </div>

      {/* Sección Derecha */}
      <div className="flex items-center justify-end gap-3 md:gap-6 flex-1 md:flex-none">
        <form onSubmit={handleSearch} className="relative hidden lg:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[18px]">search</span>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar productos..." 
            className="bg-surface-container-low border border-outline-variant/20 rounded pl-10 pr-4 py-2 text-xs focus:ring-0 focus:border-primary transition-all w-56 placeholder:text-on-surface-variant/40 font-label tracking-wider" 
          />
        </form>
        
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
             <Link to={userRole === 'admin' ? "/dashboard/admin" : "/dashboard/cliente"} className="bg-primary text-white font-headline text-[10px] uppercase tracking-[0.2em] px-4 py-2 rounded font-black shadow-sm hover:shadow-lg hover:bg-primary/90 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">dashboard</span>
                Dashboard
             </Link>
             <button onClick={handleLogout} className="text-on-surface-variant hover:text-error transition-colors">
               <span className="material-symbols-outlined text-[20px]">logout</span>
             </button>
          </div>
        ) : (
          <Link to="/login" className="bg-on-surface text-surface font-headline text-[10px] uppercase tracking-[0.2em] px-5 py-2 rounded font-black hover:bg-primary transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            Acceso
          </Link>
        )}

        <Link to="/carrito" className="relative group">
          <span className="material-symbols-outlined text-[24px] text-on-surface group-hover:text-primary transition-colors">shopping_cart</span>
          <span className="absolute -top-2 -right-2 bg-secondary text-on-secondary text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">02</span>
        </Link>
      </div>
    </header>

    {/* Menu Móvil Lateral */}
    {mobileMenuOpen && (
      <div className="fixed inset-0 z-[100] md:hidden">
        {/* Overlay translucido con desenfoque técnico */}
        <div 
          className="absolute inset-0 bg-stone-950/40 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        {/* Panel lateral estilo táctico */}
        <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-surface flex flex-col shadow-2xl animate-fade-in custom-slide-in">
          <div className="flex justify-between items-center p-4 border-b border-outline-variant/20 bg-surface-container-lowest">
            <img src="/vanguard-logo.png" alt="Vanguard Logo" className="h-6 w-auto mix-blend-multiply" />
            <button onClick={() => setMobileMenuOpen(false)} className="bg-surface-container-highest text-on-surface rounded-full p-1 border border-outline-variant/30 flex items-center justify-center shadow-inner">
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <nav className="flex flex-col flex-grow py-4 px-4 overflow-y-auto">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="py-4 font-headline uppercase font-bold text-on-surface border-b border-outline-variant/10 text-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">trip_origin</span>
              Inicio
            </Link>
            
            <div className="py-4 border-b border-outline-variant/10">
              <span className="font-headline uppercase font-bold text-on-surface text-lg flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-primary">category</span>
                Categorías
              </span>
              <div className="flex flex-col ml-9 font-body text-on-surface-variant gap-3">
                <Link to="/catalogo?categoria=outdoor" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">Outdoor & Supervivencia</Link>
                <Link to="/catalogo?categoria=camping" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">Camping</Link>
                <Link to="/catalogo?categoria=calzado" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">Calzado Táctico</Link>
                <Link to="/catalogo" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary font-bold text-primary mt-1">Explorar Todo</Link>
              </div>
            </div>

            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="py-4 font-headline uppercase font-bold text-on-surface border-b border-outline-variant/10 text-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">public</span>
              Blogs
            </Link>
            <Link to="/soporte" onClick={() => setMobileMenuOpen(false)} className="py-4 font-headline uppercase font-bold text-on-surface border-b border-outline-variant/10 text-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">support_agent</span>
              Contáctanos
            </Link>

          </nav>
          <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest">
            {isLoggedIn ? (
              <button 
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="w-full py-4 bg-error text-white flex justify-center items-center gap-2 font-headline font-bold uppercase tracking-widest text-sm rounded border border-error/20 shadow-md"
              >
                <span className="material-symbols-outlined">logout</span>
                Cerrar Sesión
              </button>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full py-4 bg-primary text-white flex justify-center items-center gap-2 font-headline font-bold uppercase tracking-widest text-sm rounded border border-primary-container shadow-md">
                <span className="material-symbols-outlined">login</span>
                Portal de Acceso
              </Link>
            )}
          </div>
        </div>
      </div>
    )}
    </>
  );
}
