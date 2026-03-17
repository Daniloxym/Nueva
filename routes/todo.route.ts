import { Router } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
} from '../controllers/todo.controller.ts';
import asyncHandler from '../middlewares/asyncHandler.ts';

const router = Router();

router.get('/todo', asyncHandler(getAllTodos));
router.get('/todo/:id', asyncHandler(getTodoById));
router.post('/todo', asyncHandler(createTodo));
router.delete('/todo/:id', asyncHandler(deleteTodo));
router.patch('/todo/:id', asyncHandler(updateTodo));

export default router;
