import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const MOCK_CATEGORIES = [
  { id: 'outdoor', name: 'Outdoor', count: 12 },
  { id: 'camping', name: 'Camping', count: 8 },
  { id: 'calzado', name: 'Calzado', count: 15 },
  { id: 'apparel', name: 'Apparel', count: 24 },
];

const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'G3 Combat Shirt',
    price: 189.00,
    category: 'apparel',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4iG6mntamV1WB-0kWyf9rKI1EIeQCBg1oauhTMd_EoKieX1wWiQ-LbLxw_ai7Qs3acRuO4ltGusdiIcZbkWQ8Tjlw5yeeWR5u9BXlIXZNmnlAhj0PqL2phDEQoVYKYZ2ROlPZm-b_jVQaOfAF5xK1kS4RkogqL3nGcXMzNdJ_sPfBWio9_5CLFpXkjGsaQSXpt7D0ttQenZN20e183EwGnxCyJFq1o0LNSnPRKVTQRhvDo5S6z5P9wKqq5UzAl9MkMkRZQgDXOQ',
    description: 'High-performance combat apparel designed for maximum mobility and durability under armor.',
    badge: 'Mil-Spec'
  },
  {
    id: 'p2',
    name: 'Striker XT Gen.2 Pants',
    price: 245.00,
    category: 'apparel',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdRdmTzIveyaXeGUT6uMwUI6YkgX1UqVhfEQjFBOXskaGDVb8xQNNeaCHV0LcogwYH14PmPpZR-jeEghftttjuFEudT6c9ksADUrIRfcqU0RWsTxiA9jhitD4MX1SSzCKJNV4jpOBPN3h-gaO3npGRDRmia8C9UUrPXW-COAbkso6upCQts9PRB92wYCOuMsfTwvsfWyu1qPr22fsRfh_DtbwyoTLLbfzvnW7a9jVHzlfIUIt0t67RkHuaBPy_WC9PN67NXYrJTA',
    description: 'Advanced tactical pants featuring integrated knee protection and dynamic stretch panels.'
  },
  {
    id: 'p3',
    name: 'Alpha LT Jacket',
    price: 399.00,
    category: 'outdoor',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0jPGJ5ypxzLKXtnmmr2WFzL9hGDGaCavsWJBP3Z_qc-quy64ATTnag6MRiRGW3VU3kG9NZdbS0UF7uZ-d4pOJU2MP0n1MjyvtFB4fhMiab2TPztle0r9CyL9gZsEKNSohIl2xEwJkqmn9ypKQu7GJDoi5KvSQXdeJN7EKkAvV7ioATryyGEvDRuZKGRtD3bNQTsUG1tk8Duqf0KRVj2TdVS8ieT30gEB9lflXrH5OsaMusIX9-CdOpiqDiy4UtBqgOaVf9uPWCQ',
    description: 'Lightweight, packable hardshell providing complete waterproof protection in harsh environments.',
    badge: 'Low Stock'
  }
];

export default function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('categoria');
  const urlSearch = searchParams.get('search');

  const [selectedCategory, setSelectedCategory] = useState(urlCategory || null);

  useEffect(() => {
    if (urlCategory !== selectedCategory) {
      setSelectedCategory(urlCategory);
    }
  }, [urlCategory]);

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    const newParams = new URLSearchParams(searchParams);
    if (id) {
      newParams.set('categoria', id);
    } else {
      newParams.delete('categoria');
    }
    setSearchParams(newParams);
  };

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesSearch = urlSearch ? p.name.toLowerCase().includes(urlSearch.toLowerCase()) || p.description.toLowerCase().includes(urlSearch.toLowerCase()) : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8">
      {/* Breadcrumbs & Title */}
      <div className="mb-8">
        <nav aria-label="Breadcrumb" className="flex text-sm text-on-surface-variant mb-4 font-label">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-primary transition-colors">Inicio</Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span>
                <span className="text-on-surface font-medium">Catálogo</span>
              </div>
            </li>
          </ol>
        </nav>
        <div className="flex justify-between items-end border-none">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-[-0.02em]">Equipamiento Táctico</h1>
          <div className="flex items-center gap-4 hidden md:flex">
            <span className="text-sm font-label text-on-surface-variant">Mostrando {filteredProducts.length} resultados</span>
            <select className="bg-surface-container-high border-none text-sm font-label text-on-surface py-2 pl-4 pr-8 focus:ring-0 focus:bg-surface-container-highest transition-colors rounded-none cursor-pointer appearance-none">
              <option>Relevancia</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-surface-container-low p-6 rounded-none">
            <h2 className="font-headline font-semibold text-lg mb-6 text-on-surface border-none">Filtros</h2>
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="font-label text-sm font-medium text-on-surface-variant mb-3 uppercase tracking-wider">Categoría</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group" onClick={() => handleCategorySelect(null)}>
                  <input type="radio" name="category" checked={selectedCategory === null} readOnly className="form-radio text-primary bg-surface-container border-none focus:ring-0 w-4 h-4 transition-colors" />
                  <span className="font-body text-sm text-on-surface group-hover:text-primary transition-colors">Todas</span>
                </label>
                {MOCK_CATEGORIES.map(cat => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group" onClick={() => handleCategorySelect(cat.id)}>
                    <input type="radio" name="category" checked={selectedCategory === cat.id} readOnly className="form-radio text-primary bg-surface-container border-none focus:ring-0 w-4 h-4 transition-colors" />
                    <span className="font-body text-sm text-on-surface group-hover:text-primary transition-colors">{cat.name} ({cat.count})</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Price Filter */}
            <div className="mb-8">
              <h3 className="font-label text-sm font-medium text-on-surface-variant mb-3 uppercase tracking-wider">Rango de Precio</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full bg-surface-container border-none text-sm p-2 focus:ring-0 focus:bg-surface-container-high transition-colors font-label" />
                <span className="text-on-surface-variant">-</span>
                <input type="number" placeholder="Max" className="w-full bg-surface-container border-none text-sm p-2 focus:ring-0 focus:bg-surface-container-high transition-colors font-label" />
              </div>
            </div>
          </div>
        </aside>
        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-low p-12 text-center text-on-surface-variant font-body rounded-md">
              No se encontraron productos en esta categoría.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-surface-container-lowest flex flex-col group transition-all duration-300 relative rounded-none hover:bg-surface-container-low border border-outline-variant/10 shadow-sm hover:shadow-md">
                  <Link to={`/producto/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-surface-container block">
                    {product.badge && (
                      <div className="absolute top-3 left-3 z-10 bg-tertiary-container text-on-tertiary-container text-xs font-label px-2 py-1 uppercase tracking-wider">{product.badge}</div>
                    )}
                    <img alt={product.name} src={product.image} className="object-cover w-full h-full mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-500" />
                  </Link>
                  <div className="p-5 flex flex-col flex-grow bg-surface-container-low">
                    <div className="flex justify-between items-start mb-2">
                      <Link to={`/producto/${product.id}`} className="font-headline font-semibold text-lg text-on-surface leading-tight hover:text-primary">
                        {product.name}
                      </Link>
                      <span className="font-headline font-bold text-lg text-secondary">${product.price.toFixed(2)}</span>
                    </div>
                    <p className="font-body text-sm text-on-surface-variant mb-4 line-clamp-2">{product.description}</p>
                    <div className="mt-auto flex gap-3">
                      <button className="flex-grow bg-primary text-on-primary py-2.5 px-4 font-label text-sm font-medium rounded-md hover:bg-primary-container hover:text-on-primary-container transition-colors flex justify-center items-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                        Añadir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
