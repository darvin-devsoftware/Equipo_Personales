import React from 'react';
import { Link, useParams } from 'react-router-dom';

const MOCK_POSTS = {
  'post-1': {
    category: 'Guías de Equipo',
    title: 'Cómo elegir el Plate Carrier adecuado para tu misión',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARaGQg-i14MQNW-O01plXwwKnQtjvS1Wko9Q9AYlRAHubhMTI_PYTDomumVVfjkHB2HgSjfXIf1v4ojYHeNesorbBGX5-HA-sZ_CGRK9omh_l_QURMSaRzuMgGUINBNcVMPzElWxzKhM7CwuAffYGqhHk1ZUmUGKC1cee0kNOov6gVTzASfHt-k_zTZFSymHUDKb6teYf_em8GPpxFhKibkvU6iVIoeKeEyBzHo0yshoXPbZbfAkLDuk6_Wym9DhEVA3k-nwC6_A',
    date: '12 Oct 2024',
    author: 'Cmdt. Rivas',
    content: `
      En el entorno táctico, seleccionar el equipo adecuado puede marcar la diferencia entre el éxito y el fracaso de una operación. Una de las piezas más fundamentales es el **Plate Carrier** (chaleco porta placas).
      
      ### 1. Perfil y Movilidad
      Un chaleco voluminoso restringe el movimiento y fatiga al usuario prematuramente. Prioriza transportadores minimalistas conocidos como "slick carriers" si operas desde vehículos frecuentemente. Si realizas operaciones de larga duración, busca chalecos con escalabilidad.
      
      ### 2. Distribución del Carga
      El sistema de anclaje (MOLLE moderno y el uso del material Hypalon o cortado por láser) ha reducido drásticamente el peso vacío de los chalecos. Asegúrate de configurar tus cargadores, IFAK y comunicaciones para mantener un centro de gravedad equilibrado.
      
      ### 3. Ajuste
      La placa balística frontal siempre debe ir alineada con el hueco supraesternal. Un error común es llevar el chaleco demasiado bajo, dejando fuera de protección la parte alta del tórax. 
      
      Si estás armando un loadout nuevo, nuestra recomendación es empezar ligero e ir añadiendo piezas según estrictas necesidades de la misión.
    `
  },
  'post-2': {
     category: 'Supervivencia',
     title: 'Esenciales para operaciones en clima frío (Invierno 2024)',
     date: '28 Sep 2024',
     author: 'M. Torres',
     image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLRK61GhfqSW1b7WIXb-t82bpaq4OJfej1IA_1si5uu1WtethqZbZlKLQeOFGAhagTu5lJpTMvRilPlL2JdiBrLxukXrWkerxsEoEotncXA94FgiGfon1s6WBAXzZtk5DZrqZKV1bwv3HRNyk1yMP37O0AIMomJLj4pO1zYOgz74yuuwmzUmsQsdc4NpHVYflAHg_SSzJofvl7P1lKijXMuxu54LRtTLgoYm-1pfn0dK1qvu8SmP_ps6h7ObT1Dhfgwgue54ypfw',
     content: `El manejo de calor corporal en entornos dinámicos no trata de usar la chamarra más gruesa, sino del sistema de capas...`
  },
  'post-3': {
     category: 'Mantenimiento',
     title: 'Rutina de limpieza para óptica de precisión',
     date: '15 Sep 2024',
     author: 'Sgt. A. Vargas',
     image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ7KMqSzPgAXSnmeH85-yuXQa2ji8o2GVuGY4zjhZsePsJ_z7_uVdjKDcH9k9t9kWlMHhZj5pain80IRDW1gAA5Zbq0Q3Zaysn7mjC9PHouSJZr3BSMKLZO5bjdqy0frKmFwzM8XioeKsq8NHogY0BXDKTdaiPGq0NUWecEXYJB5d9uF95TCkrLuzZ37f7P0xbK7Vt2hUvV2MXFs2nTaOHpPKtdpuyQbqCRXmGKtIVnoY2g6HTlf5ffSu61QrS90oxMh1QEiN6Gg',
     content: `Tus lentes son tu ventaja. Aprende a cuidarlos bajo los protocolos militares de armería...`
  }
};

export default function BlogDetail() {
  const { id } = useParams();
  const post = MOCK_POSTS[id] || MOCK_POSTS['post-1']; // Fallback

  // Utility to render basic markdown-like content (paragraphs and headers)
  const renderContent = (content) => {
    return content.trim().split('\n\n').map((block, i) => {
      if (block.trim().startsWith('###')) {
        return <h3 key={i} className="font-headline font-bold text-2xl text-on-background mt-8 mb-4">{block.replace('###', '').trim()}</h3>;
      }
      return <p key={i} className="font-body text-on-surface-variant text-lg leading-relaxed mb-6">{block.trim()}</p>;
    });
  };

  return (
    <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-8">
      {/* Breadcrumbs */}
      <div className="mb-8">
        <nav aria-label="Breadcrumb" className="flex text-sm text-on-surface-variant mb-4 font-label">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span>
                <span className="text-on-surface font-medium truncate max-w-[200px]">{post.title}</span>
              </div>
            </li>
          </ol>
        </nav>
        
        <div className="flex items-center gap-4 mb-4">
          <span className="bg-primary-container text-on-primary-container text-xs font-label px-3 py-1 uppercase tracking-wider font-bold rounded-sm">
            {post.category}
          </span>
          <span className="text-sm font-label text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            {post.date}
          </span>
        </div>
        <h1 className="font-headline text-headline-lg md:text-display-md font-bold text-on-background tracking-tight mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-surface-variant rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant">person</span>
          </div>
          <div>
            <p className="font-headline font-bold text-sm text-on-background">{post.author}</p>
            <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">Autor</p>
          </div>
        </div>
      </div>

      {/* Hero Image Full Width on Mobile */}
      <div className="-mx-6 md:mx-0 aspect-video md:w-full bg-surface-container mb-8 md:mb-12 overflow-hidden shadow-md md:rounded-xl">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover filter grayscale-[10%]" />
      </div>

      <article className="prose prose-stone dark:prose-invert max-w-none">
        {renderContent(post.content)}
      </article>

      <div className="mt-16 pt-8 border-t border-outline-variant/30 flex justify-between items-center">
        <Link to="/blog" className="text-primary font-semibold hover:underline text-sm font-label flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">arrow_back</span> Volver a Inteligencia Táctica
        </Link>
        <div className="flex gap-4">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">bookmark</span>
          </button>
        </div>
      </div>
    </main>
  );
}
