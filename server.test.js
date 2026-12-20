import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { app } from './server.js';

function request(server, path) {
  const { port } = server.address();
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${port}${path}`, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

test('serves static app files and blocks internal server/config files', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    const home = await request(server, '/');
    assert.equal(home.status, 200);
    assert.match(home.body, /کەش و هەوای کوردستان/);

    const manifest = await request(server, '/manifest.json');
    assert.equal(manifest.status, 200);
    assert.match(manifest.body, /AMZ Weather Kurdistan/);

    const icon = await request(server, '/7BE8D900-1AE3-4C76-9F29-1977CC98A496.png');
    assert.equal(icon.status, 200);

    const serverJs = await request(server, '/server.js');
    assert.equal(serverJs.status, 404);

    const pkgJson = await request(server, '/package.json');
    assert.equal(pkgJson.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
