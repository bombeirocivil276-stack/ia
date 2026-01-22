
import React, { useState, useEffect, useRef } from 'react';
import { Song, PlayerState } from '../types';
import Visualizer from './Visualizer';

interface PlayerProps {
  currentSong: Song | null;
  onNext: () => void;
  onPrevious: () => void;
}

const Player: React.FC<PlayerProps> = ({ currentSong, onNext, onPrevious }) => {
  const [playerState, setPlayerState] = useState<PlayerState>(PlayerState.PAUSED);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (currentSong && audioRef.current) {
      audioRef.current.src = currentSong.audioUrl;
      if (playerState === PlayerState.PLAYING) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      }
    }
  }, [currentSong]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playerState === PlayerState.PLAYING) {
      audioRef.current.pause();
      setPlayerState(PlayerState.PAUSED);
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
      setPlayerState(PlayerState.PLAYING);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <audio 
        ref={audioRef} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={onNext}
      />
      <div className="max-w-6xl mx-auto glass rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4 shadow-2xl border-t border-white/10">
        {/* Song Info */}
        <div className="flex items-center gap-4 w-full md:w-1/4">
          <img 
            src={currentSong.coverUrl} 
            alt={currentSong.title} 
            className={`w-14 h-14 rounded-lg shadow-lg object-cover transition-transform duration-500 ${playerState === PlayerState.PLAYING ? 'scale-110' : 'scale-100'}`} 
          />
          <div className="overflow-hidden">
            <h4 className="font-bold text-white truncate">{currentSong.title}</h4>
            <p className="text-xs text-slate-400 truncate">{currentSong.artist}</p>
          </div>
          <button className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-regular fa-heart"></i>
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-2 w-full md:w-2/4">
          <div className="flex items-center gap-6">
            <button onClick={onPrevious} className="text-slate-400 hover:text-white text-xl transition-colors">
              <i className="fa-solid fa-backward-step"></i>
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center text-xl hover:scale-110 transition-transform"
            >
              <i className={`fa-solid ${playerState === PlayerState.PLAYING ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <button onClick={onNext} className="text-slate-400 hover:text-white text-xl transition-colors">
              <i className="fa-solid fa-forward-step"></i>
            </button>
          </div>
          
          <div className="flex items-center gap-3 w-full max-w-md">
            <span className="text-[10px] text-slate-400 min-w-[30px]">
              {audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}
            </span>
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden group relative cursor-pointer">
               <div 
                 className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-100" 
                 style={{ width: `${progress}%` }}
               />
            </div>
            <span className="text-[10px] text-slate-400 min-w-[30px]">
              {formatTime(currentSong.duration)}
            </span>
          </div>
        </div>

        {/* Visualizer & volume */}
        <div className="hidden md:flex items-center justify-end gap-6 w-full md:w-1/4">
          <Visualizer isPlaying={playerState === PlayerState.PLAYING} />
          <div className="flex items-center gap-2 text-slate-400">
            <i className="fa-solid fa-volume-high"></i>
            <div className="w-20 h-1 bg-slate-700 rounded-full">
              <div className="w-2/3 h-full bg-slate-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
