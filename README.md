# Ziptrrip Todo App

A full-stack Todo application built with React and Node.js + Express.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express.js |
| Storage | JSON file (todos.json) |

## Project Structure
ziptrrip-todo/

├── backend/

│   ├── server.js

│   ├── routes/todos.js

│   └── package.json

├── frontend/

│   ├── public/index.html

│   ├── src/

│   │   ├── App.js

│   │   ├── index.js

│   │   ├── api.js

│   │   ├── pages/

│   │   │   ├── TodoList.js

│   │   │   └── TodoDetail.js

│   │   └── components/

│   │       ├── AddTodoForm.js

│   │       └── TodoItem.js

│   └── package.json

├── README.md

└── FEATURES.md

## Setup & Run

### Prerequisites
- Node.js v16 or higher
- npm

### Backend
```bash
cd backend
npm install
mkdir -p data && echo "[]" > data/todos.json
node server.js
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

> Keep both terminals running at the same time.

## Pages

### Page 1 — Todo List (`http://localhost:3000/`)
- Add todos with title, description, priority, due date and time
- Mark todos complete/incomplete
- Filter by All / Active / Completed
- View or delete any todo

### Page 2 — Todo Detail (`http://localhost:3000/todo?id=<id>`)
- View full details of a single todo
- Edit all fields inline
- Toggle completion status
- Navigate back to list

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /todos | Get all todos |
| GET | /todos/:id | Get one todo |
| POST | /todos | Create todo |
| PUT | /todos/:id | Update todo |
| DELETE | /todos/:id | Delete todo |

## See Also
- [FEATURES.md](./FEATURES.md) — full feature documentation

## Data Storage

Todos are saved in a JSON file at `backend/data/todos.json`.

This file acts as the database. Every create, update, and delete 
operation reads from and writes to this file using Node.js `fs` module.

To initialize the file before first run:
```bash
cd backend
mkdir data
echo [] > data/todos.json
```

The file will look like this after adding todos:
```json
[
  {
    "id": "1719484800000",
    "title": "Buy groceries",
    "description": "Milk and eggs",
    "completed": false,
    "priority": "high",
    "dueDate": "2026-06-30",
    "dueTime": "10:00",
    "createdAt": "2026-06-27T13:00:00.000Z"
  }
]
```

Data persists across server restarts automatically.

## Git Commands Used to push

```bash
# Initialize git repository
git init

# Stage all files
git add .

# First commit
git commit -m "Ziptrrip Todo App - initial commit"

# Add remote origin
git remote add origin https://github.com/VibeenaR/ziptrrip-todo.git

# Push to GitHub
git push -u origin main
```