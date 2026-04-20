import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Lógica Mock: Si el correo tiene 'admin', va al admin dashboard.
    localStorage.setItem('vanguard_logged_in', 'true');
    if (email.toLowerCase().includes('admin')) {
      localStorage.setItem('vanguard_role', 'admin');
      navigate('/dashboard/admin');
    } else {
      localStorage.setItem('vanguard_role', 'cliente');
      navigate('/dashboard/cliente');
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Fondo Immersivo */}
      <div className="absolute inset-0 bg-black/90 z-0">
         <img src="https://images.unsplash.com/photo-1542646271-55ebd6a1523c?q=80&w=2670&auto=format&fit=crop" alt="Background" className="w-full h-full object-cover opacity-30 mix-blend-luminosity filter grayscale" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl relative overflow-hidden text-white">
          {/* Detalles Técnicos */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          <span className="material-symbols-outlined absolute top-6 right-6 text-primary/50 text-5xl pointer-events-none">fingerprint</span>

          <header className="mb-10 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/30 mb-4 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label text-[10px] text-primary uppercase tracking-[0.2em] font-bold">Autenticación Requerida</span>
            </div>
            <h1 className="font-headline text-3xl font-black text-white uppercase tracking-tight">
              Portal de <br/><span className="text-primary">Despliegue</span>
            </h1>
            <p className="font-body text-sm text-white/70 mt-2">Ingrese sus credenciales de operador para acceder al sistema clasificado.</p>
          </header>

          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-2">Identificador (Email)</label>
               <input 
                 type="email" 
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 required 
                 autoFocus
                 placeholder="operador@vanguard.com"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-widest transition-colors backdrop-blur-sm"
               />
               <p className="text-[10px] text-white/40 font-mono mt-1 text-right">Ej: admin@vanguard.com para admin</p>
             </div>
             
             <div>
               <label className="block font-label text-[10px] font-bold text-white/70 uppercase tracking-widest mb-2">Código de Autorización (Password)</label>
               <input 
                 type="password" 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 required 
                 placeholder="••••••••"
                 className="block w-full bg-white/10 border border-white/20 rounded focus:ring-1 focus:ring-primary focus:border-primary py-3 px-4 font-headline text-sm text-white placeholder-white/30 text-center tracking-[0.5em] transition-colors backdrop-blur-sm"
               />
             </div>

             <div className="pt-4">
               <button type="submit" className="w-full bg-primary text-black font-headline font-black text-sm uppercase tracking-widest py-4 px-10 rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(175,208,157,0.3)] group cursor-pointer">
                 Verificar Acreditación
                 <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">lock_open</span>
               </button>
             </div>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center relative z-10 flex flex-col items-center gap-4">
            <p className="font-label text-xs tracking-widest uppercase text-white/50">Conexión Segura P2P Establecida</p>
            <div className="font-body text-sm text-white/60">
              ¿No tienes credenciales? <Link to="/registro" className="text-primary font-bold hover:underline">Solicitar Alta Operativa</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
