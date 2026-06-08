/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, 
  MapPin, 
  Home, 
  Smartphone, 
  Sparkles, 
  ShoppingBag, 
  Check, 
  Map, 
  Compass, 
  CheckCircle2, 
  UserCheck,
  Heart,
  Briefcase,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (selectedCategories: string[], locationGranted: boolean) => void;
  gpsEnabled: boolean;
  onGpsToggle: () => void;
  activeBarrio: string;
}

export default function OnboardingFlow({
  onComplete,
  gpsEnabled,
  onGpsToggle,
  activeBarrio
}: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Tech', 'Moda']);
  const [gpsPermissionStatus, setGpsPermissionStatus] = useState<'prompt' | 'granted' | 'denied'>('prompt');

  const interestsList = [
    { name: 'Hogar', label: 'Hogar y Decoración', icon: Home, key: 'Hogar' },
    { name: 'Tech', label: 'Tecnología', icon: Smartphone, key: 'Tech' },
    { name: 'Moda', label: 'Moda y Calzado', icon: ShoppingBag, key: 'Moda' },
    { name: 'Bicis', label: 'Bicicletas y Deporte', icon: Sparkles, key: 'Bicis' },
    { name: 'Libros', label: 'Libros y Cultura', icon: Compass, key: 'Libros' },
  ];

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(selectedInterests, gpsPermissionStatus === 'granted');
    }
  };

  const handleToggleInterest = (key: string) => {
    if (selectedInterests.includes(key)) {
      setSelectedInterests(selectedInterests.filter(i => i !== key));
    } else {
      setSelectedInterests([...selectedInterests, key]);
    }
  };

  const grantGPSPermission = () => {
    setGpsPermissionStatus('granted');
    if (!gpsEnabled) {
      onGpsToggle(); // activates state
    }
    // Simple haptic-like callback
    setTimeout(() => {
      onComplete(selectedInterests, true);
    }, 1200);
  };

  const declineGPSPermission = () => {
    setGpsPermissionStatus('denied');
    setTimeout(() => {
      onComplete(selectedInterests, false);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-white px-5 py-6 font-sans relative overflow-y-auto">
      
      {/* Step dots */}
      <div className="flex items-center justify-between mt-1 mb-6">
        <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
          Paso {currentStep} de 4
        </span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentStep === step 
                  ? 'w-6 bg-blue-600' 
                  : 'w-2 bg-slate-200'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Step 1: Welcome Slide */}
      {currentStep === 1 && (
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <div className="relative w-full max-w-[260px] aspect-square rounded-2xl bg-[#f2f3ff] shadow-sm mb-6 flex items-center justify-center p-4">
            <img 
              alt="Ilustración de vecindario" 
              className="w-full h-full object-contain mix-blend-multiply opacity-95" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9CLl3ZNtFzSbqGAc2C0HtUKD9xGSHX3SIqg1Yo5LvPsyEV_qYmZv0HuQGOC40A6XSD3n46GgV8dua8o9qW59V-ffVDvejwADPRJ-IB_GztOGHaAqX-YHbMvPxPPfqvZI2idfYVNqHLPqMpWkDBhFhwtJrwmH9j_ve0PLcq5YYCbv4zO8YNkoCQdH4ecjdUHKD9LYR_P08E-yZqZgmi2Tg4YOWbY9ZrvEcgD3BpZu0ubNcnfWWdtexo-GWGQJj9S4vtoZiKDBYzfs" 
            />
          </div>
          <h1 className="text-2xl font-black text-slate-900 leading-tight mb-2 max-w-[280px]">
            Todo lo que necesitas podría estar a unas cuadras.
          </h1>
          <p className="text-sm text-slate-500 max-w-[280px] leading-relaxed">
            Descubre y conecta con la comunidad local al instante. Encuentra productos cerca de ti, en tu propio barrio o zona.
          </p>
        </div>
      )}

      {/* Step 2: Select Interests Tags */}
      {currentStep === 2 && (
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-2xl font-black text-slate-950 leading-snug mb-2">
            Selecciona tus intereses.
          </h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Personaliza tu experiencia eligiendo qué estás buscando en tu zona para adaptar el feed de exploración.
          </p>

          <div className="flex flex-wrap gap-2 justify-center max-w-sm mx-auto">
            {interestsList.map((interest) => {
              const IconComp = interest.icon;
              const isSelected = selectedInterests.includes(interest.key);
              return (
                <button
                  key={interest.key}
                  onClick={() => handleToggleInterest(interest.key)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    isSelected
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <IconComp className="w-4 h-4 shrink-0" />
                  <span>{interest.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Personalize items grid checkboxes */}
      {currentStep === 3 && (
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-2xl font-black text-slate-950 leading-snug mb-2">
            Personaliza lo que ves.
          </h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Activa las categorías prioritarias para recibir alertas de vecinos verified cerca de ti.
          </p>

          <div className="grid grid-cols-2 gap-3" id="preferences-grid">
            {interestsList.map((item) => {
              const IconComp = item.icon;
              const isSelected = selectedInterests.includes(item.key);
              return (
                <button
                  key={item.key}
                  onClick={() => handleToggleInterest(item.key)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 active:scale-95 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm'
                      : 'border-slate-100 bg-slate-50/50 text-slate-600'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl mb-2 flex items-center justify-center ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Geolocation Permission Dialog */}
      {currentStep === 4 && (
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          
          {gpsPermissionStatus === 'prompt' ? (
            <>
              <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6 shadow-sm animate-pulse">
                <MapPin className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">
                Activa tu ubicación.
              </h2>
              <p className="text-sm text-slate-500 max-w-[280px] leading-relaxed mb-6">
                Así podremos mostrarte primero lo que está cerca de ti, calcular minutos caminando y encontrar rebajas a la vuelta de la esquina.
              </p>

              <div className="w-full space-y-2.5 max-w-sm mt-3">
                <button
                  onClick={grantGPSPermission}
                  id="grant-gps-btn"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Activar ubicación</span>
                </button>
                <button
                  onClick={declineGPSPermission}
                  id="decline-gps-btn"
                  className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold text-xs rounded-xl transition-all"
                >
                  Omitir por ahora
                </button>
              </div>
            </>
          ) : gpsPermissionStatus === 'granted' ? (
            <div className="animate-in fade-in zoom-in duration-300 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">
                ¡Ubicación lista!
              </h2>
              <p className="text-sm text-slate-500 max-w-[260px] leading-relaxed">
                Estás conectado a la red local de <b>{activeBarrio}</b> de manera exitosa. Accediendo al mapa...
              </p>
            </div>
          ) : (
            <div className="animate-in fade-in zoom-in duration-300 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mb-5">
                <AlertCircle className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">
                Búsqueda manual
              </h2>
              <p className="text-sm text-slate-500 max-w-[260px] leading-relaxed">
                No hay problema. Utilizaremos la zona predeterminada <b>{activeBarrio}</b> para explorar. ¡Puedes cambiarla en tu perfil!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Step navigation triggers (Only shown for steps 1-3 to avoid duplicate action buttons on step 4) */}
      {currentStep < 4 && (
        <div className="mt-8">
          <button
            onClick={handleNextStep}
            id="onboarding-next-btn"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Siguiente</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
