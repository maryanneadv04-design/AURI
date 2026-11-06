import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  UserCheck,
  UserPlus,
  Share2,
  Sparkles,
  MapPin,
  Headphones,
  Users,
  Check,
  Disc,
  Heart,
  Plus,
} from 'lucide-react';
import { Artist, Track } from '../../types';
import { useAudio } from '../../context/AudioContext';

interface ArtistDetailModalProps {
  artist: Artist | null;
  isOpen: boolean;
  onClose: () => void;
  onSendMessageToFriend?: (friendName: string) => void;
}

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('pt-BR').format(num);
};

const formatSeconds = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

export const ArtistDetailModal: React.FC<ArtistDetailModalProps> = ({
  artist,
  isOpen,
  onClose,
}) => {
  const { playTrack, currentTrack, isPlaying, addToQueue, likedTrackIds, toggleLikeTrack } = useAudio();

  const [isFollowed, setIsFollowed] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [addedQueueId, setAddedQueueId] = useState<string | null>(null);

  useEffect(() => {
    if (artist) {
      setIsFollowed(artist.isFollowed ?? false);
      setFollowersCount(artist.followersCount);
    }
  }, [artist]);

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

  if (!isOpen || !artist) return null;

  const handleToggleFollow = () => {
    if (isFollowed) {
      setIsFollowed(false);
      setFollowersCount(prev => Math.max(0, prev - 1));
    } else {
      setIsFollowed(true);
      setFollowersCount(prev => prev + 1);
    }
  };

  const handlePlayAll = () => {
    if (artist.topTracks.length > 0) {
      playTrack(artist.topTracks[0]);
      // Add the rest to queue
      artist.topTracks.slice(1).forEach(track => addToQueue(track));
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(
      `Conheça o universo sonoro de ${artist.name} no AURI — Mais que música, conexão.`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleQueueAdd = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    addToQueue(track);
    setAddedQueueId(track.id);
    setTimeout(() => setAddedQueueId(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl border border-sky-400/25 dark:border-sky-500/20 bg-white dark:bg-[#070B14] shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-white">
        {/* Close Button Floating */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
          aria-label="Fechar perfil do artista"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto">
          {/* Header Banner with Scrim & Midnight Blue Lighting */}
          <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-950">
            <img
              src={artist.bannerUrl}
              alt={artist.name}
              className="w-full h-full object-cover opacity-60 scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Gradient Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/70 via-transparent to-transparent" />

            {/* Banner Text / Verified Artist Badge */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-2xl border-2 border-sky-400/40 shrink-0 bg-[#0B1536]">
                  <img
                    src={artist.avatar}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/25 text-sky-300 border border-sky-400/30 backdrop-blur-md mb-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Artista AURI Verificado</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-bold font-display text-white tracking-tight">
                    {artist.name}
                  </h1>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      {artist.origin}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Headphones className="w-3.5 h-3.5 text-sky-400" />
                      {formatNumber(artist.monthlyListeners)} ouvintes mensais
                    </span>
                    <span>·</span>
                    <span className="text-sky-300 font-semibold">
                      {artist.musicalAffinity}% Sintonia com você
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar (Follow button, Play All, Share) */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#0B132B]/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Follow Button */}
              <button
                onClick={handleToggleFollow}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2 transition-all shadow-sm active:scale-95 ${
                  isFollowed
                    ? 'bg-sky-50 dark:bg-sky-950/80 text-sky-600 dark:text-sky-300 border border-sky-400/40 hover:bg-sky-100'
                    : 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/30'
                }`}
              >
                {isFollowed ? (
                  <>
                    <UserCheck className="w-4 h-4 text-sky-500" />
                    <span>Seguindo</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>Seguir Artista</span>
                  </>
                )}
              </button>

              {/* Play All */}
              <button
                onClick={handlePlayAll}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white flex items-center gap-2 transition-colors active:scale-95"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
                <span>Ouvir Tudo</span>
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors relative"
                title="Compartilhar artista"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
                {copiedLink && (
                  <span className="absolute -top-7 right-0 text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded whitespace-nowrap shadow">
                    Link copiado!
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Users className="w-4 h-4 text-sky-500" />
              <span>
                <strong>{formatNumber(followersCount)}</strong> seguidores no AURI
              </span>
            </div>
          </div>

          {/* Main Body: Top Tracks & Biography */}
          <div className="p-6 space-y-8">
            {/* 1. Top Tracks */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Músicas Mais Tocadas</span>
                </h3>
                <span className="text-xs text-slate-400">Classificadas por reproduções</span>
              </div>

              <div className="space-y-1.5">
                {artist.topTracks.map((track, idx) => {
                  const isThisPlaying = isPlaying && currentTrack.id === track.id;
                  const isLiked = likedTrackIds.includes(track.id);

                  return (
                    <div
                      key={track.id}
                      onClick={() => playTrack(track)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer group ${
                        isThisPlaying
                          ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-sm'
                          : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/50 hover:border-sky-400/40'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="text-xs font-mono tabular-nums text-slate-400 w-4 text-center">
                          {idx + 1}
                        </span>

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
                            className={`text-xs sm:text-sm font-semibold truncate ${
                              isThisPlaying
                                ? 'text-sky-600 dark:text-sky-400'
                                : 'text-slate-900 dark:text-white group-hover:text-sky-500'
                            }`}
                          >
                            {track.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {track.album} · {track.genre}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLikeTrack(track.id);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                          title="Curtir música"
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
                          {formatSeconds(track.duration)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Biography Section */}
            <div className="space-y-3">
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                Biografia & Filosofia Sonora
              </h3>
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B132B]/40 space-y-3">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {artist.bio}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-400">Gêneros:</span>
                  {artist.genres.map(genre => (
                    <span
                      key={genre}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Discography / Albums */}
            {artist.albums && artist.albums.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                  <Disc className="w-4 h-4 text-sky-500" />
                  <span>Álbuns & Lançamentos</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {artist.albums.map(album => (
                    <div
                      key={album.id}
                      className="group p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B132B]/50 hover:border-sky-400/40 transition-all flex items-center gap-3.5 shadow-sm"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                        <img
                          src={album.coverUrl}
                          alt={album.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold">
                          Álbum · {album.year}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                          {album.title}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {album.trackCount} faixas
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Common Listeners in AURI Community */}
            {artist.commonListeners && artist.commonListeners.length > 0 && (
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-300/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                      Conexão Sonora com Amigos
                    </h5>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {artist.commonListeners.join(', ')} também têm {artist.name} no topo de suas preferências.
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-sky-600 dark:text-sky-400">
                    {artist.musicalAffinity}% Sintonia
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
