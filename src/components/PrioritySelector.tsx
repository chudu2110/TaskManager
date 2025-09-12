import { useState, useRef, useEffect } from 'react';

interface PrioritySelectorProps {
  value: 'low' | 'medium' | 'high';
  onChange: (priority: 'low' | 'medium' | 'high') => void;
  className?: string;
}

const priorityOptions = [
  {
    value: 'low' as const,
    label: 'Low Priority',
    color: 'bg-green-500',
    dotColor: 'bg-green-500'
  },
  {
    value: 'medium' as const,
    label: 'Medium Priority',
    color: 'bg-orange-500',
    dotColor: 'bg-orange-500'
  },
  {
    value: 'high' as const,
    label: 'High Priority',
    color: 'bg-red-500',
    dotColor: 'bg-red-500'
  }
];

export const PrioritySelector = ({ value, onChange, className = '' }: PrioritySelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = priorityOptions.find(option => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className="w-full px-3 py-2 text-left bg-white dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full ${selectedOption?.dotColor} mr-3`}></div>
          <span className="text-gray-900 dark:text-gray-100">{selectedOption?.label}</span>
          <svg
            className={`ml-auto h-5 w-5 text-gray-400 dark:text-gray-300 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800/90 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg backdrop-blur-sm">
          {priorityOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`w-full px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-700/50 transition-colors duration-200 ${
                value === option.value ? 'bg-purple-100 dark:bg-purple-900/30' : ''
              }`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              <div className="flex items-center">
                {value === option.value && (
                  <svg
                    className="w-4 h-4 text-purple-600 dark:text-purple-400 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                <div className={`w-3 h-3 rounded-full ${option.dotColor} mr-3`}></div>
                <span className="text-gray-900 dark:text-gray-100">{option.label}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
