import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <aside
      aria-label="Status de Conexão Offline"
      className="fixed bottom-20 md:bottom-22 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl bg-slate-900/95 text-slate-100 border border-amber-500/40 backdrop-blur-md shadow-2xl flex items-center gap-2.5 text-xs animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-sm w-[90%]"
    >
      <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
        <WifiOff className="w-3.5 h-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white">Você está offline</p>
        <p className="text-[11px] text-slate-300 truncate">
          Músicas em cache e player continuam funcionando normalmente.
        </p>
      </div>
    </aside>
  );
};
