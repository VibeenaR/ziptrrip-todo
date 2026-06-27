# Features & Functionalities

## Page 1 — Todo List (`/`)

### Adding Todos
- Click **+ Add New Todo** button to expand the form
- Fill in the following fields:
  - **Title** (required) — name of the todo
  - **Description** (optional) — additional details
  - **Priority** — Low / Medium / High (colour coded)
  - **Due Date** — date picker
  - **Due Time** — time picker
- Click **Add Todo** to save

### Viewing Todos
- All todos are listed with title, priority badge, status badge, due date and time
- Filter tabs: **All** / **Active** / **Completed**
- Item count shows how many tasks are remaining

### Managing Todos
- **Checkbox** — toggle a todo between Active and Completed
- **View →** button — navigate to the detail page for that todo
- **✕ button** — permanently delete a todo

---

## Page 2 — Todo Detail (`/todo?id=<id>`)

### Viewing
- Accessed via query parameter `?id=<todo_id>`
- Displays full todo information:
  - Title
  - Description
  - Status (Active / Completed) with colour-coded banner
  - Priority (Low / Medium / High)
  - Due Date
  - Due Time
  - Created timestamp
  - Todo ID

### Editing
- Click **✏️ Edit Todo** to enter edit mode
- All fields become editable inline:
  - Title, Description, Priority, Due Date, Due Time
- Click **💾 Save Changes** to persist updates
- Click **Cancel** to discard changes

### Status Toggle
- **✓ Mark Done** — marks the todo as completed
- **↩ Reopen** — reopens a completed todo
- Updates instantly without leaving the page

### Navigation
- **← Back to List** button returns to Page 1

---

## Backend API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get a single todo by ID |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/:id` | Update a todo by ID |
| DELETE | `/todos/:id` | Delete a todo by ID |

### Todo Data Model
```json
{
  "id": "1719484800000",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "priority": "high",
  "dueDate": "2026-06-30",
  "dueTime": "10:00",
  "createdAt": "2026-06-27T13:00:00.000Z"
}
```

## Data Storage
- Todos are saved in `backend/data/todos.json`
- Data persists across server restarts
- File is auto-created on first run