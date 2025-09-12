import React, { useState, useMemo } from 'react';
import { useTodo } from '../context/TodoContext';
import AnniversaryModal from './AnniversaryModal';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ isOpen, onClose }) => {
  const { todos } = useTodo();
  const [showAnniversary, setShowAnniversary] = useState(false);

  const analytics = useMemo(() => {
    const now = new Date();
    const mainTodos = todos.filter(todo => !todo.isSubtask);
    
    // Tổng số task
    const totalTasks = mainTodos.length;
    const completedTasks = mainTodos.filter(todo => todo.completed).length;
    
    // Task quá hạn
    const overdueTasks = mainTodos.filter(todo => {
      if (!todo.dueDate || todo.completed) return false;
      return new Date(todo.dueDate) < now;
    }).length;
    
    // Task hoàn thành sớm
    const earlyCompletedTasks = mainTodos.filter(todo => {
      if (!todo.completed || !todo.dueDate || !todo.completedAt) return false;
      return new Date(todo.completedAt) < new Date(todo.dueDate);
    }).length;
    
    // Ngày chăm chỉ (ngày có hoàn thành task)
    const activeDays = new Set();
    mainTodos.forEach(todo => {
      if (todo.completed && todo.completedAt) {
        const date = new Date(todo.completedAt).toDateString();
        activeDays.add(date);
      }
    });
    
    // Streak hiện tại
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateStr = checkDate.toDateString();
      
      if (activeDays.has(dateStr)) {
        tempStreak++;
        if (i === 0) currentStreak = tempStreak;
      } else {
        maxStreak = Math.max(maxStreak, tempStreak);
        tempStreak = 0;
        if (i === 0) currentStreak = 0;
      }
    }
    maxStreak = Math.max(maxStreak, tempStreak);
    
    // Tỷ lệ hoàn thành
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Số ngày sử dụng app
    const daysUsed = activeDays.size;
    
    return {
      totalTasks,
      completedTasks,
      overdueTasks,
      earlyCompletedTasks,
      activeDays: daysUsed,
      currentStreak,
      maxStreak,
      completionRate
    };
  }, [todos]);

  // Tạo heatmap cho 365 ngày gần đây
  const generateHeatmap = () => {
    const heatmapData = [];
    const today = new Date();
    
    // Tìm ngày chủ nhật gần nhất (bắt đầu tuần)
    const startDate = new Date(today);
    const dayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - dayOfWeek - 364 + dayOfWeek);
    
    // Tạo 53 tuần x 7 ngày
    for (let week = 0; week < 53; week++) {
      const weekData = [];
      for (let day = 0; day < 7; day++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + week * 7 + day);
        
        if (date <= today) {
          const dateStr = date.toDateString();
          const tasksOnDate = todos.filter(todo => {
            if (!todo.completed || !todo.completedAt) return false;
            return new Date(todo.completedAt).toDateString() === dateStr;
          }).length;
          
          weekData.push({
            date: dateStr,
            count: tasksOnDate,
            intensity: Math.min(tasksOnDate, 4) // Max 4 levels
          });
        } else {
          weekData.push(null); // Ngày trong tương lai
        }
      }
      heatmapData.push(weekData);
    }
    
    return heatmapData;
  };

  const heatmapData = generateHeatmap();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              <svg className="h-6 w-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Activity Analytics
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{analytics.totalTasks}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
              </div>
              
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{analytics.completedTasks}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
              
              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">{analytics.overdueTasks}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Overdue</div>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{analytics.currentStreak}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Current Streak</div>
              </div>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{analytics.completionRate}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{analytics.earlyCompletedTasks}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Early Completed</div>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="text-lg font-semibold text-gray-900 dark:text-white">{analytics.maxStreak}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Max Streak</div>
              </div>
            </div>

            {/* Activity Heatmap */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Activity in the Year</h3>
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto">
                <div className="flex gap-1 overflow-x-auto">
                  {heatmapData.map((week, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                      {week.map((day, dayIndex) => {
                        if (!day) {
                          return (
                             <div
                               key={dayIndex}
                               className="w-2 h-2 rounded-sm bg-transparent"
                             />
                           );
                        }
                        
                        const intensityColors = [
                          'bg-gray-200 dark:bg-gray-600', // 0 tasks
                          'bg-green-200 dark:bg-green-800', // 1 task
                          'bg-green-300 dark:bg-green-700', // 2 tasks
                          'bg-green-400 dark:bg-green-600', // 3 tasks
                          'bg-green-500 dark:bg-green-500'  // 4+ tasks
                        ];
                        
                        return (
                           <div
                             key={dayIndex}
                             className={`w-2 h-2 rounded-sm ${intensityColors[day.intensity]} transition-colors`}
                             title={`${day.date}: ${day.count} tasks completed`}
                           />
                         );
                      })}
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-2">
                   <div className="flex space-x-1">
                     {[0, 1, 2, 3, 4].map(level => (
                       <div
                         key={level}
                         className={`w-2 h-2 rounded-sm ${
                           level === 0 ? 'bg-gray-200 dark:bg-gray-600' :
                           level === 1 ? 'bg-green-200 dark:bg-green-800' :
                           level === 2 ? 'bg-green-300 dark:bg-green-700' :
                           level === 3 ? 'bg-green-400 dark:bg-green-600' :
                           'bg-green-500 dark:bg-green-500'
                         }`}
                       />
                     ))}
                   </div>
                 </div>
              </div>
            </div>

            {/* Anniversary Button */}
            <div className="text-center">
              <button
                onClick={() => setShowAnniversary(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                🎉 Anniversary
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Anniversary Modal */}
      {showAnniversary && (
        <AnniversaryModal
          isOpen={showAnniversary}
          onClose={() => setShowAnniversary(false)}
          analytics={analytics}
        />
      )}
    </>
  );
};

export default AnalyticsModal;