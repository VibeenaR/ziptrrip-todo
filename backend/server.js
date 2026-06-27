const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const DATA_FILE = path.join(__dirname, 'data/todos.json');

app.use(cors());
app.use(express.json());

// Helper: read todos
function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

// Helper: write todos
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET /todos — list all
app.get('/todos', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// GET /todos/:id — get one
app.get('/todos/:id', (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

// POST /todos — create
app.post('/todos', (req, res) => {
  const todos = readTodos();
  const newTodo = {
    id: Date.now().toString(),
    title: req.body.title,
    description: req.body.description || '',
    completed: false,
    priority: req.body.priority || 'medium',
    dueDate: req.body.dueDate || null,
    createdAt: new Date().toISOString()
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PUT /todos/:id — update
app.put('/todos/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  todos[idx] = { ...todos[idx], ...req.body, id: todos[idx].id };
  writeTodos(todos);
  res.json(todos[idx]);
});

// DELETE /todos/:id — delete
app.delete('/todos/:id', (req, res) => {
  let todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const deleted = todos.splice(idx, 1);
  writeTodos(todos);
  res.json(deleted[0]);
});

app.listen(5000, () => console.log('Server running on port 5000'));

