import React, { useEffect, useState } from 'react';
import { useTodo } from '../context/TodoContext';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
}

export const StarryBackground: React.FC = () => {
  const { isDarkMode } = useTodo();
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate random stars
    const generateStars = () => {
      const newStars: Star[] = [];
      const starCount = 150;
      
      for (let i = 0; i < starCount; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 3 + 1
        });
      }
      
      setStars(newStars);
    };

    generateStars();
  }, []);

  if (!isDarkMode) {
    return null;
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep space gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900 opacity-90" />
      
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.twinkleSpeed}s`,
            animationDelay: `${Math.random() * 2}s`,
            boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.5)`
          }}
        />
      ))}
      
      {/* Shooting stars */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" 
           style={{ animationDuration: '4s', animationDelay: '2s' }} />
      <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white rounded-full animate-ping" 
           style={{ animationDuration: '6s', animationDelay: '4s' }} />
      <div className="absolute top-1/2 left-3/4 w-1 h-1 bg-white rounded-full animate-ping" 
           style={{ animationDuration: '5s', animationDelay: '1s' }} />
    </div>
  );
};