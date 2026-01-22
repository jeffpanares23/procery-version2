
import React, { useState } from 'react';
import { CartItem } from '../types';
import { tokens } from '../theme/tokens';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  isDarkMode: boolean;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onRemove,
  isDarkMode
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-[#3d2352]/70 backdrop-blur-md animate-in fade-in duration-500"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`relative w-full max-w-lg shadow-2xl h-full flex flex-col animate-in slide-in-from-right duration-500 ${isDarkMode ? 'bg-[#3d2352] border-l border-white/10' : 'bg-white border-l border-[#eee5f4]'}`}>
        
        {/* Header */}
        <div className={`p-10 border-b flex justify-between items-center transition-colors ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-[#eee5f4]/30 border-[#eee5f4]'}`}>
          <div className="flex flex-col">
            <h2 className="text-3xl font-black italic tracking-tighter">Your Assets</h2>
            <p className="text-[10px] uppercase tracking-widest font-black opacity-30 mt-1">Ready for download</p>
          </div>
          <button onClick={onClose} className="p-3 bg-black/5 hover:bg-black/10 rounded-full transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Success State */}
        {isSuccess ? (
          <div className="flex-grow flex flex-col items-center justify-center p-12 text-center">
            <div className="w-28 h-28 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-10 shadow-2xl shadow-emerald-500/30 scale-110 animate-pulse">
              <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-4xl font-black mb-4 italic tracking-tighter">SUCCESS!</h3>
            <p className="text-lg font-bold opacity-60 mb-10 leading-relaxed max-w-xs mx-auto">
              Check your inbox. <br/>
              <span className="text-[#f04913]">Your time-saving assets are waiting.</span>
            </p>
            <button 
              onClick={() => { setIsSuccess(false); onClose(); }}
              className="px-12 py-5 bg-[#3d2352] dark:bg-white dark:text-[#3d2352] text-white font-black rounded-full uppercase tracking-widest shadow-2xl"
            >
              Back to Store
            </button>
          </div>
        ) : (
          <>
            {/* Content */}
            <div className="flex-grow overflow-y-auto p-10 space-y-10">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                  <div className="w-24 h-24 mb-6">
                    <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  </div>
                  <p className="font-black uppercase tracking-[0.3em] text-xs">No Assets Added</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-6 group items-center animate-in slide-in-from-bottom duration-300">
                    <img 
                      src={item.product.image} 
                      className="w-24 h-24 rounded-[1.5rem] object-cover border border-[#eee5f4] dark:border-white/10 shadow-xl"
                    />
                    <div className="flex-grow">
                      <h4 className="font-black text-lg leading-tight mb-1 group-hover:text-[#f04913] transition-colors">{item.product.name}</h4>
                      <div className="flex items-center gap-3">
                        <p className="font-black text-[#f04913] text-xl tracking-tight">${item.product.price.toLocaleString()}</p>
                        <button 
                          onClick={() => onRemove(item.product.id)}
                          className="text-[10px] font-black text-red-500 uppercase hover:underline opacity-60 hover:opacity-100 transition-opacity tracking-widest"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className={`p-10 border-t ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-[#eee5f4]/30 border-[#eee5f4]'}`}>
                <form onSubmit={handleCheckout} className="space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black opacity-30 uppercase tracking-[0.3em]">Where should we send your assets?</label>
                    <input 
                      required
                      type="email"
                      placeholder="business@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className={`w-full px-6 py-5 rounded-2xl border bg-transparent outline-none focus:ring-2 focus:ring-[#f04913] transition-all font-bold text-lg ${isDarkMode ? 'border-white/10' : 'border-[#eee5f4]'}`}
                    />
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="opacity-30 font-black uppercase text-[10px] tracking-widest">Investment Total</span>
                    <span className="text-4xl font-black tracking-tighter">${total.toLocaleString()}</span>
                  </div>

                  <button 
                    disabled={isCheckingOut}
                    className="w-full py-6 bg-[#f04913] text-white font-black rounded-[2rem] shadow-2xl shadow-orange-900/40 active:scale-[0.98] disabled:opacity-50 transition-all text-xl uppercase tracking-widest"
                  >
                    {isCheckingOut ? 'Securing Transaction...' : 'Complete Payment'}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
