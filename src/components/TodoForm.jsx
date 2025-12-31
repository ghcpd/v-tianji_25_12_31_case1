import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import './TodoForm.css'

// Mixed styling: Using CSS classes but also inline styles
// This inconsistency can spark discussion
function TodoForm() {
  const [input, setInput] = useState('')
  const { addTodo } = useTodos()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      addTodo(input)
      setInput('')
    }
  }

  // Discussion: Should this be a controlled or uncontrolled component?
  // Currently using controlled, but could be optimized
  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          className="todo-input"
          style={{ flex: 1 }}
        />
        <button 
          type="submit"
          className="add-button"
          style={{ 
            padding: '10px 20px',
            whiteSpace: 'nowrap'
          }}
        >
          Add Todo
        </button>
      </div>
    </form>
  )
}

export default TodoForm

