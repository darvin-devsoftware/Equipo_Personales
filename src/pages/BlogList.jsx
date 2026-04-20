import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_POSTS = [
  {
    id: 'post-1',
    category: 'Guías de Equipo',
    title: 'Cómo elegir el Plate Carrier adecuado para tu misión',
    summary: 'Factores críticos a considerar: peso, movilidad, y compatibilidad con tu sistema de carga actual.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARaGQg-i14MQNW-O01plXwwKnQtjvS1Wko9Q9AYlRAHubhMTI_PYTDomumVVfjkHB2HgSjfXIf1v4ojYHeNesorbBGX5-HA-sZ_CGRK9omh_l_QURMSaRzuMgGUINBNcVMPzElWxzKhM7CwuAffYGqhHk1ZUmUGKC1cee0kNOov6gVTzASfHt-k_zTZFSymHUDKb6teYf_em8GPpxFhKibkvU6iVIoeKeEyBzHo0yshoXPbZbfAkLDuk6_Wym9DhEVA3k-nwC6_A',
    date: '12 Oct 2024'
  },
  {
    id: 'post-2',
    category: 'Supervivencia',
    title: 'Esenciales para operaciones en clima frío (Invierno 2024)',
    summary: 'El sistema de capas definitivo para mantener la temperatura corporal sin sacrificar movilidad táctica.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLRK61GhfqSW1b7WIXb-t82bpaq4OJfej1IA_1si5uu1WtethqZbZlKLQeOFGAhagTu5lJpTMvRilPlL2JdiBrLxukXrWkerxsEoEotncXA94FgiGfon1s6WBAXzZtk5DZrqZKV1bwv3HRNyk1yMP37O0AIMomJLj4pO1zYOgz74yuuwmzUmsQsdc4NpHVYflAHg_SSzJofvl7P1lKijXMuxu54LRtTLgoYm-1pfn0dK1qvu8SmP_ps6h7ObT1Dhfgwgue54ypfw',
    date: '28 Sep 2024'
  },
  {
    id: 'post-3',
    category: 'Mantenimiento',
    title: 'Rutina de limpieza para óptica de precisión',
    summary: 'Protege tu inversión con estos protocolos aprobados para el cuidado de lentes en campo.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ7KMqSzPgAXSnmeH85-yuXQa2ji8o2GVuGY4zjhZsePsJ_z7_uVdjKDcH9k9t9kWlMHhZj5pain80IRDW1gAA5Zbq0Q3Zaysn7mjC9PHouSJZr3BSMKLZO5bjdqy0frKmFwzM8XioeKsq8NHogY0BXDKTdaiPGq0NUWecEXYJB5d9uF95TCkrLuzZ37f7P0xbK7Vt2hUvV2MXFs2nTaOHpPKtdpuyQbqCRXmGKtIVnoY2g6HTlf5ffSu61QrS90oxMh1QEiN6Gg',
    date: '15 Sep 2024'
  }
];

export default function BlogList() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  const categories = ['Todos', ...new Set(MOCK_POSTS.map(post => post.category))];
  
  const filteredPosts = selectedCategory === 'Todos' 
    ? MOCK_POSTS 
    : MOCK_POSTS.filter(post => post.category === selectedCategory);

  return (
    <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8">
      {/* Breadcrumbs */}
      <div className="mb-12">
        <nav aria-label="Breadcrumb" className="flex text-sm text-on-surface-variant mb-4 font-label">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-primary transition-colors">Inicio</Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span>
                <span className="text-on-surface font-medium">Blog</span>
              </div>
            </li>
          </ol>
        </nav>
        
        <h1 className="font-headline text-display-md md:text-display-lg font-bold text-on-background tracking-tight uppercase">Inteligencia Táctica</h1>
        <p className="font-body text-on-surface-variant text-lg mt-4 max-w-2xl">
          Reportes de campo, guías de equipamiento y análisis estratégico. Mantente informado con las últimas tácticas y tecnología operativa.
        </p>
      </div>

      {/* Categorías (Filtros) */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 font-label text-sm font-bold uppercase tracking-wider rounded-md transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-surface border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid de Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map(post => (
          <article key={post.id} className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-outline-variant/10 flex flex-col">
            <Link to={`/blog/${post.id}`} className="relative h-64 overflow-hidden block">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 z-20 flex gap-2">
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded backdrop-blur-sm shadow-sm">
                  {post.category}
                </span>
              </div>
            </Link>
            <div className="p-6 flex flex-col flex-grow">
              <time className="font-label text-xs text-on-surface-variant mb-3 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">calendar_today</span> {post.date}
              </time>
              <Link to={`/blog/${post.id}`}>
                <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-3 leading-tight tracking-tight">
                  {post.title}
                </h3>
              </Link>
              <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3 flex-grow">
                {post.summary}
              </p>
              <Link to={`/blog/${post.id}`} className="mt-auto inline-flex items-center gap-1 font-label text-xs uppercase tracking-widest text-[#49663c] font-bold hover:text-primary transition-colors">
                Leer Reporte <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
      
      {filteredPosts.length === 0 && (
        <div className="py-12 text-center text-on-surface-variant font-body">
          No hay reportes disponibles en esta categoría.
        </div>
      )}
    </main>
  );
}
