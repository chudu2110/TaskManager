import { useState, useEffect } from 'react';

const quotes = [
  "Time is the most valuable thing we have - use it wisely",
  "Every task completed is a step towards your dreams",
  "Don't wait for tomorrow, start today",
  "Small steps daily lead to big changes yearly",
  "Your future self will thank you for what you do today",
  "Progress, not perfection, is the goal",
  "Time spent planning saves time in execution",
  "A task begun is half done",
  "Focus on what matters most",
  "Make every moment count",
  "Productivity is never an accident",
  "The best time to start was yesterday, the next best time is now"
];

export const QuotesDisplay = () => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
        setIsVisible(true);
      }, 500); // Fade out duration
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ml-4 flex-1 max-w-md">
      <p 
        className={`text-sm italic text-gray-600 dark:text-gray-400 transition-opacity duration-500 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        "{quotes[currentQuoteIndex]}"
      </p>
    </div>
  );
};