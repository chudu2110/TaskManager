import { useState } from 'react';

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface CategorySelectorProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
  maxSelections?: number;
}

export const CategorySelector = ({
  selectedCategories = [],
  onChange,
  maxSelections = 3
}: CategorySelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Predefined categories with icons and colors
  const favoriteCategories: Category[] = [
    { id: 'coding', name: 'Coding', icon: '💻', color: 'bg-purple-400 dark:bg-purple-600/50' },
  ];

  const otherCategories: Category[] = [
    { id: 'home', name: 'Home', icon: '🏠', color: 'bg-green-400 dark:bg-green-600/50' },
    { id: 'work', name: 'Work', icon: '🏢', color: 'bg-blue-400 dark:bg-blue-600/50' },
    { id: 'health', name: 'Health/Fitness', icon: '💪', color: 'bg-yellow-300 dark:bg-yellow-600/50' },
    { id: 'education', name: 'Education', icon: '📚', color: 'bg-orange-400 dark:bg-orange-600/50' },
  ];

  const toggleCategory = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onChange(selectedCategories.filter(id => id !== categoryId));
    } else {
      if (selectedCategories.length < maxSelections) {
        onChange([...selectedCategories, categoryId]);
      }
    }
  };

  const renderCategory = (category: Category) => {
    const isSelected = selectedCategories.includes(category.id);
    return (
      <div
        key={category.id}
        className={`${category.color} rounded-lg p-3 flex items-center cursor-pointer transition-all ${isSelected ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''}`}
        onClick={() => toggleCategory(category.id)}
      >
        <span className="mr-2 text-xl">{category.icon}</span>
        <span className="font-medium text-white dark:text-gray-100">{category.name}</span>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Select Categories (max {maxSelections})</label>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Selected: {selectedCategories.length ? selectedCategories.map(id => {
            const allCats = [...favoriteCategories, ...otherCategories];
            const cat = allCats.find(c => c.id === id);
            return cat?.name;
          }).join(', ') : 'none'}
        </span>
      </div>

      <div className="space-y-3">
        {favoriteCategories.length > 0 && (
          <>
            <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400">⭐ Favorite Categories</h3>
            <div className="space-y-2">
              {favoriteCategories.map(renderCategory)}
            </div>
          </>
        )}

        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-300">Other Categories</h3>
        <div className="space-y-2">
          {otherCategories.map(renderCategory)}
        </div>
      </div>
    </div>
  );
};