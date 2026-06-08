/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Award, 
  ShoppingBag, 
  Store, 
  MapPin, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Check, 
  Compass, 
  X,
  Plus
} from 'lucide-react';
import { Seller } from '../types';

interface ProfileScreenProps {
  seller: Seller;
  activeBarrio: string;
  onUpdateBarrio: (newBarrio: string) => void;
}

export default function ProfileScreen({
  seller,
  activeBarrio,
  onUpdateBarrio
}: ProfileScreenProps) {
  const [showLocationDialog, setShowLocationDialog] = useState(false);
  const [selectedCityOption, setSelectedCityOption] = useState(activeBarrio);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // List of pre-configured alternative districts
  const targetDistricts = [
    'Barrio Equipetrol',
    'Zona Central',
    'Las Palmas',
    'Barrio Sirari',
    'Urbarí'
  ];

  const handleSaveLocation = () => {
    onUpdateBarrio(selectedCityOption);
    setShowLocationDialog(false);
  };

  const handleLogout = () => {
    setIsLoggedOut(true);
  };

  const handleLogin = () => {
    setIsLoggedOut(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#faf8ff] font-sans overflow-hidden h-full relative">
      
      {/* Absolute Location Swap Dialog Popup */}
      {showLocationDialog && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-sm p-5 shadow-2xl flex flex-col gap-4">
            
            <div className="flex justify-between items-center.">
              <span className="font-extrabold text-sm text-slate-900">Configuración de ubicación</span>
              <button 
                onClick={() => setShowLocationDialog(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-slate-500 leading-normal mb-2">
              Cambie su barrio para ver productos cargados por huerteros y comerciantes a menor distancia GPS.
            </p>

            <div className="space-y-2">
              {targetDistricts.map((district) => {
                const isCurrent = selectedCityOption === district;
                return (
                  <button
                    key={district}
                    onClick={() => setSelectedCityOption(district)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                      isCurrent 
                        ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm'
                        : 'border-slate-100 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{district}</span>
                    {isCurrent && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleSaveLocation}
              id="confirm-location-swap"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
            >
              Confirmar cambio
            </button>
          </div>
        </div>
      )}

      {/* Main Profile flow content */}
      {!isLoggedOut ? (
        <div className="flex-1 flex flex-col overflow-y-auto pb-16">
          
          {/* Header Card area with user avatar matching Layout 10 */}
          <section className="bg-white border-b border-slate-100 p-5 pt-8 text-center shrink-0 flex flex-col items-center select-none relative">
            
            <div className="w-20 h-20 rounded-full bg-slate-100 border-4 border-slate-50 shadow-md overflow-hidden relative mb-2.5">
              <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover" />
            </div>

            <h2 className="font-extrabold text-base text-slate-900 leading-snug">
              {seller.name}
            </h2>

            {/* gold status pill */}
            <div className="inline-flex items-center gap-1 mt-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 px-3.5 py-1 rounded-full">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[10px] font-black uppercase tracking-wider">Vendedor nivel Oro</span>
            </div>

          </section>

          {/* Action Settings Bento grid lists */}
          <section className="p-4 space-y-3.5">
            
            {/* Action Card: Mis Compras */}
            <button className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-2xl shadow-sm transition-all text-left">
              <div className="flex items-center gap-3.5 min-w-0 pr-2">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-xs text-slate-900 leading-tight">Mis Compras</h3>
                  <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Historial y seguimiento de pedidos</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {/* Action Card: Mis Ventas */}
            <button className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-2xl shadow-sm transition-all text-left">
              <div className="flex items-center gap-3.5 min-w-0 pr-2">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-xs text-slate-900 leading-tight">Mis Ventas</h3>
                  <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Gestión de tus artículos publicados</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {/* Action Card: Configuración de Ubicación */}
            <button 
              onClick={() => setShowLocationDialog(true)}
              id="open-location-settings"
              className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-2xl shadow-sm transition-all text-left"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-2">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-xs text-slate-900 leading-tight">Configuración de ubicación</h3>
                  <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Barrio actual: {activeBarrio}</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            {/* Action Card: Ayuda */}
            <button className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-2xl shadow-sm transition-all text-left">
              <div className="flex items-center gap-3.5 min-w-0 pr-2">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-bold text-xs text-slate-900 leading-tight">Ayuda y Soporte</h3>
                  <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Preguntas frecuentes y soporte local</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

          </section>

          {/* Logout trigger button */}
          <section className="px-4 mt-6">
            <button 
              onClick={handleLogout}
              id="logout-btn"
              className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar sesión</span>
            </button>
          </section>

        </div>
      ) : (
        /* Logout state view */
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-900 text-white animate-in zoom-in duration-300">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-slate-700">
            <Award className="w-8 h-8 text-blue-500 animate-pulse" />
          </div>
          <h2 className="text-lg font-black text-white leading-tight">Sesión cerrada</h2>
          <p className="text-xs text-slate-400 max-w-[2400px] leading-relaxed mt-1 mb-6">
            Has cerrado sesión correctamente. Vuelve a iniciar sesión para conectar con tus vecinos y descubrir todo lo que compartís AlLado.
          </p>
          <button 
            onClick={handleLogin}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl active:scale-95 transition-all shadow-md"
          >
            Volver a iniciar sesión
          </button>
        </div>
      )}

    </div>
  );
}
