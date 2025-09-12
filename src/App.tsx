import './App.css'
import { TodoProvider } from './context/TodoContext'
import { Header } from './components/Header'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { NotificationManager } from './components/NotificationManager'
import { SettingsModal } from './components/SettingsModal'
import { StarryBackground } from './components/StarryBackground'
import { LightBackground } from './components/LightBackground'
import { useOverdueChecker } from './hooks/useOverdueChecker'

const AppContent = () => {
  useOverdueChecker();
  
  return (
    <div className="min-h-screen bg-transparent dark:bg-transparent transition-colors duration-200 relative">
      <StarryBackground />
      <LightBackground />
      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <Header />
        <div className="space-y-6">
          <TodoForm />
          <TodoList />
        </div>
      </div>
      <footer className="text-center py-4 text-gray-500 dark:text-gray-300 relative z-10">
        <p>@Chu Du2110 owned this</p>
      </footer>
      <NotificationManager />
      <SettingsModal />
    </div>
  );
};

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  )
}

export default App
