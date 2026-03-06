const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../index.js');

test('GET /health returns status 200 and status ok', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  const result = await new Promise((resolve, reject) => {
    const port = server.address().port;
    http.get(`http://localhost:${port}/health`, (response) => {
      let data = '';
      response.on('data', (chunk) => { data += chunk; });
      response.on('end', () => {
        try {
          resolve({ statusCode: response.statusCode, body: JSON.parse(data) });
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', reject);
  });

  assert.equal(result.statusCode, 200);
  assert.equal(result.body.status, 'ok');
});
