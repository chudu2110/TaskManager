import { useState } from 'react';
import { useTodo } from '../context/TodoContext';
import { CategorySelector } from './CategorySelector';
import { PrioritySelector } from './PrioritySelector';

export const TodoForm = () => {
  const { addTodo } = useTodo();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      addTodo(
        title,
        dueDate || undefined,
        priority,
        selectedCategories.length > 0 ? selectedCategories.join(',') : undefined,
        description || undefined
      );
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setSelectedCategories([]);
      setIsExpanded(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isExpanded && title.trim()) {
      e.preventDefault();
      addTodo(title);
      setTitle('');
    }
  };

  return (
    <div className="mb-6 bg-white/70 dark:bg-gray-800/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-white/20 dark:border-gray-600 transition-all duration-200 hover:shadow-xl">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center">
          <input
            type="text"
            placeholder="Add a new task..."
            className="input flex-grow mr-2 bg-white/50 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 backdrop-blur-sm focus:bg-white/80 transition-all duration-200"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsExpanded(true)}
          />
          {!isExpanded && (
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!title.trim()}
            >
              Add
            </button>
          )}
          {!isExpanded && (
            <button
              type="button"
              className="ml-2 text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-white"
              onClick={() => setIsExpanded(true)}
              aria-label="Show more options"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>

        {isExpanded && (
          <div className="mt-3 space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea
                className="input w-full bg-white/50 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 backdrop-blur-sm focus:bg-white/80 transition-all duration-200 resize-none"
                rows={3}
                placeholder="Describe what needs to be done..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                <input
                  type="date"
                  className="input w-full bg-white/50 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white backdrop-blur-sm focus:bg-white/80 transition-all duration-200"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
                <PrioritySelector
                  value={priority}
                  onChange={setPriority}
                  className="w-full"
                />
              </div>
              <div className="md:col-span-3">
                <CategorySelector 
                  selectedCategories={selectedCategories}
                  onChange={setSelectedCategories}
                  maxSelections={3}
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                className="btn bg-gray-200/80 hover:bg-gray-300/80 text-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white backdrop-blur-sm shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={() => setIsExpanded(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                disabled={!title.trim()}
              >
                Add Task
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};