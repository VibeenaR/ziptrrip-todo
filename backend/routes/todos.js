// Data is persisted to backend/data/todos.json using Node.js fs module
// No external database required — file acts as the data storeconst express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const DATA_FILE = path.join(__dirname, '../data/todos.json');

function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET all todos
router.get('/', (req, res) => {
  res.json(readTodos());
});

// GET single todo
router.get('/:id', (req, res) => {
  const todo = readTodos().find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// POST create todo
router.post('/', (req, res) => {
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

// PUT update todo
router.put('/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  todos[idx] = { ...todos[idx], ...req.body, id: todos[idx].id };
  writeTodos(todos);
  res.json(todos[idx]);
});

// DELETE todo
router.delete('/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  const deleted = todos.splice(idx, 1);
  writeTodos(todos);
  res.json(deleted[0]);
});

module.exports = router;

const newTodo = {
  id: Date.now().toString(),
  title: req.body.title,
  description: req.body.description || '',
  completed: false,
  priority: req.body.priority || 'medium',
  dueDate: req.body.dueDate || null,
  dueTime: req.body.dueTime || null,   // ← add this line
  createdAt: new Date().toISOString()
};