import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pb-24">
      {/* Hero Section - Dark Tactical Redesign */}
      <section className="relative h-[90vh] min-h-[700px] w-full bg-black overflow-hidden mt-16 flex items-center justify-center">
        {/* Background Image with Dark Vignette */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            alt="Tactical Operator Hero" 
            className="w-full h-full object-cover object-[center_30%] filter grayscale-[40%] contrast-125 opacity-70 animate-slow-pan" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUZpSSW31hlPK98o4VPA5O0qOZVf6G27lvRE9oMqYUPerb--ZtijygczPr4Q-CpsxI9jOZoMEFQg3Q0UoxAUq8mvqy7oexUZU0Lv2tCVjTcXIULa0Ojeggz4fe56oqUpBwtl6cOyFQwXEr2GG9Wn9kBcZjHXfz5PX2uZ2J9TDYPryMJ_Syy4y-ohkzZ1yH9BJY5IJ2BJ8FOrlXmbOfe8JRJedqdrmdcjVxObMcK6QivRyQuD1gv9AAgVPYjIIw0XflNZeP-F8uRQ" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
        </div>

        {/* Tactical UI Overlays (Crosshairs, lines) */}
        <div className="absolute inset-0 pointer-events-none z-10 hidden md:block">
           <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-primary/50"></div>
           <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-primary/50"></div>
           <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-primary/50"></div>
           <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-primary/50"></div>
           <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-2 opacity-50">
             <div className="w-1 h-8 bg-white/20"></div>
             <div className="w-1 h-3 bg-white/20"></div>
             <div className="w-1 h-12 bg-white/20"></div>
             <div className="w-1 h-4 bg-primary"></div>
             <div className="w-1 h-8 bg-white/20"></div>
           </div>
           <div className="absolute bottom-6 right-10 font-mono text-[10px] text-primary/70 tracking-widest">
             LAT: 32.5149 N // LNG: 117.0382 W <br/> VANGUARD_OPERATIONAL_NET
           </div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 container mx-auto px-6 max-w-7xl flex flex-col items-center justify-center text-center mt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/50 border border-primary/30 backdrop-blur-sm mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label text-[10px] text-primary uppercase tracking-[0.3em] font-bold">Dotación Nivel 4 Autorizada</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] uppercase mb-6 drop-shadow-2xl">
            Dominio del <br/><span className="text-primary break-words">Entorno</span> Absoluto.
          </h1>
          
          <p className="font-body text-base md:text-xl text-white/80 mb-10 max-w-2xl font-light tracking-wide mx-auto">
            Equipamiento táctico de grado militar. Diseñado para operadores que no aceptan margen de error en el teatro de operaciones.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
            <Link to="/catalogo" className="group relative inline-flex items-center justify-center bg-primary text-black px-10 py-5 font-headline text-sm font-black uppercase tracking-widest overflow-hidden transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(175,208,157,0.5)]">
              <span className="relative z-10 flex items-center gap-2">
                Movilizar Despliegue
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </span>
            </Link>
            
            <Link to="/catalogo?categoria=outdoor" className="inline-flex items-center justify-center bg-transparent border border-white/30 text-white px-10 py-5 font-headline text-sm font-bold uppercase tracking-widest hover:border-white hover:bg-white/5 transition-all backdrop-blur-sm">
              Ver Inteligencia
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="font-label text-[9px] uppercase tracking-widest text-white">Descender</span>
          <span className="material-symbols-outlined text-white">expand_more</span>
        </div>
      </section>

      {/* Brand Partners / Trust Bar */}
      <section className="py-12 bg-surface-container border-y border-outline-variant/20 overflow-hidden">
        <div className="container mx-auto px-8 max-w-7xl mb-6 text-center">
          <p className="font-headline text-sm font-bold uppercase tracking-widest text-on-surface-variant">Operando con los mejores del mundo</p>
        </div>
        <div className="relative w-full flex overflow-hidden">
          <div className="flex items-center gap-16 px-8 scrolling-logos whitespace-nowrap min-w-full justify-around opacity-60">
            <h3 className="font-headline font-bold text-2xl text-on-background">CRYE PRECISION</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">5.11 TACTICAL</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">ARC'TERYX LEAF</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">OAKLEY SI</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">PELICAN</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">SUREFIRE</h3>
            
            <h3 className="font-headline font-bold text-2xl text-on-background ml-16">CRYE PRECISION</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">5.11 TACTICAL</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">ARC'TERYX LEAF</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">OAKLEY SI</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">PELICAN</h3>
            <h3 className="font-headline font-bold text-2xl text-on-background">SUREFIRE</h3>
          </div>
        </div>
      </section>

      {/* Nosotros Session */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 mix-blend-multiply pointer-events-none bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4iG6mntamV1WB-0kWyf9rKI1EIeQCBg1oauhTMd_EoKieX1wWiQ-LbLxw_ai7Qs3acRuO4ltGusdiIcZbkWQ8Tjlw5yeeWR5u9BXlIXZNmnlAhj0PqL2phDEQoVYKYZ2ROlPZm-b_jVQaOfAF5xK1kS4RkogqL3nGcXMzNdJ_sPfBWio9_5CLFpXkjGsaQSXpt7D0ttQenZN20e183EwGnxCyJFq1o0LNSnPRKVTQRhvDo5S6z5P9wKqq5UzAl9MkMkRZQgDXOQ')] bg-cover bg-center"></div>
        <div className="container mx-auto px-8 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 md:pr-12">
              <span className="inline-block px-3 py-1 bg-surface-variant text-on-surface-variant text-xs font-label uppercase tracking-widest font-semibold mb-6">Nuestra Misión</span>
              <h2 className="font-headline text-headline-lg font-bold text-on-background tracking-tight mb-6">EQUIPANDO A LOS PROFESIONALES DESDE 2010.</h2>
              <p className="font-body text-on-surface-variant text-body-lg mb-6 leading-relaxed">
                En Equipos Personales, comprendemos que en el terreno no hay margen de error. Nos dedicamos a proveer exclusivamente equipamiento de grado militar y táctico construido con los estándares de ingeniería más rigurosos.
              </p>
              <p className="font-body text-on-surface-variant text-body-lg mb-8 leading-relaxed">
                Nuestro personal, compuesto por veteranos y operadores activos, selecciona, prueba y aprueba cada artículo en nuestro catálogo para asegurar que exceda las exigencias del trabajo real. Tu misión es nuestra prioridad.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-3xl">verified</span>
                  <span className="font-headline font-bold text-sm text-on-background uppercase tracking-tight">Garantía<br/>Táctica</span>
                </div>
                <div className="h-10 w-px bg-outline-variant/30"></div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
                  <span className="font-headline font-bold text-sm text-on-background uppercase tracking-tight">Despliegue<br/>Rápido</span>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="relative aspect-video bg-surface-container-high p-4 rounded-sm shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <img alt="Nuestro Equipo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLRK61GhfqSW1b7WIXb-t82bpaq4OJfej1IA_1si5uu1WtethqZbZlKLQeOFGAhagTu5lJpTMvRilPlL2JdiBrLxukXrWkerxsEoEotncXA94FgiGfon1s6WBAXzZtk5DZrqZKV1bwv3HRNyk1yMP37O0AIMomJLj4pO1zYOgz74yuuwmzUmsQsdc4NpHVYflAHg_SSzJofvl7P1lKijXMuxu54LRtTLgoYm-1pfn0dK1qvu8SmP_ps6h7ObT1Dhfgwgue54ypfw" className="w-full h-full object-cover filter grayscale-[15%] rounded-sm mix-blend-multiply" />
                <div className="absolute -bottom-6 -left-6 bg-primary text-on-primary p-6 rounded-sm shadow-lg border border-primary-container">
                  <span className="font-headline text-3xl font-black block leading-none">14+</span>
                  <span className="font-label text-xs uppercase tracking-widest font-semibold opacity-90 mt-1 block">Años en Servicio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories (Premium Redesign) */}
      <section className="py-24 container mx-auto px-8 max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-1 bg-primary"></span>
              <span className="font-label text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Colecciones</span>
            </div>
            <h2 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tighter uppercase leading-none">
              <span className="text-primary hover:text-primary-container transition-colors">Categorías</span> Destacadas
            </h2>
          </div>
          <Link to="/catalogo" className="hidden md:flex items-center gap-2 px-6 py-3 bg-surface border border-outline-variant/30 hover:border-primary text-on-surface hover:text-primary transition-all rounded-full group font-label text-sm uppercase tracking-wider font-bold">
            Ver Todas
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </Link>
        </div>

        {/* Premium Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
          {/* Main Card: Outdoor / Tactical Gear */}
          <Link to="/catalogo?categoria=outdoor" className="group relative rounded-xl overflow-hidden md:col-span-2 md:row-span-2 bg-black shadow-lg shadow-black/10 isolate border border-outline-variant/10">
            <img alt="Tactical Gear" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAIuUoQJsT6ILpk5atce2YbtkkM26xSg7OtFxTcz3pFvfThQuSYUi_FkqExsNcuCctCPmbTQjK2YuSD4oTYkTnMuLD50-SMnsN7Bx0g1CBLjJ1sD83O5Ov0bgLYFJRTdbpo1nw0gfaU-zk_atS4iaLOWk--iHTfMBuuwdORz5VrA8a2QLO9xMZglntmA-iJJVlMcoXzIueLfVRrXVPdFimKB1tXOaJopx2mJG6-6K8RVs68WX-Td0CJhj4d2JdemKewF-dUSzcOg" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            
            {/* Hover overlay content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
              <span className="inline-block self-start p-3 rounded-full bg-white/10 backdrop-blur-md text-white mb-4 shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/20">
                <span className="material-symbols-outlined block">explore</span>
              </span>
              <h3 className="font-headline text-3xl font-black text-white tracking-widest uppercase mb-2">Outdoor & Tactical</h3>
              <p className="font-body text-white/80 max-w-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Equipamiento diseñado para soportar las condiciones climáticas y terrestres más hostiles del planeta.</p>
              <span className="font-label text-xs uppercase tracking-widest text-[#afd09d] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">Explorar Línea →</span>
            </div>
          </Link>

          {/* Secondary 1: Camping */}
          <Link to="/catalogo?categoria=camping" className="group relative rounded-xl overflow-hidden md:col-span-2 md:row-span-1 bg-black shadow-lg shadow-black/10 isolate border border-outline-variant/10">
            <img alt="Camping" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcm-L3VlGdqu3Fbq_ZNvm_1QpwW1sGptOnQmoPajenM0EbTwgPS40YVWmlzjCz4kDl7nxHKU8WFkc9XNAT3f0OPdWmg0o902bXAqddVplqSKAtla7QIPw9BrNfOOMXec_fB6JWZAWu6np-JRSQfmrd6MxVTxb_wzzc0pWBuRKFhf4dw0QFOwfw19bueb1iGDf_opQ1phWE8weX9nd8CokT6ztpgsFu-i10r4IISffqRvJC-xzlulaNqiZ5bZGfPOhdxzRj0_BS1g" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
               <div className="flex items-center gap-3">
                 <span className="bg-primary/90 backdrop-blur-md p-2 rounded-xl text-white group-hover:bg-primary transition-colors">
                    <span className="material-symbols-outlined block text-lg">landscape</span>
                 </span>
                 <div>
                   <h3 className="font-headline text-xl font-bold text-white tracking-widest uppercase">Base Camp</h3>
                   <span className="font-label text-xs text-[#afd09d] opacity-0 group-hover:opacity-100 transition-opacity duration-300">Ver equipo avanzado</span>
                 </div>
               </div>
            </div>
          </Link>

          {/* Secondary 2: Calzado */}
          <Link to="/catalogo?categoria=calzado" className="group relative rounded-xl overflow-hidden md:col-span-1 md:row-span-1 bg-black shadow-lg shadow-black/10 isolate border border-outline-variant/10">
            <img alt="Footwear" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMQF4fqBoFXGsDYNK2MVe7DQMkMb6UMY2ZmbdquP5sagPhWnUb2pz2UCn9jutOfSuBwSFXTO4ab8Wt0B8laRuOdS8zN09MkhJMWVX-4st63eRKCBnG7Mgc0RenMEUXVUHXrmJYTy1urmxi7uQeeOzM1jF3Ep91vS8yvdpQv95upllM4Hqpvx4j0N_R_7V4QwBbpAoWiw1cEhOdIc6AfvRkAUg669pTuJef5s1aLjD3VPoIx0CFLgYmtQcX64ERIccjp30fL-tADQ" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col">
              <h3 className="font-headline text-lg font-bold text-white tracking-widest uppercase mb-1">Calzado</h3>
              <p className="font-label text-xs text-white/70 group-hover:text-white transition-colors duration-300">Tracción y resistencia extrema.</p>
            </div>
          </Link>

          {/* Secondary 3: Herramientas */}
          <Link to="/catalogo?categoria=herramientas" className="group relative rounded-xl overflow-hidden md:col-span-1 md:row-span-1 bg-surface-container-highest border border-outline-variant/30 flex flex-col justify-end p-6 hover:border-primary transition-all shadow-sm hover:shadow-md">
            <span className="material-symbols-outlined absolute top-6 right-6 text-6xl text-outline-variant opacity-20 group-hover:text-primary/30 group-hover:-rotate-12 transition-all duration-500 pointer-events-none">hardware</span>
            <div className="relative z-10 block w-full mt-auto">
              <div className="w-10 h-10 rounded bg-primary text-white flex items-center justify-center mb-4 group-hover:shadow-[0_0_15px_rgba(25,51,15,0.4)] transition-shadow">
                <span className="material-symbols-outlined text-sm">build</span>
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface tracking-widest uppercase mb-1">Herramientas</h3>
              <p className="font-label text-xs text-on-surface-variant group-hover:text-primary transition-colors">Instrumental de precisión</p>
            </div>
          </Link>
        </div>
        
        <div className="mt-8 md:hidden flex justify-center">
          <Link to="/catalogo" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-on-primary rounded-full group font-label text-sm uppercase tracking-wider font-bold shadow-lg">Ver Todas las Categorías</Link>
        </div>
      </section>

      {/* Ofertas Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="flex items-center gap-4 mb-12">
            <span className="material-symbols-outlined text-secondary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
            <h2 className="font-headline text-headline-lg font-bold text-on-background tracking-tight">OFERTAS TÁCTICAS</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product 1 */}
            <div className="bg-surface group flex flex-col border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
              <Link to="/producto/1" className="relative bg-surface-container h-64 overflow-hidden block">
                <span className="absolute top-4 left-4 bg-secondary text-on-secondary font-label text-xs px-2 py-1 font-bold z-10">-30%</span>
                <img alt="Product" className="w-full h-full object-cover mix-blend-multiply p-4 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQe50w9TcyAWPkKJa85M1rMF_pDxUpGQ8o-66OBapDeHpS4qwflov5H1LSCsb8zH6h0PnJwrbEegDl2cDW2YdDlzPUBpfY1tVjeFTfyd03P_9MYBSVEW9uDvkPG49yKdFoWWk2IfRGR2nOgLv4GD9svAeB-Sm7LJa9VZg9wLx4bZBLhglBoonnf2ZIIUAbR-XYBXZhQCrxUXrxktHemSdVUPLJcOMeXaLA3NzYJewTz-PlX-hsZbrjBxHEjGZViKsGu0IbXfv0mQ" />
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider mb-1">Mochilas</p>
                <Link to="/producto/1" className="font-headline font-bold text-lg text-on-background mb-1 hover:text-primary transition-colors">Assault Pack Mk2</Link>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-body font-bold text-primary text-xl">$89.99</span>
                  <span className="font-body text-on-surface-variant text-sm line-through">$129.99</span>
                </div>
                <button className="mt-auto w-full bg-primary text-on-primary py-2.5 px-4 font-label text-sm font-medium rounded hover:bg-primary-container hover:text-on-primary-container transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  Añadir al carrito
                </button>
              </div>
            </div>
            {/* Product 2 */}
            <div className="bg-surface group flex flex-col border border-outline-variant/10 shadow-sm hover:shadow-md transition-shadow">
              <Link to="/producto/2" className="relative bg-surface-container h-64 overflow-hidden block">
                <span className="absolute top-4 left-4 bg-secondary text-on-secondary font-label text-xs px-2 py-1 font-bold z-10">-15%</span>
                <img alt="Product" className="w-full h-full object-cover mix-blend-multiply p-4 group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk462lxNAcSdV8QM9jLk53nQfIYfcPB0wJjp1NYHo7LoqJxGokH7XvMhSzdqf5LWQDZnQOe30ZQEP5uf6XH04UDV7ZmKoN2lTAdjDTLCMHrbsChVIhmC4og9HefevfooDTzLxaQZSRxQcydZEKmiV2MbhnhZiFCFgThFmeMaderUqgHqDm_Se1Sw41lJuqCGW5U9fY2Q-Zuw2vPhvs1BGjIcrLs6Dc3wknQjVAxPFY0liYMT1iPBG-7UOsXN1QanbRPhz3GFXGgQ" />
              </Link>
              <div className="p-4 flex flex-col flex-grow">
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider mb-1">Herramientas</p>
                <Link to="/producto/2" className="font-headline font-bold text-lg text-on-background mb-1 hover:text-primary transition-colors">Navaja Táctica C-1</Link>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-body font-bold text-primary text-xl">$45.00</span>
                  <span className="font-body text-on-surface-variant text-sm line-through">$55.00</span>
                </div>
                <button className="mt-auto w-full bg-primary text-on-primary py-2.5 px-4 font-label text-sm font-medium rounded hover:bg-primary-container hover:text-on-primary-container transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                  Añadir al carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Reports / Testimonials */}
      <section className="py-24 container mx-auto px-8 max-w-7xl">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">forum</span>
          <h2 className="font-headline text-headline-lg font-bold text-on-background tracking-tight uppercase">Reportes de Campo</h2>
          <p className="font-body text-on-surface-variant mt-2 max-w-xl">Validado en el terreno por profesionales. Cero compromisos.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface p-8 border border-outline-variant/30 rounded-DEFAULT shadow-sm relative">
            <span className="material-symbols-outlined text-surface-variant absolute top-4 right-4 text-6xl opacity-30 rotate-180">format_quote</span>
            <div className="flex text-[#2F4A23] mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <p className="font-body text-on-surface mb-6 relative z-10 italic">"El Assault Pack aguantó tres semanas de despliegue continuo en clima húmedo. Las costuras están intactas y la distribución del peso es insuperable."</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant">person</span>
              </div>
              <div>
                <h4 className="font-headline font-bold text-sm text-on-background">Cmdt. J. Rivas</h4>
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">Operador Táctico</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface p-8 border border-outline-variant/30 rounded-DEFAULT shadow-sm relative">
            <span className="material-symbols-outlined text-surface-variant absolute top-4 right-4 text-6xl opacity-30 rotate-180">format_quote</span>
            <div className="flex text-[#2F4A23] mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <p className="font-body text-on-surface mb-6 relative z-10 italic">"He probado docenas de botas para hiking extremo. Este modelo ofrece el mejor soporte de tobillo sin sacrificar agilidad. Excelente inversión."</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant">person</span>
              </div>
              <div>
                <h4 className="font-headline font-bold text-sm text-on-background">M. Torres</h4>
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">Instructor Supervivencia</p>
              </div>
            </div>
          </div>
          
          <div className="bg-surface p-8 border border-outline-variant/30 rounded-DEFAULT shadow-sm relative">
            <span className="material-symbols-outlined text-surface-variant absolute top-4 right-4 text-6xl opacity-30 rotate-180">format_quote</span>
            <div className="flex text-[#2F4A23] mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
            </div>
            <p className="font-body text-on-surface mb-6 relative z-10 italic">"La navaja C-1 mantiene el filo mejor que opciones que cuestan el triple. El grip texturizado funciona perfecto incluso con guantes mojados."</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant">person</span>
              </div>
              <div>
                <h4 className="font-headline font-bold text-sm text-on-background">Sgt. A. Vargas</h4>
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">Especialista Logística</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Section */}
      <section className="py-24 bg-surface-container-low border-y border-outline-variant/20 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-8 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-1 bg-primary"></span>
                <span className="font-label text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Inteligencia</span>
              </div>
              <h2 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tighter uppercase leading-none">
                Blog <span className="text-primary hover:text-primary-container transition-colors">Operativo</span>
              </h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-outline-variant/30 hover:border-primary text-on-surface hover:text-primary transition-all rounded-full group font-label text-sm uppercase tracking-wider font-bold shadow-sm self-start md:self-auto">
              Ver Archivo Completo
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Post 1 */}
            <article className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 flex flex-col">
              <Link to="/blog/1" className="relative h-64 overflow-hidden block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1544605481-2c09fbdb77b3?w=800&q=80" alt="Guía de Supervivencia" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded backdrop-blur-sm shadow-sm">Entrenamiento</span>
                </div>
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <time className="font-label text-xs text-on-surface-variant mb-3 flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span> 15 Oct, 2024</time>
                <Link to="/blog/1">
                  <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-3 leading-tight tracking-tight">Guía definitiva para empacar tu mochila de 72 horas</h3>
                </Link>
                <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3">El éxito de una evacuación táctica depende del equipo que lleves. Analizamos pieza por pieza lo estrictamente necesario para sobrevivir.</p>
                <Link to="/blog/1" className="mt-auto inline-flex items-center gap-1 font-label text-xs uppercase tracking-widest text-[#49663c] font-bold hover:text-primary transition-colors">
                  Leer Reporte <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </Link>
              </div>
            </article>

            {/* Blog Post 2 */}
            <article className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 flex flex-col">
              <Link to="/blog/2" className="relative h-64 overflow-hidden block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80" alt="Mantenimiento" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="bg-surface/90 text-on-surface text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded backdrop-blur-sm shadow-sm">Equipo</span>
                </div>
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <time className="font-label text-xs text-on-surface-variant mb-3 flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span> 02 Oct, 2024</time>
                <Link to="/blog/2">
                  <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-3 leading-tight tracking-tight">Mantenimiento de calzado en climas extremos</h3>
                </Link>
                <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3">Tus pies son tu transporte principal. Descubre cómo impermeabilizar y mantener la integridad de tus botas tácticas bajo lluvia y lodo continuo.</p>
                <Link to="/blog/2" className="mt-auto inline-flex items-center gap-1 font-label text-xs uppercase tracking-widest text-[#49663c] font-bold hover:text-primary transition-colors">
                  Leer Reporte <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </Link>
              </div>
            </article>

            {/* Blog Post 3 (Hidden on mobile) */}
            <article className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 flex flex-col hidden lg:flex">
              <Link to="/blog/3" className="relative h-64 overflow-hidden block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img src="https://images.unsplash.com/photo-1534321238805-4dc21dcb5ea0?w=800&q=80" alt="Reseña" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <span className="bg-[#755a27]/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded backdrop-blur-sm shadow-sm">Reseñas</span>
                </div>
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <time className="font-label text-xs text-on-surface-variant mb-3 flex items-center gap-1"><span className="material-symbols-outlined text-xs">calendar_today</span> 28 Sep, 2024</time>
                <Link to="/blog/3">
                  <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-3 leading-tight tracking-tight">Primeras impresiones: Cuchillo de Supervivencia MK-II</h3>
                </Link>
                <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3">Llevamos el nuevo MK-II al terreno durante un mes entero. Descubre si realmente vale la inversión frente a otras opciones del mercado.</p>
                <Link to="/blog/3" className="mt-auto inline-flex items-center gap-1 font-label text-xs uppercase tracking-widest text-[#49663c] font-bold hover:text-primary transition-colors">
                  Leer Reporte <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      {/* Newsletter */}
      <section className="py-24 bg-[#19330f] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#19330f] via-transparent to-[#19330f]"></div>
        <div className="container mx-auto px-8 max-w-4xl relative z-10 text-center">
          <span className="material-symbols-outlined text-[#afd09d] text-5xl mb-4">cell_tower</span>
          <h2 className="font-headline text-headline-lg md:text-[36px] font-bold text-white tracking-tight uppercase mb-4">Transmisión Segura</h2>
          <p className="font-body text-[#99b988] text-lg mb-8 max-w-2xl mx-auto">Únete a la Vanguardia. Recibe actualizaciones de inteligencia, acceso temprano a nuevo equipo y ofertas clasificadas directamente en tu canal.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex-grow">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#99b988]">mail</span>
              <input className="w-full bg-[#2f4a23]/50 border border-[#49663c] text-white placeholder:text-[#99b988] rounded-DEFAULT pl-12 pr-4 py-4 focus:ring-2 focus:ring-[#afd09d] focus:border-transparent font-label outline-none transition-all" placeholder="Ingresa tu email operativo..." required type="email" />
            </div>
            <button className="bg-[#afd09d] hover:bg-white text-[#072101] font-headline font-bold uppercase tracking-widest px-8 py-4 rounded-DEFAULT transition-colors flex items-center justify-center gap-2 whitespace-nowrap" type="submit">
              Solicitar Acceso <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
          <p className="font-label text-xs text-[#99b988] mt-4 opacity-70 uppercase tracking-widest">Protocolo de cifrado activado. Cero spam.</p>
        </div>
      </section>
    </main>
  );
}
