import mongoose from 'mongoose';

export function connect() {
  return mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/inis_portfolio', { serverSelectionTimeoutMS: 5000 });
}

export const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, trim: true, default: '', maxlength: 2000 },
  imageUrl: { type: String, trim: true, default: '', maxlength: 500 },
  imageAlt: { type: String, trim: true, default: '', maxlength: 300 },
  category: { type: String, trim: true, default: '', maxlength: 100 },
  tags: { type: [String], default: [] },
}, { timestamps: true, versionKey: false }));
