/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Smile, 
  Check, 
  CheckCheck, 
  Smartphone,
  Navigation,
  Sparkles,
  Zap,
  Phone
} from 'lucide-react';
import { Product, Message } from '../types';
import { getCarlosResponse } from '../data';

interface ChatModalProps {
  product: Product;
  onClose: () => void;
  initialMessage?: string;
}

export default function ChatModal({
  product,
  onClose,
  initialMessage
}: ChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'seller',
      text: `¡Hola vecino! Qué bueno que te interese mi ${product.title}. ¿En qué te puedo ayudar?`,
      timestamp: 'Hace un momento'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetMessages = [
    '¿Aún está disponible?',
    '¿Cuál es el mejor precio si paso hoy?',
    '¿Dónde nos podemos ver para la entrega?'
  ];

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger typing simulated reply
    setIsTyping(true);

    const typingDelay = Math.random() * 1000 + 1200; // 1.2 to 2.2s delay
    setTimeout(() => {
      setIsTyping(false);
      // Fetch Carlos reply response
      const carlosText = getCarlosResponse(text);
      const replyMsg: Message = {
        sender: 'seller',
        text: carlosText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, typingDelay);
  };

  return (
    <div className="absolute inset-0 z-50 bg-[#faf8ff] flex flex-col font-sans">
      
      {/* Chat header panel */}
      <div className="p-3.5 bg-white border-b border-slate-100 flex items-center justify-between shrink-0 shadow-xs">
        <div className="flex items-center gap-3 pr-2">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 bg-slate-200 shrink-0">
            <img src={product.seller.avatar} alt={product.seller.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-xs text-slate-900 leading-tight">
                {product.seller.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </div>
            <span className="text-[10px] font-bold text-slate-400 capitalize">
              {product.title} • {product.currency} {product.price}
            </span>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-500"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Trust banner */}
      <div className="bg-blue-50 border-b border-blue-100/50 p-2.5 px-4 text-[10px] text-slate-500 flex items-center gap-3">
        <Zap className="w-4 h-4 text-blue-600 shrink-0 animate-bounce" />
        <span>Pacta la compra de forma segura y coordina un punto concurrido del barrio Equipetrol.</span>
      </div>

      {/* Chat Messages flow stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fbfbfe]">
        
        {messages.map((m, i) => {
          const isUser = m.sender === 'user';
          return (
            <div 
              key={i}
              className={`flex flex-col max-w-[80%] ${
                isUser ? 'ml-auto items-end' : 'mr-auto items-start'
              }`}
            >
              <div className={`p-3 rounded-2xl text-xs font-semibold leading-normal shadow-xs ${
                isUser 
                  ? 'bg-blue-600 text-white rounded-br-xs' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-bl-xs'
              }`}>
                {m.text}
              </div>
              <span className="text-[9px] text-slate-400 mt-1 px-1 flex items-center gap-1">
                {m.timestamp}
                {isUser && <CheckCheck className="w-3.5 h-3.5 text-blue-500" />}
              </span>
            </div>
          );
        })}

        {/* Carlos is typing indicator */}
        {isTyping && (
          <div className="flex flex-col items-start mr-auto max-w-[80%] animate-pulse">
            <div className="bg-slate-100/80 border border-slate-200 text-slate-600 p-2.5 px-3.5 rounded-2xl text-xs font-semibold rounded-bl-xs flex items-center gap-1">
              <span className="text-[10px]">{product.seller.name} está escribiendo</span>
              <span className="flex gap-0.5 ml-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Interactive suggestions tags */}
      <div className="p-3 bg-white border-t border-slate-100 overflow-x-auto hide-scrollbar shrink-0 flex gap-2">
        {presetMessages.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="shrink-0 text-[10px] font-bold bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300 rounded-full px-3.5 py-1.5 transition-all active:scale-95"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input keyboard area bar */}
      <div className="p-3.5 bg-white border-t border-slate-100 shrink-0 flex items-center gap-2">
        <input 
          type="text" 
          placeholder="Escribe un mensaje seguro..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white transition-all"
        />
        <button 
          onClick={() => handleSendMessage(inputText)}
          className="p-2.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-sm shrink-0"
        >
          <Send className="w-4 h-4 fill-white" />
        </button>
      </div>

    </div>
  );
}
