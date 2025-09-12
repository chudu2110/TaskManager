import React from 'react';

interface CategoryTagProps {
  category: string;
}

const categoryColors: Record<string, string> = {
  coding: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  home: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  work: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  health: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  education: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
};

const categoryIcons: Record<string, string> = {
  coding: '💻',
  home: '🏠',
  work: '🏢',
  health: '💪',
  education: '📚',
};

export const CategoryTag: React.FC<CategoryTagProps> = ({ category }) => {
  const color = categoryColors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300';
  const icon = categoryIcons[category] || '';
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${color}`}>
      {icon && <span className="mr-1">{icon}</span>}
      {category}
    </span>
  );
};