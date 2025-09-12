import { useTodo } from '../context/TodoContext';
import { useTodoFilters } from '../hooks/useTodoFilters';
import { TodoItem } from './TodoItem';
import { TableView } from './TableView';
import { CalendarView } from './CalendarView';
import { ViewModeSelector } from './ViewModeSelector';
import AnalyticsIcon from './AnalyticsIcon';
import type { TodoFilter, SortOption } from '../types';
import { NAME_SORT, DUE_DATE_SORT, PRIORITY_SORT, CREATED_AT_SORT } from '../types';

export const TodoList = () => {
  const { todos, filter, setFilter, sortBy, setSortBy, searchTerm, setSearchTerm, viewMode } = useTodo();
  const filteredTodos = useTodoFilters(todos, filter, sortBy, searchTerm);

  const filterOptions: { value: TodoFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: CREATED_AT_SORT, label: 'Date Created' },
    { value: NAME_SORT, label: 'Name' },
    { value: DUE_DATE_SORT, label: 'Due Date' },
    { value: PRIORITY_SORT, label: 'Priority' },
  ];

  return (
    <div>
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center space-x-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 ${filter === option.value ? 'bg-blue-500 text-white shadow-lg' : 'bg-white/60 text-gray-700 hover:bg-white/80 dark:bg-gray-700/50 dark:text-gray-300 dark:hover:bg-gray-600/50 backdrop-blur-sm shadow-md hover:shadow-lg'}`}
            >
              {option.label}
              {option.value !== 'all' && (
                <span className="ml-1 text-xs">
                  ({option.value === 'active' ? todos.filter(t => !t.completed).length : todos.filter(t => t.completed).length})
                </span>
              )}
            </button>
          ))}
          <ViewModeSelector />
          <AnalyticsIcon />
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search tasks..."
              className="input pl-9 w-full md:w-auto bg-white/50 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 backdrop-blur-sm focus:bg-white/80 transition-all duration-200 shadow-md focus:shadow-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 dark:text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</label>
            <select
              className="input py-1 bg-white/50 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white backdrop-blur-sm focus:bg-white/80 transition-all duration-200 shadow-md focus:shadow-lg"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Render based on view mode */}
      {viewMode === 'table' ? (
        <TableView todos={filteredTodos} />
      ) : viewMode === 'calendar' ? (
        <CalendarView todos={filteredTodos} />
      ) : (
        /* Default list view */
        filteredTodos.length > 0 ? (
          <div>
            {filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
            <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm rounded-lg px-4 py-2 shadow-sm">
              {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'} displayed
            </div>
          </div>
        ) : (
          <div className="p-8 text-center bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl shadow-lg">
            <div className="text-gray-400 dark:text-gray-500 mb-2 animate-bounce">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">No tasks found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm
                ? 'No tasks match your search criteria'
                : filter === 'active'
                ? 'You have no active tasks'
                : filter === 'completed'
                ? 'You have no completed tasks'
                : 'Add a new task to get started'}
            </p>
          </div>
        )
      )}
    </div>
  );
};