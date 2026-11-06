import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  Play,
  Pause,
  Plus,
  Sparkles,
  Music,
  Compass,
  Disc,
  User,
  Heart,
  Check,
} from 'lucide-react';
import { Track, MusicalStyle } from '../../types';
import { MOCK_TRACKS, MUSICAL_STYLES, MOCK_PLAYLISTS, AURI_IMAGES } from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  onSelectGenre?: (genreName: string) => void;
  onSelectArtist?: (artistName: string) => void;
}

type FilterCategory = 'all' | 'tracks' | 'styles' | 'artists' | 'playlists';

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = '',
  onSelectGenre,
  onSelectArtist,
}) => {
  const { playTrack, currentTrack, isPlaying, addToQueue, likedTrackIds, toggleLikeTrack } = useAudio();
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [addedQueueId, setAddedQueueId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  // Search in Tracks
  const matchingTracks = MOCK_TRACKS.filter(t => {
    if (!normalizedQuery) return true;
    return (
      t.title.toLowerCase().includes(normalizedQuery) ||
      t.artist.toLowerCase().includes(normalizedQuery) ||
      t.genre.toLowerCase().includes(normalizedQuery) ||
      t.album.toLowerCase().includes(normalizedQuery) ||
      t.musicalVibe.toLowerCase().includes(normalizedQuery) ||
      t.lyrics?.some(l => l.toLowerCase().includes(normalizedQuery))
    );
  });

  // Search in Musical Styles / Genres
  const matchingStyles = MUSICAL_STYLES.filter(s => {
    if (!normalizedQuery) return true;
    return (
      s.name.toLowerCase().includes(normalizedQuery) ||
      s.description.toLowerCase().includes(normalizedQuery) ||
      s.vibe.toLowerCase().includes(normalizedQuery) ||
      s.popularArtists.some(a => a.toLowerCase().includes(normalizedQuery))
    );
  });

  // Search in Artists
  const allArtists = Array.from(new Set(MOCK_TRACKS.map(t => t.artist)));
  const matchingArtists = allArtists.filter(artist => {
    if (!normalizedQuery) return true;
    return artist.toLowerCase().includes(normalizedQuery);
  });

  // Search in Playlists
  const matchingPlaylists = MOCK_PLAYLISTS.filter(pl => {
    if (!normalizedQuery) return true;
    return (
      pl.title.toLowerCase().includes(normalizedQuery) ||
      pl.description.toLowerCase().includes(normalizedQuery) ||
      pl.affinityTag.toLowerCase().includes(normalizedQuery) ||
      pl.creatorName.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleQueueAdd = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    addToQueue(track);
    setAddedQueueId(track.id);
    setTimeout(() => setAddedQueueId(null), 1500);
  };

  const handleStyleClick = (style: MusicalStyle) => {
    // Find the first track matching this style and play it, or filter
    const foundTrack = MOCK_TRACKS.find(t => t.genre === style.name);
    if (foundTrack) {
      playTrack(foundTrack);
    }
    if (onSelectGenre) {
      onSelectGenre(style.name);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-16 p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] rounded-3xl border border-sky-400/25 dark:border-sky-500/20 bg-white dark:bg-[#0B132B] shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-white">
        {/* Search Header Bar with Lupa */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800/80 space-y-3">
          <div className="relative flex items-center">
            {/* Lupa Magnifying Glass Icon */}
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 dark:text-sky-400 pointer-events-none flex items-center justify-center">
              <Search className="w-5 h-5" />
            </div>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar músicas, estilos musicais (Indie, Lo-Fi, Jazz, MPB...), artistas, letras..."
              className="w-full pl-11 pr-24 py-3 text-sm sm:text-base rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-transparent focus:border-sky-500 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-colors shadow-inner"
            />

            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  aria-label="Limpar busca"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                ESC
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-medium">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Todos os Resultados
            </button>
            <button
              onClick={() => setActiveCategory('tracks')}
              className={`px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'tracks'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Músicas ({matchingTracks.length})
            </button>
            <button
              onClick={() => setActiveCategory('styles')}
              className={`px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'styles'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Estilos & Gêneros ({matchingStyles.length})
            </button>
            <button
              onClick={() => setActiveCategory('artists')}
              className={`px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'artists'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Artistas ({matchingArtists.length})
            </button>
            <button
              onClick={() => setActiveCategory('playlists')}
              className={`px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'playlists'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Playlists ({matchingPlaylists.length})
            </button>
          </div>
        </div>

        {/* Search Results Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Quick Suggestions / Trending when query is empty */}
          {!normalizedQuery && (
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider block mb-2">
                  Sugestões de Busca Rápida
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Indie Dream',
                    'Midnight Lo-Fi',
                    'Jazz Noturno',
                    'Bossa Nova',
                    'Acoustic Folk',
                    'Synthwave',
                    'Aurora Valente',
                    'Helena Rios',
                  ].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-sky-500 hover:text-sky-500 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-3">
                  Explorar por Estilo Musical
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {MUSICAL_STYLES.map((style) => (
                    <div
                      key={style.id}
                      onClick={() => handleStyleClick(style)}
                      className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white dark:from-slate-900/90 to-sky-50/50 dark:to-[#070B14] hover:border-sky-400/50 cursor-pointer transition-all shadow-sm group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                          {style.name}
                        </span>
                        <span className="text-[10px] text-sky-500 font-semibold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-400/20">
                          {style.trackCount} faixas
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {style.description}
                      </p>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-2">
                        <span>Vibe:</span>
                        <span className="font-medium text-sky-600 dark:text-sky-300">{style.vibe}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 1. Musical Styles & Genres Section */}
          {(activeCategory === 'all' || activeCategory === 'styles') && matchingStyles.length > 0 && normalizedQuery && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <Compass className="w-4 h-4" />
                <span>Estilos Musicais ({matchingStyles.length})</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingStyles.map((style) => (
                  <div
                    key={style.id}
                    onClick={() => handleStyleClick(style)}
                    className="p-3.5 rounded-2xl border border-sky-400/30 bg-sky-50/40 dark:bg-sky-950/30 hover:border-sky-400 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                        {style.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-1 mt-0.5">
                        {style.description}
                      </p>
                      <span className="text-[10px] text-sky-600 dark:text-sky-400 font-medium">
                        Artistas: {style.popularArtists.join(', ')}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="p-2 rounded-xl bg-sky-600 text-white hover:bg-sky-500 transition-colors shrink-0 shadow-sm"
                      title="Ouvir estilo"
                    >
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Tracks Section */}
          {(activeCategory === 'all' || activeCategory === 'tracks') && matchingTracks.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <Music className="w-4 h-4" />
                <span>Músicas Encontradas ({matchingTracks.length})</span>
              </div>

              <div className="space-y-1.5">
                {matchingTracks.map((track) => {
                  const isThisPlaying = isPlaying && currentTrack.id === track.id;
                  const isLiked = likedTrackIds.includes(track.id);

                  return (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer group ${
                        isThisPlaying
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-sm'
                          : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14]/70 hover:border-sky-400/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                          <img
                            src={track.coverUrl}
                            alt={track.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                          <div
                            className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                              isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                          >
                            {isThisPlaying ? (
                              <Pause className="w-4 h-4 fill-white text-white" />
                            ) : (
                              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                            )}
                          </div>
                        </div>

                        <div className="min-w-0">
                          <h4
                            className={`text-xs sm:text-sm font-bold truncate ${
                              isThisPlaying
                                ? 'text-sky-600 dark:text-sky-400'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {track.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {track.artist} · {track.album}
                          </p>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <span className="text-sky-600 dark:text-sky-400 font-semibold">
                              {track.genre}
                            </span>
                            <span>·</span>
                            <span>{track.musicalVibe}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLikeTrack(track.id);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                          title="Curtir"
                        >
                          <Heart
                            className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleQueueAdd(e, track)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-sky-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Adicionar à fila"
                        >
                          {addedQueueId === track.id ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </button>

                        <span className="text-xs font-mono tabular-nums text-slate-400 hidden sm:inline-block">
                          {Math.floor(track.duration / 60)}:
                          {(track.duration % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Artists Section */}
          {(activeCategory === 'all' || activeCategory === 'artists') && matchingArtists.length > 0 && normalizedQuery && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <User className="w-4 h-4" />
                <span>Artistas ({matchingArtists.length})</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {matchingArtists.map((artist) => {
                  const artistTrack = MOCK_TRACKS.find(t => t.artist === artist);
                  return (
                    <div
                      key={artist}
                      onClick={() => {
                        if (onSelectArtist) {
                          onSelectArtist(artist);
                          onClose();
                        } else if (artistTrack) {
                          playTrack(artistTrack);
                        }
                      }}
                      className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-400/40 cursor-pointer transition-all flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-sky-600/20 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                          {artist}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {artistTrack?.genre || 'Música Independente'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. Playlists Section */}
          {(activeCategory === 'all' || activeCategory === 'playlists') && matchingPlaylists.length > 0 && normalizedQuery && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <Disc className="w-4 h-4" />
                <span>Playlists Encontradas ({matchingPlaylists.length})</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingPlaylists.map((pl) => (
                  <div
                    key={pl.id}
                    onClick={() => {
                      if (pl.tracks.length > 0) playTrack(pl.tracks[0]);
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-400/40 cursor-pointer transition-all group"
                  >
                    <img
                      src={pl.coverUrl}
                      alt={pl.title}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 uppercase">
                        {pl.affinityTag}
                      </span>
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                        {pl.title}
                      </h5>
                      <p className="text-[11px] text-slate-400 truncate">
                        {pl.tracks.length} faixas · {pl.creatorName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Zero Results Feedback */}
          {normalizedQuery &&
            matchingTracks.length === 0 &&
            matchingStyles.length === 0 &&
            matchingArtists.length === 0 &&
            matchingPlaylists.length === 0 && (
              <div className="text-center py-12 space-y-2">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Nenhum resultado para "{query}"
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Tente pesquisar por estilos como "Indie", "Lo-Fi", "Jazz", "MPB" ou por nomes de artistas como "Aurora Valente".
                </p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
