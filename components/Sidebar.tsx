
import React from 'react';

const Sidebar: React.FC = () => {
  const navItems = [
    { icon: 'fa-house', label: 'Home', active: true },
    { icon: 'fa-magnifying-glass', label: 'Search' },
    { icon: 'fa-layer-group', label: 'Library' },
    { icon: 'fa-bolt', label: 'Echo AI', highlight: true }
  ];

  return (
    <aside className="w-64 bg-slate-950 h-full border-r border-white/5 flex flex-col p-6 hidden lg:flex">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <i className="fa-solid fa-wave-square text-white text-lg"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">EchoAI</h1>
      </div>

      <nav className="flex-1">
        <div className="space-y-1">
          {navItems.map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${item.active ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <i className={`fa-solid ${item.icon} text-lg ${item.highlight ? 'text-purple-400' : ''}`}></i>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-10">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 px-4">Your Playlists</h2>
          <div className="space-y-1">
            {['Daily Mix 1', 'Night Vibes', 'Coding Focus', 'Gym Anthems'].map((playlist, idx) => (
              <button 
                key={idx}
                className="w-full text-left px-4 py-2 text-slate-400 hover:text-white transition-colors text-sm"
              >
                {playlist}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/20">
        <p className="text-xs font-medium text-indigo-300 mb-2">Upgrade to Pro</p>
        <p className="text-[10px] text-slate-400 mb-3">Get unlimited AI generations and offline mode.</p>
        <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
          Go Premium
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
