
import React from 'react';

interface AdminPanelProps {
  onAdd: () => void;
  isDarkMode: boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onAdd, isDarkMode }) => {
  return (
    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40">
      <div className={`flex items-center gap-8 px-10 py-6 rounded-full shadow-2xl border backdrop-blur-2xl transition-all ${isDarkMode ? 'bg-[#f04913] border-white/20 text-white' : 'bg-[#3d2352] border-white/10 text-white'}`}>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black opacity-60 italic">Live Editor</span>
          <span className="text-xs font-black whitespace-nowrap">Asset Management</span>
        </div>
        
        <div className="w-px h-10 bg-white/20" />

        <button 
          onClick={onAdd}
          className={`flex items-center gap-3 px-8 py-3.5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl active:scale-95 ${isDarkMode ? 'bg-white text-[#f04913] hover:bg-white/90' : 'bg-[#f04913] text-white hover:brightness-110'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          New Asset
        </button>

        <p className="hidden md:block text-[10px] max-w-[150px] leading-tight font-black opacity-40 uppercase tracking-tighter">
          Instant editing mode. Persists locally.
        </p>
      </div>
    </div>
  );
};

export default AdminPanel;
