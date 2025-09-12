import { useMemo } from 'react';
import type { Todo, TodoFilter, SortOption } from '../types';
import { NAME_SORT, DUE_DATE_SORT, PRIORITY_SORT, CREATED_AT_SORT } from '../types';

export const useTodoFilters = (
  todos: Todo[],
  filter: TodoFilter,
  sortBy: SortOption,
  searchTerm: string
) => {
  return useMemo(() => {
    // Filter todos
    let filteredTodos = todos.filter((todo) => {
      // Filter by status
      if (filter === 'active' && todo.completed) return false;
      if (filter === 'completed' && !todo.completed) return false;

      // Filter by search term
      if (searchTerm && !todo.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      return true;
    });

    // Sort todos
    filteredTodos.sort((a, b) => {
      // First, sort by completion status (completed tasks go to bottom)
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }

      // Then apply the selected sort option
      switch (sortBy) {
        case NAME_SORT:
          return a.title.localeCompare(b.title);
        case DUE_DATE_SORT:
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        case PRIORITY_SORT:
          const priorityOrder = { high: 0, medium: 1, low: 2, undefined: 3 };
          const aPriority = a.priority || 'undefined';
          const bPriority = b.priority || 'undefined';
          return priorityOrder[aPriority as keyof typeof priorityOrder] - 
                 priorityOrder[bPriority as keyof typeof priorityOrder];
        case CREATED_AT_SORT:
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filteredTodos;
  }, [todos, filter, sortBy, searchTerm]);
};