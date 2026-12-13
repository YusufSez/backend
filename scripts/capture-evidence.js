/**
 * Canlı API'den CRUD kanıtı üretir:
 * - docs/screenshots/evidence/*.json
 * - docs/screenshots/preview/*.html (Postman benzeri görünüm)
 */
const fs = require('fs');
const path = require('path');
const http = require('http');

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const OUT = path.join(__dirname, '..', 'docs', 'screenshots');
const EVIDENCE = path.join(OUT, 'evidence');
const PREVIEW = path.join(OUT, 'preview');

fs.mkdirSync(EVIDENCE, { recursive: true });
fs.mkdirSync(PREVIEW, { recursive: true });

function request(method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const url = new URL(urlPath, BASE);
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          let parsed = data;
          try {
            parsed = JSON.parse(data);
          } catch (_) {
            /* raw */
          }
          resolve({
            method,
            path: url.pathname + url.search,
            status: res.statusCode,
            requestBody: body || null,
            response: parsed,
          });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

function writeHtml(filename, title, evidence) {
  const statusColor = evidence.status >= 200 && evidence.status < 300 ? '#0a7a32' : '#b00020';
  const reqBlock = evidence.requestBody
    ? `<h3>Body</h3><pre>${escapeHtml(JSON.stringify(evidence.requestBody, null, 2))}</pre>`
    : '';
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    body { margin: 0; font-family: Segoe UI, Arial, sans-serif; background: #1e1e1e; color: #f3f3f3; }
    .bar { background: #ff6c37; color: #111; padding: 14px 20px; font-weight: 700; }
    .wrap { padding: 20px; }
    .meta { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; }
    .method { background: #2d2d2d; padding: 6px 10px; border-radius: 4px; font-weight: 700; color: #7fdbff; }
    .url { background: #2d2d2d; padding: 6px 10px; border-radius: 4px; flex: 1; }
    .status { background: ${statusColor}; color: #fff; padding: 6px 10px; border-radius: 4px; font-weight: 700; }
    h3 { margin: 18px 0 8px; color: #ffb86c; font-size: 14px; text-transform: uppercase; letter-spacing: .04em; }
    pre { background: #111; border: 1px solid #333; border-radius: 8px; padding: 14px; overflow: auto; line-height: 1.45; }
  </style>
</head>
<body>
  <div class="bar">Postman · TASKFLOW API · ${title}</div>
  <div class="wrap">
    <div class="meta">
      <div class="method">${evidence.method}</div>
      <div class="url">${BASE}${evidence.path}</div>
      <div class="status">${evidence.status}</div>
    </div>
    ${reqBlock}
    <h3>Response</h3>
    <pre>${escapeHtml(JSON.stringify(evidence.response, null, 2))}</pre>
  </div>
</body>
</html>`;
  fs.writeFileSync(path.join(PREVIEW, filename), html, 'utf8');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function main() {
  const create = await request('POST', '/tasks', {
    title: 'Postman CRUD testi',
    description: 'Ekleme senaryosu ekran görüntüsü için örnek görev',
    priority: 'high',
    assignee: 'musa',
    status: 'pending',
  });
  const id = create.response && create.response.data && create.response.data.id;
  if (!id) throw new Error('Create failed: ' + JSON.stringify(create));

  const list = await request('GET', '/tasks');
  const detail = await request('GET', `/tasks/${id}`);
  const update = await request('PUT', `/tasks/${id}`, {
    status: 'completed',
    priority: 'medium',
  });
  const del = await request('DELETE', `/tasks/${id}`);

  const steps = [
    ['01-create', 'Görev Ekleme', create],
    ['02-list', 'Görev Listeleme', list],
    ['03-detail', 'Görev Detayı', detail],
    ['04-update', 'Görev Güncelleme', update],
    ['05-delete', 'Görev Silme', del],
  ];

  for (const [key, title, evidence] of steps) {
    fs.writeFileSync(
      path.join(EVIDENCE, `${key}.json`),
      JSON.stringify(evidence, null, 2),
      'utf8'
    );
    writeHtml(`${key}.html`, title, evidence);
    console.log('OK', key, evidence.status);
  }

  console.log('Evidence ready in docs/screenshots/preview');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
