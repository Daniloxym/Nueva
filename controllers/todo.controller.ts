import type { Request, Response } from 'express';
import type { Todo } from '../types/todo.d.ts';
import * as service from '../services/todo.service.ts';
import { createTodoSchema, updateTodoSchema } from '../schemas/todo.schema.ts';

export async function getAllTodos(req: Request, res: Response) {
  const todos = await service.findAll();

  res.json(todos);
}

export async function getTodoById(req: Request, res: Response) {
  const { id } = req.params;

  const todo = await service.findById(Number(id));

  res.json(todo);
}

export async function createTodo(req: Request, res: Response) {
  const { title } = createTodoSchema.parse(req.body);

  const newTodo: Todo = await service.createTodo(title);

  res.status(201).json(newTodo);
}

export async function updateTodo(req: Request, res: Response) {
  const { id } = req.params;

  const data = updateTodoSchema.parse(req.body);

  const updatedTodo = await service.updateTodo(Number(id), data);

  res.json(updatedTodo);
}

export async function deleteTodo(req: Request, res: Response) {
  const { id } = req.params;

  const deletedTodo = await service.deleteTodo(Number(id));

  res.json(deletedTodo);
}
