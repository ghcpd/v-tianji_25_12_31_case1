import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import './FilterBar.css'

// Using useState for filter state instead of Context
// Discussion: Should filter state be in Context for consistency?
function FilterBar() {
  const [filter, setFilter] = useState('all') // 'all', 'active', 'completed'
  const { todos, clearCompleted, completedCount } = useTodos()

  // Discussion: This component re-renders on every todo change
  // Could be optimized with React.memo or useMemo
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  // Exposing filteredTodos via context would be better
  // But for now, each component filters independently
  // This is inefficient and can spark discussion

  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All ({todos.length})
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilter('active')}
        >
          Active ({todos.filter(t => !t.completed).length})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed ({completedCount})
        </button>
      </div>
      
      {completedCount > 0 && (
        <button 
          onClick={clearCompleted}
          className="clear-button"
        >
          Clear Completed
        </button>
      )}
    </div>
  )
}

// Discussion: Should we export the filter state?
// Currently it's local, so TodoList can't use it
// This creates a problem - see TodoList component
export default FilterBar

