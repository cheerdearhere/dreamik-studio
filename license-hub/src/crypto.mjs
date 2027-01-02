import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

function b64url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function fromB64url(str) {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  return Buffer.from(str.replace(/-/g, '+').replace(/_/g, '/') + pad, 'base64');
}

/**
 * Loads or generates an Ed25519 keypair stored ONLY in the local PC data directory.
 */
export function ensureKeyPair(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const privPath = path.join(dataDir, 'ed25519-private.pem');
  const pubPath = path.join(dataDir, 'ed25519-public.pem');

  let privatePem;
  let publicPem;

  if (fs.existsSync(privPath) && fs.existsSync(pubPath)) {
    privatePem = fs.readFileSync(privPath, 'utf8');
    publicPem = fs.readFileSync(pubPath, 'utf8');
  } else {
    const pair = crypto.generateKeyPairSync('ed25519', {
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
      publicKeyEncoding: { type: 'spki', format: 'pem' },
    });
    privatePem = pair.privateKey;
    publicPem = pair.publicKey;
    fs.writeFileSync(privPath, privatePem, { mode: 0o600 });
    fs.writeFileSync(pubPath, publicPem, { mode: 0o644 });
  }

  const privateKey = crypto.createPrivateKey(privatePem);
  const publicKey = crypto.createPublicKey(publicPem);
  const publicJwk = publicKey.export({ format: 'jwk' });
  const fingerprint = crypto
    .createHash('sha256')
    .update(publicPem)
    .digest('hex')
    .slice(0, 16);
  const kid = `hub-ed25519-${fingerprint.slice(0, 8)}`;

  return {
    kid,
    fingerprint,
    privateKey,
    publicKey,
    publicPem,
    jwk: {
      ...publicJwk,
      kid,
      use: 'sig',
      alg: 'EdDSA',
    },
  };
}

/**
 * Signs a license claim payload into an Ed25519 JWT (EdDSA).
 */
export function signLicenseJwt(payload, keyPair) {
  const header = { alg: 'EdDSA', typ: 'JWT', kid: keyPair.kid };
  const encodedHeader = b64url(JSON.stringify(header));
  const encodedPayload = b64url(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const sig = crypto.sign(null, Buffer.from(signingInput, 'utf8'), keyPair.privateKey);
  return `${signingInput}.${b64url(sig)}`;
}

/**
 * Verifies an Ed25519 JWT using the public key.
 */
export function verifyLicenseJwt(token, publicKey) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return { valid: false, reason: 'MALFORMED_TOKEN' };
  const [encodedHeader, encodedPayload, encodedSig] = parts;
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const ok = crypto.verify(
    null,
    Buffer.from(signingInput, 'utf8'),
    publicKey,
    fromB64url(encodedSig)
  );
  if (!ok) return { valid: false, reason: 'INVALID_SIGNATURE' };
  const header = JSON.parse(fromB64url(encodedHeader).toString('utf8'));
  const payload = JSON.parse(fromB64url(encodedPayload).toString('utf8'));
  return { valid: true, header, payload };
}

/**
 * Encrypts a binary buffer with AES-256-GCM for encrypted DB backups.
 */
export function encryptBackup(buffer, passphrase) {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.scryptSync(passphrase, salt, 32);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([Buffer.from('DRMK1'), salt, iv, tag, encrypted]);
}
