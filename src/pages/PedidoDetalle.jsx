import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function PedidoDetalle() {
  const { id } = useParams();

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm relative overflow-hidden">
      <div className="flex items-center justify-between mb-6 border-b border-outline-variant/20 pb-4">
        <h3 className="font-headline text-xl font-bold uppercase flex items-center gap-2 relative z-10">
          <Link to="/dashboard/cliente/pedidos" className="text-on-surface-variant hover:text-primary transition-colors material-symbols-outlined">arrow_back</Link>
          Detalle del Despliegue #{id}
        </h3>
        <span className="bg-primary/10 text-primary px-3 py-1 text-xs uppercase font-bold tracking-widest rounded">Completado</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
          <h4 className="font-label text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-3">Información de Envío</h4>
          <p className="font-body text-sm font-bold text-on-surface">D. Rodríguez</p>
          <p className="font-body text-sm text-on-surface-variant mt-1">Base Central, Zona 4<br />Tijuana, B.C., México</p>
        </div>
        <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
          <h4 className="font-label text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-3">Resumen de Inversión</h4>
          <div className="flex justify-between text-sm mb-1"><span>Subtotal:</span> <span>$250.00</span></div>
          <div className="flex justify-between text-sm mb-1"><span>Logística:</span> <span>$15.00</span></div>
          <div className="flex justify-between text-base font-bold mt-2 pt-2 border-t border-outline-variant/10"><span>Total:</span> <span className="text-primary">$265.00</span></div>
        </div>
      </div>

      <h4 className="font-label text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-3">Suministros Aprobados</h4>
      <div className="border border-outline-variant/10 rounded-xl overflow-hidden divide-y divide-outline-variant/10">
        <div className="p-4 flex justify-between items-center bg-surface hover:bg-surface-container-low transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded border border-outline-variant/10"></div>
            <div>
              <p className="font-bold text-sm">Botas Tácticas Alpha</p>
              <p className="text-xs text-on-surface-variant">Talla: 42 | Color: Coyote</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold">$250.00</p>
            <p className="text-xs text-on-surface-variant">Cant: 1</p>
          </div>
        </div>
      </div>
    </div>
  );
}
