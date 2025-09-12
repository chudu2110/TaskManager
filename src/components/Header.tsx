import { useTodo } from '../context/TodoContext';
import { SettingsIcon } from './SettingsIcon';
import { QuotesDisplay } from './QuotesDisplay';

export const Header = () => {
  const { todos } = useTodo();
  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="mb-8 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20 dark:border-gray-600">
      <div className="flex items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white pb-2 leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Task Manager</h1>
        <QuotesDisplay />
      </div>
      <div className="flex items-center justify-between">
        <p className="text-gray-600 dark:text-gray-300 font-medium">
          {totalCount > 0 ? (
            <>
              {completedCount} of {totalCount} tasks complete ({percentComplete}%)
            </>
          ) : (
            'No tasks yet. Add one to get started!'
          )}
        </p>
        {totalCount > 0 && (
          <div className="flex items-center">
            <div className="w-64 h-4 bg-gray-200/60 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner backdrop-blur-sm border border-white/30">
              <div
                className="h-full rounded-full relative overflow-hidden"
                style={{ 
                  width: `${percentComplete}%`,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 25%, #06b6d4 50%, #8b5cf6 75%, #3b82f6 100%)',
                  boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.3), 0 1px 3px rgba(0,0,0,0.2)',
                  position: 'relative'
                }}
              >
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                    animation: 'shimmer 2s infinite'
                  }}
                />
              </div>
            </div>
            <SettingsIcon />
          </div>
        )}
      </div>
    </header>
  );
};