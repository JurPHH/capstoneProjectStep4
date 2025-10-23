import React, { createContext, useContext, useState, useCallback } from 'react';
import { burstConfetti } from './confetti';

const ToastContext = createContext();
export function useToasts(){ return useContext(ToastContext); }

const emojiMap = {
  'Daily Habit Badges': '🌞',
  'Action-Specific Badges': '⚙️',
  'Special Achievements': '🌟',
  'Environmental Impact': '🌿'
};

export function ToastProvider({ children }){
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((title, message, category) => {
    const id = Date.now() + Math.random();
    const toast = { id, title, message, category };
    setToasts(t => [toast, ...t]); 
    // trigger confetti via DOM after render 
    setTimeout(()=>{
      const canvas = document.getElementById('toast-confetti-canvas');
      burstConfetti(canvas);
    }, 50);
    // remove after 3s
    setTimeout(()=> setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, toasts }}>
      {children}
      <canvas id="toast-confetti-canvas" className="fixed inset-0 pointer-events-none z-30"></canvas>
      <div className="fixed inset-0 flex flex-col items-center justify-center space-y-3 z-40 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto max-w-md w-11/12 bg-white/95 backdrop-blur-sm border border-green-200 rounded-2xl px-6 py-4 shadow-lg transform transition duration-300 ease-out animate-pop">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{emojiMap[t.category] || '🏅'}</div>
              <div className="flex-1 text-left">
                <div className="font-bold text-lg">{t.title}</div>
                <div className="text-sm text-gray-600 mt-1">{t.message}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes popIn { from { transform: scale(.85); opacity: 0 } to { transform: scale(1); opacity: 1 } }
        .animate-pop { animation: popIn 220ms ease-out; }
      `}</style>
    </ToastContext.Provider>
  );
}
