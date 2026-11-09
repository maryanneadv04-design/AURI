
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { CURRENT_USER } from '../data/mockData';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginWithEmail: (email: string, name?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const STORAGE_KEY = 'auri_user_auth';

const createGuestUser = (): UserProfile => ({
  ...CURRENT_USER,
  id: 'guest',
  name: 'Visitante Musical',
  username: 'visitante',
  bio: '',
  currentVibe: '',
  topGenres: [],
  topArtists: [],
  musicalAffinity: 0,
  playlists: [],
  followersCount: 0,
  followingCount: 0,
  statusText: 'Visitante',
  email: '',
  nowPlaying: undefined,
  bannerUrl: undefined,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...createGuestUser(), ...JSON.parse(saved) };
      }
    } catch {}
    return createGuestUser();
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return !!JSON.parse(saved).email;
      }
    } catch {}
    return false;
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Não foi possível salvar o perfil:', error);
    }
  }, [user]);

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const loginWithEmail = async (email: string, name?: string): Promise<boolean> => {
    const formattedEmail = email.trim();
    const username = formattedEmail.split('@')[0] || 'ouvinte';
    const displayName =
      name?.trim() ||
      username.charAt(0).toUpperCase() + username.slice(1);

    const updatedUser: UserProfile = {
      ...createGuestUser(),
      id: `local-${username}`,
      name: displayName,
      username: username.replace(/[^a-zA-Z0-9_.]/g, ''),
      email: formattedEmail,
      statusText: 'Conectado via e-mail',
    };

    setUser(updatedUser);
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(createGuestUser());
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        loginWithEmail,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

