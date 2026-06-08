/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  MapPin, 
  Heart, 
  ChevronRight, 
  Check, 
  SlidersHorizontal,
  X,
  Compass
} from 'lucide-react';
import { Product } from '../types';

interface ExploreScreenProps {
  products: Product[];
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onSelectProduct: (product: Product) => void;
  initialSearchQuery: string;
  onClearInitialQuery: () => void;
}

export default function ExploreScreen({
  products,
  savedIds,
  onToggleSave,
  onSelectProduct,
  initialSearchQuery,
  onClearInitialQuery
}: ExploreScreenProps) {
  const [searchVal, setSearchVal] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null);

  useEffect(() => {
    if (initialSearchQuery) {
      // If categories match
      const matchedCat = ['Hogar', 'Bicis', 'Tech', 'Libros', 'Comida'].find(
        c => c.toLowerCase() === initialSearchQuery.toLowerCase()
      );
      if (matchedCat) {
        setSelectedCategory(matchedCat);
        setSearchVal('');
      } else {
        setSearchVal(initialSearchQuery);
      }
    }
  }, [initialSearchQuery]);

  const handleClearFilters = () => {
    setSearchVal('');
    setSelectedCategory(null);
    setSelectedCondition(null);
    onClearInitialQuery();
  };

  // Filters calculation
  const filteredProducts = products.filter((p) => {
    const matchesSearch = searchQueryMatches(p, searchVal);
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesCondition = selectedCondition ? p.condition === selectedCondition : true;
    return matchesSearch && matchesCategory && matchesCondition;
  });

  function searchQueryMatches(product: Product, query: string): boolean {
    if (!query) return true;
    const normQuery = query.toLowerCase();
    return (
      product.title.toLowerCase().includes(normQuery) ||
      (product.description || '').toLowerCase().includes(normQuery) ||
      product.category.toLowerCase().includes(normQuery)
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#faf8ff] font-sans overflow-hidden h-full">
      
      {/* Top Banner and Search filters */}
      <div className="p-4 bg-white border-b border-slate-100 shrink-0 flex flex-col gap-3 sticky top-0 z-40">
        
        {/* Search Input Box */}
        <div className="relative w-full shadow-sm rounded-xl overflow-hidden bg-slate-50 border border-slate-200">
          <input 
            type="text" 
            placeholder="Buscar cerca de ti..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-transparent text-xs text-slate-800 placeholder:text-slate-400 outline-none"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          {searchVal && (
            <button 
              onClick={() => setSearchVal('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Categories toggles scroll bar */}
        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {['Bicis', 'Tech', 'Hogar', 'Libros', 'Comida'].map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(isSelected ? null : cat)}
                className={`flex items-center gap-1 shrink-0 px-3.5 py-1.5 rounded-full border text-[10px] font-bold transition-all duration-200 ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200/80 bg-slate-50/50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-2.5 h-2.5 -mr-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Condition toggles and Reset button */}
        {(selectedCategory || selectedCondition || searchVal) && (
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold bg-slate-50 border border-slate-200/40 p-2 rounded-xl">
            <span className="flex items-center gap-1 text-slate-600">
              <Compass className="w-3.5 h-3.5 animate-spin text-blue-500" />
              Mostrando {filteredProducts.length} hallazgos
            </span>
            <button 
              onClick={handleClearFilters}
              className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Main vertical scrollable Grid list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-16">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5">
            {filteredProducts.map((p) => {
              const isLiked = savedIds.includes(p.id);
              return (
                <article
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="flex flex-col gap-2.5 group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200/40 bg-zinc-100">
                    <img 
                      src={p.image} 
                      alt={p.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Save heart toggle button overlay */}
                    <button
                      onClick={(e) => onToggleSave(p.id, e)}
                      className="absolute top-3.5 right-3.5 p-2 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-red-500 shadow-md transform active:scale-90 transition-transform"
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
                    </button>

                    {/* Highly stylized Walking / Transport duration pill badge matching UI image 1 & 6 */}
                    <div className="absolute bottom-3.5 left-3.5 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center gap-1.5 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                      <span className="text-[10px] font-black text-white uppercase tracking-wide">
                        {p.distanceWalk || p.distanceCar || 'A cuadras de ti'}
                      </span>
                    </div>

                    {/* Condition badge */}
                    <span className="absolute top-3.5 left-3.5 bg-black/65 text-white font-extrabold text-[8px] tracking-widest uppercase px-2 py-1 rounded-md">
                      {p.condition}
                    </span>
                  </div>

                  {/* Text meta details */}
                  <div className="flex flex-col gap-0.5 px-1.5 pb-2 border-b border-slate-200/40">
                    <h3 className="font-extrabold text-sm text-slate-900 truncate leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-semibold line-clamp-1">
                      {p.description || 'Sin descripción del producto'}
                    </p>
                    <p className="font-black text-blue-600 text-sm mt-1.5">
                      {p.currency} {p.price.toLocaleString()}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-12 flex flex-col items-center text-center justify-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3 border border-slate-200/50">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">No se encontraron artículos</h3>
            <p className="text-xs text-slate-400 max-w-[220px] mx-auto mt-1 leading-normal">
              Intenta cambiar la consulta o restablece los filtros desde la consola.
            </p>
            <button 
              onClick={handleClearFilters}
              className="mt-4 px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Restablecer búsqueda
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
