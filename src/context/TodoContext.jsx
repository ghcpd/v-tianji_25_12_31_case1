import { createContext, useContext, useState, useEffect } from 'react'

const TodoContext = createContext()

export function TodoProvider({ children }) {
  // Using Context API for todos - but filters are in component state
  // This mixed approach can spark discussion
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)

  // Loading todos from localStorage on mount
  // Discussion point: Should this be in a custom hook?
  useEffect(() => {
    setLoading(true)
    try {
      const savedTodos = localStorage.getItem('todos')
      if (savedTodos) {
        setTodos(JSON.parse(savedTodos))
      }
    } catch (error) {
      console.error('Failed to load todos:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  // Saving to localStorage on every change
  // Discussion: Is this efficient? Should we debounce?
  useEffect(() => {
    if (todos.length > 0 || localStorage.getItem('todos')) {
      localStorage.setItem('todos', JSON.stringify(todos))
    }
  }, [todos])

  const addTodo = (text) => {
    if (!text.trim()) return
    
    const newTodo = {
      id: Date.now(), // Discussion: Is Date.now() a good ID strategy?
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium' // Default priority
    }
    
    setTodos(prev => [...prev, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const updateTodo = (id, updates) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, ...updates } : todo
      )
    )
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed))
  }

  // Discussion: Should these computed values be memoized?
  const completedCount = todos.filter(t => t.completed).length
  const activeCount = todos.filter(t => !t.completed).length

  return (
    <TodoContext.Provider value={{
      todos,
      loading,
      addTodo,
      toggleTodo,
      deleteTodo,
      updateTodo,
      clearCompleted,
      completedCount,
      activeCount
    }}>
      {children}
    </TodoContext.Provider>
  )
}

export const useTodos = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider')
  }
  return context
}

