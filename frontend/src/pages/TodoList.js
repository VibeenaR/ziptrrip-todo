import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTodos, createTodo, updateTodo, deleteTodo } from '../api';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchTodos(); }, []);

  async function fetchTodos() {
    const data = await getAllTodos();
    setTodos(data);
  }

  async function handleAdd() {
    if (!title.trim()) return;
    await createTodo({ title, description, priority, dueDate, dueTime });
    setTitle(''); setDescription(''); setPriority('medium');
    setDueDate(''); setDueTime(''); setShowForm(false);
    fetchTodos();
  }

  async function handleToggle(todo) {
    await updateTodo(todo.id, { completed: !todo.completed });
    fetchTodos();
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    fetchTodos();
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const inputStyle = {
    display: 'block', width: '100%', padding: '10px 12px', marginTop: 4,
    fontSize: 14, boxSizing: 'border-box', borderRadius: 6,
    border: '1px solid #ddd', outline: 'none', fontFamily: 'inherit'
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 16px' }}>

        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ margin: 0, fontSize: 32, color: '#1a202c' }}>📝 My Todos</h1>
          <p style={{ margin: '4px 0 0', color: '#718096', fontSize: 14 }}>
            {todos.filter(t => !t.completed).length} tasks remaining
          </p>
        </div>

        {/* Add Button */}
        <button onClick={() => setShowForm(!showForm)}
          style={{ marginBottom: 20, padding: '10px 22px', background: showForm ? '#e53e3e' : '#4a90e2',
            color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 14, fontWeight: 'bold' }}>
          {showForm ? '✕ Cancel' : '+ Add New Todo'}
        </button>

        {/* Form */}
        {showForm && (
          <div style={{ background: '#fff', borderRadius: 12, padding: 24,
            marginBottom: 24, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginTop: 0, color: '#2d3748' }}>New Todo</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

              <div>
                <label style={{ fontSize: 12, fontWeight: 'bold', color: '#4a5568' }}>TITLE *</label>
                <input value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="What needs to be done?" style={inputStyle} />
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 'bold', color: '#4a5568' }}>DESCRIPTION</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)}
                  placeholder="Add more details..." rows={3}
                  style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 'bold', color: '#4a5568' }}>PRIORITY</label>
                  <select value={priority} onChange={e => setPriority(e.target.value)} style={inputStyle}>
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 'bold', color: '#4a5568' }}>DUE DATE</label>
                  <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 12, fontWeight: 'bold', color: '#4a5568' }}>DUE TIME</label>
                  <input type="time" value={dueTime} onChange={e => setDueTime(e.target.value)} style={inputStyle} />
                </div>
              </div>

              <button onClick={handleAdd}
                style={{ padding: 12, background: '#4a90e2', color: '#fff', border: 'none',
                  borderRadius: 6, cursor: 'pointer', fontSize: 15, fontWeight: 'bold' }}>
                Add Todo ✓
              </button>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['all', 'active', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '6px 16px', fontWeight: filter === f ? 'bold' : 'normal',
                background: filter === f ? '#4a90e2' : '#fff',
                color: filter === f ? '#fff' : '#4a5568',
                border: '1px solid #ddd', borderRadius: 20, cursor: 'pointer', fontSize: 13 }}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {filtered.length === 0 && (
            <p style={{ color: '#aaa', textAlign: 'center', padding: 40 }}>No todos here! 🎉</p>
          )}
          {filtered.map((todo, i) => (
            <div key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 16px', borderBottom: i < filtered.length - 1 ? '1px solid #f0f0f0' : 'none' }}>

              <input type="checkbox" checked={todo.completed}
                onChange={() => handleToggle(todo)}
                style={{ width: 18, height: 18, cursor: 'pointer' }} />

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#aaa' : '#2d3748' }}>
                  {todo.title}
                </div>
                {(todo.dueDate || todo.dueTime) && (
                  <div style={{ fontSize: 12, color: '#e53e3e', marginTop: 2 }}>
                    ⏰ {todo.dueDate} {todo.dueTime}
                  </div>
                )}
              </div>

              <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 12, fontWeight: 'bold',
                background: todo.priority === 'high' ? '#fed7d7' : todo.priority === 'low' ? '#c6f6d5' : '#fefcbf',
                color: todo.priority === 'high' ? '#c53030' : todo.priority === 'low' ? '#276749' : '#744210' }}>
                {todo.priority}
              </span>

              <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 12,
                background: todo.completed ? '#c6f6d5' : '#feebc8',
                color: todo.completed ? '#276749' : '#c05621' }}>
                {todo.completed ? '✓ Done' : '● Active'}
              </span>

              <button onClick={() => navigate(`/todo?id=${todo.id}`)}
                style={{ padding: '6px 14px', background: '#4a90e2', color: '#fff',
                  border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 'bold' }}>
                View →
              </button>

              <button onClick={() => handleDelete(todo.id)}
                style={{ padding: '6px 12px', background: '#fff', color: '#e53e3e',
                  border: '1px solid #e53e3e', borderRadius: 6, cursor: 'pointer', fontSize: 12 }}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}