import React, { useState } from 'react';
import {
  Heart,
  MessageSquare,
  Share2,
  Music,
  Send,
  Sparkles,
  Headphones,
  Check,
} from 'lucide-react';
import { Post, Track, UserProfile } from '../../types';
import { MOCK_TRACKS, AURI_IMAGES } from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';
import { useAuth } from '../../context/AuthContext';

interface CommunityViewProps {
  onSelectUserForChat: (user: UserProfile) => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  onSelectUserForChat,
}) => {
  const { playTrack, currentTrack, isPlaying } = useAudio();

  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedAttachedTrack, setSelectedAttachedTrack] = useState<Track | null>(MOCK_TRACKS[0]);
  const [showTrackPicker, setShowTrackPicker] = useState(false);
  const [selectedVibeTag, setSelectedVibeTag] = useState('Descoberta Noturna');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({
    'post-1': true,
  });
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const vibeOptions = [
    'Descoberta Noturna',
    'Sintonia Pura',
    'Indie & Chá',
    'Acordes Melancólicos',
    'Produção Sonora',
  ];

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: CURRENT_USER,
      content: newPostContent.trim(),
      attachedTrack: selectedAttachedTrack || undefined,
      vibeTag: selectedVibeTag,
      likes: 1,
      hasLiked: true,
      resonanceScore: 99,
      createdAt: 'Agora mesmo',
      comments: [],
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setShowTrackPicker(false);
  };

  const handleToggleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const hasLiked = !p.hasLiked;
          return {
            ...p,
            hasLiked,
            likes: hasLiked ? p.likes + 1 : Math.max(0, p.likes - 1),
          };
        }
        return p;
      })
    );
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}`,
            authorName: CURRENT_USER.name,
            authorUsername: CURRENT_USER.username,
            authorAvatar: CURRENT_USER.avatar,
            content: text,
            createdAt: 'Agora mesmo',
            likes: 0,
          };
          return {
            ...p,
            comments: [...p.comments, newComment],
          };
        }
        return p;
      })
    );

    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    setExpandedComments(prev => ({ ...prev, [postId]: true }));
  };

  const handleSharePost = (postId: string, trackTitle?: string) => {
    const text = trackTitle
      ? `Confira esse momento sonoro com "${trackTitle}" na comunidade AURI!`
      : 'Confira essa partilha musical na comunidade AURI!';
    navigator.clipboard?.writeText(text);
    setCopiedPostId(postId);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-28 md:pb-24">
      {/* Community Ambient Header Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-sky-400/20 dark:border-sky-500/15 shadow-lg bg-slate-900 text-white">
        <div className="h-44 sm:h-52 w-full overflow-hidden relative">
          <img
            src={AURI_IMAGES.communityBanner}
            alt="AURI Comunidade"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>

        <div className="p-6 relative -mt-16 sm:-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/20 text-sky-200 border border-sky-400/30 backdrop-blur-md mb-2">
                <img src={AURI_IMAGES.logo} alt="AURI" className="w-4 h-4 rounded object-cover" referrerPolicy="no-referrer" />
                <span>Comunidade AURI</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Roda de Sintonia & Conversas Sonoras
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Compartilhe o que seus ouvidos estão descobrindo, comente nas postagens dos amigos e
                encontre pessoas que vibram na mesma frequência.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-sky-200/90 bg-sky-950/60 border border-sky-800/60 px-3 py-1.5 rounded-xl backdrop-blur-md shrink-0">
              <Headphones className="w-4 h-4 text-sky-400" />
              <span>{posts.length * 42} conexões ativas hoje</span>
            </div>
          </div>
        </div>
      </div>

      {/* Post Composer Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/80 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex items-start gap-3">
          <img
            src={CURRENT_USER.avatar}
            alt={CURRENT_USER.name}
            className="w-10 h-10 rounded-full object-cover border border-sky-400/30 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1">
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="O que essa música despertou em você hoje? Compartilhe seus sentimentos..."
              rows={3}
              className="w-full text-sm rounded-xl p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/40 text-slate-900 dark:text-white placeholder:text-slate-400 resize-none"
            />
          </div>
        </div>

        {/* Selected Attached Track preview */}
        {selectedAttachedTrack && (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/60">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={selectedAttachedTrack.coverUrl}
                alt={selectedAttachedTrack.title}
                className="w-9 h-9 rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold uppercase">
                  Faixa Anexada
                </span>
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {selectedAttachedTrack.title} · {selectedAttachedTrack.artist}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedAttachedTrack(null)}
              className="text-xs text-slate-400 hover:text-rose-500 transition-colors p-1"
            >
              Remover
            </button>
          </div>
        )}

        {/* Track Picker Drawer/Toggle */}
        {showTrackPicker && (
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
              Selecione uma faixa para acompanhar sua publicação:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
              {MOCK_TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedAttachedTrack(t);
                    setShowTrackPicker(false);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg text-left hover:bg-white dark:hover:bg-slate-800 transition-colors"
                >
                  <img
                    src={t.coverUrl}
                    alt={t.title}
                    className="w-8 h-8 rounded object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-900 dark:text-white truncate">
                      {t.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{t.artist}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Composer Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTrackPicker(!showTrackPicker)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Music className="w-3.5 h-3.5 text-sky-500" />
              <span>{selectedAttachedTrack ? 'Trocar Faixa' : 'Anexar Música'}</span>
            </button>

            {/* Vibe selection */}
            <select
              value={selectedVibeTag}
              onChange={(e) => setSelectedVibeTag(e.target.value)}
              className="text-xs rounded-lg px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-none focus:outline-none"
            >
              {vibeOptions.map((vibe) => (
                <option key={vibe} value={vibe}>
                  {vibe}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleCreatePost}
            disabled={!newPostContent.trim()}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white disabled:opacity-40 disabled:pointer-events-none shadow-sm shadow-sky-600/30 transition-all flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publicar Sintonia</span>
          </button>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => {
          const isAttachedPlaying =
            isPlaying && post.attachedTrack && currentTrack.id === post.attachedTrack.id;

          return (
            <article
              key={post.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B132B]/60 p-4 sm:p-6 shadow-sm hover:border-sky-400/30 transition-colors space-y-4"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full object-cover border border-sky-400/30 cursor-pointer"
                    referrerPolicy="no-referrer"
                    onClick={() => {
                      if (post.author.id !== CURRENT_USER.id) {
                        onSelectUserForChat(post.author);
                      }
                    }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {post.author.name}
                      </h4>
                      <span className="text-xs text-slate-400">@{post.author.username}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span>{post.createdAt}</span>
                      <span>·</span>
                      <span className="text-sky-600 dark:text-sky-400 font-medium">
                        {post.vibeTag}
                      </span>
                    </div>
                  </div>
                </div>

                {post.resonanceScore && (
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200/50 dark:border-sky-800/50 px-2 py-0.5 rounded-full">
                    <Sparkles className="w-3 h-3" />
                    <span>{post.resonanceScore}% Sintonia</span>
                  </div>
                )}
              </div>

              {/* Post Content */}
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {post.content}
              </p>

              {/* Attached Track Widget with Instant Play */}
              {post.attachedTrack && (
                <div
                  onClick={() => playTrack(post.attachedTrack!)}
                  className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer group ${
                    isAttachedPlaying
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-sky-400/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                      <img
                        src={post.attachedTrack.coverUrl}
                        alt={post.attachedTrack.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Headphones className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold uppercase tracking-wider block">
                        Faixa Compartilhada
                      </span>
                      <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                        {post.attachedTrack.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {post.attachedTrack.artist} · {post.attachedTrack.genre}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 text-white hover:bg-sky-500 transition-colors flex items-center gap-1.5 shrink-0 shadow-sm"
                  >
                    <span>{isAttachedPlaying ? 'Pausar' : 'Ouvir Junto'}</span>
                  </button>
                </div>
              )}

              {/* Interaction Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleToggleLike(post.id)}
                    className={`flex items-center gap-1.5 hover:text-rose-500 transition-colors ${
                      post.hasLiked ? 'text-rose-500 font-semibold' : ''
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${post.hasLiked ? 'fill-rose-500 text-rose-500' : ''}`}
                    />
                    <span>{post.likes}</span>
                  </button>

                  <button
                    onClick={() =>
                      setExpandedComments(prev => ({ ...prev, [post.id]: !prev[post.id] }))
                    }
                    className="flex items-center gap-1.5 hover:text-sky-500 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments.length} Comentários</span>
                  </button>
                </div>

                <div className="relative">
                  <button
                    onClick={() => handleSharePost(post.id, post.attachedTrack?.title)}
                    className="flex items-center gap-1 hover:text-sky-500 transition-colors"
                  >
                    {copiedPostId === post.id ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                    <span>{copiedPostId === post.id ? 'Copiado!' : 'Compartilhar'}</span>
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              {expandedComments[post.id] && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 space-y-3">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex items-start gap-2.5 text-xs">
                      <img
                        src={comment.authorAvatar}
                        alt={comment.authorName}
                        className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 bg-slate-50 dark:bg-slate-900/60 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {comment.authorName}
                          </span>
                          <span className="text-[10px] text-slate-400">{comment.createdAt}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 mt-1">{comment.content}</p>
                      </div>
                    </div>
                  ))}

                  {/* Add comment input */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ''}
                      onChange={(e) =>
                        setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddComment(post.id);
                      }}
                      placeholder="Escreva uma resposta harmoniosa..."
                      className="flex-1 text-xs rounded-xl px-3 py-2 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors"
                    >
                      Enviar
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
