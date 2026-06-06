import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import { useTodos } from './hooks/useTodos'
import Auth from './components/Auth'
import TodoItem from './components/TodoItem'

const CATEGORIES = ['umum', 'kerja', 'pribadi', 'belanja']
const FILTERS = ['semua', 'aktif', 'selesai']

export default function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('umum')
  const [filter, setFilter] = useState('semua')
  const [activeCategory, setActiveCategory] = useState('semua')

  const { todos, loading, addTodo, toggleTodo, deleteTodo, updateTodo } = useTodos(user)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setAuthLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    await addTodo(input, category)
    setInput('')
  }

  const filtered = todos.filter(t => {
    const matchCat = activeCategory === 'semua' || t.category === activeCategory
    const matchStatus = filter === 'semua' || (filter === 'aktif' ? !t.completed : t.completed)
    return matchCat && matchStatus
  })

  const doneCount = todos.filter(t => t.completed).length
  const progress = todos.length ? Math.round((doneCount / todos.length) * 100) : 0

  if (authLoading) return <div className="splash">Memuat...</div>
  if (!user) return <Auth />

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark">✦</span>
            <span className="brand-name">Tugasku</span>
          </div>
          <div className="header-right">
            <span className="user-email">{user.email.split('@')[0]}</span>
            <button className="logout-btn" onClick={() => supabase.auth.signOut()}>Keluar</button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{todos.length}</div>
            <div className="stat-label">Total Tugas</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{doneCount}</div>
            <div className="stat-label">Selesai</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{todos.length - doneCount}</div>
            <div className="stat-label">Tersisa</div>
          </div>
          <div className="stat-card progress-card">
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="stat-label">{progress}% selesai</div>
          </div>
        </div>

        <form className="add-form" onSubmit={handleAdd}>
          <input
            className="add-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Tambah tugas baru..."
            required
          />
          <select className="cat-select" value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
          </select>
          <button className="add-btn" type="submit">+ Tambah</button>
        </form>

        <div className="filter-row">
          <div className="filter-group">
            {['semua', ...CATEGORIES].map(c => (
              <button
                key={c}
                className={`filter-chip ${activeCategory === c ? 'active' : ''}`}
                onClick={() => setActiveCategory(c)}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
          <div className="filter-group">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`filter-chip status ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="todo-list">
          {loading && <div className="empty-state">Memuat tugas...</div>}
          {!loading && filtered.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">○</span>
              <p>Tidak ada tugas di sini</p>
            </div>
          )}
          {filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onUpdate={updateTodo}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
