import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'todos.json');

async function ensureStore() {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await readFile(DATA_FILE, 'utf-8');
  } catch {
    await writeFile(DATA_FILE, '[]', 'utf-8');
  }
}

export async function loadTodos() {
  await ensureStore();
  const content = await readFile(DATA_FILE, 'utf-8');
  return JSON.parse(content);
}

export async function saveTodos(todos) {
  await ensureStore();
  await writeFile(DATA_FILE, JSON.stringify(todos, null, 2), 'utf-8');
}


