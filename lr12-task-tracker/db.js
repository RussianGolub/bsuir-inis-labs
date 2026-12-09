import mongoose from 'mongoose';

export const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, trim: true, required: true, maxlength: 140 },
  completed: { type: Boolean, default: false, required: true },
}, { timestamps: true, versionKey: false }));

export function connect() {
  return mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inis_tasks', { serverSelectionTimeoutMS: 5000 });
}
