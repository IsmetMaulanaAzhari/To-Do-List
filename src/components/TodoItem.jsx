import { useState } from 'react'

const CATEGORY_COLORS = {
  umum: '#8B7CF6',
  kerja: '#3B82F6',
  pribadi: '#F59E0B',
  belanja: '#10B981',
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  function handleEdit(e) {
    e.preventDefault()
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim())
      setEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button className="check-btn" onClick={() => onToggle(todo.id, todo.completed)}>
        <span className="check-inner">{todo.completed && '✓'}</span>
      </button>

      <div className="todo-content">
        {editing ? (
          <form onSubmit={handleEdit} className="edit-form">
            <input
              autoFocus
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onBlur={handleEdit}
              className="edit-input"
            />
          </form>
        ) : (
          <span className="todo-text" onDoubleClick={() => setEditing(true)}>
            {todo.text}
          </span>
        )}
        <span
          className="category-tag"
          style={{ background: (CATEGORY_COLORS[todo.category] || '#8B7CF6') + '22', color: CATEGORY_COLORS[todo.category] || '#8B7CF6' }}
        >
          {todo.category}
        </span>
      </div>

      <div className="todo-actions">
        <button className="action-btn edit" onClick={() => setEditing(true)} title="Edit">✎</button>
        <button className="action-btn delete" onClick={() => onDelete(todo.id)} title="Hapus">✕</button>
      </div>
    </div>
  )
}
