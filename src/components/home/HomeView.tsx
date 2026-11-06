import React, { useState } from 'react';
import {
  Play,
  Pause,
  Plus,
  Sparkles,
  Users,
  Compass,
  Headphones,
  Check,
  Search,
  UserCheck,
  UserPlus,
  Clock,
} from 'lucide-react';
import { Track, UserProfile } from '../../types';
import {
  MOCK_TRACKS,
  MOCK_USERS,
  AURI_IMAGES,
  MOCK_PLAYLISTS,
  MUSICAL_STYLES,
  MOCK_ARTISTS,
} from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';
import { NavTab } from '../layout/Navbar';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
  onSelectUserForChat: (user: UserProfile) => void;
  onOpenPlaylistModal?: () => void;
  onOpenSearch: (query?: string) => void;
  onOpenArtist: (artistNameOrId: string) => void;
}

const GENRE_FILTERS = [
  'Todos',
  'Indie Dream',
  'Midnight Lo-Fi',
  'Acoustic Folk',
  'MPB Contemporânea',
  'Ambient & Space',
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectUserForChat,
  onOpenSearch,
  onOpenArtist,
}) => {
  const { currentTrack, isPlaying, playTrack, togglePlay, addToQueue, recentlyPlayed } = useAudio();
  const [selectedGenre, setSelectedGenre] = useState('Todos');
  const [addedQueueId, setAddedQueueId] = useState<string | null>(null);

  const featuredTrack = MOCK_TRACKS[0];
  const isFeaturedPlaying = isPlaying && currentTrack.id === featuredTrack.id;

  const filteredTracks = selectedGenre === 'Todos'
    ? MOCK_TRACKS
    : MOCK_TRACKS.filter(t => t.genre === selectedGenre);

  const handleQueueAdd = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    addToQueue(track);
    setAddedQueueId(track.id);
    setTimeout(() => setAddedQueueId(null), 1800);
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-28 md:pb-24">
      {/* 1. Hero Showcase: Midnight Atmosphere */}
      <section className="relative rounded-3xl overflow-hidden border border-sky-400/20 dark:border-sky-500/15 bg-gradient-to-r from-slate-900 via-[#0B132B] to-[#111D42] text-white p-6 sm:p-10 shadow-xl shadow-sky-950/20">
        {/* Subtle luminous background ambient glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/15 text-sky-200 border border-sky-400/30 backdrop-blur-md">
              <img src={AURI_IMAGES.logo} alt="AURI" className="w-4 h-4 rounded object-cover" referrerPolicy="no-referrer" />
              <span>AURI · Onde a música aproxima pessoas</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-white leading-tight">
              Onde cada nota conecta almas afins.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Bem-vindo à <strong>AURI</strong>. Descubra músicas delicadas, acompanhe lançamentos
              exclusivos e compartilhe momentos sonoros com pessoas que sentem a música no mesmo compasso que você.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  if (isFeaturedPlaying) {
                    togglePlay();
                  } else {
                    playTrack(featuredTrack);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm flex items-center gap-2 shadow-lg shadow-sky-500/25 active:scale-95 transition-all"
              >
                {isFeaturedPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-slate-950" />
                    <span>Pausar Música</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                    <span>Ouvir "{featuredTrack.title}"</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onNavigate('community')}
                className="px-5 py-2.5 rounded-xl border border-white/20 hover:border-white/40 text-white font-medium text-sm flex items-center gap-2 hover:bg-white/5 active:scale-95 transition-all"
              >
                <Compass className="w-4 h-4 text-sky-300" />
                <span>Explorar Comunidade</span>
              </button>
            </div>
          </div>

          {/* Hero Featured Album Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              onClick={() => playTrack(featuredTrack)}
              className="group relative w-64 sm:w-72 aspect-square rounded-2xl overflow-hidden shadow-2xl border border-sky-400/30 cursor-pointer"
            >
              <img
                src={featuredTrack.coverUrl}
                alt={featuredTrack.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-[11px] font-semibold text-sky-300 uppercase tracking-widest">
                  Novo Lançamento
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                  {featuredTrack.title}
                </h3>
                <p
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenArtist(featuredTrack.artist);
                  }}
                  className="text-xs text-slate-300 hover:text-sky-300 transition-colors cursor-pointer inline-block hover:underline"
                >
                  {featuredTrack.artist}
                </p>
              </div>

              {/* Hover play icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-sky-500 text-slate-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Universal Search Bar with Magnifying Glass (Lupa) */}
      <section className="relative rounded-2xl border border-sky-400/20 dark:border-sky-500/15 bg-white dark:bg-[#0B132B]/80 p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-500 flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Explorar Universo Sonoro
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pesquise por títulos, estilos musicais (Indie, Lo-Fi, Jazz, MPB...), artistas e letras
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpenSearch()}
            className="flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline self-start sm:self-auto"
          >
            <span>Ver todos os estilos</span>
            <Compass className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clickable Search input bar with Lupa */}
        <div
          onClick={() => onOpenSearch()}
          className="relative flex items-center cursor-pointer group"
        >
          <Search className="w-5 h-5 text-sky-500 absolute left-4 top-1/2 -translate-y-1/2 transition-transform group-hover:scale-110" />
          <div className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-400 group-hover:border-sky-400 dark:group-hover:border-sky-500 transition-colors flex items-center justify-between shadow-inner">
            <span className="truncate">Pesquisar qualquer música, estilo musical, artista ou letra...</span>
            <kbd className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-500 shrink-0 ml-2">
              Clique para buscar
            </kbd>
          </div>
        </div>

        {/* Quick Style Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-[11px] font-semibold text-slate-400 shrink-0">Estilos populares:</span>
          {MUSICAL_STYLES.slice(0, 7).map((style) => (
            <button
              key={style.id}
              onClick={() => onOpenSearch(style.name)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              {style.name}
            </button>
          ))}
        </div>
      </section>

      {/* PWA Android Install Banner */}
      <PWAInstallButton variant="banner" />

      {/* Recently Played Section (Last 5 tracks played via AudioContext) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Histórico Musical</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
              Tocadas Recentemente
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Últimas 5 faixas ouvidas na sua sessão
            </p>
          </div>
        </div>

        {recentlyPlayed && recentlyPlayed.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {recentlyPlayed.slice(0, 5).map((track, index) => {
              const isThisPlaying = isPlaying && currentTrack.id === track.id;
              return (
                <div
                  key={`${track.id}-${index}`}
                  onClick={() => {
                    if (isThisPlaying) {
                      togglePlay();
                    } else {
                      playTrack(track);
                    }
                  }}
                  className={`group relative p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isThisPlaying
                      ? 'border-sky-500/50 bg-sky-500/10 dark:bg-sky-950/40 shadow-sm ring-1 ring-sky-400/30'
                      : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 hover:border-sky-400/40 hover:shadow-md'
                  }`}
                >
                  {/* Cover with Play/Pause button overlay */}
                  <div className="relative aspect-square rounded-xl overflow-hidden mb-2.5 bg-slate-900 shadow-sm">
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                        isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-sky-500 text-slate-950 flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform">
                        {isThisPlaying ? (
                          <Pause className="w-4 h-4 fill-slate-950" />
                        ) : (
                          <Play className="w-4 h-4 fill-slate-950 ml-0.5" />
                        )}
                      </div>
                    </div>

                    {/* Badge showing # position */}
                    <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-black/60 text-sky-300 backdrop-blur-sm">
                      #{index + 1}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-1">
                    <h4
                      className={`text-xs sm:text-sm font-semibold truncate ${
                        isThisPlaying
                          ? 'text-sky-600 dark:text-sky-400 font-bold'
                          : 'text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors'
                      }`}
                    >
                      {track.title}
                    </h4>
                    <p
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenArtist(track.artist);
                      }}
                      className="text-[11px] text-slate-500 dark:text-slate-400 truncate hover:text-sky-500 dark:hover:text-sky-400 hover:underline transition-colors"
                    >
                      {track.artist}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span className="truncate max-w-[70px]">{track.genre}</span>
                      <span className="font-mono tabular-nums">
                        {Math.floor(track.duration / 60)}:
                        {(track.duration % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
            Nenhuma música tocada recentemente. Escolha uma faixa para começar!
          </div>
        )}
      </section>

      {/* 2. Musical Affinity Section: Conexões por Sintonia Musical */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>Sintonia AURI</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
              Pessoas com gostos semelhantes aos seus
            </h2>
          </div>
          <button
            onClick={() => onNavigate('community')}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_USERS.map((user) => (
            <div
              key={user.id}
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 hover:border-sky-400/40 dark:hover:border-sky-500/30 transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border border-sky-400/30"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full bg-sky-500 text-white text-[9px] font-bold">
                      {user.musicalAffinity}%
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {user.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      @{user.username}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onSelectUserForChat(user)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-50 dark:bg-sky-950/70 text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-colors"
                >
                  Conversar
                </button>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">
                {user.bio}
              </p>

              {user.nowPlaying && (
                <div
                  onClick={() => playTrack(user.nowPlaying!)}
                  className="mt-3.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Headphones className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] text-slate-400 block">Ouvindo agora</span>
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate group-hover:text-sky-500 transition-colors">
                        {user.nowPlaying.title} · {user.nowPlaying.artist}
                      </p>
                    </div>
                  </div>
                  <Play className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 transition-colors shrink-0" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Musical Exploration & Discovery */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Descoberta Musical
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
              Faixas para sua trilha sonora
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {GENRE_FILTERS.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  selectedGenre === genre
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Tracks List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredTracks.map((track) => {
            const isThisPlaying = isPlaying && currentTrack.id === track.id;
            return (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className={`group flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                  isThisPlaying
                    ? 'border-sky-500/50 bg-sky-50/50 dark:bg-sky-950/40 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/50 hover:border-sky-400/30'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-900">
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
                        <Pause className="w-5 h-5 fill-white text-white" />
                      ) : (
                        <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                      )}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <h4
                      className={`text-sm font-semibold truncate ${
                        isThisPlaying
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {track.title}
                    </h4>
                    <p
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenArtist(track.artist);
                      }}
                      className="text-xs text-slate-500 dark:text-slate-400 truncate hover:text-sky-500 dark:hover:text-sky-400 hover:underline transition-colors cursor-pointer"
                    >
                      {track.artist}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                      <span>{track.genre}</span>
                      <span>·</span>
                      <span>{track.musicalVibe}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => handleQueueAdd(e, track)}
                    className="p-2 rounded-lg text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Adicionar à fila de reprodução"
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
      </section>

      {/* 4. Featured Artists Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Artistas em Destaque
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
              Conecte-se com quem cria a sua trilha sonora
            </h2>
          </div>
          <button
            onClick={() => onOpenSearch()}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            Explorar todos
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_ARTISTS.slice(0, 3).map((artist) => (
            <div
              key={artist.id}
              onClick={() => onOpenArtist(artist.name)}
              className="group p-5 rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 hover:border-sky-400/50 cursor-pointer transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-sky-400/30 bg-slate-900 shadow">
                    <img
                      src={artist.avatar}
                      alt={artist.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                        {artist.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {artist.genres[0]} · {artist.origin}
                    </p>
                    <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold block mt-0.5">
                      {artist.musicalAffinity}% Sintonia com você
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {artist.bio}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-400">
                  {new Intl.NumberFormat('pt-BR').format(artist.monthlyListeners)} ouvintes
                </span>

                <span className="font-semibold text-sky-600 dark:text-sky-400 group-hover:underline flex items-center gap-1">
                  <span>Ver Biografia & Faixas</span>
                  <span>→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Curated Community Playlists */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Playlists em Destaque
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
              Criadas pela comunidade AURI
            </h2>
          </div>
          <button
            onClick={() => onNavigate('playlists')}
            className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
          >
            Ver todas
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MOCK_PLAYLISTS.map((pl) => (
            <div
              key={pl.id}
              onClick={() => {
                if (pl.tracks.length > 0) {
                  playTrack(pl.tracks[0]);
                }
              }}
              className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/50 hover:border-sky-400/40 transition-all cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden mb-3 bg-slate-900">
                <img
                  src={pl.coverUrl}
                  alt={pl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/60 text-sky-300 backdrop-blur-md">
                  {pl.trackCount} faixas
                </div>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                {pl.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {pl.description}
              </p>

              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-400">
                <img
                  src={pl.creatorAvatar}
                  alt={pl.creatorName}
                  className="w-4 h-4 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span>Por {pl.creatorName}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
