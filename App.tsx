
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import MusicCard from './components/MusicCard';
import { MOCK_SONGS } from './constants';
import { Song, Playlist } from './types';
import { generatePlaylistWithAI } from './services/geminiService';

const App: React.FC = () => {
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [songs, setSongs] = useState<Song[]>(MOCK_SONGS);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiPlaylists, setAiPlaylists] = useState<Playlist[]>([]);

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
  };

  const handleNext = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong?.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
  };

  const handlePrevious = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong?.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
  };

  const handleAiGeneration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsAiLoading(true);
    try {
      const generated = await generatePlaylistWithAI(aiPrompt);
      const newPlaylist: Playlist = {
        id: `ai-pl-${Date.now()}`,
        name: generated.name,
        description: generated.description,
        songs: generated.songs as Song[],
        isAiGenerated: true
      };
      setAiPlaylists([newPlaylist, ...aiPlaylists]);
      setAiPrompt('');
    } catch (error) {
      alert("Failed to generate AI playlist. Please check your API key.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden relative">
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full -mr-64 -mt-64 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full -ml-48 -mb-48 pointer-events-none"></div>

      <Sidebar />

      <main className="flex-1 overflow-y-auto pb-32">
        <header className="p-8 flex items-center justify-between sticky top-0 z-20 bg-slate-950/50 backdrop-blur-lg border-b border-white/5">
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 focus-within:border-indigo-500/50 transition-colors">
               <i className="fa-solid fa-magnifying-glass text-slate-500"></i>
               <input 
                 type="text" 
                 placeholder="Search songs, artists..." 
                 className="bg-transparent border-none outline-none text-sm text-white w-48 md:w-64"
               />
             </div>
             <button className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
               <i className="fa-solid fa-user text-white"></i>
             </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto p-8">
          {/* Hero Section */}
          <section className="mb-12 relative overflow-hidden rounded-3xl p-8 md:p-12 bg-gradient-to-r from-indigo-900/40 to-slate-900/40 border border-white/5">
            <div className="relative z-10">
              <span className="px-3 py-1 bg-indigo-500 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Featured</span>
              <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                Music that <span className="text-indigo-400">thinks</span><br />
                just like you.
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-lg">
                Discover personalized playlists curated by EchoAI based on your mood, activities, and musical taste.
              </p>
              
              <form onSubmit={handleAiGeneration} className="flex gap-2 max-w-md">
                <input 
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ask EchoAI for a mood... e.g. 'Chill lo-fi for rain'"
                  className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
                <button 
                  disabled={isAiLoading}
                  className="px-6 py-3 bg-white text-slate-950 font-bold rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center gap-2"
                >
                  {isAiLoading ? (
                    <i className="fa-solid fa-circle-notch fa-spin"></i>
                  ) : (
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                  )}
                  Create
                </button>
              </form>
            </div>
            
            <div className="absolute right-0 top-0 bottom-0 w-1/2 flex items-center justify-center opacity-20 md:opacity-100 pointer-events-none overflow-hidden">
               <div className="relative">
                 <div className="w-64 h-64 bg-indigo-500 rounded-full absolute -top-10 -right-10 blur-3xl opacity-20 animate-pulse"></div>
                 <i className="fa-solid fa-compact-disc text-[200px] text-indigo-400/20 animate-spin-slow"></i>
               </div>
            </div>
          </section>

          {/* AI Generated Sections */}
          {aiPlaylists.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <i className="fa-solid fa-sparkles text-purple-400"></i>
                AI Crafted for You
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {aiPlaylists[0].songs.map((song) => (
                  <MusicCard 
                    key={song.id} 
                    song={song} 
                    isActive={currentSong?.id === song.id}
                    onPlay={handlePlaySong} 
                  />
                ))}
              </div>
            </section>
          )}

          {/* Grid Layouts */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Trending Now</h2>
              <button className="text-slate-400 hover:text-white font-semibold text-sm transition-colors">See All</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {songs.map((song) => (
                <MusicCard 
                  key={song.id} 
                  song={song} 
                  isActive={currentSong?.id === song.id}
                  onPlay={handlePlaySong} 
                />
              ))}
            </div>
          </section>

          {/* Quick List */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recently Played</h2>
            </div>
            <div className="space-y-2">
              {songs.slice(0, 4).map((song, idx) => (
                <div 
                  key={idx}
                  onClick={() => handlePlaySong(song)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-slate-500 w-4 text-center">{idx + 1}</span>
                    <img src={song.coverUrl} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className={`font-semibold ${currentSong?.id === song.id ? 'text-indigo-400' : 'text-white'}`}>{song.title}</h4>
                      <p className="text-xs text-slate-500">{song.artist}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-xs text-slate-500 hidden md:block">{song.album}</span>
                    <div className="flex items-center gap-4">
                      <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white transition-opacity">
                        <i className="fa-regular fa-heart"></i>
                      </button>
                      <span className="text-xs text-slate-500 w-12 text-right">3:45</span>
                      <button className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white transition-opacity">
                        <i className="fa-solid fa-ellipsis"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Player 
        currentSong={currentSong} 
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
