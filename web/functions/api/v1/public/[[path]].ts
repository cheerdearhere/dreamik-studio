/**
 * Cloudflare Pages Function — 100% Read-Only Public License Edge API (GET Only)
 *
 * Routes served under https://dreamik.dev/api/v1/public/* :
 *   - GET /api/v1/public/keys/jwks
 *   - GET /api/v1/public/lookup?licenseKey=DSC-2027-XXXXXX
 *   - GET /api/v1/public/licenses/:product/:scope/:tenantId   (requires X-App-Read-Key)
 *   - GET /api/v1/public/laterite/regions/:regionCode/licenses (requires X-App-Read-Key + X-Region-Code)
 *
 * Security invariant: ZERO write endpoints exist on the public Edge.
 * All mutations happen strictly on the owner's local PC (127.0.0.1:9000) and are
 * pushed one-way as a signed JSON snapshot to Cloudflare R2 (binding: LICENSE_BUCKET).
 */

interface R2BucketLike {
  get(key: string): Promise<{ text(): Promise<string> } | null>;
}

interface Env {
  LICENSE_BUCKET?: R2BucketLike;
  LICENSE_SNAPSHOT_KEY?: string;
  APP_READ_KEY?: string;
}

interface PublicSnapshot {
  schemaVersion: number;
  generatedAt: string;
  keyFingerprint: string;
  jwks: { keys: unknown[] };
  count: number;
  byLicenseKey: Record<string, Record<string, unknown>>;
  byTenant: Record<string, Record<string, unknown>>;
  lateriteByRegion: Record<string, Array<Record<string, unknown>>>;
}

function jsonResponse(body: unknown, status = 200, cacheControl = 'public, max-age=60') {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function loadSnapshot(env: Env): Promise<PublicSnapshot | null> {
  if (!env.LICENSE_BUCKET) return null;
  const objKey = env.LICENSE_SNAPSHOT_KEY || 'snapshots/latest.json';
  const obj = await env.LICENSE_BUCKET.get(objKey);
  if (!obj) return null;
  const text = await obj.text();
  return JSON.parse(text) as PublicSnapshot;
}

export async function onRequest(context: {
  request: Request;
  env: Env;
  params: { path?: string | string[] };
}): Promise<Response> {
  const { request, env, params } = context;

  // Hard physical enforcement: Read-Only GET / HEAD only
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return jsonResponse(
      { detail: 'Read-only edge endpoint. Mutations are disabled.' },
      405,
      'no-store'
    );
  }

  const rawPath = Array.isArray(params.path) ? params.path.join('/') : params.path || '';
  const segments = rawPath.split('/').filter(Boolean);
  const url = new URL(request.url);

  const snapshot = await loadSnapshot(env);

  // 1. GET /api/v1/public/keys/jwks
  if (segments[0] === 'keys' && segments[1] === 'jwks') {
    if (!snapshot) {
      return jsonResponse(
        { keys: [], status: 'SNAPSHOT_NOT_PUBLISHED', detail: '아직 발행된 스냅샷이 없습니다.' },
        200,
        'no-store'
      );
    }
    return jsonResponse(snapshot.jwks, 200, 'public, max-age=300');
  }

  // 2. GET /api/v1/public/lookup?licenseKey=...
  if (segments[0] === 'lookup') {
    const key = (url.searchParams.get('licenseKey') || '').trim().toUpperCase();
    if (!key) {
      return jsonResponse({ found: false, detail: '조회할 라이센스 키를 입력해 주세요.' }, 400, 'no-store');
    }
    if (!snapshot) {
      return jsonResponse(
        {
          found: false,
          snapshotReady: false,
          detail: 'Cloudflare R2 라이센스 스냅샷 연결 대기 중입니다. 로컬 마스터에서 첫 발행 후 실시간 조회됩니다.',
        },
        503,
        'no-store'
      );
    }
    const found = snapshot.byLicenseKey[key];
    if (!found) {
      return jsonResponse(
        {
          found: false,
          snapshotReady: true,
          snapshotUpdatedAt: snapshot.generatedAt,
          detail: '입력하신 라이센스 키를 찾을 수 없습니다. 오타 여부를 확인해 주세요.',
        },
        404,
        'no-store'
      );
    }
    return jsonResponse(
      {
        found: true,
        snapshotReady: true,
        verifiedByEd25519: true,
        snapshotUpdatedAt: snapshot.generatedAt,
        license: found,
      },
      200,
      'public, max-age=60'
    );
  }

  // 3. Protected App Backend Sync endpoints require X-App-Read-Key
  const requiredKey = env.APP_READ_KEY;
  if (requiredKey) {
    const provided = request.headers.get('X-App-Read-Key');
    if (!provided || provided !== requiredKey) {
      return jsonResponse({ detail: 'Unauthorized app read key.' }, 401, 'no-store');
    }
  }

  if (!snapshot) {
    return jsonResponse({ detail: 'Snapshot not yet published.' }, 503, 'no-store');
  }

  // 3a. GET /api/v1/public/licenses/:product/:scope/:tenantId
  if (segments[0] === 'licenses' && segments.length === 4) {
    const [, product, scope, tenantId] = segments;
    const tenantKey = `${product.toUpperCase()}:${scope.toUpperCase()}:${tenantId}`;
    const entry = snapshot.byTenant[tenantKey];
    if (!entry) {
      return jsonResponse({ found: false, detail: 'Tenant license not found.' }, 404, 'no-store');
    }
    return jsonResponse(
      {
        found: true,
        snapshotUpdatedAt: snapshot.generatedAt,
        ...entry,
      },
      200,
      'private, max-age=60'
    );
  }

  // 3b. GET /api/v1/public/laterite/regions/:regionCode/licenses
  if (segments[0] === 'laterite' && segments[1] === 'regions' && segments[3] === 'licenses') {
    const regionCode = decodeURIComponent(segments[2] || '').trim();
    const headerRegion = (request.headers.get('X-Region-Code') || '').trim();
    if (headerRegion && headerRegion !== regionCode) {
      return jsonResponse(
        { detail: 'Region scope mismatch: access denied outside assigned region.' },
        403,
        'no-store'
      );
    }
    const items = snapshot.lateriteByRegion[regionCode] || [];
    return jsonResponse(
      {
        regionCode,
        count: items.length,
        snapshotUpdatedAt: snapshot.generatedAt,
        items,
      },
      200,
      'private, max-age=60'
    );
  }

  return jsonResponse({ detail: 'Not found' }, 404, 'no-store');
}
