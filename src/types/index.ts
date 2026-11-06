export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number; // in seconds
  genre: string;
  year: number;
  lyrics?: string[];
  musicalVibe: string;
  notesFreq?: number[]; // Audio synthesizer frequencies for harmonious playback
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  creatorName: string;
  creatorAvatar: string;
  trackCount: number;
  tracks: Track[];
  isPublic: boolean;
  affinityTag: string;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bannerUrl?: string;
  bio: string;
  currentVibe: string;
  nowPlaying?: Track;
  topGenres: string[];
  topArtists: string[];
  musicalAffinity: number; // percentage match with current user (e.g. 96%)
  playlists: Playlist[];
  followersCount: number;
  followingCount: number;
  statusText?: string;
  email?: string;
}

export interface PostComment {
  id: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Post {
  id: string;
  author: UserProfile;
  content: string;
  attachedTrack?: Track;
  attachedPlaylist?: Playlist;
  vibeTag: string;
  likes: number;
  hasLiked?: boolean;
  comments: PostComment[];
  createdAt: string;
  resonanceScore?: number; // Sintonia da comunidade
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  sharedTrack?: Track;
  isSelf: boolean;
}

export interface ChatGroup {
  id: string;
  name: string;
  description: string;
  avatar: string;
  membersCount: number;
  genreFocus: string;
  currentNowPlayingTrack?: Track;
  recentMessages: ChatMessage[];
  unreadCount?: number;
}

export interface MusicalStyle {
  id: string;
  name: string;
  description: string;
  colorGradient: string;
  vibe: string;
  popularArtists: string[];
  trackCount: number;
}

export interface ArtistAlbum {
  id: string;
  title: string;
  year: number;
  coverUrl: string;
  trackCount: number;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  bannerUrl: string;
  bio: string;
  origin: string;
  genres: string[];
  monthlyListeners: number;
  followersCount: number;
  isFollowed?: boolean;
  topTracks: Track[];
  albums: ArtistAlbum[];
  musicalAffinity: number;
  commonListeners?: string[];
}


