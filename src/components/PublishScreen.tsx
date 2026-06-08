/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Camera, 
  MapPin, 
  ChevronDown, 
  Info, 
  DollarSign, 
  Plus, 
  CheckCircle,
  Sparkles,
  Zap,
  Tag
} from 'lucide-react';
import { Product, Seller } from '../types';

interface PublishScreenProps {
  onPublish: (newProduct: Product) => void;
  seller: Seller;
  activeBarrio: string;
}

export default function PublishScreen({
  onPublish,
  seller,
  activeBarrio
}: PublishScreenProps) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<'nuevo' | 'como nuevo' | 'usado' | 'bueno'>('nuevo');
  const [category, setCategory] = useState('Hogar');
  const [description, setDescription] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);

  const mockPreloadedMockBikes = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDUW3TUOXvKfCBhnEW-LJ9RAs3tXsfuztwzs6OzRPTYwsczRBomKIdRuxpc7hrio-gsDgY-cSRiurAsa85ehqkSbqKdUdtLp0PhIi9LyG_7qa5eautgUCdoVRiPN0o6kC-eInkByHcHeUrgzdFVISWs0MsA1akq9f7UBrmq1IOhGUZfCbjcfcBmJGA-6BHanq9ISsODTuuakC3dg7GTIiNQ9sgWCHIK_G9XRaYc5KygE8jxCYp55awtuueP5E8nMHp1fxynfmoKwNk',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBIMcf-n0KSqmqzKpMG8hVHD319KwogapxddCdccRJncS93TfFwxaLezPZDHuw1z5Rh-GcOaJ4Q9OiVlY4sNnlIYYGNvD_Gq1xgM3SD1Q0atJKu1QXXkAW9MQSyl_uXfcWRulmSVn7LFgzInoWHr6nGCBprnheSJckAN6v6C98qDS5oqURxCs_6-ceKVsVymWY3Vx50A-l-xo7eHZtO5h4thSwaFIJFYZVmh0jpMJshcUbngwmQ0FiXsafx91rJrVFoiLrTzHqMjrU',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD5k2AMB2BVChZyGAgz4Fl3_Sv_TaKZ1BOjcG_6jFsmtAoj4LVLkEvzO-PNra9wTzem4294kWpl3LzgFEOB2Y32KAcnf0EX_WGKlskFVlXC9ZIIDMqTT8ZOeICpoJDLN8sPAJhTd6nBBavNfwh2MNDVo8JntFeXDe0_aVrljVBpxMzJEYJChA8JvtJ5vVw_S0WUJyivq9ASD06JC2zeiJgy-aiI3oBKCiNBhFezvQcmHbgMzqYUmegvgSjHFBkuod4r8KXd-19hEf4',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAttztAVTXFBQrSydlh543SaJaS8SpvuLliFKmeLc9tqxklkB5r5LYIJRO74Wt7JAOrcvK0uhz-6-3Z3uY3se2-OFm1_eVVQEzSVkE26IGAGfcfhU7xaqThqYK5jTQgidgd-xs3powMOJP6GbUmAIAqyBq3LrxKY9fqI4W7YBWHFI5Lka6XYvpJ316thtOJwdRYKq_DQqzanW980b1yI3Z4Z2f5Fs1EWiZu1Lin75S5AyE1c41VrLJSzdcAmNyUucpfsNhiGP7NnUY'
  ];

  const triggerUploadPhotoMock = () => {
    // Cycles upload mock photo
    const randomUrl = mockPreloadedMockBikes[Math.floor(Math.random() * mockPreloadedMockBikes.length)];
    setUploadedPhotoUrl(randomUrl);
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price || !uploadedPhotoUrl) {
      alert('Por favor complete el Título, Precio y suba una foto ilustrativa de su artículo.');
      return;
    }

    const priceNum = parseFloat(price);
    const newProd: Product = {
      id: `prod_custom_${Date.now()}`,
      title: title,
      price: priceNum,
      currency: 'Bs.',
      description: description || 'Publicación realizada por el usuario en su zona. Excelente estado del producto, se negocia entrega cercana.',
      category: category,
      condition: condition,
      image: uploadedPhotoUrl,
      distance: 'A solo metros de ti',
      distanceWalk: '1 min caminando',
      seller: seller,
      latOffset: Math.random() * 40 + 20, // fits nicely on map
      lngOffset: Math.random() * 40 - 20,
      likes: 1
    };

    onPublish(newProd);
    setShowSuccessToast(true);

    // reset fields
    setTitle('');
    setPrice('');
    setDescription('');
    setUploadedPhotoUrl(null);

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4500);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 font-sans overflow-hidden h-full relative">
      
      {/* Absolute Success popup banner dialog */}
      {showSuccessToast && (
        <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
            <CheckCircle className="w-9 h-9 animate-bounce" />
          </div>
          <h2 className="text-lg font-black text-slate-900 leading-snug">
            ¡Artículo Publicado!
          </h2>
          <p className="text-xs text-slate-500 max-w-[240px] leading-relaxed mt-1.5 mb-5">
            Su artículo ya está visible en el **Mapa de Equipetrol** y en los resultados de búsqueda de los vecinos.
          </p>
          <button 
            onClick={() => setShowSuccessToast(false)}
            className="px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
          >
            Continuar explorando
          </button>
        </div>
      )}

      {/* Action Header Title Banner */}
      <div className="p-4 bg-white border-b border-slate-100 shrink-0 select-none">
        <h1 className="text-xl font-black text-slate-900 leading-tight">
          Publicar Artículo
        </h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
          Comparte tu producto con la comunidad.
        </p>
      </div>

      {/* Main Form element container */}
      <form onSubmit={handlePublishSubmit} className="flex-1 overflow-y-auto p-4 space-y-4 pb-16">
        
        {/* Photo Upload Dotted Box */}
        <div 
          onClick={triggerUploadPhotoMock}
          className="w-full bg-white border-2 border-dashed border-slate-200 hover:border-blue-500 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50/10 transition-colors"
        >
          {uploadedPhotoUrl ? (
            <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-sm">
              <img src={uploadedPhotoUrl} alt="Subida" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-white text-[10px] font-bold">
                Cambiar foto
              </div>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2.5">
                <Camera className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xs font-bold text-blue-600">Sube fotos de tu producto</span>
              <span className="text-[10px] text-slate-400 mt-1">Simula pulsando aquí. Formatos: JPG, PNG.</span>
            </>
          )}
        </div>

        {/* Input Details container */}
        <div className="space-y-3.5 bg-white p-4 rounded-2xl border border-slate-200/50 shadow-xs">
          
          {/* Product Title fields code */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5" htmlFor="prod-title">
              Título del producto
            </label>
            <input 
              type="text" 
              id="prod-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Bicicleta de montaña Trek"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Price field */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5" htmlFor="prod-price">
                Precio
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs text-slate-400">Bs.</span>
                <input 
                  type="number" 
                  id="prod-price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Condition select elements dropdown list */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5" htmlFor="prod-condition">
                Condición
              </label>
              <div className="relative">
                <select 
                  id="prod-condition"
                  value={condition}
                  onChange={(e: any) => setCondition(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 appearance-none outline-none focus:border-blue-500 focus:bg-white transition-all"
                >
                  <option value="nuevo">Nuevo</option>
                  <option value="como nuevo">Como nuevo</option>
                  <option value="usado">Usado</option>
                  <option value="bueno">Buen estado</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Category selection */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5" htmlFor="prod-category">
              Categoría
            </label>
            <div className="relative">
              <select 
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 appearance-none outline-none focus:border-blue-500 focus:bg-white transition-all"
              >
                <option value="Hogar">Hogar y Decoración</option>
                <option value="Bicis">Bicicletas y Ciclismo</option>
                <option value="Tech">Electrónica y Smart Devices</option>
                <option value="Libros">Libros, Revistas y Música</option>
                <option value="Comida">Alimentos y Panificados</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Description textbox bar */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5" htmlFor="prod-desc">
              Descripción del producto
            </label>
            <textarea 
              id="prod-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalle el estado del artículo y puntos sugeridos de entrega local cerca del parque."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
            />
          </div>

        </div>

        {/* Location snippet map layer */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/50 shadow-xs space-y-2.5">
          <div className="flex justify-between items-center.">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Ubicación de entrega
            </span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-blue-600">
              <MapPin className="w-3.5 h-3.5" />
              <span>{activeBarrio}</span>
            </div>
          </div>

          <div className="w-full h-28 bg-slate-100 rounded-xl overflow-hidden relative border border-slate-100">
            <img 
              alt="Ubicación aproximada" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtILFUMEdlyhj-tcz17yrQV2ycd_ueGuvfhSzoTJLDY4a8QVIqv1pAA54l5UdJ6EINCnaNA86WEjO6oldmVCc3suT_F4c_07r0W66Ne-l0fyb70V_zUFLTLjg8IZA1EgVT1OSH3tBV1I8nl0WgR32ruDYixMOlMVyPpbu13NPA8rFR76hO5o6qpe9JPhbtYCEzD0sOj2rqj40LTkjRystXVQtdmXNYWLyClrwi4ffqhALLN20gV-YJFsQUy-oqNcONGUNh3CO3Z-o" 
              className="w-full h-full object-cover scale-110 opacity-90 pointer-events-none"
            />
            {/* fixed pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <MapPin className="w-8 h-8 text-blue-600 drop-shadow-md fill-blue-100 animate-bounce" />
            </div>
          </div>
          
          <div className="flex items-start gap-1.5 text-[10px] text-slate-400 leading-tight">
            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Por motivos de privacidad y seguridad, AlLado solo muestra un radio aproximado para la ubicación del artículo hasta concretar una propuesta formal.</span>
          </div>
        </div>

        {/* Submit triggers button */}
        <div className="pt-2">
          <button
            type="submit"
            id="submit-publish-btn"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Publicar en mi zona</span>
          </button>
        </div>

      </form>

    </div>
  );
}
