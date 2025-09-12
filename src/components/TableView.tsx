import React, { useState } from 'react';
import { Todo } from '../types';
import { useTodo } from '../context/TodoContext';
import { CategoryTag } from './CategoryTag';
import { PrioritySelector } from './PrioritySelector';
import { CategorySelector } from './CategorySelector';
import SubtaskForm from './SubtaskForm';

interface TableViewProps {
  todos: Todo[];
}

export const TableView = ({ todos }: TableViewProps) => {
  const { toggleTodo, deleteTodo, editTodo } = useTodo();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    category: ''
  });
  const [showSubtaskForm, setShowSubtaskForm] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id);
    setEditForm({
      title: todo.title,
      description: todo.description || '',
      dueDate: todo.dueDate || '',
      priority: todo.priority || 'medium',
      category: todo.category || ''
    });
  };

  const handleSave = () => {
    if (editingId) {
      editTodo(
        editingId,
        editForm.title,
        editForm.dueDate,
        editForm.priority,
        editForm.category,
        editForm.description
      );
      setEditingId(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({ title: '', description: '', dueDate: '', priority: 'medium', category: '' });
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

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  // Filter out subtasks from main todos
  const mainTodos = todos.filter(todo => !todo.isSubtask);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {mainTodos.map((todo) => (
          <div key={todo.id} className="relative">
            {/* Main Todo Card */}
            <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border-l-4 transition-all duration-200 hover:shadow-xl transform hover:-translate-y-1 ${
              todo.priority === 'high' ? 'border-red-500' :
              todo.priority === 'medium' ? 'border-yellow-500' :
              'border-green-500'
            } ${
              todo.completed ? 'opacity-70' : ''
            }`}>
              {/* Header with checkbox and actions */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1"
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
                    <h3 className={`font-semibold text-lg mb-1 ${
                      todo.completed 
                        ? 'line-through text-gray-500 dark:text-gray-400' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {todo.title}
                    </h3>
                    {todo.description && (
                      <p className={`text-sm ${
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
              <div className="space-y-2 mb-3">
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

              {/* Status */}
              <div className="flex justify-center">
                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                  todo.completed 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}>
                  {todo.completed ? 'Completed' : 'Active'}
                </span>
              </div>
            </div>

            {/* Expanded Subtasks */}
            {expandedRows.has(todo.id) && todo.subtasks && todo.subtasks.length > 0 && (
              <div className="mt-2 ml-4 space-y-2">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subtasks:</h4>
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
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Add New Subtask</h4>
                <SubtaskForm 
                  parentId={todo.id} 
                  onCancel={() => setShowSubtaskForm(null)}
                />
              </div>
            )}
          </div>
        ))}
      
      {mainTodos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No tasks to display</p>
        </div>
      )}
    </div>
  );
};

export default TableView;