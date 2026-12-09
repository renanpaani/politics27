const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3097);
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const REPORT_KINDS = {
  bug: { dir: 'bugs', title: 'BUG REPORT' },
  sugestao: { dir: 'sugestoes', title: 'SUGESTÃO' }
};

const MAX_REPORT_CHARS = 300;

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

function slugify(value, fallback = 'anonimo') {
  const base = String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
    .slice(0, 24);
  return base || fallback;
}

function timestampForFile(date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}`;
}

function handleReport(req, res) {
  let raw = '';
  let tooBig = false;
  req.on('data', chunk => {
    raw += chunk;
    if (raw.length > 12000) {
      tooBig = true;
      req.destroy();
    }
  });
  req.on('end', () => {
    if (tooBig) { sendJson(res, 413, { ok: false, error: 'Relatório grande demais.' }); return; }
    let data;
    try {
      data = JSON.parse(raw || '{}');
    } catch (err) {
      sendJson(res, 400, { ok: false, error: 'JSON inválido.' });
      return;
    }
    const kind = data.kind === 'sugestao' ? 'sugestao' : 'bug';
    const spec = REPORT_KINDS[kind];
    const text = String(data.text || '').replace(/\r\n/g, '\n').trim();
    const name = String(data.name || '').trim().slice(0, 40) || 'Anônimo';
    if (!text) { sendJson(res, 400, { ok: false, error: 'Descreva o que aconteceu.' }); return; }
    if (text.length > MAX_REPORT_CHARS) {
      sendJson(res, 400, { ok: false, error: `O texto passa de ${MAX_REPORT_CHARS} caracteres.` });
      return;
    }

    const now = new Date();
    const dir = path.join(ROOT, spec.dir);
    const suffix = Math.random().toString(36).slice(2, 5);
    const fileName = `${kind}-${timestampForFile(now)}-${slugify(name)}-${suffix}.txt`;
    const filePath = path.join(dir, fileName);

    const meta = data.meta && typeof data.meta === 'object' ? data.meta : {};
    const metaLines = Object.entries(meta)
      .filter(([, v]) => v !== undefined && v !== null && String(v).length && String(v).length < 200)
      .slice(0, 8)
      .map(([k, v]) => `  ${k}: ${String(v).replace(/\s+/g, ' ')}`);

    const content = [
      `GABINETE 97 — ${spec.title}`,
      '='.repeat(48),
      `De: ${name}`,
      `Quando: ${now.toLocaleString('pt-BR')}`,
      `Arquivo: ${spec.dir}/${fileName}`,
      '',
      'Mensagem:',
      text,
      '',
      '-'.repeat(48),
      'Contexto do mandato (preenchido pelo jogo):'
    ].concat(metaLines.length ? metaLines : ['  (sem contexto)'])
      .concat(['', 'Nada disso é real. O bug, infelizmente, pode ser.'])
      .join('\n');

    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(filePath, content, 'utf8');
      sendJson(res, 200, { ok: true, file: `${spec.dir}/${fileName}` });
    } catch (err) {
      console.warn('[Gabinete 97] Não consegui gravar relatório:', err.message);
      sendJson(res, 500, { ok: false, error: 'Não consegui gravar na pasta do jogo.' });
    }
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (req.method === 'POST' && (urlPath === '/api/report' || urlPath === '/api/relatar')) {
    handleReport(req, res);
    return;
  }

  const reqPath = decodeURIComponent(urlPath);
  const safePath = path.normalize(reqPath === '/' ? '/index.html' : reqPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT, safePath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Acesso negado');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Gabinete 97 rodando em http://localhost:${PORT}`);
});