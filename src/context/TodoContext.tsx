import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, TodoContextType, TodoFilter, SortOption, NotificationData, ViewMode } from '../types';
import { CREATED_AT_SORT } from '../types';

const TodoContext = createContext<TodoContextType | undefined>(undefined);

interface TodoProviderProps {
  children: ReactNode;
}

export const TodoProvider = ({ children }: TodoProviderProps) => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>(CREATED_AT_SORT);
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    return savedDarkMode ? JSON.parse(savedDarkMode) : false;
  });
  const [overdueNotificationInterval, setOverdueNotificationInterval] = useState<number>(() => {
    const savedInterval = localStorage.getItem('overdueNotificationInterval');
    return savedInterval ? JSON.parse(savedInterval) : 60; // Default 1 hour
  });
  const [isContinuousMode, setIsContinuousMode] = useState<boolean>(() => {
    const savedContinuousMode = localStorage.getItem('continuousMode');
    return savedContinuousMode ? JSON.parse(savedContinuousMode) : false;
  });
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    const savedViewMode = localStorage.getItem('viewMode');
    return savedViewMode ? JSON.parse(savedViewMode) as ViewMode : 'list';
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('overdueNotificationInterval', JSON.stringify(overdueNotificationInterval));
  }, [overdueNotificationInterval]);

  useEffect(() => {
    localStorage.setItem('continuousMode', JSON.stringify(isContinuousMode));
  }, [isContinuousMode]);

  useEffect(() => {
    localStorage.setItem('viewMode', JSON.stringify(viewMode));
  }, [viewMode]);

  const addTodo = (title: string, dueDate?: string, priority?: 'low' | 'medium' | 'high', category?: string, description?: string) => {
    const newTodo: Todo = {
      id: uuidv4(),
      title,
      completed: false,
      dueDate,
      priority,
      category,
      description,
      createdAt: new Date().toISOString(),
    };
    setTodos([...todos, newTodo]);
  };

  const addSubtask = (parentId: string, title: string, options?: {
    description?: string;
  }) => {
    const newSubtask: Todo = {
      id: uuidv4(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      description: options?.description,
      isSubtask: true
    };
    
    setTodos(
      todos.map((todo) =>
        todo.id === parentId
          ? { ...todo, subtasks: [...(todo.subtasks || []), newSubtask] }
          : todo
      )
    );
  };

  const addNotification = (type: 'achievement' | 'overdue', message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification: NotificationData = {
      id,
      type,
      message,
      timestamp: Date.now()
    };
    setNotifications(prev => [...prev, newNotification]);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const toggleContinuousMode = () => {
    setIsContinuousMode(prev => !prev);
  };

  const toggleTodo = (id: string) => {
    // First check if it's a main todo
    const mainTodo = todos.find(t => t.id === id);
    if (mainTodo) {
      const wasCompleted = mainTodo.completed;
      const now = new Date().toISOString();
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { 
            ...todo, 
            completed: !todo.completed,
            completedAt: !todo.completed ? now : undefined
          } : todo
        )
      );
      
      // Show achievement notification when completing a task
      if (!wasCompleted) {
        addNotification('achievement', `Great job! You completed "${mainTodo.title}"`);
        // Mark task as completed in localStorage to prevent overdue notifications
        localStorage.setItem(`completed_${id}`, 'true');
      } else {
        // Remove completed status when unchecking task
        localStorage.removeItem(`completed_${id}`);
        // Also remove today's notification flag to allow immediate re-notification
        const today = new Date();
        localStorage.removeItem(`overdue_${id}_${today.toDateString()}`);
      }
      return;
    }
    
    // If not found in main todos, check subtasks
    const parentTodo = todos.find(todo => 
      todo.subtasks && todo.subtasks.some(subtask => subtask.id === id)
    );
    
    if (parentTodo) {
      const subtask = parentTodo.subtasks?.find(s => s.id === id);
      if (subtask) {
        const wasCompleted = subtask.completed;
        const now = new Date().toISOString();
        setTodos(
          todos.map((todo) =>
            todo.id === parentTodo.id
              ? {
                  ...todo,
                  subtasks: todo.subtasks?.map(s =>
                    s.id === id ? { 
                      ...s, 
                      completed: !s.completed,
                      completedAt: !s.completed ? now : undefined
                    } : s
                  )
                }
              : todo
          )
        );
        
        // Show achievement notification when completing a subtask
        if (!wasCompleted) {
          addNotification('achievement', `Great job! You completed subtask "${subtask.title}"`);
          localStorage.setItem(`completed_${id}`, 'true');
        } else {
          localStorage.removeItem(`completed_${id}`);
          const today = new Date();
          localStorage.removeItem(`overdue_${id}_${today.toDateString()}`);
        }
      }
    }
  };

  const deleteTodo = (id: string) => {
    // Check if it's a subtask first
    const parentTodo = todos.find(todo => 
      todo.subtasks && todo.subtasks.some(subtask => subtask.id === id)
    );
    
    if (parentTodo) {
      // It's a subtask, remove it from parent's subtasks array
      setTodos(
        todos.map((todo) =>
          todo.id === parentTodo.id
            ? { ...todo, subtasks: todo.subtasks?.filter(subtask => subtask.id !== id) }
            : todo
        )
      );
    } else {
      // It's a main todo, remove it entirely
      setTodos(todos.filter((todo) => todo.id !== id));
    }
    
    // Clean up localStorage when deleting task
    localStorage.removeItem(`completed_${id}`);
    // Also clean up any overdue notification keys for this task
    const today = new Date();
    localStorage.removeItem(`overdue_${id}_${today.toDateString()}`);
  };

  const editTodo = (id: string, title: string, dueDate?: string, priority?: 'low' | 'medium' | 'high', category?: string, description?: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, title, dueDate, priority, category, description }
          : todo
      )
    );
  };

  const openSettingsModal = () => setIsSettingsModalOpen(true);
  const closeSettingsModal = () => setIsSettingsModalOpen(false);

  const handleSetViewMode = (newViewMode: ViewMode) => {
    setViewMode(newViewMode);
  };

  const value = {
    todos,
    filter,
    sortBy,
    searchTerm,
    notifications,
    isDarkMode,
    overdueNotificationInterval,
    isContinuousMode,
    isSettingsModalOpen,
    viewMode,
    addTodo,
    addSubtask,
    toggleTodo,
    deleteTodo,
    editTodo,
    setFilter,
    setSortBy,
    setSearchTerm,
    addNotification,
    removeNotification,
    toggleDarkMode,
    setOverdueNotificationInterval,
    toggleContinuousMode,
    openSettingsModal,
    closeSettingsModal,
    setViewMode: handleSetViewMode,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodo = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};