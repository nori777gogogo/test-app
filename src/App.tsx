import { useState } from 'react'
import './App.css'

interface Todo {
  id: number
  text: string
  done: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const removeTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const doneCount = todos.filter(t => t.done).length

  return (
    <div className="app">
      <h1>Todo App</h1>
      <p className="summary">
        {todos.length === 0
          ? 'タスクを追加してみよう'
          : `${doneCount} / ${todos.length} 完了`}
      </p>

      <form
        className="input-row"
        onSubmit={e => {
          e.preventDefault()
          addTodo()
        }}
      >
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="新しいタスクを入力..."
          autoFocus
        />
        <button type="submit">追加</button>
      </form>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button className="delete" onClick={() => removeTodo(todo.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
