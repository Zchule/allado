/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Smartphone, 
  HelpCircle,
  X,
  MapPin,
  CheckCircle2
} from 'lucide-react';

interface PhoneContainerProps {
  children: React.ReactNode;
  activeScreen: string;
  activeBarrio: string;
  gpsEnabled: boolean;
  onGpsToggle: () => void;
  onTriggerInboundChat: () => void;
  onResetApp: () => void;
}

export default function PhoneContainer({
  children,
  activeScreen,
  activeBarrio,
  gpsEnabled,
  onGpsToggle,
  onTriggerInboundChat,
  onResetApp
}: PhoneContainerProps) {
  const [currentTime, setCurrentTime] = useState('18:58');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  // Keeps time running
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}`);
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  // Listen for simulated notifications
  useEffect(() => {
    const handleInboundNotify = () => {
      setNotificationMsg('Carlos M.: "¿Buenas! Te vendría bien pasar a ver la bicicleta hoy a las 6pm?"');
      setShowNotification(true);
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 7000);
      return () => clearTimeout(timer);
    };

    window.addEventListener('simulated-chat-notify', handleInboundNotify);
    return () => window.removeEventListener('simulated-chat-notify', handleInboundNotify);
  }, []);

  return (
    <div id="app-viewport-root" className="min-h-screen bg-white text-slate-900 font-sans flex flex-col relative transition-all duration-300 h-screen w-full overflow-hidden">
      
      {/* Responsive Pure WebApp Container Frame - Expanded to full bleed */}
      <div className="relative w-full h-full flex flex-col bg-white text-slate-900 overflow-hidden z-10">
        
        {/* Dynamic Interactive Notification Toast - Styled as an elegant in-app alert banner */}
        {showNotification && (
          <div 
            className="absolute top-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-[9999] bg-slate-900/95 backdrop-blur-md border border-blue-500/35 text-white rounded-2xl p-3.5 shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300 cursor-pointer" 
            onClick={() => setShowNotification(false)}
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
              <Bell className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div className="flex-1 overflow-hidden">
              <span className="font-extrabold text-xs block text-blue-400">Mensaje de Vecino</span>
              <p className="text-[11px] text-slate-200 line-clamp-2 leading-tight font-medium mt-0.5">
                {notificationMsg}
              </p>
            </div>
            <button className="text-slate-400 hover:text-white p-1" onClick={(e) => { e.stopPropagation(); setShowNotification(false); }}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Pure App Screen View viewport rendering */}
        <div className="flex-1 bg-slate-50 relative overflow-hidden flex flex-col">
          {children}
        </div>

      </div>

    </div>
  );
}
