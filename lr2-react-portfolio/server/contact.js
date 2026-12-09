import mongoose from 'mongoose';
import sanitizeHtml from 'sanitize-html';

export const ContactMessage = mongoose.model('ContactMessage', new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  message: { type: String, required: true, maxlength: 2000 },
}, { timestamps: true, versionKey: false }));

export function sanitizeContact(body) {
  const limits = { name: 100, email: 254, message: 2000 };
  const clean = {};
  for (const [field, max] of Object.entries(limits)) {
    const value = body?.[field];
    if (typeof value !== 'string' || value.length > max) return null;
    clean[field] = sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).trim();
  }
  if (!clean.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email) || clean.message.length < 10) return null;
  return clean;
}

export async function receiveContact(req, res) {
  const data = sanitizeContact(req.body);
  if (!data) return res.status(400).json({ error: 'Check the contact fields.' });
  await ContactMessage.create(data);
  res.status(201).json({ accepted: true });
}
