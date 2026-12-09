import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { connect, Task } from './db.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '8kb' }));

app.get('/api/tasks', async (_req, res) => {
  res.json(await Task.find().sort({ _id: 1 }).lean());
});
app.post('/api/tasks', async (req, res) => {
  if (typeof req.body?.title !== 'string') return res.status(400).json({ error: 'Введите название задачи.' });
  res.status(201).json(await Task.create({ title: req.body.title }));
});
app.patch('/api/tasks/:id', async (req, res) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id) || typeof req.body?.completed !== 'boolean') {
    return res.status(400).json({ error: 'Укажите корректные ID и статус.' });
  }
  const task = await Task.findByIdAndUpdate(req.params.id, { $set: { completed: req.body.completed } }, { new: true });
  if (!task) return res.status(404).json({ error: 'Задача не найдена.' });
  res.json(task);
});
app.get('/api/analytics/summary', async (_req, res) => {
  const groups = await Task.aggregate([{ $group: { _id: '$completed', count: { $sum: 1 } } }]);
  const counts = new Map(groups.map(({ _id, count }) => [_id, count]));
  res.json({
    completed: counts.get(true) ?? 0,
    pending: counts.get(false) ?? 0,
  });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Маршрут не найден.' }));
const dist = fileURLToPath(new URL('./dist/', import.meta.url));
app.use(express.static(dist));
app.get('/dashboard', (_req, res) => res.sendFile('index.html', { root: dist }));
app.use((error, _req, res, _next) => {
  if (error instanceof mongoose.Error.ValidationError || error.status === 400) {
    return res.status(400).json({ error: 'Проверьте введённые данные.' });
  }
  if (error.status === 413) return res.status(413).json({ error: 'Превышен размер запроса.' });
  console.error(error);
  res.status(500).json({ error: 'Ошибка сервера.' });
});

await connect();
const port = Number(process.env.PORT || 4112);
app.listen(port, '127.0.0.1', () => console.log('Task Tracker on port ' + port));
