import React, { useState, useMemo } from 'react';
import { Todo } from '../types';
import { useTodo } from '../context/TodoContext';
import { CategoryTag } from './CategoryTag';
import { PrioritySelector } from './PrioritySelector';
import SubtaskForm from './SubtaskForm';

interface CalendarViewProps {
  todos: Todo[];
}

export const CalendarView = ({ todos }: CalendarViewProps) => {
  const { toggleTodo, updateTodo, deleteTodo } = useTodo();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showSubtaskForm, setShowSubtaskForm] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: '',
    category: ''
  });

  // Get current month and year
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  // Get first day of the month and number of days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  // Month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Day names
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Group todos by date
  const todosByDate = useMemo(() => {
    const grouped: { [key: string]: Todo[] } = {};
    
    // Filter out subtasks and group by due date
    const mainTodos = todos.filter(todo => !todo.isSubtask);
    
    mainTodos.forEach(todo => {
      if (todo.dueDate) {
        const dateKey = new Date(todo.dueDate).toDateString();
        if (!grouped[dateKey]) {
          grouped[dateKey] = [];
        }
        grouped[dateKey].push(todo);
      }
    });
    
    return grouped;
  }, [todos]);

  // Get todos for a specific date
  const getTodosForDate = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const dateKey = date.toDateString();
    return todosByDate[dateKey] || [];
  };

  // Check if date is today
  const isToday = (day: number) => {
    const today = new Date();
    const date = new Date(currentYear, currentMonth, day);
    return date.toDateString() === today.toDateString();
  };

  // Check if date has overdue todos
  const hasOverdueTodos = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (date >= today) return false;
    
    const todosForDate = getTodosForDate(day);
    return todosForDate.some(todo => !todo.completed);
  };

  // Generate calendar days
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayWeekday; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Format date for display
  const formatDateKey = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return date.toDateString();
  };

  // Get selected date todos
  const selectedDateTodos = selectedDate ? (
    todosByDate[selectedDate] || []
  ) : [];

  // Helper functions for editing
  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditForm({
      title: todo.title,
      description: todo.description || '',
      priority: todo.priority || 'medium',
      dueDate: todo.dueDate || '',
      category: todo.category || ''
    });
  };

  const handleSave = () => {
    if (editingId) {
      updateTodo(editingId, editForm);
      setEditingId(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      category: ''
    });
  };

  const toggleRowExpansion = (todoId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(todoId)) {
      newExpanded.delete(todoId);
    } else {
      newExpanded.add(todoId);
    }
    setExpandedRows(newExpanded);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* Calendar Header */}
      <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {monthNames[currentMonth]} {currentYear}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={goToPreviousMonth}
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Previous Month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={goToToday}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Today
            </button>
            <button
              onClick={goToNextMonth}
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Next Month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Calendar Grid */}
        <div className="flex-1 p-6">
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {dayNames.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              if (day === null) {
                return <div key={index} className="h-24"></div>;
              }

              const todosForDay = getTodosForDate(day);
              const isSelectedDate = selectedDate === formatDateKey(day);
              const isTodayDate = isToday(day);
              const hasOverdue = hasOverdueTodos(day);

              return (
                <div
                  key={day}
                  className={`h-24 border border-gray-200 dark:border-gray-600 rounded-lg p-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelectedDate 
                      ? 'bg-blue-100 dark:bg-blue-900 border-blue-500 dark:border-blue-400' 
                      : 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
                  } ${
                    isTodayDate ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''
                  } ${
                    hasOverdue ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700' : ''
                  }`}
                  onClick={() => setSelectedDate(isSelectedDate ? null : formatDateKey(day))}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${
                      isTodayDate 
                        ? 'text-blue-600 dark:text-blue-400 font-bold' 
                        : hasOverdue 
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {day}
                    </span>
                    {todosForDay.length > 0 && (
                      <span className="text-xs bg-blue-600 text-white rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                        {todosForDay.length}
                      </span>
                    )}
                  </div>
                  
                  {/* Todo indicators */}
                  <div className="space-y-1 overflow-hidden">
                    {todosForDay.slice(0, 2).map(todo => (
                      <div
                        key={todo.id}
                        className={`text-xs p-1 rounded truncate ${
                          todo.completed 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 line-through' 
                            : todo.priority === 'high' 
                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            : todo.priority === 'medium'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}
                        title={todo.title}
                      >
                        {todo.title}
                      </div>
                    ))}
                    {todosForDay.length > 2 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                        +{todosForDay.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        {selectedDate && (
          <div className="w-80 border-l border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {new Date(selectedDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </h3>
                <button
                  onClick={() => setSelectedDate(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {selectedDateTodos.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateTodos.map(todo => (
                    <div key={todo.id}>
                      {/* Main Todo Card */}
                      <div
                        className={`p-3 rounded-lg border transition-all duration-200 ${
                          todo.completed 
                            ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700' 
                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:shadow-sm'
                        }`}
                      >
                        {/* Header with checkbox and actions */}
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={todo.completed}
                              onChange={() => toggleTodo(todo.id)}
                              className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            {todo.subtasks && todo.subtasks.length > 0 && (
                              <button
                                onClick={() => toggleRowExpansion(todo.id)}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                              >
                                <svg 
                                  xmlns="http://www.w3.org/2000/svg" 
                                  className={`h-4 w-4 transition-transform duration-200 ${
                                    expandedRows.has(todo.id) ? 'rotate-90' : ''
                                  }`}
                                  fill="none" 
                                  viewBox="0 0 24 24" 
                                  stroke="currentColor"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            )}
                          </div>
                          
                          {/* Action buttons */}
                          <div className="flex items-center space-x-1">
                            {editingId === todo.id ? (
                              <>
                                <button
                                  onClick={handleSave}
                                  className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition-colors p-1"
                                  title="Save"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </button>
                                <button
                                  onClick={handleCancel}
                                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors p-1"
                                  title="Cancel"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleEdit(todo)}
                                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors p-1"
                                  title="Edit"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => setShowSubtaskForm(showSubtaskForm === todo.id ? null : todo.id)}
                                  className="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 transition-colors p-1"
                                  title="Add Subtask"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => deleteTodo(todo.id)}
                                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors p-1"
                                  title="Delete"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Title and Description */}
                        <div className="mb-3">
                          {editingId === todo.id ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={editForm.title}
                                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                              />
                              <textarea
                                value={editForm.description}
                                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                placeholder="Description..."
                                rows={2}
                                className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white resize-none"
                              />
                            </div>
                          ) : (
                            <div>
                              <h4 className={`font-medium text-sm ${
                                todo.completed 
                                  ? 'line-through text-gray-500 dark:text-gray-400' 
                                  : 'text-gray-900 dark:text-white'
                              }`}>
                                {todo.title}
                              </h4>
                              {todo.description && (
                                <p className={`text-xs mt-1 ${
                                  todo.completed 
                                    ? 'line-through text-gray-400 dark:text-gray-500' 
                                    : 'text-gray-600 dark:text-gray-400'
                                }`}>
                                  {todo.description}
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Priority, Due Date, Category */}
                        <div className="space-y-2 mb-2">
                          {/* Priority */}
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Priority:</span>
                            {editingId === todo.id ? (
                              <PrioritySelector
                                value={editForm.priority}
                                onChange={(priority) => setEditForm({ ...editForm, priority })}
                                className="text-xs"
                              />
                            ) : (
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                todo.priority === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                                todo.priority === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              }`}>
                                {todo.priority || 'medium'}
                              </span>
                            )}
                          </div>

                          {/* Due Date */}
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Due:</span>
                            {editingId === todo.id ? (
                              <input
                                type="date"
                                value={editForm.dueDate}
                                onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                                className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                              />
                            ) : (
                              <span className="text-xs text-gray-600 dark:text-gray-400">
                                {formatDate(todo.dueDate)}
                              </span>
                            )}
                          </div>

                          {/* Category */}
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Category:</span>
                            {editingId === todo.id ? (
                              <input
                                type="text"
                                value={editForm.category}
                                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                placeholder="Category"
                                className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                              />
                            ) : (
                              todo.category ? (
                                <CategoryTag category={todo.category} />
                              ) : (
                                <span className="text-xs text-gray-400">-</span>
                              )
                            )}
                          </div>
                        </div>

                        {/* Subtasks count */}
                        {todo.subtasks && todo.subtasks.length > 0 && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {todo.subtasks.filter(st => st.completed).length}/{todo.subtasks.length} subtasks completed
                          </div>
                        )}
                      </div>

                      {/* Expanded Subtasks */}
                      {expandedRows.has(todo.id) && todo.subtasks && todo.subtasks.length > 0 && (
                        <div className="mt-2 ml-4 space-y-2">
                          <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subtasks:</h5>
                          {todo.subtasks.map((subtask) => (
                            <div key={subtask.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 flex items-center space-x-3">
                              <input
                                type="checkbox"
                                checked={subtask.completed}
                                onChange={() => toggleTodo(subtask.id)}
                                className="h-3 w-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <div className="flex-1">
                                <span className={`text-sm ${
                                  subtask.completed 
                                    ? 'line-through text-gray-500 dark:text-gray-400' 
                                    : 'text-gray-700 dark:text-gray-300'
                                }`}>
                                  {subtask.title}
                                </span>
                                {subtask.description && (
                                  <p className={`text-xs mt-1 ${
                                    subtask.completed 
                                      ? 'line-through text-gray-400 dark:text-gray-500' 
                                      : 'text-gray-500 dark:text-gray-400'
                                  }`}>
                                    {subtask.description}
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => deleteTodo(subtask.id)}
                                className="text-gray-400 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400 transition-colors"
                                title="Delete Subtask"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {/* Add Subtask Form */}
                      {showSubtaskForm === todo.id && (
                        <div className="mt-2 ml-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                          <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Add New Subtask</h5>
                          <SubtaskForm 
                             parentId={todo.id} 
                             onCancel={() => setShowSubtaskForm(null)}
                             onSuccess={() => setShowSubtaskForm(null)}
                           />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                  </svg>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    No tasks scheduled for this date
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarView;