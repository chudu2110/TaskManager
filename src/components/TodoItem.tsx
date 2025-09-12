import React, { useState } from 'react';
import { Todo } from '../types';
import { useTodo } from '../context/TodoContext';
import { CategoryTag } from './CategoryTag';
import { PrioritySelector } from './PrioritySelector';
import { CategorySelector } from './CategorySelector';
import SubtaskForm from './SubtaskForm';

interface TodoItemProps {
  todo: Todo;
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  const { toggleTodo, deleteTodo, editTodo, addSubtask } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);
  const [editedDescription, setEditedDescription] = useState(todo.description || '');
  const [showSubtasks, setShowSubtasks] = useState(false);
  const [showAddSubtask, setShowAddSubtask] = useState(false);
  const [editedDueDate, setEditedDueDate] = useState(todo.dueDate || '');
  const [editedPriority, setEditedPriority] = useState(todo.priority || 'medium');
  const [editedCategories, setEditedCategories] = useState<string[]>(todo.category ? todo.category.split(',') : []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedTitle.trim()) {
      editTodo(
        todo.id,
        editedTitle,
        editedDueDate || undefined,
        editedPriority as 'low' | 'medium' | 'high' || undefined,
        editedCategories.length > 0 ? editedCategories.join(',') : undefined,
        editedDescription || undefined
      );
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedTitle(todo.title);
    setEditedDescription(todo.description || '');
    setEditedDueDate(todo.dueDate || '');
    setEditedPriority(todo.priority || 'medium');
    setEditedCategories(todo.category ? todo.category.split(',') : []);
    setIsEditing(false);
  };

  const getPriorityColor = (priority?: 'low' | 'medium' | 'high') => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-300';
    }
  };

  const getPriorityDotColor = (priority?: 'low' | 'medium' | 'high') => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-orange-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today && !todo.completed;
  };

  return (
    <div className={`p-4 mb-3 border rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl transform hover:scale-[1.02] ${todo.completed ? 'bg-gray-50/80 dark:bg-gray-800/30' : 'bg-white/70 dark:bg-gray-800/50'} border-white/30 dark:border-gray-600 backdrop-blur-md`}>
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            className="input w-full bg-white/60 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 backdrop-blur-sm focus:bg-white/90 transition-all duration-200"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            placeholder="Task title"
          />
          <textarea
            className="input w-full bg-white/60 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white dark:placeholder-gray-300 backdrop-blur-sm focus:bg-white/90 transition-all duration-200 resize-none"
            rows={3}
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            placeholder="Task description..."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
              <input
                type="date"
                className="input w-full bg-white/60 dark:bg-gray-700/50 border-gray-200/50 dark:border-gray-600 dark:text-white backdrop-blur-sm focus:bg-white/90 transition-all duration-200"
                value={editedDueDate}
                onChange={(e) => setEditedDueDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
              <PrioritySelector
                value={editedPriority as 'low' | 'medium' | 'high'}
                onChange={setEditedPriority}
                className="w-full"
              />
            </div>
            <div className="md:col-span-3">
              <CategorySelector
                selectedCategories={editedCategories}
                onChange={setEditedCategories}
                maxSelections={3}
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <button onClick={handleCancel} className="btn bg-gray-200/80 hover:bg-gray-300/80 text-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 dark:text-white backdrop-blur-sm shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Cancel
            </button>
            <button onClick={handleSave} className="btn btn-primary shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              Save
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <div>
                <h3 className={`text-lg font-medium ${todo.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  {todo.title}
                </h3>
                {todo.description && (
                  <p className={`text-sm mt-1 ${todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                    {todo.description}
                  </p>
                )}
                <div className="mt-1 flex flex-wrap gap-2">
                  {todo.category && todo.category.split(',').map((cat) => (
                    <CategoryTag key={cat} category={cat} />
                  ))}
                  {todo.dueDate && (
                    <span className={`text-sm ${isOverdue(todo.dueDate) ? 'text-red-600 dark:text-red-400 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>
                      Due: {formatDate(todo.dueDate)}
                      {isOverdue(todo.dueDate) && ' (Overdue)'}
                    </span>
                  )}
                  {todo.priority && (
                    <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(todo.priority)} flex items-center`}>
                      <div className={`w-2 h-2 rounded-full ${getPriorityDotColor(todo.priority)} mr-1`}></div>
                      {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                    </span>
                  )}
                </div>
              </div>
              {/* Subtasks */}
               {showSubtasks && todo.subtasks && todo.subtasks.length > 0 && (
                 <div className="mt-3 ml-8">
                   <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subtasks:</h4>
                   <div className="space-y-1">
                     {todo.subtasks.map((subtask) => (
                       <div key={subtask.id} className="flex items-center space-x-2">
                         <input
                           type="checkbox"
                           checked={subtask.completed}
                           onChange={() => toggleTodo(subtask.id)}
                           className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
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
                           className="text-gray-400 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400 transition-all duration-200 hover:scale-110"
                           aria-label="Delete Subtask"
                         >
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                           </svg>
                         </button>
                       </div>
                     ))}
                   </div>
                 </div>
                )}
                
                {/* Add Subtask Form */}
                {showAddSubtask && (
                  <div className="mt-3 ml-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Add New Subtask</h4>
                    <SubtaskForm 
                      parentId={todo.id} 
                      onCancel={() => setShowAddSubtask(false)}
                      onSuccess={() => setShowAddSubtask(false)}
                    />
                  </div>
                )}
              </div>
              <div className="flex space-x-2">
              {todo.subtasks && todo.subtasks.length > 0 && (
                <button
                  onClick={() => setShowSubtasks(!showSubtasks)}
                  className="text-gray-400 hover:text-blue-500 dark:text-gray-300 dark:hover:text-blue-400 transition-all duration-200 hover:scale-110"
                  aria-label={showSubtasks ? "Hide Subtasks" : "Show Subtasks"}
                  title={showSubtasks ? "Hide Subtasks" : "Show Subtasks"}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-200 ${showSubtasks ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
              <button
                onClick={() => setShowAddSubtask(!showAddSubtask)}
                className="text-gray-400 hover:text-green-500 dark:text-gray-300 dark:hover:text-green-400 transition-all duration-200 hover:scale-110"
                aria-label="Add Subtask"
                title="Add Subtask"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={handleEdit}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-300 dark:hover:text-white transition-all duration-200 hover:scale-110"
                aria-label="Edit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-400 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400 transition-all duration-200 hover:scale-110"
                aria-label="Delete"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};