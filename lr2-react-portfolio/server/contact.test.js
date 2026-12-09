import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { app } from './app.js';
import { ContactMessage } from './contact.js';

test('contact endpoint saves plain text, validates input and sends security headers', async t => {
  const create = t.mock.method(ContactMessage, 'create', async () => {});
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise(resolve => server.close(resolve)));
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port + '/api/contact';
  const post = data => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const submitted = await post({
    name: '<b>Andrei</b>',
    email: '<span>andrei@example.org</span>',
    message: 'Please provide <em>project details</em>.',
  });
  assert.equal(submitted.status, 201);
  assert.match(submitted.headers.get('content-security-policy'), /script-src 'self'/);
  assert.equal(submitted.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(submitted.headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(submitted.headers.get('x-powered-by'), null);
  assert.deepEqual(create.mock.calls[0].arguments[0], {
    name: 'Andrei',
    email: 'andrei@example.org',
    message: 'Please provide project details.',
  });

  const rejected = await post({ name: 'Andrei', email: 'invalid', message: '<b>small</b>' });
  assert.equal(rejected.status, 400);
  assert.equal(create.mock.callCount(), 1);
});
