import React, { useState } from 'react';
import {
  Send,
  Music,
  Users,
  Search,
  CheckCheck,
  Sparkles,
} from 'lucide-react';
import { ChatGroup, ChatMessage, UserProfile, Track } from '../../types';
import {
  MOCK_GROUPS,
  MOCK_USERS,
  MOCK_PRIVATE_CHATS,
  CURRENT_USER,
  MOCK_TRACKS,
} from '../../data/mockData';
import { useAudio } from '../../context/AudioContext';

interface MessagesViewProps {
  initialSelectedUser?: UserProfile | null;
}

export const MessagesView: React.FC<MessagesViewProps> = ({ initialSelectedUser }) => {
  const { playTrack, currentTrack, isPlaying } = useAudio();

  const [activeTab, setActiveTab] = useState<'direct' | 'groups'>('direct');
  const [selectedUser, setSelectedUser] = useState<UserProfile>(
    initialSelectedUser || MOCK_USERS[0]
  );
  const [selectedGroup, setSelectedGroup] = useState<ChatGroup>(MOCK_GROUPS[0]);
  const [privateChats, setPrivateChats] = useState<Record<string, ChatMessage[]>>(MOCK_PRIVATE_CHATS);
  const [groups, setGroups] = useState<ChatGroup[]>(MOCK_GROUPS);
  const [inputText, setInputText] = useState('');
  const [showAttachTrackModal, setShowAttachTrackModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentDirectMessages = privateChats[selectedUser.id] || [];

  const handleSendMessage = (attachedTrack?: Track) => {
    if (!inputText.trim() && !attachedTrack) return;

    const messageText = inputText.trim();
    setInputText('');
    setShowAttachTrackModal(false);

    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

    if (activeTab === 'direct') {
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        senderId: CURRENT_USER.id,
        senderName: CURRENT_USER.name,
        senderAvatar: CURRENT_USER.avatar,
        text: messageText,
        timestamp: timeStr,
        sharedTrack: attachedTrack,
        isSelf: true,
      };

      setPrivateChats(prev => ({
        ...prev,
        [selectedUser.id]: [...(prev[selectedUser.id] || []), newMsg],
      }));

      // Simulated musical response from the friend
      setTimeout(() => {
        const replies = [
          `Essa melodia combinou perfeitamente com a noite! Obrigado por partilhar ❤️`,
          `Nossa, ouvi aqui no fone agora! Que atmosfera linda. Temos uma sintonia incrível!`,
          `Adicionei na minha playlist noturna na mesma hora! Valeu a indicação.`,
        ];
        const autoReply: ChatMessage = {
          id: `reply-${Date.now()}`,
          senderId: selectedUser.id,
          senderName: selectedUser.name,
          senderAvatar: selectedUser.avatar,
          text: replies[Math.floor(Math.random() * replies.length)],
          timestamp: `${now.getHours()}:${(now.getMinutes() + 1).toString().padStart(2, '0')}`,
          isSelf: false,
        };
        setPrivateChats(prev => ({
          ...prev,
          [selectedUser.id]: [...(prev[selectedUser.id] || []), autoReply],
        }));
      }, 1400);
    } else {
      // Group message
      const newGroupMsg: ChatMessage = {
        id: `gmsg-${Date.now()}`,
        senderId: CURRENT_USER.id,
        senderName: CURRENT_USER.name,
        senderAvatar: CURRENT_USER.avatar,
        text: messageText,
        timestamp: timeStr,
        sharedTrack: attachedTrack,
        isSelf: true,
      };

      setGroups(prev =>
        prev.map(g => {
          if (g.id === selectedGroup.id) {
            return {
              ...g,
              recentMessages: [...g.recentMessages, newGroupMsg],
            };
          }
          return g;
        })
      );
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] min-h-[580px] max-h-[850px] rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14] shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 pb-24 md:pb-0">
      {/* Left Sidebar: Conversations & Groups list */}
      <div className="md:col-span-5 lg:col-span-4 border-r border-slate-200 dark:border-slate-800/80 flex flex-col bg-slate-50/70 dark:bg-[#0B132B]/40">
        {/* Search & Tabs */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center gap-1 p-1 bg-slate-200/60 dark:bg-slate-900/80 rounded-xl">
            <button
              onClick={() => setActiveTab('direct')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                activeTab === 'direct'
                  ? 'bg-white dark:bg-sky-950 text-slate-900 dark:text-sky-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <span>Privadas (DMs)</span>
            </button>
            <button
              onClick={() => setActiveTab('groups')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
                activeTab === 'groups'
                  ? 'bg-white dark:bg-sky-950 text-slate-900 dark:text-sky-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Grupos & Clubes</span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar amigos ou clubes..."
              className="w-full text-xs rounded-xl pl-9 pr-3 py-2 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {activeTab === 'direct' ? (
            MOCK_USERS.filter(u =>
              u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              u.username.toLowerCase().includes(searchQuery.toLowerCase())
            ).map((user) => {
              const isSelected = selectedUser.id === user.id;
              const userMessages = privateChats[user.id] || [];
              const lastMsg = userMessages[userMessages.length - 1];

              return (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-sky-50 dark:bg-sky-950/60 border border-sky-300/40 dark:border-sky-500/30'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-11 h-11 rounded-full object-cover border border-sky-400/30"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 -right-1 px-1 py-0.2 rounded-full bg-sky-500 text-white text-[8px] font-bold">
                      {user.musicalAffinity}%
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {user.name}
                      </h4>
                      <span className="text-[10px] text-slate-400">
                        {lastMsg?.timestamp || 'Hoje'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {lastMsg ? (
                        lastMsg.sharedTrack ? (
                          <span className="text-sky-600 dark:text-sky-400 font-medium">
                            🎵 Compartilhou "{lastMsg.sharedTrack.title}"
                          </span>
                        ) : (
                          lastMsg.text
                        )
                      ) : (
                        user.currentVibe
                      )}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            groups.filter(g =>
              g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              g.genreFocus.toLowerCase().includes(searchQuery.toLowerCase())
            ).map((group) => {
              const isSelected = selectedGroup.id === group.id;
              const lastMsg = group.recentMessages[group.recentMessages.length - 1];

              return (
                <div
                  key={group.id}
                  onClick={() => setSelectedGroup(group)}
                  className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-sky-50 dark:bg-sky-950/60 border border-sky-300/40 dark:border-sky-500/30'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-slate-900 border border-sky-400/30">
                    <img
                      src={group.avatar}
                      alt={group.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {group.name}
                      </h4>
                      <span className="text-[10px] text-slate-400">{group.membersCount} mem.</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {lastMsg?.senderName}: {lastMsg?.text || 'Música compartilhada'}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right: Active Chat View */}
      <div className="md:col-span-7 lg:col-span-8 flex flex-col h-full bg-white dark:bg-[#070B14]">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={activeTab === 'direct' ? selectedUser.avatar : selectedGroup.avatar}
              alt="Avatar"
              className={`w-10 h-10 object-cover ${
                activeTab === 'direct' ? 'rounded-full' : 'rounded-xl'
              } border border-sky-400/30`}
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeTab === 'direct' ? selectedUser.name : selectedGroup.name}
                </h3>
                {activeTab === 'direct' ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-600 dark:text-sky-300 bg-sky-50 dark:bg-sky-950 px-2 py-0.5 rounded-full border border-sky-400/30">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>{selectedUser.musicalAffinity}% Sintonia</span>
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400">
                    {selectedGroup.genreFocus}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {activeTab === 'direct'
                  ? selectedUser.currentVibe
                  : `${selectedGroup.membersCount} participantes ouvindo juntos`}
              </p>
            </div>
          </div>

          {/* Quick now playing widget for group or friend */}
          {activeTab === 'direct' && selectedUser.nowPlaying && (
            <button
              onClick={() => playTrack(selectedUser.nowPlaying!)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-sky-500 transition-colors"
            >
              <Music className="w-3.5 h-3.5 text-sky-500" />
              <span>Ouvindo: {selectedUser.nowPlaying.title}</span>
            </button>
          )}
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {(activeTab === 'direct'
            ? currentDirectMessages
            : selectedGroup.recentMessages
          ).map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2.5 ${msg.isSelf ? 'justify-end' : 'justify-start'}`}
            >
              {!msg.isSelf && (
                <img
                  src={msg.senderAvatar}
                  alt={msg.senderName}
                  className="w-7 h-7 rounded-full object-cover shrink-0 mb-1"
                  referrerPolicy="no-referrer"
                />
              )}

              <div
                className={`max-w-[85%] sm:max-w-md rounded-2xl p-3.5 shadow-sm space-y-2 ${
                  msg.isSelf
                    ? 'bg-sky-600 text-white rounded-br-none'
                    : 'bg-slate-100 dark:bg-[#0B132B] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-bl-none'
                }`}
              >
                {!msg.isSelf && activeTab === 'groups' && (
                  <p className="text-[10px] font-bold text-sky-400">{msg.senderName}</p>
                )}

                {msg.text && <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>}

                {/* Shared Music Card in Chat */}
                {msg.sharedTrack && (
                  <div
                    onClick={() => playTrack(msg.sharedTrack!)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl cursor-pointer transition-colors ${
                      msg.isSelf
                        ? 'bg-white/15 hover:bg-white/20'
                        : 'bg-white dark:bg-slate-900/80 hover:border-sky-400 border border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <img
                      src={msg.sharedTrack.coverUrl}
                      alt={msg.sharedTrack.title}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold truncate">
                        {msg.sharedTrack.title}
                      </p>
                      <p
                        className={`text-[10px] truncate ${
                          msg.isSelf ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {msg.sharedTrack.artist} · {msg.sharedTrack.genre}
                      </p>
                    </div>
                    <div className="p-1.5 rounded-full bg-sky-500 text-white shrink-0">
                      <Music className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}

                <div
                  className={`flex items-center justify-end gap-1 text-[10px] ${
                    msg.isSelf ? 'text-sky-200' : 'text-slate-400'
                  }`}
                >
                  <span>{msg.timestamp}</span>
                  {msg.isSelf && <CheckCheck className="w-3 h-3 text-sky-200" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Track Attachment Modal */}
        {showAttachTrackModal && (
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>Selecione uma faixa para enviar no chat:</span>
              <button
                onClick={() => setShowAttachTrackModal(false)}
                className="text-slate-400 hover:text-rose-500"
              >
                Cancelar
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
              {MOCK_TRACKS.map((t) => (
                <div
                  key={t.id}
                  onClick={() => handleSendMessage(t)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 hover:border-sky-500 cursor-pointer transition-colors"
                >
                  <img
                    src={t.coverUrl}
                    alt={t.title}
                    className="w-8 h-8 rounded object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {t.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{t.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chat Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14] flex items-center gap-2">
          <button
            onClick={() => setShowAttachTrackModal(!showAttachTrackModal)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-500 transition-colors shrink-0"
            title="Compartilhar música no chat"
          >
            <Music className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder={
              activeTab === 'direct'
                ? `Enviar mensagem para ${selectedUser.name}...`
                : `Conversar no ${selectedGroup.name}...`
            }
            className="flex-1 text-xs sm:text-sm rounded-xl px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-sky-500 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />

          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white disabled:opacity-40 disabled:pointer-events-none transition-all shrink-0 shadow-md shadow-sky-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
