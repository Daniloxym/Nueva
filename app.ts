import express from 'express';
import todoRouter from './routes/todo.route.ts';
import { errorMiddleware } from './middlewares/error.middleware.ts';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use('/', todoRouter);
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});
app.use(errorMiddleware);
export default app;
