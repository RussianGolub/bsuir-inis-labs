import mongoose from 'mongoose';
import { connect, Task } from './db.js';

const sample = [
  ['Подготовить структуру проекта', true],
  ['Настроить сборку приложения', true],
  ['Подключить MongoDB', true],
  ['Описать этапы разработки', false],
  ['Записать демонстрацию', false],
];
await connect();
try {
  for (const [title, completed] of sample) {
    await Task.updateOne({ title }, { $setOnInsert: { title, completed } }, { upsert: true });
  }
} finally {
  await mongoose.disconnect();
}
