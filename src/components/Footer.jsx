import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-on-surface text-surface w-full mt-auto relative overflow-hidden">
      {/* Detalle decorativo superior - Línea de pulso */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand & Mission */}
        <div className="space-y-6">
          <Link to="/" className="inline-block">
            <img src="/vanguard-logo.png" alt="Vanguard Logo" className="h-8 w-auto brightness-0 invert" />
          </Link>
          <p className="font-body text-xs text-surface/60 leading-relaxed max-w-xs">
            Ingeniería de precisión para operadores exigentes. Diseñamos equipos que garantizan superioridad táctica en cualquier entorno operativo.
          </p>
          <div className="flex gap-4">
             <a href="#" className="w-8 h-8 rounded-full border border-surface/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-[16px] text-surface/60 group-hover:text-white">language</span>
             </a>
             <a href="#" className="w-8 h-8 rounded-full border border-surface/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-[16px] text-surface/60 group-hover:text-white">public</span>
             </a>
             <a href="#" className="w-8 h-8 rounded-full border border-surface/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                <span className="material-symbols-outlined text-[16px] text-surface/60 group-hover:text-white">shield</span>
             </a>
          </div>
        </div>

        {/* Tactical Ops */}
        <div>
          <h4 className="font-headline font-black text-xs uppercase tracking-[0.2em] mb-6 text-primary">Explorar</h4>
          <ul className="space-y-4 font-label text-[10px] uppercase font-bold tracking-widest text-surface/50">
            <li><Link to="/catalogo" className="hover:text-white transition-colors">Catálogo Completo</Link></li>
            <li><Link to="/catalogo?categoria=outdoor" className="hover:text-white transition-colors">Tactical Armor</Link></li>
            <li><Link to="/catalogo?categoria=calzado" className="hover:text-white transition-colors">Calzado Ops</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blogs</Link></li>
          </ul>
        </div>

        {/* Support & Comms */}
        <div>
          <h4 className="font-headline font-black text-xs uppercase tracking-[0.2em] mb-6 text-primary">Contáctanos</h4>
          <ul className="space-y-4 font-label text-[10px] uppercase font-bold tracking-widest text-surface/50">
            <li><Link to="/soporte" className="hover:text-white transition-colors">Centro de Ayuda</Link></li>
            <li><Link to="/dashboard/cliente" className="hover:text-white transition-colors">Mi Cuenta</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Garantías</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Políticas de Envío</a></li>
          </ul>
        </div>

        {/* Technical Status */}
        <div className="bg-white/5 p-6 rounded-lg border border-white/10 backdrop-blur-sm self-start">
           <h4 className="font-headline font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Estado del Sistema
           </h4>
           <p className="text-[9px] font-mono text-surface/40 leading-relaxed mb-4">
              Ubicación: Sector Alpha VII<br/>
              Latitud: 19.4326° N<br/>
              Longitud: 99.1332° W<br/>
              Encriptación: AES-256
           </p>
           <div className="pt-4 border-t border-white/5">
              <p className="text-[8px] font-label uppercase text-surface/30">Versión del Sistema</p>
              <p className="text-[10px] font-headline font-bold text-primary">VANGUARD-OS v4.2.0</p>
           </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-8 px-6 md:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-label text-[9px] text-surface/30 uppercase tracking-widest">
            © 2024 Equipos Personales / Vanguard Tactical Group. Reservados todos los derechos tácticos.
          </p>
          <div className="flex gap-6 font-label text-[9px] text-surface/30 uppercase font-black">
             <a href="#" className="hover:text-primary transition-colors">Seguridad</a>
             <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
             <a href="#" className="hover:text-primary transition-colors">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
