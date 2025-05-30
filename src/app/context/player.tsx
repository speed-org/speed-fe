"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { PlayerType } from "../utils/types";

interface PlayerContextType {
  player: PlayerType | null;
  setPlayer: (player: PlayerType | null) => void;
  updatePlayer: (updates: Partial<PlayerType>) => void;
  clearPlayer: () => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

interface PlayerProviderProps {
  children: ReactNode;
}

export const PlayerProvider = ({ children }: PlayerProviderProps) => {
  const [player, setPlayer] = useState<PlayerType | null>(null);

  const updatePlayer = (updates: Partial<PlayerType>) => {
    if (player) {
      setPlayer({ ...player, ...updates });
    }
  };

  const clearPlayer = () => {
    setPlayer(null);
  };

  const value: PlayerContextType = {
    player,
    setPlayer,
    updatePlayer,
    clearPlayer,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayerContext = (): PlayerContextType => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayerContext must be used within a PlayerProvider");
  }
  return context;
}; 