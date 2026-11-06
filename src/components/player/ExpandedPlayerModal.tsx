import React, { useState } from 'react';
import {
  X,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Heart,
  Shuffle,
  Repeat,
  Volume2,
  VolumeX,
  ListMusic,
  FileText,
  Sparkles,
  Share2,
} from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { AURI_IMAGES } from '../../data/mockData';

const formatSeconds = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

interface ExpandedPlayerModalProps {
  onOpenArtist?: (artistName: string) => void;
}

export const ExpandedPlayerModal: React.FC<ExpandedPlayerModalProps> = ({ onOpenArtist }) => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    isShuffle,
    isRepeat,
    toggleShuffle,
    toggleRepeat,
    volume,
    setVolume,
    queue,
    playTrack,
    likedTrackIds,
    toggleLikeTrack,
    isExpandedPlayerOpen,
    setIsExpandedPlayerOpen,
    visualizerBars,
  } = useAudio();

  const [activeTab, setActiveTab] = useState<'visualizer' | 'lyrics' | 'queue'>('visualizer');
  const [atmosphereMode, setAtmosphereMode] = useState<'midnight' | 'acoustic' | 'ambient'>('midnight');
  const [copiedShare, setCopiedShare] = useState(false);

  if (!isExpandedPlayerOpen) return null;

  const isLiked = likedTrackIds.includes(currentTrack.id);
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleShare = () => {
    navigator.clipboard?.writeText(
      `Ouvindo "${currentTrack.title}" de ${currentTrack.artist} no AURI — Mais que música, conexão.`
    );
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-2xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[92vh] max-h-[820px] rounded-3xl border border-sky-400/25 dark:border-sky-500/20 bg-gradient-to-b from-[#0B132B]/95 via-[#070B14]/98 to-[#050810] text-white shadow-2xl flex flex-col overflow-hidden">
        {/* Top bar modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sky-900/30">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg overflow-hidden border border-sky-400/30 bg-[#0B1536] shrink-0">
              <img
                src={AURI_IMAGES.logo}
                alt="AURI"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold text-sky-300">
              AURI Live Player
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-400">{currentTrack.musicalVibe}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors relative"
              title="Compartilhar música"
            >
              <Share2 className="w-4 h-4" />
              {copiedShare && (
                <span className="absolute -bottom-7 right-0 text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded whitespace-nowrap">
                  Link copiado!
                </span>
              )}
            </button>
            <button
              onClick={() => setIsExpandedPlayerOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              aria-label="Fechar player expandido"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Left visual/artwork, Right lyrics/visualizer/queue */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 p-6 overflow-y-auto">
          {/* Left Column: Artwork & Info */}
          <div className="md:col-span-5 flex flex-col items-center justify-center text-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-2xl overflow-hidden shadow-2xl shadow-sky-950/80 border border-sky-400/20 group">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Subtle blue radiance glow behind album */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="mt-5 w-full text-center">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
                {currentTrack.title}
              </h2>
              <p
                onClick={() => {
                  if (onOpenArtist) {
                    setIsExpandedPlayerOpen(false);
                    onOpenArtist(currentTrack.artist);
                  }
                }}
                className="text-sm sm:text-base text-sky-200/80 font-medium mt-1 cursor-pointer hover:text-sky-300 hover:underline transition-colors"
              >
                {currentTrack.artist}
              </p>
              <div className="flex items-center justify-center gap-2 mt-2 text-xs text-slate-400">
                <span>{currentTrack.album}</span>
                <span>·</span>
                <span>{currentTrack.year}</span>
                <span>·</span>
                <span className="text-sky-400 font-medium">{currentTrack.genre}</span>
              </div>
            </div>

            {/* Atmosphere Mode Selector */}
            <div className="mt-5 p-1 bg-slate-900/80 border border-sky-900/40 rounded-xl flex items-center gap-1 text-xs">
              <button
                onClick={() => setAtmosphereMode('midnight')}
                className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  atmosphereMode === 'midnight'
                    ? 'bg-sky-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Midnight</span>
              </button>
              <button
                onClick={() => setAtmosphereMode('acoustic')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  atmosphereMode === 'acoustic'
                    ? 'bg-sky-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Acústico
              </button>
              <button
                onClick={() => setAtmosphereMode('ambient')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  atmosphereMode === 'ambient'
                    ? 'bg-sky-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Espacial
              </button>
            </div>
          </div>

          {/* Right Column: Dynamic Tabs (Visualizer / Lyrics / Queue) */}
          <div className="md:col-span-7 flex flex-col justify-between border-t md:border-t-0 md:border-l border-sky-900/30 md:pl-6 pt-4 md:pt-0">
            {/* Tab switch header */}
            <div className="flex items-center gap-2 border-b border-sky-900/30 pb-3">
              <button
                onClick={() => setActiveTab('visualizer')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  activeTab === 'visualizer'
                    ? 'bg-sky-950/70 text-sky-300 border border-sky-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ondas Sonoras</span>
              </button>
              <button
                onClick={() => setActiveTab('lyrics')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  activeTab === 'lyrics'
                    ? 'bg-sky-950/70 text-sky-300 border border-sky-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Letra</span>
              </button>
              <button
                onClick={() => setActiveTab('queue')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                  activeTab === 'queue'
                    ? 'bg-sky-950/70 text-sky-300 border border-sky-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ListMusic className="w-3.5 h-3.5" />
                <span>Fila ({queue.length})</span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 my-4 overflow-y-auto min-h-[220px]">
              {activeTab === 'visualizer' && (
                <div className="h-full flex flex-col items-center justify-center p-4 text-center">
                  <div className="flex items-end justify-center gap-1.5 sm:gap-2 h-36 w-full max-w-md px-4 py-2 bg-slate-900/40 rounded-2xl border border-sky-900/20">
                    {visualizerBars.map((height, i) => (
                      <div
                        key={i}
                        className="w-2.5 sm:w-3.5 bg-gradient-to-t from-sky-600 via-sky-400 to-indigo-300 rounded-full transition-all duration-100 shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                        style={{
                          height: isPlaying ? `${Math.max(12, height * 2.2)}px` : '12px',
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-sky-300/80 font-medium">
                    {isPlaying
                      ? 'Frequências sintetizadas ativas em tempo real no AURI'
                      : 'Pressione play para iniciar a reverberação'}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Atmosfera: {atmosphereMode === 'midnight' ? 'Midnight Blue (Profundo & Aveludado)' : atmosphereMode === 'acoustic' ? 'Acústico Intimista' : 'Espacial 3D'}
                  </p>
                </div>
              )}

              {activeTab === 'lyrics' && (
                <div className="space-y-4 p-4 text-center">
                  <p className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
                    Letra da Canção
                  </p>
                  {currentTrack.lyrics && currentTrack.lyrics.length > 0 ? (
                    currentTrack.lyrics.map((line, idx) => (
                      <p
                        key={idx}
                        className={`text-sm sm:text-base transition-colors ${
                          idx === 1
                            ? 'text-white font-semibold text-lg drop-shadow'
                            : 'text-slate-400'
                        }`}
                      >
                        {line}
                      </p>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">Letra instrumental em harmonia.</p>
                  )}
                </div>
              )}

              {activeTab === 'queue' && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Próximas Faixas
                  </p>
                  {queue.map((track, i) => {
                    const isCurrent = track.id === currentTrack.id;
                    return (
                      <div
                        key={track.id}
                        onClick={() => playTrack(track)}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-colors ${
                          isCurrent
                            ? 'bg-sky-950/70 border border-sky-500/40 text-white'
                            : 'hover:bg-slate-900/60 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-500 font-mono w-4">
                            {i + 1}
                          </span>
                          <img
                            src={track.coverUrl}
                            alt={track.title}
                            className="w-9 h-9 rounded-lg object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="text-xs font-semibold">{track.title}</p>
                            <p className="text-[11px] text-slate-400">{track.artist}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">
                          {formatSeconds(track.duration)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Controls Area inside Expanded Player */}
            <div className="space-y-3 pt-4 border-t border-sky-900/30">
              {/* Scrubber */}
              <div className="space-y-1">
                <div
                  className="w-full h-2 bg-slate-800 rounded-full cursor-pointer relative"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = (e.clientX - rect.left) / rect.width;
                    seekTo(ratio * duration);
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-mono tabular-nums text-slate-400">
                  <span>{formatSeconds(currentTime)}</span>
                  <span>{formatSeconds(duration)}</span>
                </div>
              </div>

              {/* Main Buttons */}
              <div className="flex items-center justify-between px-2">
                <button
                  onClick={toggleShuffle}
                  className={`p-2 transition-colors ${
                    isShuffle ? 'text-sky-400' : 'text-slate-500 hover:text-white'
                  }`}
                  title="Ordem aleatória"
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4">
                  <button
                    onClick={prevTrack}
                    className="p-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <SkipBack className="w-6 h-6" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-sky-600/40 active:scale-95 transition-all"
                  >
                    {isPlaying ? (
                      <Pause className="w-7 h-7 fill-white" />
                    ) : (
                      <Play className="w-7 h-7 fill-white ml-1" />
                    )}
                  </button>

                  <button
                    onClick={nextTrack}
                    className="p-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <SkipForward className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleRepeat}
                    className={`p-2 transition-colors ${
                      isRepeat ? 'text-sky-400' : 'text-slate-500 hover:text-white'
                    }`}
                    title="Repetir música"
                  >
                    <Repeat className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => toggleLikeTrack(currentTrack.id)}
                    className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isLiked ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setVolume(volume === 0 ? 0.75 : 0)}
                  className="text-slate-400 hover:text-white"
                >
                  {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-32 sm:w-48 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
