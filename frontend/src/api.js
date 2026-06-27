const API_BASE = 'http://localhost:5000';

export async function getAllTodos() {
  const res = await fetch(`${API_BASE}/todos`);
  return res.json();
}

export async function getTodoById(id) {
  const res = await fetch(`${API_BASE}/todos/${id}`);
  return res.json();
}

export async function createTodo(data) {
  const res = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateTodo(id, data) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'DELETE'
  });
  return res.json();
}