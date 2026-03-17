import app from './app.ts';
import http from 'node:http';
import { PORT } from './config/config.ts';

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
