/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowLeft, 
  Share2, 
  Heart, 
  MapPin, 
  CheckCircle2, 
  Star, 
  MessageCircle,
  Navigation,
  Compass,
  AlertCircle,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface DetailScreenProps {
  product: Product;
  onBack: () => void;
  savedIds: string[];
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onContactSeller: (product: Product) => void;
}

export default function DetailScreen({
  product,
  onBack,
  savedIds,
  onToggleSave,
  onContactSeller
}: DetailScreenProps) {
  const isLiked = savedIds.includes(product.id);

  // Approximate center location marker labels matching screenshot topographies
  const approximateLocationDesc = "Zona residencial cercana al parque y áreas comerciales";

  return (
    <div className="flex-1 flex flex-col bg-white font-sans overflow-y-auto pb-20 relative">
      
      {/* Absolute floating Header matching native details page Layout */}
      <div className="absolute top-3 left-4 right-4 z-40 flex justify-between items-center.">
        <button 
          onClick={onBack}
          id="detail-back-btn"
          className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/50 flex items-center justify-center text-slate-800 shadow-md active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/50 flex items-center justify-center text-slate-800 shadow-md">
            <Share2 className="w-4 h-4" />
          </button>
          <button 
            onClick={(e) => onToggleSave(product.id, e)}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/50 flex items-center justify-center text-slate-800 shadow-md"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-800'}`} />
          </button>
        </div>
      </div>

      {/* Hero Image Section */}
      <section className="relative w-full h-80 bg-slate-100 overflow-hidden shrink-0">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-4 left-0 w-full flex justify-center gap-1.5 z-20">
          <div className="w-2 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
          <div className="w-2 h-2 rounded-full bg-white/50"></div>
        </div>
        {/* soft bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      {/* Main product card meta container */}
      <section className="px-5 pt-4 flex-1">
        
        {/* Title, price, tags */}
        <div className="mb-4">
          <h1 className="text-xl font-black text-slate-900 leading-tight mb-2">
            {product.title}
          </h1>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-blue-600">
              {product.currency} {product.price.toLocaleString()}
            </span>
            <span className="bg-orange-50 border border-orange-200/30 text-orange-700 font-extrabold text-[9px] px-2 py-0.5 rounded uppercase tracking-wide">
              {product.condition}
            </span>
          </div>
        </div>

        {/* Highly focused Distance marker badge slider - matching Layout 7 */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200/30 px-3.5 py-1.5 rounded-full mb-6 shadow-sm">
          <MapPin className="w-3.5 h-3.5 text-blue-600 animate-bounce" />
          <span className="text-[10px] font-black text-blue-700 tracking-wide uppercase">
            {product.distance}
          </span>
        </div>

        <hr className="border-slate-100 my-4" />

        {/* Seller metadata badge banner */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-2xl mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-200 border-2 border-white shadow-sm shrink-0">
              <img 
                src={product.seller.avatar} 
                alt={product.seller.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-extrabold text-xs text-slate-900 leading-tight">{product.seller.name}</p>
              <div className="flex items-center gap-1 text-emerald-600 mt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="text-[9px] font-black uppercase tracking-wide">Vecino verificado</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-slate-200/40 shadow-xs">
            <span className="text-xs font-black text-slate-800">{product.seller.rating}</span>
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          </div>
        </div>

        {/* Description section block */}
        <div className="mb-6">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Descripción</h2>
          <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
            {product.description || 'Hermoso artículo disponible en Equipetrol. El vendedor es muy amable y cuenta con reputación premium de vecino verificado. ¡Contáctalo ahora para pactar un punto de entrega seguro!'}
          </p>
        </div>

        {/* Approximate Location map visual snippet */}
        <div className="mb-8">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Ubicación aproximada</h2>
          <div className="relative w-full h-[180px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <img 
              alt="Ubicación aproximada" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFl3YS6YJS6iuOy7ssj9PNAlCxuiC2YuGeBrmhic9PPdpiKa7bgAYiQj6oXpcD-T-lxRMJp9NKuW5mEG5jDf32VtaS3cFeNwH9R9NDmeN9_aZpsXlWuIjYTbWriit2wP7DNlA_MpbIodU7fqckNFB68GyAJOGjF_3V7_h0PXRwbuZN3eowq5PCDX7fpcX2GsiXKfRVauuj5dRk30UkUizbnOO4Jig4KG_dMiro37jayJTWubFLl2j0YWqAlBqWJri7MSXxkq9lWe8" 
              className="w-full h-full object-cover scale-110 opacity-90 pointer-events-none"
            />
            {/* Pulsing focal radius indicator overlay code */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div className="w-20 h-20 bg-blue-500/20 rounded-full border border-blue-400/40 animate-pulse flex items-center justify-center">
                <div className="w-5 h-5 bg-blue-600 border-2 border-white rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 font-bold text-center mt-2 flex items-center justify-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{approximateLocationDesc}</span>
          </p>
        </div>

      </section>

      {/* Sticky Bottom Action Bar matching user layouts */}
      <div className="absolute bottom-0 left-0 w-full z-40 bg-white border-t border-slate-100 p-4">
        <button 
          onClick={() => onContactSeller(product)}
          id="contact-seller-btn"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
        >
          <MessageCircle className="w-4 h-4 text-white" />
          <span>Contactar al vendedor</span>
        </button>
      </div>

    </div>
  );
}
