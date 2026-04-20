import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const MOCK_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAS3g68SFf97wqhZnm835uhNAYpTtHZ7IRXRFonbU05N9gamDrQbPB_2t-2V46SRLFONnC-UwKJ4E33zroNCxpZeiS9lncoENPfVPJqo1FbLECReB-QQkkyYVxQkj09MJBQmWOfRyvoc6NZqFxL8IekiRGFf2B8mf5ryYrxI30-VdBoQ2cEY32M5D5VnY-00nMf9lWYfHVGq9wX868OZH8MUe2m__8XHcJGRRNc5JWTtIRo9xqGq87oj567E-Hiht7GfbSuazgo7A",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDfTECIBysmdb8xK6Got5p8RbN48XFPMu-Y_cjkOcImCK24HBgXLCczAZ1gLgPSSYiLZKprd1O-gksw1nfthQdBR_k9LhCebzGY1DR8OiYkEbnLNnoxMeT8QR4Cz5fGD-cnpo0Vn7aQ17ZWFVk22krmW8zRHPo_Q2WqgGqe3w1hvSNSsSA6XjprfrSL3vc0W88T8xhl7VfUldCnMSptwNBYj3iMb6S5MSuKjASCIaUUlO3Dn5ju2yyirIx3pgy9Oxhl2hYeQ3St0w",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAUlB505jYVA2D01hUxprG8gSoNVzzjIRu0C3Tc8uCA3KePZW6kcSxYJ_JIs4OeAbpy9OrhCgsLneSVG6hi0EpeIRH3LHZQ-9KYbClAQGz71nkhcNPreNvKzacBFtJ3J_9XJ3iejm15lDn3KalIrTWG7fawMyZOlijADJ5Lg_YHhJbn0yVVtvS0jsXtS-RpS4qvu01mgx92MQ4x8l3xSCCd8DHmyToL5kqu3W00pk77VapUKmfi6m7qo0RsC5oK4CF_0hrKY5EMOQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA5ogWUdqbb1kGMOh69U8YOf_e--4t0YLDftc8hmJSEHErvKUIDSlryPtdRfA_YPYFoa2LjQSXKNWVRO1OJePan1fLyj8FBC38-s9hQAzSDaW3tDsH-ckwu6okDMwvhC6eU2XEa5_KlWFd-CnCb7NQ317uIq0iqzP6k3wm6gVtcL3_mnQijFbgYBVL0drechXRQA-H091PNuMu-rsmVJDgvBGVL4NCCJ2W5kD9Nae0Akl6tXBw_yDrBEl22VPfgB-2KNXtunP0aig"
];

const MOCK_SIZES = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"];

const RELATED_PRODUCTS = [
  {
    id: 'r1',
    name: 'Calcetines Tácticos Merino',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1586525198428-225f6f12cff5?w=500&q=80',
    category: 'Footwear'
  },
  {
    id: 'r2',
    name: 'Cordones de Kevlar',
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80',
    category: 'Accesorios'
  },
  {
    id: 'r3',
    name: 'Spray Impermeabilizante',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80',
    category: 'Mantenimiento'
  },
  {
    id: 'r4',
    name: 'Plantillas Gel-Shock',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80',
    category: 'Footwear'
  }
];

export default function ProductoDetalle() {
  const { id } = useParams();
  const [mainImage, setMainImage] = useState(MOCK_IMAGES[0]);
  const [selectedSize, setSelectedSize] = useState("10");
  const [selectedColor, setSelectedColor] = useState("Olive Drab");
  const [activeTab, setActiveTab] = useState("Resumen");
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="flex-grow w-full bg-surface">
      <div className="max-w-[1440px] mx-auto px-6 py-8 md:py-12">
        {/* Breadcrumb Global */}
        <nav aria-label="Breadcrumb" className="flex text-xs text-on-surface-variant font-label uppercase tracking-widest mb-10 border-b border-surface-container-low pb-4">
          <Link to="/catalogo" className="hover:text-primary transition-colors">Catálogo</Link>
          <span className="mx-3 opacity-50">/</span>
          <Link to="/catalogo?categoria=calzado" className="hover:text-primary transition-colors">Footwear</Link>
          <span className="mx-3 opacity-50">/</span>
          <span className="text-on-surface font-bold">Vanguard Alpine</span>
        </nav>

        {/* Producto Principal - Split Layout Sticky */}
        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 relative">
          
          {/* Left Column: Imágenes Premium */}
          {/* Left Column: Imágenes Premium (Width ajustado a 50%) */}
          <div className="w-full lg:w-1/2 flex flex-col md:flex-row-reverse gap-4 md:gap-6">
            {/* Imagen Principal Grande (Altura reducida) */}
            <div className="flex-grow bg-[#F3F4F3] rounded-2xl overflow-hidden relative shadow-inner h-[400px] md:h-[550px] flex items-center justify-center p-8 group border border-outline-variant/10">
              <div className="absolute top-6 left-6 z-10 flex gap-2">
                <span className="bg-primary text-white font-label text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full shadow-lg">New Arrival</span>
                <span className="bg-white/80 backdrop-blur text-on-surface font-label text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full shadow-sm">All-Terrain</span>
              </div>
              <img 
                src={mainImage} 
                alt="Main Product" 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105" 
              />
            </div>
            
            {/* Thumbnails Verticales (Ajustados al nuevo alto) */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar scroll-smooth snap-x">
              {MOCK_IMAGES.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`snap-center flex-shrink-0 w-20 h-20 md:w-24 md:h-24 bg-[#F3F4F3] rounded-xl overflow-hidden focus:outline-none transition-all duration-300 relative border ${mainImage === img ? 'border-primary ring-1 ring-primary shadow-md' : 'border-outline-variant/20 hover:border-outline-variant opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover mix-blend-multiply p-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Info (Width ajustado a 50%) */}
          <div className="w-full lg:w-1/2 lg:pl-4">
            <div className="sticky top-24">
              
              <div className="mb-8">
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-headline font-black tracking-tight text-on-surface mb-3 uppercase leading-[1.1]">
                  Bota Táctica <br/>
                  <span className="text-primary">Vanguard Alpine</span>
                </h1>
                <div className="flex items-center gap-4 mt-6">
                  <span className="text-3xl font-headline font-bold text-on-background">$245.00</span>
                  <span className="text-[10px] font-label font-bold text-green-700 bg-green-100 uppercase tracking-widest px-3 py-1 rounded-sm border border-green-200">En Inventario (Alto)</span>
                </div>
              </div>

              {/* Contenedores de Opciones (Color, Size, Quantity) */}
              <div className="bg-surface-container-low/50 p-6 md:p-8 rounded-2xl border border-surface-container-highest shadow-sm mb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Selector de Color */}
                  <div>
                    <label className="flex justify-between items-center mb-3 font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
                      Color <span className="text-primary">{selectedColor}</span>
                    </label>
                    <div className="flex gap-4">
                      <button onClick={() => setSelectedColor("Olive Drab")} className={`w-10 h-10 rounded-full bg-[#4a5d23] shadow-inner transition-all ${selectedColor === "Olive Drab" ? 'ring-2 ring-primary ring-offset-4 ring-offset-surface scale-110' : 'hover:scale-110'}`} />
                      <button onClick={() => setSelectedColor("Black Ops")} className={`w-10 h-10 rounded-full bg-[#1a1a1a] shadow-inner transition-all ${selectedColor === "Black Ops" ? 'ring-2 ring-primary ring-offset-4 ring-offset-surface scale-110' : 'hover:scale-110'}`} />
                      <button onClick={() => setSelectedColor("Desert Tan")} className={`w-10 h-10 rounded-full bg-[#c2b280] shadow-inner transition-all ${selectedColor === "Desert Tan" ? 'ring-2 ring-primary ring-offset-4 ring-offset-surface scale-110' : 'hover:scale-110'}`} />
                    </div>
                  </div>

                  {/* Selector de Cantidad */}
                  <div>
                    <label className="flex justify-between items-center mb-3 font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
                      Cantidad
                    </label>
                    <div className="flex items-center w-full h-10 bg-white border border-outline-variant/30 rounded-lg overflow-hidden shrink-0 max-w-[150px]">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <input 
                        type="number" 
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="flex-grow h-full text-center font-headline font-bold text-on-surface border-none focus:ring-0 appearance-none bg-transparent m-0 p-0"
                      />
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Selector de Tallas */}
                <div className="border-t border-outline-variant/20 pt-8">
                  <div className="flex justify-between items-center mb-4">
                    <label className="font-label text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Talla Oficial (US)</label>
                    <button className="text-[10px] font-label font-bold text-primary uppercase tracking-widest hover:text-on-surface transition-colors flex items-center gap-1 border-b border-primary/30 pb-0.5">
                      <span className="material-symbols-outlined text-[14px]">straighten</span> Guía de Medidas
                    </button>
                  </div>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                    {MOCK_SIZES.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        disabled={size === "12"}
                        className={`py-2.5 text-xs font-label font-bold rounded-lg transition-all ${
                          size === "12" 
                            ? 'opacity-30 cursor-not-allowed bg-surface-container line-through decoration-on-surface-variant' 
                            : selectedSize === size 
                              ? 'bg-primary text-white shadow-md transform -translate-y-0.5' 
                              : 'bg-white border border-outline-variant/30 text-on-surface hover:border-primary hover:text-primary hover:bg-primary/5'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-10">
                <Link to="/carrito" className="w-full py-5 bg-on-surface text-surface text-center font-headline font-black text-sm uppercase tracking-[0.2em] rounded-xl hover:bg-primary shadow-[0_10px_30px_rgba(47,74,35,0.2)] transition-all duration-300 flex justify-center items-center gap-3">
                  <span className="material-symbols-outlined">add_shopping_cart</span>
                  Añadir {quantity} al Equipo • ${(245.00 * quantity).toFixed(2)}
                </Link>
                <div className="flex items-center justify-center gap-3 text-xs font-label text-on-surface bg-[#F3F4F3] py-4 rounded-xl">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">verified_user</span> Garantía Oficial</span>
                  <span className="opacity-30">|</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm text-primary">local_shipping</span> Envío Prioritario</span>
                </div>
              </div>

              {/* Acordeón de Detalles (Rich Design) */}
              <div className="border border-outline-variant/20 rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="flex bg-surface-container-lowest border-b border-outline-variant/20">
                  {["Resumen", "Especificaciones", "Tecnología"].map(tab => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-4 text-center font-label text-[10px] md:text-xs uppercase tracking-widest font-bold transition-all relative ${activeTab === tab ? 'text-primary bg-white' : 'text-on-surface-variant hover:text-on-surface hover:bg-black/5'}`}
                    >
                      {tab}
                      {activeTab === tab && <div className="absolute top-0 left-0 w-full h-[3px] bg-primary"></div>}
                    </button>
                  ))}
                </div>
                
                <div className="p-6 md:p-8 h-[250px] overflow-y-auto no-scrollbar">
                  {activeTab === "Resumen" && (
                    <div className="animate-fade-in space-y-6">
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                        Rediseñada desde cero para el operador moderno. La <strong className="text-on-surface">Vanguard Alpine</strong> es el resultado de 3 años de desarrollo en entornos montañosos implacables. Combina la agilidad de unas zapatillas de aproximación con el soporte de cargas de una bota militar tradicional.
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-surface-container-low p-4 rounded-lg flex flex-col gap-2 border border-outline-variant/20">
                           <span className="material-symbols-outlined text-primary text-xl">landscape</span>
                           <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-on-surface">Terreno Extremo</h4>
                           <p className="font-body text-[11px] text-on-surface-variant leading-tight">Suela Vibram multidireccional.</p>
                         </div>
                         <div className="bg-surface-container-low p-4 rounded-lg flex flex-col gap-2 border border-outline-variant/20">
                           <span className="material-symbols-outlined text-primary text-xl">water_drop</span>
                           <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-on-surface">100% Waterproof</h4>
                           <p className="font-body text-[11px] text-on-surface-variant leading-tight">Membrana Gore-Tex® sellada táctica.</p>
                         </div>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === "Especificaciones" && (
                    <div className="animate-fade-in">
                       <table className="w-full text-left font-body text-sm border-collapse">
                         <tbody>
                           <tr className="border-b border-outline-variant/20">
                             <th className="py-3 font-label text-xs uppercase text-on-surface-variant w-1/3">Peso P/Par</th>
                             <td className="py-3 font-semibold text-on-surface">850g (Talla 10)</td>
                           </tr>
                           <tr className="border-b border-outline-variant/20">
                             <th className="py-3 font-label text-xs uppercase text-on-surface-variant">Altura de Caña</th>
                             <td className="py-3 font-semibold text-on-surface">8 pulgadas (Reglamentaria)</td>
                           </tr>
                           <tr className="border-b border-outline-variant/20">
                             <th className="py-3 font-label text-xs uppercase text-on-surface-variant">Material Exterior</th>
                             <td className="py-3 font-semibold text-on-surface">Cordura® 1000D / Cuero Nubuck</td>
                           </tr>
                           <tr className="border-b border-outline-variant/20">
                             <th className="py-3 font-label text-xs uppercase text-on-surface-variant">Certificación</th>
                             <td className="py-3 font-semibold text-primary">Cumple Pautas AR670-1</td>
                           </tr>
                         </tbody>
                       </table>
                    </div>
                  )}
                  
                  {activeTab === "Tecnología" && (
                    <div className="animate-fade-in space-y-5">
                      <div className="flex gap-4 items-start">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-primary text-sm">science</span>
                        </div>
                        <div>
                          <h4 className="font-headline text-sm font-bold text-on-surface mb-1">Entresuela EVA Dual-Density</h4>
                          <p className="font-body text-xs text-on-surface-variant">Absorción de impactos superior, especialmente calibrada para aterrizajes forzosos o marchas con mochilas pesadas de más de 30kg.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 items-start">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-primary text-sm">healing</span>
                        </div>
                        <div>
                          <h4 className="font-headline text-sm font-bold text-on-surface mb-1">Agion® Antimicrobial</h4>
                          <p className="font-body text-xs text-on-surface-variant">Tratamiento permanente en el forro interior que previene activamente el crecimiento de bacterias causantes del mal olor en misiones largas.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Sección de Productos Relacionados */}
      <section className="bg-surface-container-low border-t border-outline-variant/10 py-16 mt-12">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div>
              <h2 className="font-headline text-3xl font-black text-on-surface tracking-tighter uppercase">
                Equipamiento <span className="text-primary">Relacionado</span>
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-2">Completa tu loadout con adiciones recomendadas para este producto.</p>
            </div>
            <Link to="/catalogo" className="font-label text-xs uppercase tracking-widest font-bold text-primary hover:text-on-surface transition-colors flex items-center gap-1">
              Ver Catálogo <span className="material-symbols-outlined text-sm">east</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {RELATED_PRODUCTS.map((prod) => (
              <Link to={`/producto/${prod.id}`} key={prod.id} className="group bg-surface rounded-2xl overflow-hidden border border-outline-variant/10 hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                <div className="aspect-square bg-[#F3F4F3] relative overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-5 flex flex-col items-center text-center">
                  <span className="text-[10px] font-label font-bold text-on-surface-variant uppercase tracking-widest mb-2">{prod.category}</span>
                  <h3 className="font-headline font-bold text-on-surface leading-tight mb-2 group-hover:text-primary transition-colors">{prod.name}</h3>
                  <span className="font-headline text-lg font-bold text-secondary">${prod.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
