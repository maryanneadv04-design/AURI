import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import { Track } from '../types';
import { MOCK_TRACKS } from '../data/mockData';
import { auriAudio } from '../utils/audioPlayer';

interface AudioContextType {
  currentTrack: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  queue: Track[];
  isShuffle: boolean;
  isRepeat: boolean;
  isExpandedPlayerOpen: boolean;
  likedTrackIds: string[];
  visualizerBars: number[];
  recentlyPlayed: Track[];
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  seekTo: (timeInSeconds: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  toggleLikeTrack: (trackId: string) => void;
  setIsExpandedPlayerOpen: (open: boolean) => void;
  addToQueue: (track: Track) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<Track>(MOCK_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(MOCK_TRACKS[0].duration);
  const [volume, setVolumeState] = useState<number>(0.75);
  const [queue, setQueue] = useState<Track[]>(MOCK_TRACKS);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [isExpandedPlayerOpen, setIsExpandedPlayerOpen] = useState<boolean>(false);
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>(['track-1', 'track-2']);
  const [visualizerBars, setVisualizerBars] = useState<number[]>(Array(16).fill(10));
  const [recentlyPlayed, setRecentlyPlayed] = useState<Track[]>(() => MOCK_TRACKS.slice(0, 5));

  const animFrameRef = useRef<number | null>(null);

  // Playback timer & visualizer loop
  useEffect(() => {
    let interval: number | null = null;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            if (isRepeat) return 0;
            // auto next
            nextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      const updateBars = () => {
        const bars = auriAudio.getVisualizerData();
        setVisualizerBars(bars);
        animFrameRef.current = requestAnimationFrame(updateBars);
      };
      animFrameRef.current = requestAnimationFrame(updateBars);
    } else {
      setVisualizerBars(Array(16).fill(8));
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    }

    return () => {
      if (interval) clearInterval(interval);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, duration, isRepeat]);

  const playTrack = useCallback((track: Track) => {
    setCurrentTrack(track);
    setDuration(track.duration);
    setCurrentTime(0);
    setIsPlaying(true);
    setRecentlyPlayed(prev => {
      const filtered = prev.filter(t => t.id !== track.id);
      return [track, ...filtered].slice(0, 5);
    });
    auriAudio.startTrackSynthesizer(track.notesFreq || [220, 277.18, 329.63, 440]);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      auriAudio.stopSynthesizer();
    } else {
      setIsPlaying(true);
      auriAudio.startTrackSynthesizer(currentTrack.notesFreq || [220, 277.18, 329.63, 440]);
    }
  }, [isPlaying, currentTrack]);

  const seekTo = useCallback((timeInSeconds: number) => {
    setCurrentTime(Math.max(0, Math.min(duration, timeInSeconds)));
  }, [duration]);

  const nextTrack = useCallback(() => {
    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    let nextIndex = 0;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }
    const next = queue[nextIndex] || queue[0];
    playTrack(next);
  }, [queue, currentTrack, isShuffle, playTrack]);

  const prevTrack = useCallback(() => {
    if (currentTime > 4) {
      setCurrentTime(0);
      return;
    }
    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    const prev = queue[prevIndex] || queue[0];
    playTrack(prev);
  }, [currentTime, queue, currentTrack, playTrack]);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    auriAudio.setVolume(vol);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle(prev => !prev);
  }, []);

  const toggleRepeat = useCallback(() => {
    setIsRepeat(prev => !prev);
  }, []);

  const toggleLikeTrack = useCallback((trackId: string) => {
    setLikedTrackIds(prev =>
      prev.includes(trackId) ? prev.filter(id => id !== trackId) : [...prev, trackId]
    );
  }, []);

  const addToQueue = useCallback((track: Track) => {
    setQueue(prev => {
      if (prev.some(t => t.id === track.id)) return prev;
      return [...prev, track];
    });
  }, []);

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        queue,
        isShuffle,
        isRepeat,
        isExpandedPlayerOpen,
        likedTrackIds,
        visualizerBars,
        recentlyPlayed,
        playTrack,
        togglePlay,
        seekTo,
        nextTrack,
        prevTrack,
        setVolume,
        toggleShuffle,
        toggleRepeat,
        toggleLikeTrack,
        setIsExpandedPlayerOpen,
        addToQueue,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
};
