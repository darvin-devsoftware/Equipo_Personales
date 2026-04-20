import React from 'react';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5211234567890" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_12px_28px_rgba(37,211,102,0.6)] transition-all duration-300 group flex items-center justify-center cursor-pointer hover:bg-[#20bd5a]"
      aria-label="Contact via WhatsApp"
    >
      {/* Usando SVG crudo para WhatsApp porque no está en Material Symbols de forma nativa */}
      <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.031 0C5.385 0 .001 5.384.001 12.031c0 2.12.552 4.195 1.6 6.007L.05 24l6.11-1.603a11.967 11.967 0 005.871 1.53c6.643 0 12.026-5.385 12.026-12.031C24.057 5.384 18.674 0 12.031 0zm0 21.905c-1.802 0-3.56-.484-5.11-1.403l-.366-.217-3.799 1.002.999-3.702-.238-.378a9.92 9.92 0 01-1.528-5.275c0-5.512 4.485-9.997 9.996-9.997 5.511 0 9.996 4.485 9.996 9.997 0 5.511-4.485 9.997-9.996 9.997zm5.485-7.467c-.3-.15-1.785-.88-2.062-.982-.276-.101-.476-.15-.678.15-.2.302-.782.982-.958 1.183-.176.2-.352.226-.652.076-1.503-.756-2.618-1.503-3.618-3.08-.236-.37-.024-.572.126-.723.136-.137.302-.353.452-.53.15-.176.202-.302.302-.505.101-.202.05-.378-.026-.53-.076-.15-.678-1.635-.93-2.242-.244-.59-.492-.511-.678-.521-.176-.01-.376-.01-.577-.01-.201 0-.528.076-.804.378-.276.302-1.054 1.03-1.054 2.512 0 1.482 1.08 2.915 1.23 3.116.15.202 2.126 3.247 5.146 4.551 2.015.871 2.766.726 3.266.608.618-.145 1.785-.73 2.036-1.436.252-.705.252-1.308.176-1.436-.075-.126-.276-.201-.577-.35z" />
      </svg>
      <span className="absolute right-full mr-4 bg-gray-800 text-white text-sm px-3 py-1.5 rounded shadow-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity font-label font-medium hidden md:block">
        ¿Necesitas ayuda?
      </span>
    </a>
  );
}
