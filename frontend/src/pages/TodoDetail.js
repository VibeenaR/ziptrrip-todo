import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getTodoById, updateTodo } from '../api';

const priorityConfig = {
  high:   { color: '#c53030', bg: '#fed7d7', label: '🔴 High'   },
  medium: { color: '#744210', bg: '#fefcbf', label: '🟡 Medium' },
  low:    { color: '#276749', bg: '#c6f6d5', label: '🟢 Low'    },
};

export default function TodoDetail() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  const [editDueDate, setEditDueDate] = useState('');
  const [editDueTime, setEditDueTime] = useState('');

  useEffect(() => {
    if (!id) return;
    getTodoById(id).then(data => {
      setTodo(data);
      setEditTitle(data.title);
      setEditDesc(data.description || '');
      setEditPriority(data.priority || 'medium');
      setEditDueDate(data.dueDate || '');
      setEditDueTime(data.dueTime || '');
    });
  }, [id]);

  async function handleSave() {
    const updated = await updateTodo(id, {
      title: editTitle, description: editDesc,
      priority: editPriority, dueDate: editDueDate, dueTime: editDueTime
    });
    setTodo(updated);
    setEditing(false);
  }

  async function handleToggle() {
    const updated = await updateTodo(id, { completed: !todo.completed });
    setTodo(updated);
  }

  if (!todo) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', color: '#718096' }}>
      Loading...
    </div>
  );

  const pc = priorityConfig[todo.priority] || priorityConfig.medium;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Segoe UI, sans-serif', padding: '40px 16px' }}>

      <div style={{ maxWidth: 560, margin: '0 auto' }}>

        {/* Back Button */}
        <button onClick={() => navigate('/')}
          style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.4)',
            borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: 14, marginBottom: 24 }}>
          ← Back to List
        </button>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 20, overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>

          {/* Card Top Banner */}
          <div style={{ background: todo.completed
            ? 'linear-gradient(135deg, #38a169, #276749)'
            : 'linear-gradient(135deg, #4a90e2, #764ba2)',
            padding: '32px 32px 24px' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                {editing ? (
                  <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
                    style={{ fontSize: 22, fontWeight: 'bold', width: '100%', padding: '8px 12px',
                      borderRadius: 8, border: 'none', outline: 'none', fontFamily: 'inherit' }} />
                ) : (
                  <h2 style={{ margin: 0, color: '#fff', fontSize: 26, fontWeight: 'bold',
                    textDecoration: todo.completed ? 'line-through' : 'none', opacity: todo.completed ? 0.8 : 1 }}>
                    {todo.title}
                  </h2>
                )}
              </div>

              {/* Status Toggle */}
              <button onClick={handleToggle}
                style={{ marginLeft: 16, padding: '8px 16px', borderRadius: 20,
                  background: todo.completed ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)',
                  color: '#fff', border: '1px solid rgba(255,255,255,0.5)',
                  cursor: 'pointer', fontSize: 13, fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                {todo.completed ? '↩ Reopen' : '✓ Mark Done'}
              </button>
            </div>

            <div style={{ marginTop: 12, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff',
                padding: '4px 12px', borderRadius: 12, fontSize: 12 }}>
                {todo.completed ? '✓ Completed' : '● Active'}
              </span>
              <span style={{ background: pc.bg, color: pc.color,
                padding: '4px 12px', borderRadius: 12, fontSize: 12, fontWeight: 'bold' }}>
                {pc.label}
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div style={{ padding: 32 }}>

            {/* Description */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 11, fontWeight: 'bold', color: '#a0aec0', letterSpacing: 1 }}>
                DESCRIPTION
              </label>
              {editing ? (
                <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)}
                  rows={3} style={{ display: 'block', width: '100%', marginTop: 8, padding: '10px 12px',
                    borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 14,
                    fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
              ) : (
                <p style={{ margin: '6px 0 0', color: todo.description ? '#2d3748' : '#a0aec0',
                  fontSize: 15, lineHeight: 1.6 }}>
                  {todo.description || 'No description provided.'}
                </p>
              )}
            </div>

            {/* Info Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>

              <div style={{ background: '#f7fafc', borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 11, color: '#a0aec0', fontWeight: 'bold', marginBottom: 6 }}>📅 DUE DATE</div>
                {editing ? (
                  <input type="date" value={editDueDate} onChange={e => setEditDueDate(e.target.value)}
                    style={{ width: '100%', padding: '6px 8px', borderRadius: 6,
                      border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }} />
                ) : (
                  <div style={{ fontSize: 15, color: todo.dueDate ? '#2d3748' : '#a0aec0', fontWeight: 500 }}>
                    {todo.dueDate || 'Not set'}
                  </div>
                )}
              </div>

              <div style={{ background: '#f7fafc', borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 11, color: '#a0aec0', fontWeight: 'bold', marginBottom: 6 }}>⏰ DUE TIME</div>
                {editing ? (
                  <input type="time" value={editDueTime} onChange={e => setEditDueTime(e.target.value)}
                    style={{ width: '100%', padding: '6px 8px', borderRadius: 6,
                      border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' }} />
                ) : (
                  <div style={{ fontSize: 15, color: todo.dueTime ? '#2d3748' : '#a0aec0', fontWeight: 500 }}>
                    {todo.dueTime || 'Not set'}
                  </div>
                )}
              </div>

              <div style={{ background: '#f7fafc', borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 11, color: '#a0aec0', fontWeight: 'bold', marginBottom: 6 }}>🚦 PRIORITY</div>
                {editing ? (
                  <select value={editPriority} onChange={e => setEditPriority(e.target.value)}
                    style={{ width: '100%', padding: '6px 8px', borderRadius: 6, border: '1px solid #ddd', fontSize: 14 }}>
                    <option value="low">🟢 Low</option>
                    <option value="medium">🟡 Medium</option>
                    <option value="high">🔴 High</option>
                  </select>
                ) : (
                  <div style={{ fontSize: 15, fontWeight: 500, color: pc.color }}>{pc.label}</div>
                )}
              </div>

              <div style={{ background: '#f7fafc', borderRadius: 10, padding: 16 }}>
                <div style={{ fontSize: 11, color: '#a0aec0', fontWeight: 'bold', marginBottom: 6 }}>🕐 CREATED</div>
                <div style={{ fontSize: 14, color: '#4a5568' }}>
                  {new Date(todo.createdAt).toLocaleString()}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {editing ? (
                <>
                  <button onClick={handleSave}
                    style={{ flex: 1, padding: 12, background: '#4a90e2', color: '#fff',
                      border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 15, fontWeight: 'bold' }}>
                    💾 Save Changes
                  </button>
                  <button onClick={() => setEditing(false)}
                    style={{ padding: '12px 20px', background: '#fff', color: '#718096',
                      border: '1px solid #ddd', borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>
                    Cancel
                  </button>
                </>
              ) : (
                <button onClick={() => setEditing(true)}
                  style={{ flex: 1, padding: 12, background: '#f7fafc', color: '#4a5568',
                    border: '1px solid #e2e8f0', borderRadius: 8, cursor: 'pointer',
                    fontSize: 15, fontWeight: 'bold' }}>
                  ✏️ Edit Todo
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Todo ID footer */}
        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 16 }}>
          ID: {todo.id}
        </p>
      </div>
    </div>
  );
}