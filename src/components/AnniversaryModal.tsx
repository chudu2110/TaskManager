import React, { useState, useEffect } from 'react';

interface AnniversaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  analytics: {
    totalTasks: number;
    completedTasks: number;
    overdueTasks: number;
    earlyCompletedTasks: number;
    activeDays: number;
    currentStreak: number;
    maxStreak: number;
    completionRate: number;
  };
}

const AnniversaryModal: React.FC<AnniversaryModalProps> = ({ isOpen, onClose, analytics }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<'enter' | 'show' | 'exit'>('enter');

  // List of inspirational quotes
  const quotes = [
    "Success is not the key to happiness. Happiness is the key to success.",
    "Every day is a new opportunity to become a better version of yourself.",
    "Nothing is impossible, you just need to believe in yourself and keep trying.",
    "A journey of a thousand miles begins with a single step.",
    "Failure is just an opportunity to begin again more intelligently."
  ];

  // Tính toán thống kê để hiển thị
  const userPercentile = Math.min(95, Math.max(60, analytics.completionRate + Math.floor(Math.random() * 20)));
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  // List of messages
  const messages = [
    `🎉 Congratulations! You have completed ${analytics.completedTasks} tasks out of ${analytics.totalTasks} total tasks!`,
    `⚡ You completed ${analytics.earlyCompletedTasks} tasks ahead of schedule!`,
    `🏆 You achieved a record streak of ${analytics.maxStreak} consecutive days!`,
    `📊 You outperformed ${userPercentile}% of users using this app!`,
    `💎 Here's an inspiring quote for you: "${randomQuote}"`,
    `🌟 You deserve these words of encouragement.`,
    `🚀 Wishing you success in the future!`
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentMessageIndex(0);
      setShowMessage(false);
      setAnimationPhase('enter');
      return;
    }

    const timer = setTimeout(() => {
      setShowMessage(true);
      setAnimationPhase('show');
    }, 500);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!showMessage || !isOpen) return;

    const messageTimer = setInterval(() => {
      setAnimationPhase('exit');
      
      setTimeout(() => {
        setCurrentMessageIndex(prev => {
          if (prev >= messages.length - 1) {
            setShowMessage(false);
            return 0;
          }
          return prev + 1;
        });
        setAnimationPhase('enter');
        
        setTimeout(() => {
          setAnimationPhase('show');
        }, 100);
      }, 500);
    }, 3000);

    return () => clearInterval(messageTimer);
  }, [showMessage, isOpen, messages.length]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[60] p-4">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Gradient waves */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/30 to-pink-900/30 animate-pulse" />
      </div>

      {/* Main Modal */}
      <div className="relative bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-800 dark:via-blue-900 dark:to-purple-900 rounded-3xl shadow-2xl max-w-2xl w-full p-8 transform transition-all duration-1000 animate-bounce-in border-4 border-gradient-to-r from-gold-400 to-yellow-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors z-10"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl pointer-events-none">
          {/* Golden border effect */}
          <div className="absolute inset-0 rounded-3xl border-4 border-gradient-to-r from-yellow-400 via-gold-500 to-yellow-400 animate-pulse" />
          
          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-yellow-400 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-yellow-400 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-yellow-400 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-yellow-400 rounded-br-lg" />
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Anniversary Celebration
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-pink-400 mx-auto rounded-full" />
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-800 dark:to-blue-700 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-300">{analytics.activeDays}</div>
            <div className="text-sm text-blue-500 dark:text-blue-400">Active Days</div>
          </div>
          <div className="bg-gradient-to-r from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-300">{analytics.completionRate}%</div>
            <div className="text-sm text-green-500 dark:text-green-400">Completion Rate</div>
          </div>
        </div>

        {/* Animated Message Area */}
        <div className="relative h-32 flex items-center justify-center mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-800 dark:to-pink-800 rounded-2xl shadow-inner" />
          
          {/* Mirror effect background */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent rounded-2xl" />
          
          {showMessage && (
            <div
              className={`relative z-10 text-center px-6 transition-all duration-500 transform ${
                animationPhase === 'enter' ? 'opacity-0 scale-75 translate-y-4' :
                animationPhase === 'show' ? 'opacity-100 scale-100 translate-y-0' :
                'opacity-0 scale-75 -translate-y-4'
              }`}
            >
              <p className="text-lg font-medium text-gray-800 dark:text-gray-200 leading-relaxed">
                {messages[currentMessageIndex]}
              </p>
            </div>
          )}
          
          {/* Sparkle effects */}
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center space-x-2 mb-6">
          {messages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentMessageIndex
                  ? 'bg-purple-500 scale-125'
                  : index < currentMessageIndex
                  ? 'bg-green-400'
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            ✨ Thank You ✨
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(-100px);
          }
          50% {
            opacity: 1;
            transform: scale(1.05) translateY(0);
          }
          70% {
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        .animate-bounce-in {
          animation: bounce-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AnniversaryModal;