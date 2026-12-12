import React, { useState } from 'react';
import {
  Plus,
  Play,
  Heart,
  Clock,
  Sparkles,
  X,
  PlusCircle,
  Check,
} from 'lucide-react';
import { Playlist } from '../../types';
import { MOCK_TRACKS, AURI_IMAGES } from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';
import { useAuth } from '../../context/AuthContext'; 

interface PlaylistsViewProps {
  onOpenCreatePlaylist: () => void;
}

export const PlaylistsView: React.FC<PlaylistsViewProps> = () => {
  const { user } = useAuth(); 
const { playTrack, currentTrack, isPlaying } = useAudio();

const [playlists, setPlaylists] = useState<Playlist[]>(user.playlists || []);

const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist>(
  user.playlists?.[0] || {
    id: 'empty',
    title: 'Sua primeira playlist',
    description: 'Crie sua primeira coleção musical.',
    coverUrl: AURI_IMAGES.heroAlbum,
    creatorName: user.name,
    creatorAvatar: user.avatar || AURI_IMAGES.logo,
    trackCount: 0,
    tracks: [],
    isPublic: true,
    affinityTag: 'Sua sintonia',
  }
);

const [showCreateModal, setShowCreateModal] = useState(false);

  const [selectedTrackIds, setSelectedTrackIds] = useState<string[]>([
  MOCK_TRACKS[0].id,
  MOCK_TRACKS[1].id,
]); 

  // New playlist form states
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTag, setNewTag] = useState('Midnight Vibe');
  const [selectedTrackIds, setSelectedTrackIds] = useState<string[]>([
    MOCK_TRACKS[0].id,
    MOCK_TRACKS[1].id,
  ]);

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const chosenTracks = MOCK_TRACKS.filter(t => selectedTrackIds.includes(t.id));
    const created: Playlist = {
      id: `pl-${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim() || 'Playlist criada na AURI.',
      coverUrl: AURI_IMAGES.heroAlbum,
      creatorName: user.name,
creatorAvatar: user.avatar || AURI_IMAGES.logo,
      trackCount: chosenTracks.length,
      tracks: chosenTracks,
      isPublic: true,
      affinityTag: newTag,
    };

    setPlaylists([created, ...playlists]);
    setSelectedPlaylist(created);
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  const toggleTrackSelection = (id: string) => {
    setSelectedTrackIds(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8 pb-28 md:pb-24 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Coleções Musicais
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white mt-0.5">
            Playlists & Trilhas Curadas
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Descubra seleções sonoras criadas para momentos específicos do seu dia e da sua noite.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-md shadow-sky-600/20 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Criar Nova Playlist</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Playlist Selector Cards */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Todas as Playlists ({playlists.length})
          </h3>
          {playlists.map((pl) => {
            const isSelected = selectedPlaylist.id === pl.id;
            return (
              <div
                key={pl.id}
                onClick={() => setSelectedPlaylist(pl)}
                className={`flex items-center gap-3.5 p-3 rounded-2xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'border-sky-500/60 bg-sky-50 dark:bg-sky-950/60 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/50 hover:border-sky-400/30'
                }`}
              >
                <img
                  src={pl.coverUrl}
                  alt={pl.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 uppercase">
                    {pl.affinityTag}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {pl.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {pl.tracks.length} músicas · {pl.creatorName}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Playlist Details & Tracklist */}
        <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14] p-6 sm:p-8 shadow-xl space-y-6">
          {/* Playlist Hero Strip */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-2xl shrink-0 bg-slate-900 border border-sky-400/20">
              <img
                src={selectedPlaylist.coverUrl}
                alt={selectedPlaylist.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-3 text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-300 border border-sky-400/30">
                <Sparkles className="w-3 h-3" />
                <span>{selectedPlaylist.affinityTag}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
                {selectedPlaylist.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 leading-relaxed max-w-xl">
                {selectedPlaylist.description}
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-3 pt-2">
                <button
                  onClick={() => {
                    if (selectedPlaylist.tracks.length > 0) {
                      playTrack(selectedPlaylist.tracks[0]);
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md shadow-sky-600/30 active:scale-95 transition-all"
                >
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                  <span>Reproduzir Playlist</span>
                </button>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <img
                    src={selectedPlaylist.creatorAvatar}
                    alt={selectedPlaylist.creatorName}
                    className="w-5 h-5 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span>Curada por {selectedPlaylist.creatorName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tracklist Table */}
          <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Músicas Incluídas ({selectedPlaylist.tracks.length})
            </h4>

            {selectedPlaylist.tracks.map((track, idx) => {
              const isThisPlaying = isPlaying && currentTrack.id === track.id;

              return (
                <div
                  key={track.id}
                  onClick={() => playTrack(track)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors group ${
                    isThisPlaying
                      ? 'bg-sky-50 dark:bg-sky-950/60 border border-sky-400/40 text-sky-600 dark:text-sky-300'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-slate-400 w-5">
                      {idx + 1}
                    </span>

                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold truncate group-hover:text-sky-500 transition-colors">
                        {track.title}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {track.artist} · {track.genre}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono tabular-nums text-slate-400">
                      {Math.floor(track.duration / 60)}:
                      {(track.duration % 60).toString().padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="p-1 text-slate-400 hover:text-sky-500"
                    >
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Create Playlist Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B132B] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Criar Nova Playlist AURI
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePlaylist} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Título da Playlist
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Noites Silenciosas no Quarto"
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Descrição ou Sentimento
                </label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  placeholder="Uma breve reflexão sobre a atmosfera dessa seleção..."
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Etiqueta de Sintonia (Vibe)
                </label>
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Ex: Midnight Chill, Cozy Acoustic"
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                  Selecione as músicas para adicionar:
                </label>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {MOCK_TRACKS.map((t) => {
                    const isSelected = selectedTrackIds.includes(t.id);
                    return (
                      <div
                        key={t.id}
                        onClick={() => toggleTrackSelection(t.id)}
                        className={`flex items-center justify-between p-2 rounded-xl cursor-pointer border text-xs transition-colors ${
                          isSelected
                            ? 'bg-sky-50 dark:bg-sky-950/70 border-sky-400/50 text-slate-900 dark:text-white'
                            : 'bg-slate-50 dark:bg-slate-900/50 border-transparent text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={t.coverUrl}
                            alt={t.title}
                            className="w-7 h-7 rounded object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="font-semibold">{t.title}</p>
                            <p className="text-[10px] text-slate-400">{t.artist}</p>
                          </div>
                        </div>

                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            isSelected
                              ? 'bg-sky-500 border-sky-500 text-white'
                              : 'border-slate-400'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow disabled:opacity-40"
                >
                  Salvar Playlist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
