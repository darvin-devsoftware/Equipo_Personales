import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Registro() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword) {
      alert("Las claves criptográficas no coinciden.");
      return;
    }
    // Lógica Mock: Se asume que el registro fue un éxito, se manda al dashboard cliente
    navigate('/dashboard/cliente');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Fondo Immersivo */}
      <div className="absolute inset-0 bg-black/90 z-0">
         <img src="https://images.unsplash.com/photo-1518047913071-af375bf58c49?q=80&w=2670&auto=format&fit=crop" alt="Tactical Background" className="w-full h-full object-cover opacity-20 mix-blend-luminosity filter grayscale" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 py-12">
        <div className="bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl relative overflow-hidden text-white">
          {/* Detalles Técnicos */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          <span className="material-symbols-outlined absolute top-6 right-6 text-primary/50 text-5xl pointer-events-none">badge</span>

          <header className="mb-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/30 mb-4 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.2em] font-bold">Protocolo de Incorporación</span>
            </div>
            <h1 className="font-headline text-3xl font-black text-white uppercase tracking-tight">
              Alta <br/><span className="text-primary">Operativa</span>
            </h1>
            <p className="font-body text-sm text-white/70 mt-2">Registre sus identificadores para solicitar acceso al núcleo del sistema Vanguard.</p>
          </header>

          <form onSubmit={handleRegister} className="space-y-4 relative z-10">
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-1.5">Nombre en Código (Nombre)</label>
               <input 
                 type="text" 
                 name="name"
                 value={formData.name}
                 onChange={handleChange}
                 required 
                 autoFocus
                 placeholder="Ej. Operador Delta"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-widest transition-colors backdrop-blur-sm"
               />
             </div>
             
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-1.5">Identificador (Email)</label>
               <input 
                 type="email" 
                 name="email"
                 value={formData.email}
                 onChange={handleChange}
                 required 
                 placeholder="operador@red.com"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-widest transition-colors backdrop-blur-sm"
               />
             </div>
             
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-1.5">Código de Autorización (Password)</label>
               <input 
                 type="password" 
                 name="password"
                 value={formData.password}
                 onChange={handleChange}
                 required 
                 placeholder="••••••••"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-[0.5em] transition-colors backdrop-blur-sm"
               />
             </div>
             
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-1.5">Confirmar Código (Confirma Password)</label>
               <input 
                 type="password" 
                 name="confirmPassword"
                 value={formData.confirmPassword}
                 onChange={handleChange}
                 required 
                 placeholder="••••••••"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-[0.5em] transition-colors backdrop-blur-sm"
               />
             </div>

             <div className="pt-4">
               <button type="submit" className="w-full bg-primary text-black font-headline font-black text-sm uppercase tracking-widest py-4 px-10 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(175,208,157,0.3)] group cursor-pointer">
                 Procesar Ingreso
                 <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">person_add</span>
               </button>
             </div>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center relative z-10 flex flex-col items-center gap-4">
            <p className="font-label text-xs tracking-widest uppercase text-white/50">Cifrado Militar de 256-bits activado</p>
            <div className="font-body text-sm text-white/60">
              ¿Ya posees credenciales? <Link to="/login" className="text-primary font-bold hover:underline">Verificar Acreditación</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
