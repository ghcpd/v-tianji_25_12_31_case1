import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import './TodoItem.css'

// Discussion: This component has its own edit state
// But the form also has state - is this consistent?
function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const { toggleTodo, deleteTodo, updateTodo } = useTodos()

  // Discussion: Should we use a single handler or separate handlers?
  // Currently mixing approaches
  const handleToggle = () => {
    toggleTodo(todo.id)
  }

  const handleDelete = () => {
    deleteTodo(todo.id)
  }

  const handleEdit = () => {
    setIsEditing(true)
    setEditText(todo.text)
  }

  const handleSave = () => {
    if (editText.trim()) {
      updateTodo(todo.id, { text: editText.trim() })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  // Discussion: Using inline styles mixed with CSS classes
  // Should we be consistent?
  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      style={{ 
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="todo-checkbox"
      />
      
      {isEditing ? (
        <div className="edit-mode" style={{ flex: 1, display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave()
              if (e.key === 'Escape') handleCancel()
            }}
            className="edit-input"
            autoFocus
            style={{ flex: 1 }}
          />
          <button onClick={handleSave} className="save-button">Save</button>
          <button onClick={handleCancel} className="cancel-button">Cancel</button>
        </div>
      ) : (
        <>
          <span 
            className="todo-text"
            onDoubleClick={handleEdit}
            style={{ flex: 1, cursor: 'pointer' }}
          >
            {todo.text}
          </span>
          <div className="todo-actions">
            <button onClick={handleEdit} className="edit-button">Edit</button>
            <button onClick={handleDelete} className="delete-button">Delete</button>
          </div>
        </>
      )}
    </div>
  )
}

export default TodoItem

