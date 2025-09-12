import { useEffect } from 'react';
import { useTodo } from '../context/TodoContext';

export const useOverdueChecker = () => {
  const { todos, addNotification, overdueNotificationInterval } = useTodo();

  useEffect(() => {
    const checkOverdueTasks = () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      todos.forEach(todo => {
        if (todo.dueDate && !todo.completed) {
          const dueDate = new Date(todo.dueDate);
          dueDate.setHours(0, 0, 0, 0);
          
          if (dueDate < today) {
            // Check if we already showed notification for this task today
            const lastNotificationKey = `overdue_${todo.id}_${today.toDateString()}`;
            const lastNotification = localStorage.getItem(lastNotificationKey);
            // Check if task was ever completed (to prevent re-showing notification)
            const wasCompletedKey = `completed_${todo.id}`;
            const wasCompleted = localStorage.getItem(wasCompletedKey);
            
            // For tasks that were previously completed and then unchecked,
            // we need to clear the wasCompleted flag to allow notifications again
            if (wasCompleted && !todo.completed) {
              localStorage.removeItem(wasCompletedKey);
            }
            
            if (!lastNotification && !localStorage.getItem(wasCompletedKey)) {
              addNotification('overdue', `"${todo.title}" is overdue! Please complete it soon.`);
              localStorage.setItem(lastNotificationKey, 'true');
            }
          }
        }
      });
    };

    // Check immediately
    checkOverdueTasks();

    // Check based on user settings (convert minutes to milliseconds)
    const interval = setInterval(checkOverdueTasks, overdueNotificationInterval * 60 * 1000);

    return () => clearInterval(interval);
  }, [todos, addNotification, overdueNotificationInterval]);
};
