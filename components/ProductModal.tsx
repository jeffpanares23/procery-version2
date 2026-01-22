
import React, { useEffect } from 'react';
import { Product } from '../types';
import { tokens } from '../theme/tokens';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isDarkMode: boolean;
}

const ProductModal: React.FC<ProductModalProps> = ({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart,
  isDarkMode
}) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-[#3d2352]/90 backdrop-blur-xl animate-in fade-in duration-500"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className={`relative w-full max-w-6xl max-h-[90vh] overflow-y-auto ${isDarkMode ? 'bg-[#3d2352]' : 'bg-white'} rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-500 hide-scrollbar border ${isDarkMode ? 'border-white/10' : 'border-[#eee5f4]'}`}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="fixed top-8 right-8 z-30 flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-[#f04913] transition-all shadow-xl"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="flex flex-col">
          {/* Header Image Section */}
          <div className="h-72 sm:h-[450px] relative">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {/* The brand gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${isDarkMode ? 'from-[#3d2352]' : 'from-white'} via-transparent to-transparent opacity-90`} />
            <div className="absolute bottom-12 left-6 sm:left-12 max-w-3xl">
               <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black bg-[#f04913] text-white uppercase tracking-widest rounded-full shadow-xl">
                {product.category}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black leading-[1.1] tracking-tighter mb-4">
                {product.name}
              </h2>
            </div>
          </div>

          <div className="px-6 sm:px-12 pb-16 relative z-10">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
              
              {/* Left: Info */}
              <div className="flex-grow lg:w-3/5">
                <div className="space-y-12">
                  {/* Problem & Impact Cards - Refined for better containment */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 sm:p-7 bg-red-500/10 border border-red-500/20 rounded-[2rem] flex flex-col">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40 mb-4">The Pain Point</h3>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500 text-white rounded-2xl shadow-lg flex-shrink-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <p className="text-lg font-black leading-tight text-slate-800 dark:text-white">{product.problemSolved}</p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 bg-emerald-500/10 border border-emerald-500/20 rounded-[2rem] flex flex-col">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-black opacity-40 mb-4">The Outcome</h3>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg flex-shrink-0">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <p className="text-lg font-black leading-tight text-slate-800 dark:text-white">{product.timeSaved}</p>
                      </div>
                    </div>
                  </div>

                  {/* Features / Inside */}
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30 mb-6">Asset Inclusion Package</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {product.whatYouGet.map((item, i) => (
                        <li key={i} className="flex items-center gap-4 group">
                          <div className="w-9 h-9 rounded-2xl bg-[#f04913]/10 text-[#f04913] flex items-center justify-center flex-shrink-0 group-hover:bg-[#f04913] group-hover:text-white transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                          </div>
                          <span className="font-bold text-sm opacity-80 group-hover:opacity-100 transition-opacity">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Qualifications */}
                  <div className={`p-8 sm:p-10 rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-[#fdfbff] border-[#eee5f4]'}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mb-4">Strategic Fit</h4>
                        <p className="font-black text-base leading-relaxed">{product.whoThisIsFor}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mb-4">Not Recommended For</h4>
                        <p className="font-medium opacity-50 text-sm leading-relaxed">{product.whoThisIsNotFor}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Conversion Card */}
              <div className="lg:w-2/5 flex-shrink-0">
                <div className={`sticky top-24 ${isDarkMode ? 'bg-[#4d2d66]' : 'bg-[#eee5f4]/50'} p-8 sm:p-10 rounded-[3rem] border border-[#f04913]/20 shadow-2xl relative overflow-hidden`}>
                  {/* Subtle brand color accent background */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#f04913]/5 rounded-full blur-3xl -z-10" />
                  
                  <div className="mb-10">
                    <h3 className="text-[10px] uppercase font-black opacity-30 tracking-[0.3em] mb-5">Investment ROI</h3>
                    <p className="text-xl sm:text-2xl font-black mb-5 leading-tight">
                      You're not buying a file. <br/>
                      <span className="text-[#f04913]">You're buying back your time.</span>
                    </p>
                    <p className="opacity-60 text-sm font-medium leading-relaxed italic border-l-4 border-[#f04913]/30 pl-4">
                      Every hour you spend guessing is an hour you could have spent growing. Use our proven frameworks instead.
                    </p>
                  </div>

                  <div className="space-y-6 pt-8 border-t border-black/5 dark:border-white/5">
                    <div className="flex justify-between items-end">
                      <span className="opacity-30 font-black uppercase text-[10px] tracking-widest">Single Payment</span>
                      <span className="text-4xl sm:text-5xl font-black tracking-tighter">${product.price.toLocaleString()}</span>
                    </div>
                    
                    <button 
                      onClick={() => { onAddToCart(product); onClose(); }}
                      className="w-full py-5 bg-[#f04913] hover:brightness-110 text-white font-black rounded-[2rem] transition-all shadow-2xl shadow-orange-900/30 active:scale-[0.97] text-lg uppercase tracking-widest"
                    >
                      Instant Buy & Access
                    </button>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col items-center gap-1.5 p-3.5 bg-white/5 rounded-2xl text-center">
                        <svg className="w-4 h-4 text-[#f04913]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        <span className="text-[8px] font-black uppercase tracking-tighter opacity-40">Zero Wait</span>
                      </div>
                      <div className="flex flex-col items-center gap-1.5 p-3.5 bg-white/5 rounded-2xl text-center">
                        <svg className="w-4 h-4 text-[#f04913]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        <span className="text-[8px] font-black uppercase tracking-tighter opacity-40">One-Time Pay</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
