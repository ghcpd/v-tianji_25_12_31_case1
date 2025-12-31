import { useTodos } from '../context/TodoContext'
import TodoItem from './TodoItem'
import './TodoList.css'

// Problem: This component doesn't know about the filter state in FilterBar
// Discussion: How should we share filter state between components?
// Options: Lift state up, use Context, or use a state management library
function TodoList() {
  const { todos, loading } = useTodos()

  // Discussion: This component shows all todos
  // But FilterBar has filter state that this component can't access
  // This is a design issue that needs discussion

  if (loading) {
    return <div className="loading">Loading todos...</div>
  }

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos yet. Add one above!</p>
      </div>
    )
  }

  // Discussion: Should we sort todos? By date? By priority?
  // Currently showing in creation order
  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList

