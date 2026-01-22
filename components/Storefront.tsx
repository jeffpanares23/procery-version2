
import React from 'react';
import { Product, Category } from '../types';
import { tokens } from '../theme/tokens';
import ProductCard from './ProductCard';

interface StorefrontProps {
  products: Product[];
  isAdmin: boolean;
  activeCategory: Category | 'All';
  setActiveCategory: (cat: Category | 'All') => void;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProduct: (product: Product) => void;
  isDarkMode: boolean;
}

const Storefront: React.FC<StorefrontProps> = ({ 
  products, 
  isAdmin, 
  activeCategory, 
  setActiveCategory,
  onViewDetails,
  onAddToCart,
  onDeleteProduct,
  onUpdateProduct,
  isDarkMode
}) => {
  const categories: (Category | 'All')[] = [
    'All',
    'AI & GPT Prompt Packs',
    'Website & Layout Templates',
    'SEO / SMM Toolkits',
    'Branding & Content Kits',
    'Internal Business Tools'
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section - Themed to match Proweaver screenshot */}
      <section className={`relative pt-24 pb-32 overflow-hidden transition-all duration-700 ${isDarkMode ? 'bg-[#3d2352]' : 'bg-[#6d3b8c]'}`}>
        {/* The Gradient Background Layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6d3b8c] via-[#603b7a] to-[#a44558] opacity-90" />
        
        <div className={`${tokens.spacing.container} relative z-10`}>
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-3/5 text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 mb-8 text-xs font-black bg-white/10 text-white backdrop-blur-md rounded-full border border-white/20 tracking-widest uppercase">
                Direct Purchase • Immediate Delivery
              </span>
              <h1 className="text-4xl md:text-7xl font-black text-white mb-8 leading-[1.05] tracking-tight">
                Transform Your Vision <br/>
                into Reality with <br/>
                <span className="text-[#f2a884]">Digital Excellence.</span>
              </h1>
              <p className="text-xl text-white/80 mb-10 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                In a world where first impressions are crucial, your digital assets need to stand out. Buy professionally built frameworks and buy back your time.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-5">
                <button 
                  onClick={() => document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-10 py-5 bg-[#f04913] hover:bg-[#d94111] text-white font-black rounded-full transition-all shadow-2xl shadow-orange-900/40 active:scale-95 text-lg uppercase tracking-wider"
                >
                  Explore Solutions
                </button>
              </div>
            </div>

            {/* Visual Element inspired by screenshot laptop */}
            <div className="hidden lg:block lg:w-2/5">
                <div className="relative animate-float">
                  <div className="w-[480px] h-[300px] bg-slate-800 rounded-2xl border-4 border-slate-700 shadow-2xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/50 to-orange-500/10" />
                    <div className="p-8 space-y-4">
                        <div className="h-6 w-3/4 bg-white/10 rounded" />
                        <div className="h-24 w-full bg-white/5 rounded" />
                        <div className="h-6 w-1/2 bg-[#f04913]/40 rounded" />
                        <div className="flex gap-2">
                           <div className="h-10 w-24 bg-[#f04913] rounded-full" />
                           <div className="h-10 w-24 bg-white/10 rounded-full" />
                        </div>
                    </div>
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -top-6 -right-6 px-6 py-4 bg-white text-[#3d2352] rounded-2xl shadow-2xl font-black text-sm italic border-b-4 border-slate-200">
                    Saves you weeks <br/> of effort.
                  </div>
                </div>
            </div>
          </div>
        </div>

        {/* Floating shapes */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Categories & Products */}
      <section id="browse" className={`${tokens.spacing.container} -mt-12 relative z-20`}>
        <div className={`p-8 md:p-12 rounded-[2.5rem] shadow-2xl transition-colors duration-500 ${isDarkMode ? 'bg-[#4d2d66] border border-[#5e387c]' : 'bg-white border border-[#eee5f4]'}`}>
          <div className="flex flex-col gap-10">
            
            {/* Category Filter - Enhanced Scroll Experience */}
            <div className="flex flex-col gap-4 relative">
              <h2 className={`${tokens.typography.label} ${isDarkMode ? 'text-white/40' : 'text-[#3d2352]/40'}`}>Marketplace Categories</h2>
              
              <div className="relative group">
                {/* Scroll Indicator Gradients */}
                <div className={`absolute inset-y-0 left-0 w-8 bg-gradient-to-r ${isDarkMode ? 'from-[#4d2d66]' : 'from-white'} to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className={`absolute inset-y-0 right-0 w-8 bg-gradient-to-l ${isDarkMode ? 'from-[#4d2d66]' : 'from-white'} to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`whitespace-nowrap px-6 py-3 rounded-full text-[11px] font-black transition-all border uppercase tracking-[0.15em] active:scale-95 ${
                        activeCategory === cat 
                          ? 'bg-[#f04913] border-[#f04913] text-white shadow-xl shadow-orange-500/25' 
                          : isDarkMode 
                            ? 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white' 
                            : 'bg-black/5 border-transparent text-[#3d2352]/70 hover:bg-black/10 hover:text-[#3d2352]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id}
                  product={product}
                  isAdmin={isAdmin}
                  onViewDetails={() => onViewDetails(product)}
                  onAddToCart={() => onAddToCart(product)}
                  onDelete={() => onDeleteProduct(product.id)}
                  onUpdate={onUpdateProduct}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-24 text-center">
                <p className="text-xl font-medium opacity-30 italic">No digital assets found in this collection.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Storefront;
