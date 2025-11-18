import { randomUUID } from 'node:crypto';
import { loadTodos, saveTodos } from '../utils/fileStore.js';

const toBoolean = (value, fallback = false) => {
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return fallback;
};

const sanitizeString = (value) =>
  typeof value === 'string' ? value.trim() : '';

export async function getTodos(req, res, next) {
  try {
    const todos = await loadTodos();
    res.json(todos);
  } catch (error) {
    next(error);
  }
}

export async function createTodo(req, res, next) {
  try {
    const title = sanitizeString(req.body?.title);
    const description = sanitizeString(req.body?.description);
    const completed = toBoolean(req.body?.completed, false);

    if (!title) {
      return res.status(400).json({ message: 'Title is required.' });
    }

    const todos = await loadTodos();
    const newTodo = {
      id: randomUUID(),
      title,
      description,
      completed,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    await saveTodos(todos);

    return res.status(201).json(newTodo);
  } catch (error) {
    return next(error);
  }
}

export async function updateTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todos = await loadTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'Todo not found.' });
    }

    const updates = {};
    if (typeof req.body?.title !== 'undefined') {
      updates.title = sanitizeString(req.body.title);
      if (!updates.title) {
        return res.status(400).json({ message: 'Title cannot be empty.' });
      }
    }

    if (typeof req.body?.description !== 'undefined') {
      updates.description = sanitizeString(req.body.description);
    }

    if (typeof req.body?.completed !== 'undefined') {
      updates.completed = toBoolean(req.body.completed, todos[index].completed);
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update.' });
    }

    const updatedTodo = {
      ...todos[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    todos[index] = updatedTodo;
    await saveTodos(todos);

    return res.json(updatedTodo);
  } catch (error) {
    return next(error);
  }
}

export async function deleteTodo(req, res, next) {
  try {
    const { id } = req.params;
    const todos = await loadTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
      return res.status(404).json({ message: 'Todo not found.' });
    }

    const [removed] = todos.splice(index, 1);
    await saveTodos(todos);

    return res.json({ message: 'Todo deleted.', todo: removed });
  } catch (error) {
    return next(error);
  }
}

