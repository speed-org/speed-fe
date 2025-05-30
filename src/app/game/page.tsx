"use client";

import { useState } from 'react';
import { usePlayerContext } from '../context/player';

const GameMainScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { player } = usePlayerContext();

  const handlePlayClick = async () => {
    setIsLoading(true);
    
    // Add your game start logic here
    console.log('Starting game for player:', player?.name);
    
    // Simulate loading time
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to actual game or start game logic
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Game title */}
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider">
          <span className="bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
            SPEED
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light">
          The Ultimate Racing Experience
        </p>

        {/* Player welcome message */}
        {player && (
          <div className="mb-8">
            <p className="text-lg text-gray-200">
              Welcome back, <span className="text-yellow-400 font-semibold">{player.name}</span>!
            </p>
          </div>
        )}

        {/* Big Play Button */}
        <button
          onClick={handlePlayClick}
          disabled={isLoading}
          className="group relative inline-flex items-center justify-center px-12 py-6 text-2xl font-bold text-white bg-gradient-to-r from-red-500 to-pink-600 rounded-full shadow-2xl hover:from-red-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {/* Button glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Button content */}
          <div className="relative flex items-center space-x-3">
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Starting...</span>
              </>
            ) : (
              <>
                <svg 
                  className="w-8 h-8" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span>PLAY</span>
              </>
            )}
          </div>
        </button>

        {/* Secondary buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 text-lg font-semibold text-white bg-gray-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all duration-300 backdrop-blur-sm">
            Settings
          </button>
          <button className="px-6 py-3 text-lg font-semibold text-white bg-gray-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all duration-300 backdrop-blur-sm">
            Leaderboard
          </button>
          <button className="px-6 py-3 text-lg font-semibold text-white bg-gray-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all duration-300 backdrop-blur-sm">
            Profile
          </button>
        </div>
      </div>

      {/* Bottom stats or info */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-gray-400 text-sm">
        <div>
          {player ? `Player: ${player.email}` : 'Not logged in'}
        </div>
        <div>
          Version 1.0.0
        </div>
      </div>
    </div>
  );
};

export default GameMainScreen; 