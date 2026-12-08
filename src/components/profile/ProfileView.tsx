import React, { useState } from 'react';
import {
  Edit3,
  Music2,
  Heart,
  Share2,
  Plus,
  Play,
  Save,
  X,
  Compass,
  Mail,
  LogIn,
} from 'lucide-react';
import { UserProfile, Playlist } from '../../types';
import { MOCK_TRACKS, AURI_IMAGES } from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';
import { useAuth } from '../../context/AuthContext';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

interface ProfileViewProps {
  onOpenCreatePlaylist: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenCreatePlaylist }) => {
  const { playTrack, likedTrackIds } = useAudio();
  const { user, openLoginModal, updateProfile } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editBio, setEditBio] = useState(user.bio);
  const [editVibe, setEditVibe] = useState(user.currentVibe);
  const [editTopArtists, setEditTopArtists] = useState(user.topArtists.join(', '));
  const [copiedProfile, setCopiedProfile] = useState(false);
  const [activeTab, setActiveTab] = useState<'playlists' | 'liked' | 'dna'>('playlists');

  const likedTracks = MOCK_TRACKS.filter(t => likedTrackIds.includes(t.id));

  const handleSaveProfile = () => {
  updateProfile({
    name: editName.trim(),
    bio: editBio.trim(),
    currentVibe: editVibe.trim(),
    topArtists: editTopArtists
      .split(',')
      .map(a => a.trim())
      .filter(Boolean),
  });

  setIsEditing(false);
};
const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];

  if (!file) return;

  if (!file.type.startsWith('image/')) {
    alert('Selecione uma imagem válida.');
    return;
  }

  if (file.size > 1024 * 1024) {
    alert('Escolha uma imagem de até 1 MB.');
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    if (typeof reader.result === 'string') {
      updateProfile({ avatar: reader.result });
    }
  };

  reader.readAsDataURL(file);
};

  const handleShareProfile = () => {
    navigator.clipboard?.writeText(
      `Conheça o perfil sonoro de ${user.name} (@${user.username}) no AURI!`
    );
    setCopiedProfile(true);
    setTimeout(() => setCopiedProfile(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-28 md:pb-24">
      {/* Profile Header Card */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14] shadow-xl">
        {/* Banner Cover with Midnight Blue Aesthetic */}
        <div className="h-44 sm:h-56 w-full relative overflow-hidden bg-slate-900">
          <img
            src={user.bannerUrl || AURI_IMAGES.communityBanner}
            alt="Profile Banner"
            className="w-full h-full object-cover opacity-70"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        </div>

        {/* User Info Bar */}
        <div className="p-6 sm:p-8 relative -mt-16 sm:-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 text-center sm:text-left">
              <div className="relative">
                <img
                  src={user.avatar || AURI_IMAGES.logo}
                  alt={user.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white dark:border-[#070B14] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#070B14]" />
<label
  htmlFor="profile-avatar-upload"
  className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 px-3 py-1 rounded-full bg-sky-600 text-white text-[10px] font-semibold cursor-pointer shadow-lg whitespace-nowrap"
>
  Alterar foto
</label>

<input
  id="profile-avatar-upload"
  type="file"
  accept="image/*"
  onChange={handleAvatarChange}
  className="hidden"
/>
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                  {user.name}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  @{user.username}
                </p>

                {/* Email and Auth badge */}
                {user.email && (
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-1 text-xs text-slate-600 dark:text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span>{user.email}</span>
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      Conectado
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-center sm:justify-start gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span><strong>{user.followersCount}</strong> seguidores</span>
                  <span>·</span>
                  <span><strong>{user.followingCount}</strong> seguindo</span>
                  <span>·</span>
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">100% Afinidade Própria</span>
                </div>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              <PWAInstallButton variant="profile" />

              <button
                onClick={openLoginModal}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-sky-400 text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5"
                title={user.email ? `E-mail conectado: ${user.email} - Clique para gerenciar` : 'Conectar seu e-mail'}
              >
                <LogIn className="w-3.5 h-3.5 text-sky-500" />
                <span>{user.email ? 'Conta E-mail' : 'Conectar E-mail'}</span>
              </button>

              <button
                onClick={() => {
                  setEditName(user.name);
                  setEditBio(user.bio);
                  setEditVibe(user.currentVibe);
                  setEditTopArtists(user.topArtists.join(', '));
                  setIsEditing(true);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editar Perfil</span>
              </button>

              <button
                onClick={handleShareProfile}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors relative"
                title="Compartilhar Perfil"
              >
                <Share2 className="w-4 h-4" />
                {copiedProfile && (
                  <span className="absolute -top-8 right-0 text-[10px] bg-sky-600 text-white px-2 py-0.5 rounded whitespace-nowrap shadow">
                    Link copiado!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Bio & Current Vibe Card */}
          <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
            <p className="text-sm text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
              {user.bio}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/60 text-xs font-medium text-sky-800 dark:text-sky-300">
              <Compass className="w-4 h-4 text-sky-500 shrink-0" />
              <span>Vibe Atual: <strong>{user.currentVibe}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('playlists')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 ${
            activeTab === 'playlists'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Music2 className="w-3.5 h-3.5" />
          <span>Minhas Playlists ({user.playlists.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('liked')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 ${
            activeTab === 'liked'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Faixas Curtidas ({likedTracks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('dna')}
          className={`px-4 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 ${
            activeTab === 'dna'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>DNA Musical</span>
        </button>
      </div>

      {/* Tab 1: Playlists */}
      {activeTab === 'playlists' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Coleções & Trilhas Criadas
            </h3>
            <button
              onClick={onOpenCreatePlaylist}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900 transition-colors flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nova Playlist</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {user.playlists.map((pl) => (
              <div
                key={pl.id}
                onClick={() => {
                  if (pl.tracks.length > 0) playTrack(pl.tracks[0]);
                }}
                className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 hover:border-sky-400/40 cursor-pointer transition-all shadow-sm flex items-center gap-4"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                  <img
                    src={pl.coverUrl}
                    alt={pl.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold text-sky-600 dark:text-sky-400 uppercase">
                    {pl.affinityTag}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                    {pl.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {pl.description}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {pl.tracks.length} músicas selecionadas
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Liked Tracks */}
      {activeTab === 'liked' && (
        <div className="space-y-3">
          {likedTracks.length === 0 ? (
            <p className="text-sm text-slate-400 p-6 text-center">
              Você ainda não favoritou nenhuma música. Clique no coração em qualquer faixa para salvar!
            </p>
          ) : (
            likedTracks.map((track) => (
              <div
                key={track.id}
                onClick={() => playTrack(track)}
                className="flex items-center justify-between p-3 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 hover:border-sky-400/30 cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={track.coverUrl}
                    alt={track.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                      {track.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {track.artist} · {track.album}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono tabular-nums text-slate-400">
                    {Math.floor(track.duration / 60)}:
                    {(track.duration % 60).toString().padStart(2, '0')}
                  </span>
                  <div className="p-2 rounded-full text-rose-500">
                    <Heart className="w-4 h-4 fill-rose-500" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: DNA Musical */}
      {activeTab === 'dna' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B132B]/60 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Gêneros Mais Ouvidos
            </h4>
            <div className="space-y-2">
              {user.topGenres.map((genre, i) => (
                <div key={genre} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{genre}</span>
                    <span className="font-mono text-slate-400">{85 - i * 14}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full"
                      style={{ width: `${85 - i * 14}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B132B]/60 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Artistas em Destaque no seu Fone
            </h4>
            <div className="flex flex-wrap gap-2">
              {user.topArtists.map((artist) => (
                <span
                  key={artist}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
                >
                  {artist}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 pt-2 leading-relaxed">
              Seu perfil atrai ouvintes com sensibilidade para produções noturnas, timbres suaves e letras poéticas.
            </p>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B132B] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Editar Perfil Musical
              </h3>
              <button
                onClick={() => setIsEditing(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Nome de Exibição
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Biografia
                </label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Vibe Sonora Atual
                </label>
                <input
                  type="text"
                  value={editVibe}
                  onChange={(e) => setEditVibe(e.target.value)}
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  Artistas Favoritos (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={editTopArtists}
                  onChange={(e) => setEditTopArtists(e.target.value)}
                  className="w-full text-xs rounded-xl p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-1.5 shadow"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar Alterações</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
