
import React from 'react';
import { tokens } from '../theme/tokens';

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  cartCount: number;
  onCartClick: () => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isDarkMode, 
  toggleTheme, 
  cartCount, 
  onCartClick,
  isAdmin,
  toggleAdmin
}) => {
  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#3d2352]/80 border-[#5e387c]' : 'bg-white/80 border-[#eee5f4]'}`}>
      <div className={tokens.spacing.container}>
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${isDarkMode ? 'bg-[#f04913]' : 'bg-[#f04913]'}`}>
              <span className="text-white font-black text-xl italic">P</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-black text-2xl leading-none tracking-tighter ${isDarkMode ? 'text-white' : 'text-[#3d2352]'}`}>PROCERY</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-black opacity-40">by Proweaver</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleAdmin}
              className={`text-[10px] font-black px-4 py-2 rounded-full border transition-all tracking-widest ${isAdmin ? 'bg-[#f04913] border-[#f04913] text-white shadow-lg' : 'border-current opacity-30 hover:opacity-100'}`}
            >
              {isAdmin ? 'ADMIN MODE' : 'STOREFRONT'}
            </button>

            <button 
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl transition-all ${isDarkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>

            <button 
              onClick={onCartClick}
              className={`relative p-2.5 rounded-xl transition-all ${isDarkMode ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              {cartCount > 0 && (
                <span className={`absolute -top-1 -right-1 text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 ${isDarkMode ? 'bg-[#f04913] text-white border-[#3d2352]' : 'bg-[#f04913] text-white border-white'}`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
