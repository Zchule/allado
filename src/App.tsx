/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  Compass, 
  PlusCircle, 
  Heart, 
  User,
  Navigation,
  Sparkles,
  MapPin,
  HelpCircle,
  X,
  Search,
  SlidersHorizontal,
  Bell,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle2,
  ChevronRight,
  Info
} from 'lucide-react';

import { Product } from './types';
import { initialProducts, sellerCarlos } from './data';
import PhoneContainer from './components/PhoneContainer';
import OnboardingFlow from './components/OnboardingFlow';
import MapScreen from './components/MapScreen';
import ExploreScreen from './components/ExploreScreen';
import DetailScreen from './components/DetailScreen';
import ChatModal from './components/ChatModal';
import SavedScreen from './components/SavedScreen';
import PublishScreen from './components/PublishScreen';
import ProfileScreen from './components/ProfileScreen';
import GoogleMapView, { GoogleMapViewHandle } from './components/map/GoogleMapView';

export default function App() {
  // Global States
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  
  // Mobile active tab logic
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'publish' | 'saved' | 'profile'>('home');
  
  // Desktop active tab logic
  const [desktopTab, setDesktopTab] = useState<'explore' | 'trending' | 'saved' | 'shops'>('explore');
  
  // Selected views inside desktop sidebar panel override
  const [desktopSidebarOverride, setDesktopSidebarOverride] = useState<'profile' | 'publish' | null>(null);

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [savedIds, setSavedIds] = useState<string[]>(['prod_headphones', 'prod_bici_urbana']);
  
  // Navigation stack details
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);
  
  // Simulated GPS/Location
  const [gpsEnabled, setGpsEnabled] = useState(true);
  const [activeBarrio, setActiveBarrio] = useState('Barrio Equipetrol');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState(14);
  const desktopMapRef = useRef<GoogleMapViewHandle>(null);
  const [showLocationSelect, setShowLocationSelect] = useState(false);
  const [showNotificationToast, setShowNotificationToast] = useState(false);

  // Likes & Favorites manager
  const handleToggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (savedIds.includes(id)) {
      setSavedIds(savedIds.filter(item => item !== id));
    } else {
      setSavedIds([...savedIds, id]);
    }
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  // Triggers immediate chat simulator opening
  const handleContactSeller = (product: Product) => {
    setChatProduct(product);
  };

  const handleGpsToggle = () => {
    if (gpsEnabled) {
      setGpsEnabled(false);
      setActiveBarrio('Búsqueda Manual');
    } else {
      setGpsEnabled(true);
      setActiveBarrio('Barrio Equipetrol');
    }
  };

  // Triggers the simulated chat message notification
  const handleResetApp = () => {
    setOnboardingCompleted(false);
    setActiveTab('home');
    setDesktopTab('explore');
    setDesktopSidebarOverride(null);
    setSelectedProduct(null);
    setChatProduct(null);
    setProducts(initialProducts);
    setSavedIds(['prod_headphones', 'prod_bici_urbana']);
    setGpsEnabled(true);
    setActiveBarrio('Barrio Equipetrol');
    setSearchQuery('');
    setSelectedCategory(null);
  };

  const handlePublishNewProduct = (newProd: Product) => {
    setProducts([newProd, ...products]);
    setActiveTab('explore');
    setDesktopSidebarOverride(null);
    setDesktopTab('explore');
  };

  const handleOnboardingComplete = (selectedInterests: string[], locationGranted: boolean) => {
    setOnboardingCompleted(true);
    if (locationGranted) {
      setGpsEnabled(true);
      setActiveBarrio('Barrio Equipetrol');
    } else {
      setGpsEnabled(false);
      setActiveBarrio('Búsqueda Manual');
    }
  };

  // Helper trigger to skip onboarding directly if desired
  const forceSkipOnboarding = () => {
    setOnboardingCompleted(true);
  };

  // Filter listings based on category, query, and category selection!
  const filteredProducts = products.filter((p) => {
    // Search query matching
    const normQuery = searchQuery.toLowerCase();
    const matchesSearch = searchQuery
      ? p.title.toLowerCase().includes(normQuery) || p.category.toLowerCase().includes(normQuery) || (p.description || '').toLowerCase().includes(normQuery)
      : true;

    // Category pill matching
    const matchesCategory = selectedCategory 
      ? p.category.toLowerCase() === selectedCategory.toLowerCase() 
      : true;

    // Tab level matching
    let matchesTab = true;
    if (desktopTab === 'saved') {
      matchesTab = savedIds.includes(p.id);
    } else if (desktopTab === 'trending') {
      matchesTab = p.likes && p.likes > 20 || p.highlighted === true;
    } else if (desktopTab === 'shops') {
      matchesTab = p.category === 'Comida' || p.category === 'Hogar';
    }

    return matchesSearch && matchesCategory && matchesTab;
  });

  const triggerMockNotification = () => {
    const event = new CustomEvent('simulated-chat-notify');
    window.dispatchEvent(event);
    setShowNotificationToast(true);
    setTimeout(() => {
      setShowNotificationToast(false);
    }, 6000);
  };

  const neighborhoodOptions = [
    'Barrio Equipetrol',
    'Zona Central',
    'Barrio Sirari',
    'Avenida Busch',
    'Urb. Las Palmas'
  ];

  return (
    <PhoneContainer
      activeScreen={onboardingCompleted ? activeTab : 'onboarding'}
      activeBarrio={activeBarrio}
      gpsEnabled={gpsEnabled}
      onGpsToggle={handleGpsToggle}
      onTriggerInboundChat={triggerMockNotification}
      onResetApp={handleResetApp}
    >
      {/* Dynamic Overlay Onboarding flow */}
      {!onboardingCompleted ? (
        <div className="flex-1 flex flex-col h-full bg-white relative">
          <div className="absolute top-4 right-4 z-50 select-none">
            <button 
              onClick={forceSkipOnboarding}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 text-[10px] font-black uppercase rounded-lg tracking-wide transition-all border border-slate-200"
            >
              Saltar Onboarding
            </button>
          </div>
          <OnboardingFlow 
            onComplete={handleOnboardingComplete}
            gpsEnabled={gpsEnabled}
            onGpsToggle={handleGpsToggle}
            activeBarrio={activeBarrio}
          />
        </div>
      ) : (
        /* Native Full Responsive layout router */
        <div className="flex-1 w-full h-full flex flex-col bg-[#faf8ff] relative text-slate-900">
          
          {/* =========================================================
              DESKTOP VIEWPORT: Pure layout matching the screenshot
              ========================================================= */}
          <div className="hidden lg:flex flex-col h-screen w-full overflow-hidden bg-white">
            
            {/* Top Navigation Menu Bar */}
            <header className="h-16 border-b border-slate-100 px-6 flex items-center justify-between shrink-0 bg-white z-50 shadow-sm">
              
              {/* Left Logo Side */}
              <div className="flex items-center gap-6">
                <div onClick={() => { setDesktopSidebarOverride(null); setDesktopTab('explore'); setSelectedProduct(null); }} className="cursor-pointer">
                  <h1 className="text-[#2B54FF] text-2xl font-black tracking-tight flex items-center gap-1">
                    AlLado
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block animate-pulse"></span>
                  </h1>
                </div>

                {/* Desktop Search Bar */}
                <div className="relative w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Buscar cerca de ti..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs pl-10 pr-24 py-2 bg-slate-50/80 border border-slate-200 rounded-full outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-800"
                  />
                  {/* Location badge trigger badge container */}
                  <div className="absolute right-1 top-1/2 -translate-y-1/2">
                    <button 
                      onClick={() => setShowLocationSelect(!showLocationSelect)}
                      className="flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 transition-all text-[10px] font-bold text-slate-700 px-2.5 py-1 rounded-full shadow-sm"
                    >
                      <MapPin className="w-2.5 h-2.5 text-blue-600 shrink-0" />
                      <span>{activeBarrio}</span>
                    </button>
                    
                    {/* Floating dropdown */}
                    {showLocationSelect && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        {neighborhoodOptions.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => {
                              setActiveBarrio(opt);
                              setShowLocationSelect(false);
                            }}
                            className={`w-full text-left text-[11px] font-semibold px-3 py-2 rounded-lg transition-colors hover:bg-slate-50 ${
                              activeBarrio === opt ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Center Menu Navigation list */}
              <nav className="flex items-center gap-8 h-full">
                {[
                  { id: 'explore', label: 'Explore' },
                  { id: 'trending', label: 'Trending' },
                  { id: 'saved', label: 'Saved' },
                  { id: 'shops', label: 'Shops' }
                ].map((item) => {
                  const isSelected = desktopTab === item.id && !desktopSidebarOverride;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setDesktopSidebarOverride(null);
                        setDesktopTab(item.id as any);
                        setSelectedProduct(null);
                      }}
                      className={`relative text-sm font-semibold transition-all h-full flex items-center px-1 ${
                        isSelected 
                          ? 'text-blue-600 font-extrabold' 
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isSelected && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Right Utilities side */}
              <div className="flex items-center gap-4">
                
                {/* List Product Action button */}
                <button
                  onClick={() => {
                    setDesktopSidebarOverride('publish');
                    setSelectedProduct(null);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-full shadow-md active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>List Product</span>
                </button>

                {/* Alarm Bell Button trigger */}
                <button 
                  onClick={triggerMockNotification}
                  title="Simular Mensaje"
                  className="w-10 h-10 border border-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors relative"
                >
                  <Bell className="w-4 h-4 text-slate-700" />
                  <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></span>
                </button>

                {/* Shopping Bag Icon */}
                <button 
                  onClick={() => alert("Carrito de compras: ¡AlLado te conecta de forma directa cara a cara con vecinos libres de intermediación y comisiones!")}
                  className="w-10 h-10 border border-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 text-slate-700" />
                </button>

                {/* Profile triggers */}
                <button 
                  onClick={() => {
                    setDesktopSidebarOverride('profile');
                    setSelectedProduct(null);
                  }}
                  className="flex items-center gap-2 group text-left"
                >
                  <div className="relative w-9 h-9 rounded-full border-2 border-slate-100 group-hover:border-blue-500 transition-colors">
                    <img 
                      alt="Avatar" 
                      src={sellerCarlos.avatar} 
                      className="w-full h-full object-cover rounded-full"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                </button>

              </div>
            </header>

            {/* Split Screen Master Layout */}
            <div className="flex-1 flex overflow-hidden w-full h-full relative">
              
              {/* Left Column Area: sidebar list contents (listings, details, or publishing forms) */}
              <aside className="w-[430px] border-r border-slate-100 bg-white h-full overflow-hidden flex flex-col relative shrink-0">
                
                {chatProduct ? (
                  /* Sidebar Chat history modal overlay */
                  <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
                    <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
                      <span className="text-xs font-black text-slate-800">Mensajes Directos</span>
                      <button 
                        onClick={() => setChatProduct(null)}
                        className="p-1 rounded-full bg-slate-200/60 hover:bg-slate-200 text-slate-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <ChatModal product={chatProduct} onClose={() => setChatProduct(null)} />
                  </div>
                ) : selectedProduct ? (
                  /* Sidebar detail view */
                  <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
                    <DetailScreen 
                      product={selectedProduct}
                      savedIds={savedIds}
                      onBack={() => setSelectedProduct(null)}
                      onToggleSave={handleToggleSave}
                      onContactSeller={handleContactSeller}
                    />
                  </div>
                ) : desktopSidebarOverride === 'profile' ? (
                  /* Sidebar Profile Screen component */
                  <div className="flex-1 flex flex-col h-full overflow-hidden bg-white relative">
                    <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
                      <span className="text-xs font-black text-slate-800">Mi Perfil</span>
                      <button 
                        onClick={() => setDesktopSidebarOverride(null)}
                        className="p-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <ProfileScreen 
                      seller={sellerCarlos}
                      activeBarrio={activeBarrio}
                      onUpdateBarrio={setActiveBarrio}
                    />
                  </div>
                ) : desktopSidebarOverride === 'publish' ? (
                  /* Sidebar Publish Screen component */
                  <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
                    <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
                      <span className="text-xs font-black text-slate-800">Publicar Producto</span>
                      <button 
                        onClick={() => setDesktopSidebarOverride(null)}
                        className="p-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <PublishScreen 
                      onPublish={handlePublishNewProduct}
                      seller={sellerCarlos}
                      activeBarrio={activeBarrio}
                    />
                  </div>
                ) : (
                  /* Sidebar Default Listings (similar to screenshot sidebar) */
                  <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#faf8ff]">
                    
                    {/* Header line container */}
                    <div className="px-5 pt-5 pb-3 bg-white border-b border-slate-100 flex items-center justify-between">
                      <div>
                        <h2 className="text-[17px] font-black text-slate-900 tracking-tight">Cerca de ti</h2>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                          {activeBarrio} • {filteredProducts.length} listados coinciden
                        </p>
                      </div>
                      <button 
                        onClick={() => setSelectedCategory(null)}
                        title="Ver Todos"
                        className="p-2 border border-slate-100 hover:bg-slate-50 rounded-xl transition-all"
                      >
                        <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                      </button>
                    </div>

                    {/* Scrolling Horizontal Category pills */}
                    <div className="p-3.5 bg-white border-b border-slate-50 shrink-0 flex gap-2 overflow-x-auto hide-scrollbar">
                      {['Todos', 'Tecnología', 'Hogar', 'Moda', 'Deportes'].map((cat) => {
                        const isSelected = (!selectedCategory && cat === 'Todos') || 
                                           (selectedCategory?.toLowerCase() === cat.toLowerCase()) ||
                                           (selectedCategory === 'Tech' && cat === 'Tecnología') ||
                                           (selectedCategory === 'Bicis' && cat === 'Deportes');
                        return (
                          <button
                            key={cat}
                            onClick={() => {
                              if (cat === 'Todos') setSelectedCategory(null);
                              else if (cat === 'Tecnología') setSelectedCategory('Tech');
                              else if (cat === 'Deportes') setSelectedCategory('Bicis');
                              else setSelectedCategory(cat);
                            }}
                            className={`px-3.5 py-1.5 rounded-full font-bold text-xs shrink-0 transition-all ${
                              isSelected 
                                ? 'bg-[#2B54FF] text-white shadow-md shadow-blue-500/10' 
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>

                    {/* Highly stylized Listings cards list matching the user visual specification */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((p) => {
                          const isLiked = savedIds.includes(p.id);
                          return (
                            <div 
                              key={p.id}
                              onClick={() => handleSelectProduct(p)}
                              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300"
                            >
                              <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                                <img 
                                  src={p.image} 
                                  alt={p.title} 
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                
                                {/* Top Left walking/distance indicator badge */}
                                <div className="absolute top-3 left-3 bg-[#e8eaff]/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-slate-100">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block animate-ping"></span>
                                  <span className="text-[9px] font-black text-blue-700 tracking-wide">
                                    {(p.id === 'prod_headphones') ? 'A 300m' : (p.id === 'prod_jarron') ? 'A 800m' : (p.id === 'prod_libros_diseno') ? 'A 1.2km' : p.distance.split(' ')[1] || 'A 300m'}
                                  </span>
                                </div>

                                {/* Top Right glassmorphic heart overlay toggle */}
                                <button
                                  onClick={(e) => handleToggleSave(p.id, e)}
                                  className="absolute top-3 right-3 w-8.5 h-8.5 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-slate-700 hover:text-red-500 shadow-md transform active:scale-90 transition-transform"
                                >
                                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
                                </button>
                              </div>

                              {/* Title, Condition, price and metadata layout area */}
                              <div className="p-4">
                                <div className="flex justify-between items-start gap-2">
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-extrabold text-[15px] text-slate-900 group-hover:text-blue-600 transition-colors leading-tight truncate">
                                      {p.title}
                                    </h3>
                                    <p className="text-[10px] font-extrabold text-[#7480a8] uppercase tracking-wide mt-1">
                                      {p.condition} • En {activeBarrio.split(' ')[1] || 'Equipetrol'}
                                    </p>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="text-sm font-black text-[#2B54FF] block">
                                      {p.currency} {p.price.toLocaleString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="py-20 text-center flex flex-col items-center justify-center">
                          <SlidersHorizontal className="w-8 h-8 text-slate-300 mb-2 animate-bounce" />
                          <p className="text-xs text-slate-400 font-bold leading-relaxed max-w-[200px]">
                            No hay productos que coincidan en esta categoría o búsqueda.
                          </p>
                          <button 
                            onClick={handleResetApp} 
                            className="mt-3 px-3.5 py-1.5 bg-blue-100 text-blue-600 font-black text-[10px] rounded-lg"
                          >
                            Restablecer Todo
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </aside>

              {/* Right Column Area: Real Google Maps */}
              <div className="flex-1 h-full relative select-none">
                <GoogleMapView
                  ref={desktopMapRef}
                  products={filteredProducts}
                  activeIndex={filteredProducts.findIndex(p => p.id === selectedProduct?.id)}
                  onMarkerClick={(index) => handleSelectProduct(filteredProducts[index])}
                />

                {/* Map Control Widgets floating at the bottom right */}
                <div className="absolute bottom-6 right-6 z-40 flex flex-col gap-3">

                  {/* Zoom controls card */}
                  <div className="bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden flex flex-col p-1.5">
                    <button
                      onClick={() => desktopMapRef.current?.zoomIn()}
                      className="w-10 h-10 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center text-slate-700"
                    >
                      <Plus className="w-4 h-4 font-bold" />
                    </button>
                    <div className="w-6 h-[1px] bg-slate-100 my-1 mx-auto"></div>
                    <button
                      onClick={() => desktopMapRef.current?.zoomOut()}
                      className="w-10 h-10 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center text-slate-700"
                    >
                      <Minus className="w-4 h-4 font-bold" />
                    </button>
                  </div>

                  {/* Centering locator action button */}
                  <button
                    onClick={() => desktopMapRef.current?.locateUser()}
                    title="Centrar Ubicación"
                    className="w-12 h-12 bg-[#2B54FF] hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90"
                  >
                    <Navigation className="w-5 h-5 fill-white text-white rotate-45 shrink-0" />
                  </button>

                </div>

              </div>

            </div>

          </div>


          {/* =========================================================
              MOBILE & TABLET VIEWPORT: Standard client adaptive app page
              ========================================================= */}
          <div className="flex-1 flex flex-col h-full bg-[#faf8ff] overflow-hidden lg:hidden">
            
            {chatProduct ? (
              <ChatModal 
                product={chatProduct}
                onClose={() => setChatProduct(null)}
              />
            ) : selectedProduct ? (
              <DetailScreen 
                product={selectedProduct}
                savedIds={savedIds}
                onBack={() => setSelectedProduct(null)}
                onToggleSave={handleToggleSave}
                onContactSeller={handleContactSeller}
              />
            ) : (
              /* Active Tabs render */
              <div className="flex-1 flex flex-col overflow-hidden pb-16 relative h-full">
                {activeTab === 'home' && (
                  <MapScreen
                    products={products}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onSelectProduct={handleSelectProduct}
                    activeBarrio={activeBarrio}
                    onChangeBarrio={() => setActiveTab('profile')}
                    onSearchChange={(q) => {
                      setSearchQuery(q);
                      setActiveTab('explore');
                    }}
                    onSwitchTab={setActiveTab}
                  />
                )}

                {activeTab === 'explore' && (
                  <ExploreScreen 
                    products={products}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onSelectProduct={handleSelectProduct}
                    initialSearchQuery={searchQuery}
                    onClearInitialQuery={() => setSearchQuery('')}
                  />
                )}

                {activeTab === 'publish' && (
                  <PublishScreen 
                    onPublish={handlePublishNewProduct}
                    seller={sellerCarlos}
                    activeBarrio={activeBarrio}
                  />
                )}

                {activeTab === 'saved' && (
                  <SavedScreen 
                    products={products}
                    savedIds={savedIds}
                    onToggleSave={handleToggleSave}
                    onSelectProduct={handleSelectProduct}
                    onExploreClick={() => setActiveTab('explore')}
                  />
                )}

                {activeTab === 'profile' && (
                  <ProfileScreen 
                    seller={sellerCarlos}
                    activeBarrio={activeBarrio}
                    onUpdateBarrio={setActiveBarrio}
                  />
                )}

                {/* Sticky Bottom Tab bar - Present on all logged views matching design definitions */}
                <nav className="absolute bottom-0 left-0 w-full z-40 bg-white border-t border-slate-100 py-1.5 flex justify-around items-center shrink-0 shadow-lg">
                  
                  <button 
                    onClick={() => { setActiveTab('home'); setSelectedProduct(null); }}
                    className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      activeTab === 'home' ? 'text-blue-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Home className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] mt-0.5 tracking-tight">Home</span>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('explore'); setSelectedProduct(null); }}
                    className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      activeTab === 'explore' ? 'text-blue-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Compass className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] mt-0.5 tracking-tight">Explore</span>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('publish'); setSelectedProduct(null); }}
                    className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      activeTab === 'publish' ? 'text-blue-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <PlusCircle className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] mt-0.5 tracking-tight">Publish</span>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('saved'); setSelectedProduct(null); }}
                    className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      activeTab === 'saved' ? 'text-blue-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Heart className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] mt-0.5 tracking-tight">Saved</span>
                  </button>

                  <button 
                    onClick={() => { setActiveTab('profile'); setSelectedProduct(null); }}
                    className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      activeTab === 'profile' ? 'text-blue-600 font-extrabold scale-105' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <User className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] mt-0.5 tracking-tight">Profile</span>
                  </button>

                </nav>
              </div>
            )}

          </div>

        </div>
      )}
    </PhoneContainer>
  );
}
