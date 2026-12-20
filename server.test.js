import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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

    const bgImage = await request(server, '/assets/aistudio/5d0587624f1a6a6f3c2b15929e8fd681_6ead3d0c.jpg');
    assert.equal(bgImage.status, 200);

    const bgMusic = await request(server, '/assets/aistudio/Har_Kurdin_Har_Kurd_Abin_6dc5d1cc.m4a');
    assert.equal(bgMusic.status, 200);
    assert.match(bgMusic.headers['content-type'] || '', /audio\//);
    assert.match(home.body, /Har_Kurdin_Har_Kurd_Abin_6dc5d1cc\.m4a/);
    assert.match(home.body, /<audio[^>]+id="bgMusic"[^>]+loop/);

    const citiesJs = await request(server, '/cities-data.js');
    assert.equal(citiesJs.status, 200);
    assert.match(citiesJs.body, /ئامەد/);
    assert.match(citiesJs.body, /قامیشلۆ/);
    assert.match(citiesJs.body, /کرماشان/);

    const serverJs = await request(server, '/server.js');
    assert.equal(serverJs.status, 404);

    const pkgJson = await request(server, '/package.json');
    assert.equal(pkgJson.status, 404);

    const vercelCfgReq = await request(server, '/vercel.json');
    assert.equal(vercelCfgReq.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('vercel.json and dist/ static build output are valid', () => {
  const vercelCfg = JSON.parse(fs.readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));
  assert.equal(vercelCfg.outputDirectory, 'dist');
  assert.equal(vercelCfg.framework, null);

  for (const file of [
    './dist/index.html',
    './dist/cities-data.js',
    './dist/manifest.json',
    './dist/7BE8D900-1AE3-4C76-9F29-1977CC98A496.png',
    './dist/assets/aistudio/5d0587624f1a6a6f3c2b15929e8fd681_6ead3d0c.jpg',
    './dist/assets/aistudio/Har_Kurdin_Har_Kurd_Abin_6dc5d1cc.m4a',
  ]) {
    assert.ok(fs.existsSync(new URL(file, import.meta.url)), `Missing built file ${file}`);
  }
});
