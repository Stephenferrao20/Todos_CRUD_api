## Backend — To-Do CRUD API

A lightweight Express API that stores todos in `data/todos.json`. Includes validation, error handling, and `completed` status.

### Routes

| Method | Endpoint     | Description                        |
| ------ | ------------ | ---------------------------------- |
| GET    | `/todos`     | List all todos                     |
| POST   | `/todos`     | Create a new todo                  |
| PUT    | `/todos/:id` | Update title/description/completed |
| DELETE | `/todos/:id` | Remove a todo                      |

### Sample Payloads

```http
POST /todos
{
  "title": "Plan sprint review",
  "description": "Share the To-Do API demo",
  "completed": false
}
```

```http
PUT /todos/:id
{
  "completed": true
}
```

### Getting Started

```bash
cd backend
npm install
npm run dev   # nodemon
# or
npm start     # production mode
```

The server starts on `http://localhost:4000` by default.

### Data Layer

- Todos persist to `data/todos.json`
- The helper in `utils/fileStore.js` ensures the file/folder exist
- Each todo includes `id`, `title`, `description`, `completed`, `createdAt`, `updatedAt`

### Deployment

- Deployed at: **https://todos-crud-api.vercel.app/**
- Use `npm start` and point your host (Vercel/Render/Railway/Heroku) to `backend/server.js`
- Set the `PORT` environment variable provided by the host

### Testing Tips

- Use curl or REST tools such as Postman/Thunder Client
- Example:

```bash
curl http://localhost:4000/todos
```
