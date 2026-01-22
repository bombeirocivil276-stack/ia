
import React from 'react';
import { Song } from '../types';

interface MusicCardProps {
  song: Song;
  isActive: boolean;
  onPlay: (song: Song) => void;
}

const MusicCard: React.FC<MusicCardProps> = ({ song, isActive, onPlay }) => {
  return (
    <div 
      onClick={() => onPlay(song)}
      className={`group relative p-4 rounded-xl transition-all duration-300 cursor-pointer hover:bg-white/5 border border-transparent hover:border-white/10 ${isActive ? 'bg-indigo-500/10 border-indigo-500/30' : ''}`}
    >
      <div className="relative aspect-square mb-4 overflow-hidden rounded-lg shadow-lg">
        <img 
          src={song.coverUrl} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isActive ? 'opacity-100' : ''}`}>
          <div className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
             <i className={`fa-solid ${isActive ? 'fa-volume-high text-indigo-500' : 'fa-play'}`}></i>
          </div>
        </div>
        {song.genre && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded text-[10px] uppercase font-bold tracking-wider text-indigo-300">
            {song.genre}
          </span>
        )}
      </div>
      <h3 className={`font-semibold truncate mb-1 ${isActive ? 'text-indigo-400' : 'text-white'}`}>
        {song.title}
      </h3>
      <p className="text-sm text-slate-400 truncate">{song.artist}</p>
    </div>
  );
};

export default MusicCard;
