import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { AudioManager } from './AudioManager';

interface AudioContextType {
  isBgmPlaying: boolean;
  toggleBgm: () => void;
  playHoverSFX: () => void;
  playClickSFX: () => void;
  playTypingSFX: () => void;
  playStoryBGM: () => void;
  playPaperSFX: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioManager = useRef<AudioManager | null>(null);
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);

  useEffect(() => {
    // Initialize AudioManager only once
    if (!audioManager.current) {
      audioManager.current = new AudioManager();
    }
    
    // Cleanup on unmount
    return () => {
      if (audioManager.current) {
        audioManager.current.stopBGM();
      }
    };
  }, []);

  const toggleBgm = useCallback(() => {
    if (audioManager.current) {
      const isPlaying = audioManager.current.toggleBGM();
      setIsBgmPlaying(isPlaying);
    }
  }, []);

  const playHoverSFX = useCallback(() => {
    if (audioManager.current) {
      audioManager.current.playHoverSFX();
    }
  }, []);

  const playClickSFX = useCallback(() => {
    if (audioManager.current) {
      audioManager.current.playClickSFX();
    }
  }, []);

  const playTypingSFX = useCallback(() => {
    if (audioManager.current) {
      audioManager.current.playTypingSFX();
    }
  }, []);

  const playStoryBGM = useCallback(() => {
    if (audioManager.current) {
      audioManager.current.playStoryBGM();
    }
  }, []);

  const playPaperSFX = useCallback(() => {
    if (audioManager.current) {
      audioManager.current.playPaperSFX();
    }
  }, []);

  return (
    <AudioContext.Provider value={{ 
      isBgmPlaying, 
      toggleBgm, 
      playHoverSFX, 
      playClickSFX,
      playTypingSFX,
      playStoryBGM,
      playPaperSFX
    }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
