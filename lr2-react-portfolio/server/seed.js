import mongoose from 'mongoose';
import { connect, Project } from './db.js';
import projects from './seed-data.js';

await connect();
try {
  for (const project of projects) {
    await Project.updateOne({ title: project.title }, { $setOnInsert: project }, { upsert: true, runValidators: true });
  }
  console.log('Sample projects are ready.');
} finally {
  await mongoose.disconnect();
}
