import { useEffect, useState } from 'react';

interface NotificationProps {
  type: 'achievement' | 'overdue';
  message: string;
  isVisible: boolean;
  onClose: () => void;
  autoClose?: boolean;
  duration?: number;
  isContinuous?: boolean;
}

export const Notification = ({ 
  type, 
  message, 
  isVisible, 
  onClose, 
  autoClose = true, 
  duration = 4000,
  isContinuous = false
}: NotificationProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showShimmer, setShowShimmer] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
      setShowShimmer(true);
      
      // Hide shimmer after animation completes
      const shimmerTimer = setTimeout(() => {
        setShowShimmer(false);
      }, 2000);
      
      if (autoClose && !isContinuous) {
        const timer = setTimeout(() => {
          handleClose();
        }, duration);
        
        return () => {
          clearTimeout(timer);
          clearTimeout(shimmerTimer);
        };
      }
      
      return () => clearTimeout(shimmerTimer);
    }
  }, [isVisible, autoClose, duration]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  if (!isVisible) return null;

  const getNotificationStyles = () => {
    if (type === 'achievement') {
      return {
        background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 25%, #8b5cf6 50%, #f59e0b 75%, #10b981 100%)',
        boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3), 0 0 0 1px rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)'
      };
    } else {
      return {
        background: 'linear-gradient(135deg, #ef4444 0%, #f97316 25%, #eab308 50%, #ef4444 100%)',
        boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3), 0 0 0 1px rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)'
      };
    }
  };

  const getIcon = () => {
    if (type === 'achievement') {
      return (
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex-shrink-0">
          <div className="w-6 h-6 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-xs w-full">
      <div
        className={`transform transition-all duration-300 ease-in-out ${
          isAnimating ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
        style={getNotificationStyles()}
      >
        <div className="p-3 rounded-lg relative overflow-hidden">
          {/* Shimmer effect */}
          {showShimmer && (
            <div 
              className="absolute inset-0 rounded-lg"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                animation: 'shimmer 2s ease-in-out'
              }}
            />
          )}
          
          <div className="relative flex items-start space-x-2">
            {getIcon()}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-xs">
                {type === 'achievement' ? '🎉 Goal Achieved!' : '⚠️ Task Overdue!'}
              </p>
              <p className="text-white text-opacity-90 text-xs mt-1">
                {message}
              </p>
            </div>
            {!isContinuous && (
              <button
                onClick={handleClose}
                className="flex-shrink-0 text-white text-opacity-70 hover:text-opacity-100 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
