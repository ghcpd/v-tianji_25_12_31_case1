import { useTodos } from '../context/TodoContext'
import './StatsPanel.css'

// Discussion: This component recalculates stats on every render
// Should we memoize these calculations?
// Also, should stats be in the Context state?
function StatsPanel({ onClose }) {
  const { todos, completedCount, activeCount } = useTodos()

  // Discussion: Recalculating on every render
  // Could use useMemo for optimization
  const totalTodos = todos.length
  const completionRate = totalTodos > 0 
    ? Math.round((completedCount / totalTodos) * 100) 
    : 0

  // Discussion: Should we track creation dates and show trends?
  // Currently only showing basic stats
  const oldestTodo = todos.length > 0
    ? todos.reduce((oldest, todo) => {
        const todoDate = new Date(todo.createdAt || 0)
        const oldestDate = new Date(oldest.createdAt || 0)
        return todoDate < oldestDate ? todo : oldest
      })
    : null

  return (
    <div className="stats-panel">
      <div className="stats-header">
        <h3>Statistics</h3>
        <button onClick={onClose} className="close-button">×</button>
      </div>
      
      <div className="stats-content">
        <div className="stat-item">
          <span className="stat-label">Total Todos:</span>
          <span className="stat-value">{totalTodos}</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Active:</span>
          <span className="stat-value">{activeCount}</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Completed:</span>
          <span className="stat-value">{completedCount}</span>
        </div>
        
        <div className="stat-item">
          <span className="stat-label">Completion Rate:</span>
          <span className="stat-value">{completionRate}%</span>
        </div>

        {oldestTodo && (
          <div className="stat-item">
            <span className="stat-label">Oldest Todo:</span>
            <span className="stat-value">
              {new Date(oldestTodo.createdAt).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default StatsPanel

