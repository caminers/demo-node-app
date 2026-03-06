const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../index.js');

test('GET /health returns status 200 and status ok', async (t) => {
  const res = await new Promise((resolve, reject) => {
    const req = app.listen(0, () => {
      const port = req.address().port;
      const http = require('node:http');
      http.get(`http://localhost:${port}/health`, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data) });
          req.close();
        });
      }).on('error', (err) => {
        req.close();
        reject(err);
      });
    });
  });

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.status, 'ok');
});
