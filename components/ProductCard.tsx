
import React from 'react';
import { Product } from '../types';
import { tokens } from '../theme/tokens';

interface ProductCardProps {
  product: Product;
  isAdmin: boolean;
  onViewDetails: () => void;
  onAddToCart: () => void;
  onDelete: () => void;
  onUpdate: (product: Product) => void;
  isDarkMode: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  isAdmin, 
  onViewDetails, 
  onAddToCart,
  onDelete,
  onUpdate,
  isDarkMode
}) => {
  const handleEdit = (field: keyof Product, value: string) => {
    if (field === 'price') {
      const numValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
      onUpdate({ ...product, price: numValue });
    } else {
      onUpdate({ ...product, [field]: value });
    }
  };

  return (
    <div className={`group relative flex flex-col h-full border transition-all duration-500 rounded-[2rem] overflow-hidden ${
      isDarkMode 
        ? 'bg-[#3d2352]/50 border-[#5e387c] hover:border-[#f04913]' 
        : 'bg-white border-[#eee5f4] hover:border-[#f04913]'
    } hover:shadow-2xl hover:-translate-y-2`}>
      
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-5 left-5 z-20 px-4 py-1.5 bg-[#f04913] text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
          {product.badge}
        </div>
      )}

      {/* Admin Actions */}
      {isAdmin && (
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="absolute top-5 right-5 z-30 p-2.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-xl"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      )}

      {/* Image Area - Added fallback background to fix blank/broken thumbnails */}
      <div className={`relative h-56 overflow-hidden ${isDarkMode ? 'bg-[#4a2661]' : 'bg-[#6d3b8c]'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#6d3b8c] to-[#a44558] opacity-50" />
        <img 
          src={product.image} 
          alt={product.name} 
          className="relative z-10 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 z-20" />
      </div>

      <div className="p-7 flex flex-col flex-grow">
        <div className="flex-grow">
          {/* Category */}
          <div 
            contentEditable={isAdmin}
            onBlur={(e) => handleEdit('category', e.currentTarget.innerText as any)}
            className="text-[9px] font-black text-[#f04913] uppercase tracking-[0.2em] mb-2.5 outline-none"
          >
            {product.category}
          </div>

          {/* Title - Adjusted for better containment */}
          <h3 
            contentEditable={isAdmin}
            onBlur={(e) => handleEdit('name', e.currentTarget.innerText)}
            className="text-lg font-black mb-3 group-hover:text-[#f04913] transition-colors outline-none leading-tight tracking-tight"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p 
            contentEditable={isAdmin}
            onBlur={(e) => handleEdit('shortDescription', e.currentTarget.innerText)}
            className="opacity-60 text-xs mb-5 line-clamp-2 outline-none leading-relaxed font-medium"
          >
            {product.shortDescription}
          </p>

          {/* Ideal For - Compacted box */}
          <div className={`flex items-start gap-3 mb-6 p-3.5 rounded-2xl border transition-colors ${
            isDarkMode ? 'bg-white/5 border-white/10' : 'bg-[#fdfbff] border-[#eee5f4]'
          }`}>
            <div className="text-[#f04913] mt-0.5 flex-shrink-0">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="text-[9px] uppercase font-black opacity-30 tracking-widest mb-0.5">Ideal For</p>
              <p 
                contentEditable={isAdmin}
                onBlur={(e) => handleEdit('idealFor', e.currentTarget.innerText)}
                className="text-[11px] font-bold outline-none opacity-80"
              >
                {product.idealFor}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`mt-3 pt-5 border-t flex items-center justify-between ${isDarkMode ? 'border-white/10' : 'border-[#eee5f4]'}`}>
          <div>
            <span className="text-[9px] opacity-40 block mb-0.5 font-black uppercase tracking-widest">Investment</span>
            <div className="flex items-baseline gap-0.5">
              <span className="text-lg font-black text-[#f04913]">$</span>
              <span 
                contentEditable={isAdmin}
                onBlur={(e) => handleEdit('price', e.currentTarget.innerText)}
                className="text-xl font-black outline-none tracking-tighter"
              >
                {product.price.toLocaleString()}
              </span>
            </div>
          </div>

          <button 
            onClick={onViewDetails}
            className="px-5 py-2.5 bg-[#f04913] text-white text-[10px] font-black uppercase tracking-widest rounded-full transition-all active:scale-95 shadow-lg shadow-orange-900/20"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
