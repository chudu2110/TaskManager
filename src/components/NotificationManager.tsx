import { useTodo } from '../context/TodoContext';
import { Notification } from './Notification';

export const NotificationManager = () => {
  const { notifications, removeNotification, isContinuousMode } = useTodo();

  return (
    <>
      {notifications.map((notification, index) => (
        <Notification
          key={notification.id}
          type={notification.type}
          message={notification.message}
          isVisible={true}
          onClose={() => removeNotification(notification.id)}
          autoClose={true}
          duration={4000}
          isContinuous={notification.type === 'overdue' && isContinuousMode}
        />
      ))}
    </>
  );
};
