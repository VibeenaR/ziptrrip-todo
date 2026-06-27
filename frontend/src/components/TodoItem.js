import { useNavigate } from 'react-router-dom';
import { deleteTodo, updateTodo } from '../api';

const priorityColors = {
  high: '#e24a4a',
  medium: '#f0a500',
  low: '#4caf50'
};

export default function TodoItem({ todo, onRefresh }) {
  const navigate = useNavigate();

  async function handleToggle() {
    await updateTodo(todo.id, { completed: !todo.completed });
    onRefresh();
  }

  async function handleDelete() {
    await deleteTodo(todo.id);
    onRefresh();
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', padding: '10px 12px',
      borderBottom: '1px solid #eee', gap: 10
    }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      <span
        onClick={() => navigate(`/todo?id=${todo.id}`)}
        style={{
          flex: 1, cursor: 'pointer', fontSize: 15,
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? '#aaa' : '#222'
        }}
      >
        {todo.title}
      </span>
      <span style={{
        fontSize: 11, padding: '2px 8px', borderRadius: 12,
        background: priorityColors[todo.priority] || '#ccc', color: '#fff'
      }}>
        {todo.priority}
      </span>
      {todo.dueDate && (
        <span style={{ fontSize: 12, color: '#888' }}>📅 {todo.dueDate}</span>
      )}
      <button
        onClick={handleDelete}
        style={{ background: '#ff4d4d', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 10px', cursor: 'pointer' }}
      >
        Delete
      </button>
    </div>
  );
}