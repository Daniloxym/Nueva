import type { Todo } from '../types/todo.d.ts';
import NotFoundError from '../errors/NotFoundError.ts';

const todos: Todo[] = [
  { id: 1, title: 'Buy groceries', completed: false },
  { id: 2, title: 'Walk the dog', completed: true },
  { id: 3, title: 'Read a book', completed: false }
];

export async function findAll(): Promise<Todo[]> {
  return todos;
}

export async function findById(id: number): Promise<Todo> {
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    throw new NotFoundError('Todo not found');
  }
  return todo;
}

export async function createTodo(title: string): Promise<Todo> {
  const newTodo: Todo = {
    id: todos.length + 1,
    title,
    completed: false
  };

  todos.push(newTodo);
  return newTodo;
}

export async function updateTodo(id: number, data: Partial<Todo>) {
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    throw new NotFoundError('Todo not found');
  }

  const updatedTodo = { ...todos[index], ...data };

  todos[index] = updatedTodo;

  return updatedTodo;
}

export async function deleteTodo(id: number) {
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    throw new NotFoundError('Todo not found');
  }
  const deletedTodo = todos.splice(index, 1)[0];

  return deletedTodo;
}
