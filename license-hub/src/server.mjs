import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { encryptBackup, ensureKeyPair } from './crypto.mjs';
import { LicenseHubStore } from './db.mjs';
import { putObjectToR2 } from './r2Publisher.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function sendJson(res, statusCode, body) {
  const payload = JSON.stringify(body);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export function createHubApp({ dataDir = path.join(ROOT_DIR, 'data'), env = process.env } = {}) {
  const keyPair = ensureKeyPair(dataDir);
  const dbPath = path.join(dataDir, 'license-hub.db');
  const store = new LicenseHubStore(dbPath, keyPair);
  const publicHtmlPath = path.join(ROOT_DIR, 'public', 'index.html');

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://127.0.0.1');
      const pathname = url.pathname;
      const method = req.method || 'GET';

      // Static Admin UI (Local Only)
      if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
        const html = fs.readFileSync(publicHtmlPath, 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(html);
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/dashboard') {
        sendJson(res, 200, {
          summary: store.getDashboardSummary(),
          products: store.listProducts(),
          r2Configured: Boolean(env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY),
        });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/licenses') {
        const items = store.listLicenses({
          productCode: url.searchParams.get('product') || undefined,
          status: url.searchParams.get('status') || undefined,
          q: url.searchParams.get('q') || undefined,
        });
        sendJson(res, 200, { items });
        return;
      }

      if (method === 'POST' && pathname === '/api/admin/licenses') {
        const body = await readJsonBody(req);
        const created = store.issueLicense(body);
        sendJson(res, 201, { license: created });
        return;
      }

      const extendMatch = pathname.match(/^\/api\/admin\/licenses\/(\d+)\/extend$/);
      if (method === 'POST' && extendMatch) {
        const body = await readJsonBody(req);
        const updated = store.extendLicense(Number(extendMatch[1]), body);
        sendJson(res, 200, { license: updated });
        return;
      }

      const statusMatch = pathname.match(/^\/api\/admin\/licenses\/(\d+)\/(suspend|reactivate)$/);
      if (method === 'POST' && statusMatch) {
        const body = await readJsonBody(req);
        const updated = store.setSuspended(Number(statusMatch[1]), statusMatch[2] === 'suspend', body.reason);
        sendJson(res, 200, { license: updated });
        return;
      }

      const tokenMatch = pathname.match(/^\/api\/admin\/licenses\/(\d+)\/token$/);
      if (method === 'GET' && tokenMatch) {
        const row = store.getLicenseById(Number(tokenMatch[1]));
        if (!row) {
          sendJson(res, 404, { detail: 'License not found.' });
          return;
        }
        const signed = store.signLicenseRow(row);
        sendJson(res, 200, {
          licenseKey: row.license_key,
          kid: keyPair.kid,
          publicKeyPem: keyPair.publicPem,
          ...signed,
        });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/payments') {
        sendJson(res, 200, { items: store.listPayments(100) });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/audit-logs') {
        sendJson(res, 200, { items: store.listAuditLogs(100) });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/jwks') {
        sendJson(res, 200, { keys: [keyPair.jwk], fingerprint: keyPair.fingerprint });
        return;
      }

      if (method === 'POST' && pathname === '/api/admin/publish') {
        const body = await readJsonBody(req);
        const { snapshot, json, sha256 } = store.buildSignedSnapshot();
        const localOut = path.join(dataDir, 'latest-snapshot.json');
        fs.writeFileSync(localOut, json, 'utf8');

        let r2Result = null;
        if (body.uploadToR2 !== false && env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY) {
          r2Result = await putObjectToR2({
            accountId: env.R2_ACCOUNT_ID,
            accessKeyId: env.R2_ACCESS_KEY_ID,
            secretAccessKey: env.R2_SECRET_ACCESS_KEY,
            bucketName: env.R2_BUCKET_NAME || 'dreamik-license-snapshots',
            objectKey: env.R2_SNAPSHOT_KEY || 'snapshots/latest.json',
            body: json,
          });
          store.recordPublish({
            target: `r2://${env.R2_BUCKET_NAME || 'dreamik-license-snapshots'}/${r2Result.key}`,
            licenseCount: snapshot.count,
            sha256,
            status: 'SUCCESS',
            detail: 'Uploaded signed read-only snapshot to Cloudflare R2',
          });
        } else {
          store.recordPublish({
            target: localOut,
            licenseCount: snapshot.count,
            sha256,
            status: 'LOCAL_ONLY',
            detail: 'Saved signed snapshot locally (configure R2_* in .env for Cloudflare Edge push)',
          });
        }

        sendJson(res, 200, {
          ok: true,
          count: snapshot.count,
          sha256,
          generatedAt: snapshot.generatedAt,
          localPath: localOut,
          r2Uploaded: Boolean(r2Result),
        });
        return;
      }

      if (method === 'POST' && pathname === '/api/admin/backup') {
        const passphrase = env.BACKUP_PASSPHRASE || 'dreamik-local-backup-default';
        const rawDb = fs.readFileSync(dbPath);
        const encrypted = encryptBackup(rawDb, passphrase);
        const backupDir = path.join(dataDir, 'backups');
        fs.mkdirSync(backupDir, { recursive: true });
        const stamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupPath = path.join(backupDir, `license-hub-${stamp}.db.enc`);
        fs.writeFileSync(backupPath, encrypted);
        sendJson(res, 200, { ok: true, backupPath, bytes: encrypted.length });
        return;
      }

      // Local Read-Only Lookup Preview (mirrors Cloudflare Edge /api/v1/public/lookup)
      if (method === 'GET' && pathname === '/api/v1/public/lookup') {
        const key = (url.searchParams.get('licenseKey') || '').trim().toUpperCase();
        const { snapshot } = store.buildSignedSnapshot();
        const found = snapshot.byLicenseKey[key];
        if (!found) {
          sendJson(res, 404, { found: false, detail: '등록된 라이센스 키를 찾을 수 없습니다.' });
          return;
        }
        sendJson(res, 200, {
          found: true,
          license: found,
          snapshotUpdatedAt: snapshot.generatedAt,
          verifiedByEd25519: true,
        });
        return;
      }

      sendJson(res, 404, { detail: 'Not found' });
    } catch (err) {
      sendJson(res, 400, { detail: err instanceof Error ? err.message : 'Bad request' });
    }
  });

  return { server, store, keyPair };
}

// Start strictly bound to 127.0.0.1 when invoked directly
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  loadDotEnv(path.join(ROOT_DIR, '.env'));
  const host = '127.0.0.1';
  const port = Number(process.env.LICENSE_HUB_PORT || 9000);
  const dataDir = path.resolve(ROOT_DIR, process.env.LICENSE_HUB_DATA_DIR || './data');
  const { server, keyPair } = createHubApp({ dataDir });
  server.listen(port, host, () => {
    console.log(`[Dreamik License Hub] Local-Only Control Plane running at http://${host}:${port}`);
    console.log(`[Dreamik License Hub] Ed25519 Key ID: ${keyPair.kid} (fingerprint: ${keyPair.fingerprint})`);
  });
}
