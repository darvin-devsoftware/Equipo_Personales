import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalogo?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  return (
    <>
    <header className="fixed top-0 w-full z-50 bg-[#fcf9f8] dark:bg-stone-950/80 backdrop-blur-md flex justify-between items-center px-4 md:px-8 h-16 max-w-full">
      {/* Sección Izquierda */}
      <div className="flex items-center gap-4 md:gap-8 flex-1 md:flex-none">
        {/* Menu Icon Mobile */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden flex items-center justify-center text-stone-900 focus:outline-none"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        {/* Centrado Logo (Absolute en Mobile, Relativo en Desktop para respetar el flex izquierdo) */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center justify-center">
          <img src="/vanguard-logo.png" alt="Vanguard Tactical Logo" className="h-[28px] md:h-10 w-auto mix-blend-multiply" />
        </Link>

        {/* Creado contenedor desktop para nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <NavLink 
            to="/" 
            className={({ isActive }) => `font-['Space_Grotesk'] tracking-tight text-sm uppercase font-bold transition-colors ${isActive ? 'text-[#19330f] dark:text-stone-100 border-b-2 border-[#19330f] dark:border-stone-100' : 'text-stone-500 dark:text-stone-400 hover:text-[#19330f] dark:hover:text-stone-100'}`}
          >
            Inicio
          </NavLink>
          <div className="relative group">
            <button className="font-['Space_Grotesk'] tracking-tight text-sm uppercase text-stone-500 dark:text-stone-400 group-hover:text-[#19330f] group-hover:bg-stone-100 dark:group-hover:bg-stone-800 transition-colors px-2 py-1 flex items-center gap-1 cursor-pointer">
              Categorías <span className="material-symbols-outlined text-sm transition-transform group-hover:rotate-180">expand_more</span>
            </button>
            <div className="absolute left-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-white dark:bg-stone-900 border border-outline-variant/30 shadow-[0_8px_16px_rgba(27,28,28,0.1)] rounded-md py-2 flex flex-col">
                <Link to="/catalogo?categoria=outdoor" className="px-4 py-2 text-sm font-label text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors">Outdoor</Link>
                <Link to="/catalogo?categoria=camping" className="px-4 py-2 text-sm font-label text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors">Camping</Link>
                <Link to="/catalogo?categoria=calzado" className="px-4 py-2 text-sm font-label text-on-surface hover:bg-surface-container-high hover:text-primary transition-colors">Calzado</Link>
                <Link to="/catalogo" className="px-4 py-2 text-sm font-label font-semibold text-primary hover:bg-surface-container-high border-t border-outline-variant/20 mt-1 pt-3 transition-colors">Ver Todo</Link>
              </div>
            </div>
          </div>
          <NavLink 
            to="/blog" 
            className={({ isActive }) => `font-['Space_Grotesk'] tracking-tight text-sm uppercase transition-colors px-2 py-1 flex items-center ${isActive ? 'text-[#19330f] dark:text-stone-100 font-bold border-b-2 border-[#19330f] dark:border-stone-100' : 'text-stone-500 dark:text-stone-400 hover:text-[#19330f] hover:bg-stone-100 dark:hover:bg-stone-800'}`}
          >
            Blog
          </NavLink>
          <NavLink 
            to="/soporte" 
            className={({ isActive }) => `font-['Space_Grotesk'] tracking-tight text-sm uppercase transition-colors px-2 py-1 flex items-center ${isActive ? 'text-[#19330f] dark:text-stone-100 font-bold border-b-2 border-[#19330f] dark:border-stone-100' : 'text-stone-500 dark:text-stone-400 hover:text-[#19330f] hover:bg-stone-100 dark:hover:bg-stone-800'}`}
          >
            Contacto
          </NavLink>
        </nav>
      </div>

      {/* Sección Derecha */}
      <div className="flex items-center justify-end gap-3 md:gap-4 flex-1 md:flex-none">
        <form onSubmit={handleSearch} className="relative hidden lg:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar equipos..." 
            className="bg-surface-container-high border-none rounded-DEFAULT pl-10 pr-4 py-2 text-sm focus:ring-0 focus:bg-surface-container-highest border-b-2 border-transparent focus:border-secondary transition-all w-64 placeholder:text-outline font-label" 
          />
        </form>
        <Link to="/login" className="hidden md:block font-['Space_Grotesk'] tracking-tight text-sm uppercase text-stone-500 hover:text-[#19330f]">
          Login
        </Link>
        <Link to="/carrito">
          <button className="text-stone-900 dark:text-stone-100 hover:bg-stone-100 transition-colors p-2 rounded-full flex items-center justify-center scale-95 duration-150">
            <span className="material-symbols-outlined text-[20px] md:text-[24px]">shopping_cart</span>
          </button>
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
              Inteligencia / Blog
            </Link>
            <Link to="/soporte" onClick={() => setMobileMenuOpen(false)} className="py-4 font-headline uppercase font-bold text-on-surface border-b border-outline-variant/10 text-lg flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">support_agent</span>
              Soporte Operativo
            </Link>

          </nav>
          <div className="p-4 border-t border-outline-variant/20 bg-surface-container-lowest">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full py-4 bg-primary text-white flex justify-center items-center gap-2 font-headline font-bold uppercase tracking-widest text-sm rounded border border-primary-container shadow-md">
              <span className="material-symbols-outlined">login</span>
              Portal de Acceso
            </Link>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
