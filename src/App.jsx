import { useState, useEffect } from 'react'
import './App.css'

// Mixed approach: Using Context for todos but useState for filters
// This inconsistency can spark discussion about unified state management
import { TodoProvider, useTodos } from './context/TodoContext'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import StatsPanel from './components/StatsPanel'

function App() {
  // Using useState for theme - could be in Context too for consistency
  const [theme, setTheme] = useState('light')
  const [showStats, setShowStats] = useState(true)

  useEffect(() => {
    // Mixed persistence: Only saving theme, not todos
    // This inconsistency can be discussed
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <TodoProvider>
      <div className={`app ${theme}`} style={{ minHeight: '100vh' }}>
        <header className="header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>My Todo App</h1>
            <button 
              onClick={toggleTheme}
              className="theme-toggle"
              style={{ 
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: theme === 'light' ? '#333' : '#fff',
                color: theme === 'light' ? '#fff' : '#333'
              }}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </div>
        </header>

        <main className="main-content">
          <div className="todo-container">
            <TodoForm />
            <FilterBar />
            <TodoList />
          </div>
          
          {showStats && (
            <StatsPanel onClose={() => setShowStats(false)} />
          )}
        </main>
      </div>
    </TodoProvider>
  )
}

export default App
