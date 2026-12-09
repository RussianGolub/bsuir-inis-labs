import helmet from 'helmet';
import { receiveContact } from './contact.js';
import express from 'express';
import mongoose from 'mongoose';
import { Project } from './db.js';

export const app = express();
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: { directives: { scriptSrc: ["'self'"], upgradeInsecureRequests: null } } }));
app.use(express.json({ limit: '16kb' }));

app.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ error: 'Invalid project ID' });
  next();
});

const fields = ['title', 'description', 'imageUrl', 'imageAlt', 'category', 'tags'];
function projectFields(req, res, next) {
  const { body } = req;
  const keys = Object.keys(body ?? {});
  if (!body || Array.isArray(body) || typeof body !== 'object' || !keys.length ||
      keys.some(key => !fields.includes(key) || (key === 'tags'
        ? !Array.isArray(body[key]) || body[key].some(tag => typeof tag !== 'string')
        : typeof body[key] !== 'string'))) {
    return res.status(400).json({ error: 'Invalid project fields' });
  }
  next();
}

app.get('/api/projects', async (_req, res) => {
  res.json(await Project.find().sort({ _id: 1 }).lean());
});
app.post('/api/projects', projectFields, async (req, res) => {
  const project = await Project.create(req.body);
  res.location('/api/projects/' + project.id).status(201).json(project);
});
app.get('/api/projects/:id', async (req, res) => {
  const project = await Project.findById(req.params.id).lean();
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});
app.patch('/api/projects/:id', projectFields, async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});
app.delete('/api/projects/:id', async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.status(204).end();
});

app.post('/api/contact', receiveContact);

app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((error, _req, res, _next) => {
  if (error instanceof mongoose.Error.ValidationError || error.status === 400) {
    return res.status(400).json({ error: 'Invalid request data' });
  }
  if (error.status === 413) return res.status(413).json({ error: 'Request too large' });
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

