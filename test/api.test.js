const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../server');

test('la API devuelve el estado y permite el origen del frontend', async (t) => {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = process.env.FRONTEND_URL || 'http://localhost:5173';
  const response = await fetch('http://127.0.0.1:' + server.address().port, { headers: { Origin: origin } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), origin);
  assert.deepEqual(await response.json(), { mensaje: 'API funcionando' });
});
