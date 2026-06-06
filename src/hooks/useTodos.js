import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useTodos(user) {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setTodos([]); setLoading(false); return }
    fetchTodos()
  }, [user])

  async function fetchTodos() {
    setLoading(true)
    const { data } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    setTodos(data || [])
    setLoading(false)
  }

  async function addTodo(text, category = 'umum') {
    if (!text.trim()) return
    const { data } = await supabase
      .from('todos')
      .insert([{ text: text.trim(), user_id: user.id, category, completed: false }])
      .select()
      .single()
    if (data) setTodos(prev => [data, ...prev])
  }

  async function toggleTodo(id, completed) {
    await supabase.from('todos').update({ completed: !completed }).eq('id', id)
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !completed } : t))
  }

  async function deleteTodo(id) {
    await supabase.from('todos').delete().eq('id', id)
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  async function updateTodo(id, text) {
    await supabase.from('todos').update({ text }).eq('id', id)
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t))
  }

  return { todos, loading, addTodo, toggleTodo, deleteTodo, updateTodo }
}
