export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
  priority?: 'low' | 'medium' | 'high';
  category?: string;
  createdAt: string;
  completedAt?: string;
  description?: string;
  subtasks?: Todo[];
  isSubtask?: boolean;
}

export type TodoFilter = 'all' | 'active' | 'completed';

export type ViewMode = 'list' | 'table' | 'calendar';

// Define sort options as simple string literals
export type SortOption = 'name' | 'dueDate' | 'priority' | 'createdAt';

// Constants for sort options
export const NAME_SORT: SortOption = 'name';
export const DUE_DATE_SORT: SortOption = 'dueDate';
export const PRIORITY_SORT: SortOption = 'priority';
export const CREATED_AT_SORT: SortOption = 'createdAt';

export interface NotificationData {
  id: string;
  type: 'achievement' | 'overdue';
  message: string;
  timestamp: number;
}

export interface TodoContextType {
  todos: Todo[];
  filter: TodoFilter;
  sortBy: SortOption;
  searchTerm: string;
  notifications: NotificationData[];
  isDarkMode: boolean;
  overdueNotificationInterval: number;
  isContinuousMode: boolean;
  isSettingsModalOpen: boolean;
  viewMode: ViewMode;
  addTodo: (title: string, dueDate?: string, priority?: 'low' | 'medium' | 'high', category?: string, description?: string) => void;
  addSubtask: (parentId: string, title: string, options?: {
    description?: string;
  }) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, title: string, dueDate?: string, priority?: 'low' | 'medium' | 'high', category?: string, description?: string) => void;
  setFilter: (filter: TodoFilter) => void;
  setSortBy: (sortBy: SortOption) => void;
  setSearchTerm: (searchTerm: string) => void;
  addNotification: (type: 'achievement' | 'overdue', message: string) => void;
  removeNotification: (id: string) => void;
  toggleDarkMode: () => void;
  setOverdueNotificationInterval: (interval: number) => void;
  toggleContinuousMode: () => void;
  openSettingsModal: () => void;
  closeSettingsModal: () => void;
  setViewMode: (viewMode: ViewMode) => void;
}