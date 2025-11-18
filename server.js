import express from 'express';
import cors from 'cors';
import todoRoutes from './routes/todoRoutes.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'To-Do API is up and running.',
    endpoints: ['/todos'],
  });
});

app.use('/todos', todoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`To-Do API listening on http://localhost:${PORT}`);
});


