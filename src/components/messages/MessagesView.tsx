
import React, { useState } from 'react';
import { MessageCircle, Users, Sparkles, Music } from 'lucide-react';

interface MessagesViewProps {
  initialSelectedUser?: any;
}

export const MessagesView: React.FC<MessagesViewProps> = () => {
  const [activeTab, setActiveTab] = useState<'direct' | 'groups'>('direct');

  return (
    <div className="h-[calc(100vh-12rem)] min-h-[580px] max-h-[850px] rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#070B14] shadow-xl overflow-hidden flex flex-col pb-24 md:pb-0">

      <div className="p-5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0B132B]/40">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-sky-500" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Conversas AURI
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/60 dark:bg-slate-900/80 rounded-xl">
          <button
            onClick={() => setActiveTab('direct')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'direct'
                ? 'bg-white dark:bg-sky-950 text-slate-900 dark:text-sky-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            Privadas
          </button>

          <button
            onClick={() => setActiveTab('groups')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'groups'
                ? 'bg-white dark:bg-sky-950 text-slate-900 dark:text-sky-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Users className="w-4 h-4" />
            Grupos & Clubes
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <div className="w-20 h-20 rounded-3xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/60 flex items-center justify-center mb-5">
          {activeTab === 'direct' ? (
            <MessageCircle className="w-9 h-9 text-sky-500" />
          ) : (
            <Users className="w-9 h-9 text-sky-500" />
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
          {activeTab === 'direct'
            ? 'Suas conversas começam aqui'
            : 'Seu espaço de conexão'}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
          {activeTab === 'direct'
            ? 'Quando você tiver conexões na AURI, suas conversas aparecerão aqui.'
            : 'Quando você participar de grupos musicais, eles aparecerão neste espaço.'}
        </p>

        <div className="flex items-center gap-2 mt-6 text-xs text-sky-600 dark:text-sky-400">
          <Music className="w-4 h-4" />
          <span>Mais que música, conexão.</span>
        </div>
      </div>
    </div>
  );
};

