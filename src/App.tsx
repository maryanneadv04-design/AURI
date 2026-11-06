import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AudioProvider } from './context/AudioContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar, NavTab } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { FloatingPlayer } from './components/player/FloatingPlayer';
import { ExpandedPlayerModal } from './components/player/ExpandedPlayerModal';
import { SearchModal } from './components/search/SearchModal';
import { ArtistDetailModal } from './components/artist/ArtistDetailModal';
import { LoginModal } from './components/auth/LoginModal';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { HomeView } from './components/home/HomeView';
import { CommunityView } from './components/community/CommunityView';
import { MessagesView } from './components/messages/MessagesView';
import { PlaylistsView } from './components/playlists/PlaylistsView';
import { ProfileView } from './components/profile/ProfileView';
import { UserProfile, Artist } from './types';
import { MOCK_USERS, getArtistByNameOrId } from './data/mockData';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedChatUser, setSelectedChatUser] = useState<UserProfile | null>(MOCK_USERS[0]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [unreadMessagesCount, setUnreadMessagesCount] = useState<number>(2);
  const [unreadCommunityCount, setUnreadCommunityCount] = useState<number>(3);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [isArtistModalOpen, setIsArtistModalOpen] = useState(false);

  const handleTabChange = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab === 'messages') {
      setUnreadMessagesCount(0);
    }
    if (tab === 'community') {
      setUnreadCommunityCount(0);
    }
  };

  const handleSelectUserForChat = (user: UserProfile) => {
    setSelectedChatUser(user);
    handleTabChange('messages');
  };

  const handleOpenSearch = (query?: string) => {
    setSearchInitialQuery(query || '');
    setIsSearchOpen(true);
  };

  const handleOpenArtist = (artistNameOrId: string | Artist) => {
    if (typeof artistNameOrId === 'string') {
      const resolved = getArtistByNameOrId(artistNameOrId);
      setSelectedArtist(resolved);
    } else {
      setSelectedArtist(artistNameOrId);
    }
    setIsArtistModalOpen(true);
  };

  // Global keyboard shortcut: Cmd+K / Ctrl+K opens search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#070B14] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar Navigation with Lupa and Activity Badges */}
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        unreadMessagesCount={unreadMessagesCount}
        unreadCommunityCount={unreadCommunityCount}
        onOpenSearch={() => handleOpenSearch()}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={handleTabChange}
            onSelectUserForChat={handleSelectUserForChat}
            onOpenSearch={handleOpenSearch}
            onOpenArtist={handleOpenArtist}
          />
        )}

        {activeTab === 'community' && (
          <CommunityView onSelectUserForChat={handleSelectUserForChat} />
        )}

        {activeTab === 'messages' && (
          <MessagesView initialSelectedUser={selectedChatUser} />
        )}

        {activeTab === 'playlists' && (
          <PlaylistsView onOpenCreatePlaylist={() => handleTabChange('playlists')} />
        )}

        {activeTab === 'profile' && (
          <ProfileView onOpenCreatePlaylist={() => handleTabChange('playlists')} />
        )}
      </main>

      {/* Floating Audio Player dock */}
      <FloatingPlayer onOpenArtist={handleOpenArtist} />

      {/* Full-screen Expanded Player with live soundwaves & lyrics */}
      <ExpandedPlayerModal onOpenArtist={handleOpenArtist} />

      {/* Detailed Artist View Modal */}
      <ArtistDetailModal
        artist={selectedArtist}
        isOpen={isArtistModalOpen}
        onClose={() => setIsArtistModalOpen(false)}
      />

      {/* Universal Search Modal (Lupa) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        initialQuery={searchInitialQuery}
        onSelectArtist={handleOpenArtist}
      />

      {/* Email Login & Account Modal */}
      <LoginModal />

      {/* PWA Offline Connection Indicator */}
      <OfflineIndicator />

      {/* Mobile Bottom Navigation with Activity Badges */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        unreadMessagesCount={unreadMessagesCount}
        unreadCommunityCount={unreadCommunityCount}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AudioProvider>
          <AppContent />
        </AudioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
