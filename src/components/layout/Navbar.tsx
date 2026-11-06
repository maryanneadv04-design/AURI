import React from 'react';
import { Moon, Sun, Music2, Search, User, LogIn } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { AURI_IMAGES } from '../../data/mockData';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

export type NavTab = 'home' | 'community' | 'messages' | 'playlists' | 'profile';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  unreadMessagesCount: number;
  unreadCommunityCount?: number;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  unreadMessagesCount,
  unreadCommunityCount = 0,
  onOpenSearch,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, openLoginModal } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors border-slate-200/80 bg-white/85 dark:border-slate-800/80 dark:bg-[#070B14]/85">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 h-16">
        {/* Zone 1: Brand Zone */}
        <button
          onClick={() => onTabChange('home')}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg py-1 px-1 -ml-1 transition-transform active:scale-[0.98]"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-sky-400/30 shadow-md shadow-sky-950/20 flex items-center justify-center bg-[#0B1536] shrink-0">
            <img
              src={AURI_IMAGES.logo}
              alt="AURI Logo Oficial"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl font-bold tracking-wider font-display text-slate-900 dark:text-white">
              AURI
            </span>
            <span className="hidden sm:inline-block text-[11px] font-medium tracking-widest uppercase text-sky-600 dark:text-sky-400">
              Music & Soul
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <button
            onClick={() => onTabChange('home')}
            className={`px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'home'
                ? 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
            }`}
          >
            Início
          </button>
          <button
            onClick={() => onTabChange('community')}
            className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'community'
                ? 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
            }`}
          >
            <span>Comunidade</span>
            {unreadCommunityCount > 0 && (
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-400/30 tabular-nums shadow-sm"
                title={`${unreadCommunityCount} novas publicações ou comentários`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                <span>{unreadCommunityCount}</span>
              </span>
            )}
          </button>
          <button
            onClick={() => onTabChange('messages')}
            className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'messages'
                ? 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
            }`}
          >
            <span>Mensagens</span>
            {unreadMessagesCount > 0 && (
              <span
                className="inline-flex items-center justify-center min-w-[18px] h-4.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-sky-600 text-white tabular-nums shadow-sm shadow-sky-600/30"
                title={`${unreadMessagesCount} mensagens não lidas`}
              >
                {unreadMessagesCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onTabChange('playlists')}
            className={`px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'playlists'
                ? 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
            }`}
          >
            Playlists
          </button>
          <button
            onClick={() => onTabChange('profile')}
            className={`px-3 py-1.5 text-xs lg:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'profile'
                ? 'text-sky-600 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
            }`}
          >
            Meu Perfil
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action, Search Magnifying Glass & Theme Switch */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Lupa / Search button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:border-sky-400 dark:hover:border-sky-500/50 transition-colors text-xs font-medium"
            title="Pesquisar músicas, estilos musicais e artistas (Ctrl+K)"
            aria-label="Pesquisar músicas e estilos"
          >
            <Search className="w-4 h-4 text-sky-500" />
            <span className="hidden sm:inline-block">Pesquisar</span>
            <kbd className="hidden lg:inline-block text-[10px] font-mono px-1 py-0.2 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle Button (Light / Dark) */}
          <button
            type="button"
            role="switch"
            aria-checked={theme === 'dark'}
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro (Midnight Blue)'}
            aria-label="Alternar tema claro e escuro"
            className="relative inline-flex items-center h-8.5 rounded-full p-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 bg-slate-200/90 dark:bg-slate-800/90 border border-slate-300/80 dark:border-slate-700/80 cursor-pointer select-none"
          >
            <span className="sr-only">Alternar tema claro e escuro</span>
            {/* Sun Icon (Light Mode Indicator) */}
            <span
              className={`flex items-center justify-center w-6.5 h-6.5 rounded-full transition-all duration-200 ${
                theme === 'light'
                  ? 'bg-white text-amber-500 shadow-sm scale-100'
                  : 'text-slate-400 hover:text-slate-600 scale-90 opacity-60'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </span>
            {/* Moon Icon (Dark Mode Indicator) */}
            <span
              className={`flex items-center justify-center w-6.5 h-6.5 rounded-full transition-all duration-200 ${
                theme === 'dark'
                  ? 'bg-[#0B132B] text-sky-300 shadow-sm border border-sky-400/40 scale-100'
                  : 'text-slate-500 hover:text-slate-700 scale-90 opacity-60'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* PWA Install Button */}
          <PWAInstallButton variant="navbar" />

          {/* Email Login / Account status */}
          <button
            onClick={openLoginModal}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-500/50 transition-colors text-xs font-semibold shrink-0"
            title={isAuthenticated && user.email ? `Conectado como ${user.email} - Clique para gerenciar conta` : 'Entrar com seu e-mail'}
          >
            {isAuthenticated && user.email ? (
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full overflow-hidden border border-sky-400/40 shrink-0">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="hidden xl:inline-block max-w-[90px] truncate text-[11px]">
                  {user.name.split(' ')[0]}
                </span>
              </div>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5 text-sky-500" />
                <span className="hidden sm:inline">Entrar</span>
              </>
            )}
          </button>

          <button
            onClick={() => onTabChange('community')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg text-white bg-sky-600 hover:bg-sky-500 shadow-sm shadow-sky-600/20 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Music2 className="w-3.5 h-3.5" />
            <span>Compartilhar Vibe</span>
          </button>
        </div>
      </div>
    </header>
  );
};
