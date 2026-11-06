import React, { useState } from 'react';
import { Download, Smartphone, CheckCircle } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { PWAInstallModal } from './PWAInstallModal';

interface PWAInstallButtonProps {
  variant?: 'navbar' | 'banner' | 'profile';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  const { isInstallable, isInstalled, canPromptDirectly, isIOS, promptInstall } = usePWAInstall();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = async () => {
    if (canPromptDirectly) {
      const outcome = await promptInstall();
      if (outcome === 'manual') {
        setIsModalOpen(true);
      }
    } else {
      setIsModalOpen(true);
    }
  };

  // If already installed in standalone mode
  if (isInstalled) {
    if (variant === 'profile') {
      return (
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-medium">
          <CheckCircle className="w-3.5 h-3.5" />
          <span>AURI Instalado</span>
        </div>
      );
    }
    return null;
  }

  return (
    <>
      {variant === 'navbar' && (
        <button
          onClick={handleClick}
          title="Instalar AURI no celular"
          aria-label="Instalar AURI"
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-300 transition-all text-xs font-semibold active:scale-95 shrink-0 ${className}`}
        >
          <Smartphone className="w-3.5 h-3.5 text-sky-500" />
          <span className="hidden sm:inline">Instalar AURI</span>
        </button>
      )}

      {variant === 'banner' && (
        <div
          onClick={handleClick}
          className={`group flex items-center justify-between p-4 rounded-2xl border border-sky-400/30 bg-gradient-to-r from-sky-950/40 via-[#0B1536]/80 to-[#070B14] hover:border-sky-400/60 cursor-pointer shadow-lg shadow-sky-950/20 transition-all ${className}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-105 transition-transform">
              <Download className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  Instalar AURI
                </h4>
                <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  PWA
                </span>
              </div>
              <p className="text-xs text-slate-300 truncate">
                Acesse em tela cheia com ícone oficial e reprodução offline
              </p>
            </div>
          </div>

          <button
            type="button"
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md transition-all shrink-0 ml-3"
          >
            Instalar
          </button>
        </div>
      )}

      {variant === 'profile' && (
        <button
          onClick={handleClick}
          className={`px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-600 dark:text-sky-300 flex items-center gap-2 transition-colors ${className}`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar AURI</span>
        </button>
      )}

      <PWAInstallModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onInstallDirect={promptInstall}
        canPromptDirectly={canPromptDirectly}
        isIOS={isIOS}
      />
    </>
  );
};
