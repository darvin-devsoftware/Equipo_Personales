import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#f6f3f2] dark:bg-stone-950 w-full border-t-0 mt-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-12 py-16 text-stone-900 dark:text-stone-300 font-['Inter'] text-xs tracking-wide">
      <div>
        <h4 className="font-['Space_Grotesk'] uppercase font-black text-stone-900 mb-4 text-lg">Equipos Personales</h4>
        <p className="text-stone-500 mb-4">© 2024 Equipos Personales. Tactical Precision Engineering.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Link to="/ubicacion" className="text-stone-500 hover:text-stone-800 hover:opacity-80 transition-opacity w-fit">Ubicación</Link>
        <Link to="/horarios" className="text-stone-500 hover:text-stone-800 hover:opacity-80 transition-opacity w-fit">Horarios</Link>
        <Link to="/soporte" className="text-stone-500 hover:text-stone-800 hover:opacity-80 transition-opacity w-fit">Contacto</Link>
        <Link to="/privacidad" className="text-stone-500 hover:text-stone-800 hover:opacity-80 transition-opacity w-fit">Privacidad</Link>
      </div>
    </footer>
  );
}
