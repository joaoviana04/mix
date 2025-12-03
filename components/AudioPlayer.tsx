import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Activity } from 'lucide-react';
import { AudioMode, Track } from '../types';
import { PORTFOLIO_TRACKS } from '../constants';

const AudioPlayer: React.FC = () => {
  const [currentTrack, setCurrentTrack] = useState<Track>(PORTFOLIO_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<AudioMode>(AudioMode.MIXED);
  const [volume, setVolume] = useState(75);
  const [progress, setProgress] = useState(0);
  
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const selectTrack = (track: Track) => {
    if (currentTrack.id === track.id) {
        togglePlay();
    } else {
        setCurrentTrack(track);
        setProgress(0);
        setIsPlaying(true);
    }
  };

  const toggleMode = () => {
    setMode(mode === AudioMode.MIXED ? AudioMode.UNMIXED : AudioMode.MIXED);
  };

  return (
    <section id="portfolio" className="py-24 bg-neutral-950 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">A Diferença Sonora</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Compare a mixagem bruta com a versão finalizada. Alterne em tempo real para sentir o impacto da engenharia profissional.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
          
          {/* Player Interface */}
          <div className="w-full lg:w-1/2 bg-neutral-900 rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden transform-gpu transition-all duration-500 hover:shadow-[0_0_40px_rgba(79,70,229,0.15)] hover:border-white/20">
            {/* Background Glow */}
            <div 
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full transition-all duration-1000 will-change-[opacity,transform] ${isPlaying ? 'opacity-100 scale-125' : 'opacity-20 scale-100'}`}
            ></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl mb-8 relative group cursor-pointer" onClick={toggleMode}>
                <img 
                  src={currentTrack.coverUrl} 
                  alt={currentTrack.title} 
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out ${isPlaying ? 'scale-105' : 'scale-100'} group-hover:scale-110`} 
                />
                {/* A/B Overlay Indicator */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className={`text-2xl font-bold tracking-widest border-2 px-6 py-3 rounded-xl transition-all duration-300 transform scale-90 group-hover:scale-100 ${mode === AudioMode.MIXED ? 'border-indigo-500 text-indigo-400 bg-black/80' : 'border-gray-500 text-gray-400 bg-black/80'}`}>
                    {mode}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1 transition-colors hover:text-indigo-400">{currentTrack.title}</h3>
              <p className="text-gray-400 mb-6 font-medium">{currentTrack.artist}</p>

              {/* Waveform Sim */}
              <div className="w-full h-16 flex items-end justify-center gap-1 mb-8 overflow-hidden px-4">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 rounded-t-full transition-all duration-300 ease-in-out ${mode === AudioMode.MIXED ? 'bg-gradient-to-t from-indigo-600 to-purple-400' : 'bg-gray-600'}`}
                    style={{ 
                      height: isPlaying ? `${Math.max(15, Math.random() * 100)}%` : '15%',
                      opacity: mode === AudioMode.UNMIXED ? 0.4 : 1,
                      transform: isPlaying ? 'scaleY(1)' : 'scaleY(0.8)',
                    }}
                  ></div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-1.5 mb-8 cursor-pointer group">
                <div 
                  className="bg-gradient-to-r from-indigo-600 to-purple-500 h-1.5 rounded-full transition-all duration-100 relative group-hover:from-indigo-400 group-hover:to-purple-400 shadow-[0_0_10px_rgba(79,70,229,0.5)]" 
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 scale-50 group-hover:scale-100"></div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between w-full max-w-md">
                 {/* A/B Switcher */}
                <button 
                  onClick={toggleMode}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 ${mode === AudioMode.MIXED ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:bg-indigo-500' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                >
                  {mode === AudioMode.MIXED ? 'MIXED' : 'RAW'}
                </button>

                <div className="flex items-center space-x-8">
                  <SkipBack className="text-gray-400 hover:text-white cursor-pointer w-7 h-7 transition-colors active:scale-90 transform" />
                  <div className="relative group">
                    {isPlaying && (
                      <div className="absolute inset-0 bg-indigo-500/30 rounded-full animate-ping opacity-75"></div>
                    )}
                    <button 
                      onClick={togglePlay}
                      className="relative z-10 w-20 h-20 bg-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
                      aria-label={isPlaying ? "Pause" : "Play"}
                    >
                      {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                    </button>
                  </div>
                  <SkipForward className="text-gray-400 hover:text-white cursor-pointer w-7 h-7 transition-colors active:scale-90 transform" />
                </div>

                <div className="flex items-center space-x-3 group cursor-pointer">
                  <Volume2 className="text-gray-400 w-5 h-5 group-hover:text-white transition-colors" />
                  <div className="w-20 bg-gray-800 rounded-full h-1 overflow-hidden">
                    <div className="bg-gray-400 group-hover:bg-white h-1 rounded-full transition-all duration-300" style={{ width: `${volume}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Track List */}
          <div className="w-full lg:w-1/3 flex flex-col space-y-4">
            <h4 className="text-lg font-semibold text-white mb-2 uppercase tracking-wide opacity-70">Playlist de Projetos</h4>
            {PORTFOLIO_TRACKS.map((track, idx) => (
              <div 
                key={track.id} 
                onClick={() => selectTrack(track)}
                className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-300 border group opacity-0 animate-fade-in-up ${currentTrack.id === track.id ? 'bg-white/10 border-indigo-500/50 translate-x-2 shadow-lg shadow-black/50' : 'bg-neutral-900 border-transparent hover:bg-neutral-800 hover:border-white/10 hover:translate-x-1 hover:shadow-md'}`}
                style={{ animationDelay: `${0.4 + (idx * 0.1)}s` }}
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden mr-4 bg-neutral-800 shadow-lg group-hover:shadow-indigo-500/20 transition-all">
                  <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  {currentTrack.id === track.id && isPlaying && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Activity className="w-6 h-6 text-indigo-400 animate-pulse" />
                    </div>
                  )}
                  {/* Hover Overlay Icon for non-playing tracks */}
                  {(!isPlaying || currentTrack.id !== track.id) && (
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-6 h-6 text-white fill-current" />
                     </div>
                  )}
                </div>
                <div>
                  <h5 className={`font-bold text-lg transition-colors duration-300 ${currentTrack.id === track.id ? 'text-indigo-400' : 'text-white group-hover:text-indigo-200'}`}>{track.title}</h5>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300">{track.artist} • {track.genre}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AudioPlayer;