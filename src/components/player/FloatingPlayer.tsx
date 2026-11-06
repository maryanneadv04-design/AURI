import React from 'react';
import { Play, Pause, SkipForward, SkipBack, Heart, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';

const formatSeconds = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

interface FloatingPlayerProps {
  onOpenArtist?: (artistName: string) => void;
}

export const FloatingPlayer: React.FC<FloatingPlayerProps> = ({ onOpenArtist }) => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    likedTrackIds,
    toggleLikeTrack,
    setIsExpandedPlayerOpen,
    visualizerBars,
    volume,
    setVolume,
  } = useAudio();

  const isLiked = likedTrackIds.includes(currentTrack.id);
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-30 transition-all">
      <div className="max-w-5xl mx-auto px-2 sm:px-4 pb-2 md:pb-3">
        <div className="relative rounded-2xl border border-sky-400/20 dark:border-sky-500/15 bg-white/95 dark:bg-[#0B132B]/95 backdrop-blur-xl shadow-xl shadow-sky-950/20 overflow-hidden">
          {/* Progress bar scrub line at very top of player */}
          <div
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 cursor-pointer relative group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const ratio = clickX / rect.width;
              seekTo(ratio * duration);
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-r-full transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
            {/* Scrubber thumb on hover */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-sky-300 shadow opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `calc(${progressPercent}% - 6px)` }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 p-2.5 sm:px-4 sm:py-3">
            {/* Left: Track Info & Interactive Artwork */}
            <div
              className="flex items-center gap-3 min-w-0 cursor-pointer group flex-1 md:flex-initial"
              onClick={() => setIsExpandedPlayerOpen(true)}
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden shadow-sm shrink-0 bg-slate-900 border border-sky-400/20">
                <img
                  src={currentTrack.coverUrl}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                {/* Visualizer soundwave bars overlay */}
                {isPlaying && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-0.5 px-1">
                    <span className="w-0.5 h-3 bg-sky-300 animate-pulse rounded-full" />
                    <span className="w-0.5 h-5 bg-sky-200 animate-pulse rounded-full delay-75" />
                    <span className="w-0.5 h-2.5 bg-sky-400 animate-pulse rounded-full delay-150" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-semibold truncate text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                    {currentTrack.title}
                  </h4>
                  <span className="hidden sm:inline-block text-[10px] text-sky-600 dark:text-sky-400 font-medium px-1.5 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 border border-sky-200/50 dark:border-sky-800/50 shrink-0">
                    {currentTrack.genre}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                  {currentTrack.artist}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLikeTrack(currentTrack.id);
                }}
                className="hidden sm:flex p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                aria-label="Curtir música"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isLiked ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>
            </div>

            {/* Center: Controls & Audio Waveform */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={prevTrack}
                  className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors"
                  aria-label="Faixa anterior"
                >
                  <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-md shadow-sky-600/30 active:scale-95 transition-all"
                  aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                  ) : (
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextTrack}
                  className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors"
                  aria-label="Próxima faixa"
                >
                  <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Time display */}
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                <span>{formatSeconds(currentTime)}</span>
                <span>/</span>
                <span>{formatSeconds(duration)}</span>
              </div>
            </div>

            {/* Right: Soundwave visualizer preview & expand modal trigger */}
            <div className="flex items-center gap-3">
              {/* Discrete Mini Soundwave bars */}
              <div
                className="hidden lg:flex items-end gap-1 h-6 px-2 cursor-pointer"
                onClick={() => setIsExpandedPlayerOpen(true)}
                title="Visualizador de frequência AURI"
              >
                {visualizerBars.slice(0, 10).map((height, i) => (
                  <span
                    key={i}
                    className="w-1 bg-gradient-to-t from-sky-500 to-indigo-400 rounded-full transition-all duration-75"
                    style={{ height: `${Math.max(4, height / 2.2)}px` }}
                  />
                ))}
              </div>

              {/* Volume control */}
              <div className="hidden md:flex items-center gap-1.5">
                <button
                  onClick={() => setVolume(volume === 0 ? 0.75 : 0)}
                  className="p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                >
                  {volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-16 h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsExpandedPlayerOpen(true)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
                title="Expandir player"
                aria-label="Expandir player"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
