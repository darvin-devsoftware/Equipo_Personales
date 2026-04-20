import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function DashboardAdmin() {
  const [activeView, setActiveView] = useState('metrics'); // 'metrics', 'inventory', 'deployments', 'operators', 'logistics'
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Santiago',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(time);

  // Sub-componentes de Vistas
  const MetricsCore = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {/* Metric Cards */}
        <div className="bg-surface p-6 border-l-4 border-primary rounded shadow-sm relative overflow-hidden group">
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">monitoring</span>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Ingresos Globales</p>
          <p className="font-mono text-3xl font-black text-on-surface">$14,280<span className="text-sm text-primary ml-1">.00</span></p>
          <p className="font-label text-[10px] text-primary mt-2 uppercase tracking-wider">+12% vs ciclo anterior</p>
        </div>

        <div className="bg-surface p-6 border-l-4 border-secondary rounded shadow-sm relative overflow-hidden group">
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">local_shipping</span>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Despliegues Activos</p>
          <p className="font-mono text-3xl font-black text-on-surface">34</p>
          <p className="font-label text-[10px] text-on-surface-variant mt-2 uppercase tracking-wider">Unidades en tránsito</p>
        </div>

        <div className="bg-surface p-6 border-l-4 border-[#afd09d] rounded shadow-sm relative overflow-hidden group">
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-surface-variant opacity-10 group-hover:scale-110 transition-transform">inventory_2</span>
          <p className="font-label text-xs uppercase font-bold text-on-surface-variant tracking-widest mb-1">Nuevos Operadores</p>
          <p className="font-mono text-3xl font-black text-on-surface">128</p>
          <p className="font-label text-[10px] text-primary mt-2 uppercase tracking-wider">Alistamientos recientes</p>
        </div>

        <div className="bg-[#2a1717] p-6 border-l-4 border-[#c44545] rounded shadow-sm relative overflow-hidden group text-error-container">
          <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-error/10 group-hover:scale-110 transition-transform">warning</span>
          <p className="font-label text-xs uppercase font-bold text-error/80 tracking-widest mb-1">Alertas de Suministro</p>
          <p className="font-mono text-3xl font-black text-error">3</p>
          <p className="font-label text-[10px] text-error/80 mt-2 uppercase tracking-wider">SKUs en estado crítico</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">list_alt</span>
                Registro de Operaciones Recientes
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body text-sm min-w-[600px]">
                <thead className="bg-surface-container-lowest font-label text-[10px] uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/20">
                  <tr>
                    <th className="p-4 font-bold">ID Transacción</th>
                    <th className="p-4 font-bold">Operador</th>
                    <th className="p-4 font-bold">Estado</th>
                    <th className="p-4 font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {[
                    { id: '#OP-9942', user: 'j.doe@vanguard.com', status: 'Procesando', statusClass: 'bg-secondary/20 text-secondary border-secondary/30', total: '$450.00' },
                    { id: '#OP-9941', user: 'm.torres@vanguard.com', status: 'En Tránsito', statusClass: 'bg-primary/10 text-primary border-primary/20', total: '$120.50' },
                    { id: '#OP-9940', user: 'r.smith@vanguard.com', status: 'Completado', statusClass: 'bg-surface-container-high text-on-surface-variant border-outline-variant/30', total: '$890.00' },
                  ].map((op) => (
                    <tr key={op.id} className="hover:bg-primary/5 transition-colors group">
                      <td className="p-4 font-mono font-bold text-on-surface">{op.id}</td>
                      <td className="p-4 font-bold text-on-surface">{op.user}</td>
                      <td className="p-4"><span className={`${op.statusClass} px-2 py-1 text-[9px] uppercase font-bold tracking-wider rounded border`}>{op.status}</span></td>
                      <td className="p-4 font-mono font-bold text-primary">{op.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-[#1c1c1c] rounded-xl border border-outline-variant/10 shadow-sm overflow-hidden text-surface flex flex-col min-h-[300px]">
            <div className="p-4 border-b border-surface/10 bg-black/40 shrink-0">
              <h3 className="font-headline font-bold uppercase tracking-wider text-xs flex items-center gap-2 text-[#afd09d]">
                <span className="material-symbols-outlined text-[16px]">terminal</span>
                Terminal de Actividad
              </h3>
            </div>
            <div className="p-4 font-mono text-[10px] uppercase tracking-wider space-y-3 opacity-80 overflow-y-auto flex-1">
              <p><span className="text-[#afd09d]">[12:44:02]</span> AUTH: Admin access granted</p>
              <p><span className="text-[#afd09d]">[12:30:15]</span> SYSTEM: Backup completed.</p>
              <p><span className="text-white">[12:15:00]</span> ORDER: #OP-9942 verified.</p>
              <p><span className="text-[#c44545]">[11:45:10]</span> ALERT: Inventory depleted.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );

  const InventoryView = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="font-headline text-2xl font-black uppercase text-on-surface">Inventario de Suministros</h2>
          <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Gestión de SKUs y Niveles de Stock</p>
        </div>
        <button className="bg-primary text-white font-label text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded shadow-lg hover:bg-primary/90 transition-all flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px]">add_box</span>
          Nuevo Item
        </button>
      </div>

      <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-sm">
            <thead className="bg-surface-container-lowest font-label text-[10px] uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/20">
              <tr>
                <th className="p-4 font-bold">Producto</th>
                <th className="p-4 font-bold">Categoría</th>
                <th className="p-4 font-bold">Stock</th>
                <th className="p-4 font-bold">Precio</th>
                <th className="p-4 font-bold text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 font-medium">
              {[
                { name: 'Mochila Recon 45L', cat: 'Transporte', stock: 12, price: '$125.00', status: 'Optimal' },
                { name: 'Alpha LT Jacket', cat: 'Protección', stock: 2, price: '$450.00', status: 'Critical' },
                { name: 'Guantes Tactical Pro', cat: 'Accesorios', stock: 45, price: '$45.00', status: 'Optimal' },
                { name: 'Botas Vanguard S2', cat: 'Calzado', stock: 0, price: '$190.00', status: 'OOS' },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-primary/5 transition-colors group">
                  <td className="p-4">
                    <p className="font-bold text-on-surface leading-none">{item.name}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase mt-1">SKU: VNG-{(2000 + idx)}</p>
                  </td>
                  <td className="p-4 text-on-surface-variant uppercase text-xs">{item.cat}</td>
                  <td className="p-4 font-mono">
                    <span className={`font-black ${item.stock <= 5 ? 'text-error' : 'text-on-surface'}`}>{item.stock.toString().padStart(2, '0')}</span>
                  </td>
                  <td className="p-4 font-mono font-bold text-primary">{item.price}</td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-2">
                       <button className="material-symbols-outlined text-[18px] text-on-surface-variant hover:text-primary">edit</button>
                       <button className="material-symbols-outlined text-[18px] text-on-surface-variant hover:text-error">delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const OperatorsView = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="font-headline text-2xl font-black uppercase text-on-surface">Operadores Registrados</h2>
        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Gestión de Acceso y Niveles de Seguridad</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'John Doe', email: 'j.doe@vanguard.com', level: 'Nivel 4', missions: 24 },
          { name: 'Maria Torres', email: 'm.torres@vanguard.com', level: 'Nivel 2', missions: 8 },
          { name: 'Robert Smith', email: 'r.smith@vanguard.com', level: 'Nivel 5', missions: 42 },
          { name: 'Elena Vance', email: 'e.vance@vanguard.com', level: 'Nivel 1', missions: 2 },
        ].map((user, idx) => (
          <div key={idx} className="bg-surface p-6 rounded-xl border border-outline-variant/20 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-black text-xl">
              {user.name[0]}
            </div>
            <div className="flex-1">
              <p className="font-bold text-on-surface leading-none mb-1">{user.name}</p>
              <p className="text-[10px] text-on-surface-variant mb-2">{user.email}</p>
              <div className="flex justify-between items-center bg-surface-container-low px-2 py-1 rounded border border-outline-variant/10">
                <span className="text-[9px] font-black uppercase tracking-widest text-primary">{user.level}</span>
                <span className="text-[9px] font-bold text-on-surface-variant uppercase">Misiones: {user.missions}</span>
              </div>
            </div>
            <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
          </div>
        ))}
      </div>
    </div>
  );

  const DeploymentsView = () => (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="font-headline text-2xl font-black uppercase text-on-surface">Despliegues Activos (Misiones)</h2>
        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Logística de Despacho y Extracción en Tiempo Real</p>
      </div>
      <div className="bg-surface rounded-xl border border-outline-variant/20 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-body text-sm">
            <thead className="bg-surface-container-lowest font-label text-[10px] uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/20">
              <tr>
                <th className="p-4 font-bold">ID Misión</th>
                <th className="p-4 font-bold">Estado de Despliegue</th>
                <th className="p-4 font-bold">Operador Destino</th>
                <th className="p-4 font-bold">Valor</th>
                <th className="p-4 font-bold text-center">Protocolo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 font-medium font-mono text-xs uppercase">
              {[
                { id: 'MS-8821', status: 'En Tránsito', class: 'text-primary', op: 'D. Rodríguez', value: '$125.00' },
                { id: 'MS-8819', status: 'Preparación', class: 'text-secondary', op: 'M. Torres', value: '$840.00' },
                { id: 'MS-8818', status: 'Extracción', class: 'text-[#afd09d]', op: 'J. Doe', value: '$50.00' },
              ].map((ms) => (
                <tr key={ms.id} className="hover:bg-primary/5 transition-colors">
                  <td className="p-4 font-black">{ms.id}</td>
                  <td className="p-4 font-bold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                    <span className={ms.class}>{ms.status}</span>
                  </td>
                  <td className="p-4 text-on-surface-variant">{ms.op}</td>
                  <td className="p-4 font-black text-on-surface">{ms.value}</td>
                  <td className="p-4 text-center">
                    <button className="bg-surface-container-high px-3 py-1 rounded border border-outline-variant/30 font-label font-bold text-[9px] hover:bg-on-surface hover:text-surface transition-all">Ver Manifiesto</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-surface-container-highest text-on-surface font-body antialiased">
      
      {/* Barra Lateral (Aside) */}
      <aside className="w-64 bg-[#111111] border-r border-outline-variant/10 hidden md:flex flex-col shrink-0 text-white">
        <div className="h-16 flex items-center px-6 border-b border-white/10 bg-black/50">
          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">security</span>
            <span className="font-headline font-bold uppercase tracking-widest text-sm">Vanguard<span className="text-primary">Sys</span></span>
          </Link>
        </div>
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="font-label text-[10px] uppercase tracking-widest text-[#afd09d]/70 mb-4 ml-2">Módulos de Comando</p>
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveView('metrics')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors border-l-2 ${activeView === 'metrics' ? 'bg-primary/10 text-primary border-primary' : 'text-white/60 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              Métricas Core
            </button>
            <button 
              onClick={() => setActiveView('inventory')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors border-l-2 ${activeView === 'inventory' ? 'bg-primary/10 text-primary border-primary' : 'text-white/60 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <span className="material-symbols-outlined text-[20px]">inventory_2</span>
              Inventario Activo
            </button>
            <button 
              onClick={() => setActiveView('deployments')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors border-l-2 ${activeView === 'deployments' ? 'bg-primary/10 text-primary border-primary' : 'text-white/60 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
              Despliegues (OPs)
            </button>
            <button 
              onClick={() => setActiveView('operators')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors border-l-2 ${activeView === 'operators' ? 'bg-primary/10 text-primary border-primary' : 'text-white/60 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <span className="material-symbols-outlined text-[20px]">group</span>
              Operadores Registrados
            </button>
            <button 
              onClick={() => setActiveView('logistics')}
              className={`w-full flex items-center gap-3 px-4 py-3 font-headline text-sm font-bold uppercase tracking-wider rounded-r transition-colors border-l-2 ${activeView === 'logistics' ? 'bg-primary/10 text-primary border-primary' : 'text-white/60 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <span className="material-symbols-outlined text-[20px]">settings_suggest</span>
              Logística Global
            </button>
          </nav>
        </div>
        <div className="p-4 border-t border-white/10 bg-black/40">
           <Link to="/login" className="w-full flex justify-center items-center gap-2 px-4 py-3 font-label font-bold uppercase tracking-widest text-[10px] text-error hover:bg-error/10 hover:text-error-container rounded transition-colors border border-error/20">
             Cerrar Sesión Sistema <span className="material-symbols-outlined text-[14px]">logout</span>
           </Link>
        </div>
      </aside>

      {/* Contenido Principal */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Header superior móvil / utilidades */}
        <div className="h-16 flex items-center justify-between px-6 bg-surface border-b border-outline-variant/20 shrink-0 md:justify-end">
          <div className="flex md:hidden items-center gap-2">
            <span className="material-symbols-outlined text-primary">security</span>
            <span className="font-headline font-bold uppercase tracking-widest text-sm">Vanguard<span className="text-primary">Sys</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-on-surface-variant font-bold hidden sm:block">CLT: {formattedTime}</span>
            <div className="flex items-center gap-2 border-l border-outline-variant/30 pl-4 ml-2">
              <span className="material-symbols-outlined text-primary text-[18px]">admin_panel_settings</span>
              <span className="font-label text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface">Admin_Root</span>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 md:px-8 py-8">
          
          <header className="mb-8 flex flex-col gap-2">
            <h1 className="font-headline text-3xl md:text-4xl font-black tracking-tight text-on-surface uppercase drop-shadow-md">
              Comando <span className="text-primary">{activeView === 'metrics' ? 'Central' : activeView === 'inventory' ? 'Suministros' : activeView === 'deployments' ? 'Logístico' : activeView === 'operators' ? 'Operativo' : 'Global'}</span>
            </h1>
            <p className="font-label text-xs uppercase text-on-surface-variant tracking-widest">Monitoreo de estado operativo y gestión táctica.</p>
          </header>

          <main>
             {activeView === 'metrics' && <MetricsCore />}
             {activeView === 'inventory' && <InventoryView />}
             {activeView === 'operators' && <OperatorsView />}
             {activeView === 'deployments' && <DeploymentsView />}
             {activeView === 'logistics' && (
               <div className="bg-surface p-10 rounded-xl border border-outline-variant/20 text-center font-headline uppercase">
                  <span className="material-symbols-outlined text-primary text-6xl mb-4">construction</span>
                  <h2 className="text-2xl font-black text-on-surface">Módulo en Calibración</h2>
                  <p className="text-sm text-on-surface-variant mt-2 tracking-widest">Ajuste de parámetros de logística global en progreso.</p>
               </div>
             )}
          </main>
        </div>
      </div>
    </div>
  );
}
